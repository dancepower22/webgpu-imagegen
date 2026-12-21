// Each group is a hard submission boundary. encode must be synchronous.
const devices = new WeakMap()
function stateFor(device) {
  if (!devices.has(device)) {
    const state = { tail: Promise.resolve(), loss: null, wake: null }
    device.lost.then(info => {
      state.loss = new Error('GPU device lost: ' + (info.message || info.reason || 'unknown'))
      state.wake?.(state.loss)
    })
    devices.set(device, state)
  }
  return devices.get(device)
}

export function scheduleGPU({ device, groups, encode, limit = 8, pauseMs = 0,
  signal, contextError, report, stage = 'compute' }) {
  if (!Number.isSafeInteger(limit) || limit < 1 || !Number.isFinite(pauseMs) || pauseMs < 0)
    throw new RangeError('Invalid GPU batch limit or pause')
  const state = stateFor(device)
  function check() {
    if (state.loss) throw state.loss
    const reason = contextError?.()
    if (reason != null) throw new Error('GPU context: ' + reason)
    signal?.throwIfAborted()
  }
  async function run() {
    check()
    const total = groups.reduce((n, group) => n + group.length, 0)
    let offset = 0
    for (const group of groups) {
      for (let i = 0; i < group.length; i += limit) {
        check()
        const batch = group.slice(i, i + limit)
        if (pauseMs) await new Promise(resolve => setTimeout(resolve, pauseMs))
        check()
        const label = stage + ' ' + (offset + 1) + '-' + (offset + batch.length) + '/' + total
        try {
          report?.({ stage, offset, total, batch })
          check()
          const encoder = device.createCommandEncoder({label})
          encode(encoder, batch)
          check()
          device.queue.submit([encoder.finish()])
          // Drain submitted work before honoring cancellation, unless the device is lost.
          await new Promise((resolve, reject) => {
            state.wake = reject
            device.queue.onSubmittedWorkDone().then(resolve, reject)
          })
          check()
        } catch (error) {
          if (error?.name === 'AbortError') throw error
          throw new Error(label + ' · ' + String(error), {cause:error})
        } finally {
          state.wake = null
        }
        offset += batch.length
      }
    }
    return offset
  }
  const job = state.tail.then(run)
  state.tail = job.catch(() => {})
  return job
}
