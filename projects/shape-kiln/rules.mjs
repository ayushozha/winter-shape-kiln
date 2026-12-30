const start=l=>({q:[[0,0,1,2],[0,2,0,1,2],[1,0,2,0,1,0,2]][l],a:[[],[]]})
const labels=()=>['Left kiln','Right kiln']
const step=(s,i)=>{
 const a=s.a.map(p=>[...p]);let x=s.q[0]
 while(a[i].at(-1)===x){a[i].pop();x++}
 a[i].push(x)
 return {a,q:s.q.slice(1)}
}
const won=s=>s.a.some(a=>a.length===1&&a[0]===3)
const lost=s=>!won(s)&&(!s.q.length||s.a.some(a=>a.length>4))
const status=s=>won(s)?'A flawless diamond.':lost(s)?'The glass cooled. Try another arrangement.':'Circle → Triangle → Square → Diamond. '+s.q.length+' pieces left. Stack up to four.'

export {start,step,won,lost,status,labels}
