const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const cream='#fff5cc',dark='#261c43',wine='#783242'
 const shape=n=>[dot(0,0,23,'#fa5c6c'),path('M0-28L-28 21H28Z','#ffc645'),rect(-22,-22,44,44,'#75eac2',5),path('M0-37L45-3 0 37-45-3Z','#bc9cff',cream,5)][n]+path('M-11-1L-1-11','none',cream,5)
 return sky('#251845','#8c3850')+stars(46,'#ffeb8f')+rect(32,26,636,103,dark,25)+s.q.map((x,i)=>at(91+i*84,77,(i?'':dot(0,0,36,'none',cream,3))+shape(x))).join('')+repeat(2,i=>at(193+i*316,434,path('M-109 0V-152Q-108-260 0-260Q108-260 109-152V0Z',dark,'#ff9056',19)+repeat(7,k=>path('M-110 15Q-98 -55 -74 7Q-57 -39 -34 7Q-19 -63 -1 7Q7-40 36 8Q52-39 75 7Q94-55 110 14Z',wine))+rect(-124,0,248,21,'#f59b67',8)+txt(i?'RIGHT':'LEFT',0,60,26,cream)+s.a[i].map((n,k)=>at(0,-40-57*k,shape(n))).join('')))
}

export {scene}
