function qwenChannelConv(graph,op,x,w,b,dest,pad){
 const [batch,inC,H,W]=x.shape
 const [outC,channels,kh,kw]=w.shape
 if(batch!==1||channels!==inC||kh!==kw||kh!==pad*2+1||b.shape[0]!==outC)
  throw Error('Unexpected Qwen convolution shape')
 const y=dest??graph.scratch({dtype:'float32',shape:[1,outC,H,W]})
 const attrs={pads:[pad,pad,pad,pad]}
 for(let start=0;start<outC;start+=64){
  const count=Math.min(64,outC-start)
  const weight=w.view({elementOffset:start*inC*kh*kw,shape:[count,inC,kh,kw]})
  const bias=b.view({elementOffset:start,shape:[count]})
  const target=y.view({elementOffset:start*H*W,shape:[1,count,H,W]})
  graph.op(op,{x,w:weight,b:bias},{attrs,outputs:{y:target}})
 }
 return y
}
