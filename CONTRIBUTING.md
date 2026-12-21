# Contributing

Open index.html directly in Edge. The shared interface lives in studio.js and studio.css. Each model page embeds its modified inference runtime. The standalone scheduler and channel split files are references. Editing them alone does not update the embedded copies.

Run the following from the repository root on Linux with Node.js and Python in a virtual environment.

```sh
pip install playwright
playwright install chromium
node --check studio.js
(cd qwen-turbo && node test-split.mjs)
python tests/ui.py
```

The browser tests simulate model folders and generation locks. For inference changes report the model, GPU, driver, resolution and observed timings separately. Stop on device loss. Exclude weights, private prompts, local paths and unreviewed logs from submissions.
