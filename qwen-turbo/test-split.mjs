import fs from 'node:fs'
import assert from 'node:assert/strict'
const split=Function(fs.readFileSync('split.js','utf8')+';return qwenChannelConv')()
for (const channels of [144,288,576,1152,3456]){
 const tensor=shape=>({shape,view:({shape,elementOffset})=>({shape,elementOffset})})
 let offset=0
 const graph={scratch:({shape})=>tensor(shape),op(_,inputs,{outputs:{y}}){
 const {w,b}=inputs
 assert.equal(w.elementOffset,offset*144*9)
 assert.equal(b.elementOffset,offset)
 assert.equal(y.elementOffset,offset*128*128)
 assert.equal(w.shape[0],y.shape[1])
 assert.equal(b.shape[0],y.shape[1])
 assert(y.shape[1]<=64)
 offset+=y.shape[1]
 }}
 split(graph,null,tensor([1,144,128,128]),tensor([channels,144,3,3]),tensor([channels]),null,1)
 assert.equal(offset,channels)
}
console.log('channel split coverage OK')
