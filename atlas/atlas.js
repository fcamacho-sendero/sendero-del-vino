const $=id=>document.getElementById(id), R=regions, alias={Primitivo:'Zinfandel',Tribidrag:'Zinfandel',Shiraz:'Syrah',Garnacha:'Grenache',Alvarinho:'Albariño',Spätburgunder:'Pinot Noir'},key=n=>alias[n]||n
let l=0,tab=0,ct='',gr='',id=0,pair=[0,29],cx=0,cy=12,z=1,drag=null,blocked=0,pref=0
const t=(a,b)=>l?b:a,country=r=>countries[r.c][l],matches=r=>(!ct||ct===r.c)&&(!gr||r.g.map(key).includes(gr)),list=()=>R.filter(matches),opts=(arr,v)=>arr.map(([x,n])=>'<option value="'+x+'" '+(x==v?'selected':'')+'>'+n+'</option>').join(''),sort=a=>a.sort((x,y)=>x[1].localeCompare(y[1])),names=()=>sort(R.map((r,i)=>[i,r.name])),btn=(text,fn,on=false)=>'<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+text+'</button>'
const grapes=[...new Set(R.flatMap(r=>r.g.map(key)))].sort()
function render(){
 document.documentElement.lang=l?'es':'en';$('lang').textContent=t('Español','English')
 $('nav').innerHTML=[t('Explore','Explorar'),t('Compare','Comparar'),t('Find your wine','Busca tu vino'),t('Wine academy','Aprende')].map((n,j)=>btn(n,'go('+j+')',tab===j)).join('')
 $('foot').innerHTML=t('Illustrative locations, selected grapes and general climate patterns. Vineyard conditions vary.','Ubicaciones aproximadas, uvas seleccionadas y clima general. Las condiciones varían entre viñedos.')+'<br><a class=link href="california.html">'+t('California field guide','Guía de California')+'</a> <a class=link href="/#events">'+t('Events on SDV.wine','Eventos en SDV.wine')+' ↗</a>'
 ;[explore,compare,quiz,learn][tab]()
}
function go(n){tab=n;render();window.scrollTo(0,0)}
$('lang').onclick=()=>{l=1-l;render()}
function explore(){
 const a=list()
 $('main').innerHTML='<small>'+t('16 countries · 50 regions','16 países · 50 regiones')+'</small><div class=line><h1>'+t('World Wine Atlas','Atlas mundial del vino')+'</h1><div id=total>'+a.length+t(' of 50 regions',' de 50 regiones')+'</div></div><div class=tools><select id=ct aria-label="'+t('Country','País')+'">'+opts([['',t('All countries','Todos los países')],...sort(Object.keys(countries).map(c=>[c,countries[c][l]]))],ct)+'</select><select id=gr aria-label="'+t('Grape','Uva')+'">'+opts([['',t('All grapes','Todas las uvas')],...grapes.map(g=>[g,g+Object.keys(alias).filter(k=>alias[k]===g).map(n=>' / '+n).join('')])],gr)+'</select><select id=reg aria-label="'+t('Region','Región')+'">'+opts(sort(a.map(r=>[R.indexOf(r),r.name])),id)+'</select>'+btn(t('Reset','Ver todo'),'reset()')+'</div><section><div id=map><canvas></canvas><div id=pins></div><div class=zoom>'+btn('−','zoom(.5)')+btn('+','zoom(2)')+btn('◎','fit()')+'</div><a id=credit href="https://www.naturalearthdata.com/">Natural Earth</a></div><article id=info aria-live=polite></article></section><div id=legend>'+t('Tap a number to zoom into nearby regions. Drag the map to move. Gold marks your selection.','Toca un número para acercarte a las regiones agrupadas. Arrastra el mapa para moverlo. El dorado indica tu selección.')+'</div>'
 $('ct').onchange=e=>{ct=e.target.value;if(!list().length)gr='';filter()}
 $('gr').onchange=e=>byGrape(e.target.value)
 $('reg').onchange=e=>select(+e.target.value)
 const p=$('pins')
 p.onpointerdown=e=>{drag=[e.clientX,e.clientY,cx,cy];blocked=0}
 p.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.hypot(dx,dy)<6)return;p.setPointerCapture(e.pointerId);blocked=1;cx=drag[2]-dx/scale();cy=drag[3]+dy/scale();draw()}
 p.onpointercancel=()=>{drag=null;blocked=0;draw()}
 p.onpointerleave=()=>{if(!blocked)drag=null};p.onpointerup=()=>{drag=null;if(blocked){blocked=0;draw()}}
 ;['Zoom out','Zoom in','Fit'].forEach((n,j)=>document.querySelectorAll('.zoom button')[j].setAttribute('aria-label',l?['Alejar','Acercar','Centrar'][j]:n))
 info();draw()
}
function byGrape(g){gr=g;if(!list().length)ct='';filter()}
function filter(){if(!matches(R[id]))id=R.indexOf(list()[0]);tab=0;render();fit()}
function reset(){ct=gr='';id=0;filter()}
function select(i){id=i;$('reg').value=i;info();fit([R[i]])}
function info(){
 let r=R[id],other=R.find((s,j)=>j!==id&&s.c!==r.c&&s.g.some(g=>r.g.map(key).includes(key(g))))
 $('info').innerHTML='<small>'+country(r)+'</small><h2>'+r.name+'</h2><small>'+t('Climate','Clima')+'</small><p>'+r.cl[l]+'</p><small>'+t('Explore a grape worldwide','Explora una uva en el mundo')+'</small><div class=tags>'+r.g.map(g=>btn(g,'world('+grapes.indexOf(key(g))+')',key(g)===gr)).join('')+'</div><aside>'+(r.tip?r.tip[l]:other?t('Compare with ','Compara con ')+other.name+' · '+country(other)+' — '+r.g.find(g=>other.g.map(key).includes(key(g))):t('Which stands out first, fruit or acidity?','¿Qué notas primero, la fruta o la acidez?'))+'</aside>'+btn(t('Compare regions','Comparar regiones'),'startCompare()',true)+'<br><a class=link target=_blank rel=noopener href="https://'+r.url+'">'+t('Further reading','Más información')+' ↗</a>'
}
function world(i){ct='';byGrape(grapes[i]);window.scrollTo(0,0)}
const scale=()=>Math.min($('map').clientWidth/365,$('map').clientHeight/152)*z
function fit(a=list()){
 let x=a.map(r=>r.x),y=a.map(r=>r.y),lo=Math.min(...x),hi=Math.max(...x),top=Math.max(...y),bot=Math.min(...y)
 z=1;cx=(lo+hi)/2;cy=(bot+top)/2
 if(!gr&&!ct&&a.length===50){cx=0;cy=12}else z=Math.max(1,Math.min(70,($('map').clientWidth-100)/Math.max(2,hi-lo)/scale(),($('map').clientHeight-130)/Math.max(2,top-bot)/scale()))
 draw()
}
function zoom(f){z=Math.max(1,Math.min(600,z*f));if(z===1){cx=0;cy=12}draw()}
const path=new Path2D()
for(let ring of land){path.moveTo(...ring[0]);for(let p of ring)path.lineTo(...p);path.closePath()}
function draw(){
 if(tab)return
 let c=document.querySelector('canvas'),w=c.clientWidth,h=c.clientHeight,s=scale(),d=Math.min(devicePixelRatio,2)
 cx=Math.max(-180,Math.min(180,cx));cy=Math.max(-55,Math.min(75,cy))
 c.width=w*d;c.height=h*d
 let ctx=c.getContext('2d');ctx.setTransform(d*s,0,0,-d*s,d*(w/2-cx*s),d*(h/2+cy*s));ctx.fillStyle='#f4eed9';ctx.fill(path);ctx.strokeStyle='#a3aa88';ctx.lineWidth=.75/s;ctx.stroke(path)
 let groups=[]
 for(let r of list()){
 let x=w/2+(r.x-cx)*s,y=h/2-(r.y-cy)*s
 if(x<0||y<0||x>w||y>h)continue
 let q=groups.find(o=>Math.hypot(o.x-x,o.y-y)<37)
 if(q)q.a.push(r);else groups.push({x,y,a:[r]})
 }
 let p=$('pins');p.replaceChildren()
 for(let {x,y,a} of groups){
 let b=document.createElement('button'),one=a.length===1,active=a.includes(R[id]);b.className=(one?'single ':'')+(active?'active':'');b.style.left=Math.min(w-18,Math.max(18,x))+'px';b.style.top=Math.min(h-18,Math.max(18,y))+'px';b.title=a.map(r=>r.name).join(', ');b.setAttribute('aria-label',b.title)
 if(!one)b.textContent=a.length
 if(active&&!drag){let label=document.createElement('span');label.textContent=R[id].name;b.append(label);label.style.left='calc(50% + '+(Math.min(w-85,Math.max(85,x))-x)+'px)';if(y<52){label.style.top='125%';label.style.bottom='auto'}}
 b.onclick=e=>{if(blocked&&e.detail)return;if(one){id=R.indexOf(a[0]);$('reg').value=id;info();draw()}else{cx=a.reduce((v,r)=>v+r.x,0)/a.length;cy=a.reduce((v,r)=>v+r.y,0)/a.length;zoom(Math.max(2,Math.min(7,Math.min(w,h)*.55/Math.max(...a.map(r=>Math.hypot(r.x-cx,r.y-cy)*s),1))))}}
 p.append(b)}
}
window.addEventListener('resize',draw);
function startCompare(){
 let a=R[id],j=R.findIndex(b=>a.c!==b.c&&b.g.some(g=>a.g.map(key).includes(key(g))&&(!gr||key(g)===gr)))
 pair=[id,j<0?(id?0:29):j];go(1)
}
function compare(){
 const common=R[pair[0]].g.map(key).filter(g=>R[pair[1]].g.map(key).includes(g))
 $('main').innerHTML='<h1>'+t('Compare regions','Comparar regiones')+'</h1><p>'+t('Shared grapes','Uvas en común')+' · '+(common.join(', ')||t('None in this selection','Ninguna en esta selección'))+'</p><div class=cards>'+pair.map((n,i)=>{
 let r=R[n];return '<article><select aria-label="'+t('Region ','Región ')+(i+1)+'" onchange="pair['+i+']=+this.value;compare()">'+opts(names().filter(([j])=>j!==pair[1-i]),n)+'</select><small>'+country(r)+'</small><h2>'+r.name+'</h2><small>'+t('Latitude','Latitud')+'</small><p>'+Math.abs(r.y).toFixed(1)+'° '+(r.y>0?'N':'S')+'</p><small>'+t('Climate','Clima')+'</small><p>'+r.cl[l]+'</p><small>'+t('Grapes','Uvas')+'</small><p>'+r.g.map(g=>g===key(g)?g:g+' ('+key(g)+')').join(', ')+'</p>'+btn(t('Map','Mapa'),'locate('+n+')')+'</article>'}).join('')+'</div>'
}
function locate(i){ct=R[i].c;gr='';id=i;go(0);fit()}
let taste=[-1,-1,-1,-1]
const profiles={
'Zinfandel':[0,1,1,0],Malbec:[0,1,1,1],Syrah:[0,1,0,1],'Cabernet Sauvignon':[0,1,0,1],'Pinot Noir':[0,0,0,0],Barbera:[0,0,1,0],Merlot:[0,1,1,0],Nebbiolo:[0,0,0,1],
Chardonnay:[1,1,1,0],'Sauvignon Blanc':[1,0,0,1],Albariño:[1,0,0,0],Assyrtiko:[1,1,0,1],Riesling:[1,0,1,1],Torrontés:[1,0,1,0],Gewürztraminer:[1,1,1,0],'Chenin Blanc':[1,1,0,1]}
function answer(i,j){if(i===0&&taste[0]!==j)taste[3]=-1;taste[i]=j;quiz()}
function quiz(){
const white=taste[0]===1
let qs=[[t('Wine color','Color'),t('Red','Tinto'),t('White','Blanco')],[t('Body','Cuerpo'),t('Lighter','Ligero'),t('Fuller','Robusto')],[t('Fruit character','Fruta'),t('Fresh','Fresca'),t('Ripe','Madura')],white?[t('Acidity','Acidez'),t('Gentle','Suave'),t('Bright','Viva')]:[t('Tannins','Taninos'),t('Soft','Suaves'),t('Firm','Firmes')]]
let result=''
if(!taste.includes(-1)){
let scores=Object.entries(profiles).filter(([g,v])=>v[0]===taste[0]).map(([g,v])=>[g,v.reduce((a,x,j)=>a+(x===taste[j]?1:0),0)]).sort((a,b)=>b[1]-a[1])
result='<h3>'+t('Grapes to explore','Uvas para explorar')+'</h3><p>'+t('These suggestions use typical styles. Climate and winemaking can change the result.','Estas sugerencias se basan en estilos típicos. El clima y la elaboración pueden cambiar el resultado.')+'</p>'+scores.slice(0,3).map(([g])=>'<p>'+btn(g,'world('+grapes.indexOf(g)+')',true)+' '+R.filter(r=>r.g.map(key).includes(g)).slice(0,3).map(r=>r.name).join(' · ')+'</p>').join('')
}
$('main').innerHTML='<h1>'+t('Find your wine','Busca tu vino')+'</h1><div class=paper>'+qs.slice(0,taste[0]<0?1:4).map(([q,a,b],i)=>'<p><small>'+q+'</small><br>'+[a,b].map((n,j)=>btn(n,'answer('+i+','+j+')',taste[i]===j)).join('')+'</p>').join('')+result+btn(t('Start over','Reiniciar'),'taste.fill(-1);quiz()')+'</div>'
}
function learn(){
 $('main').innerHTML='<h1>'+t('Wine academy','Aprende de vinos')+'</h1>'+[
 [t('One grape, three names','Una uva, tres nombres'),t('Follow Zinfandel from California to Puglia, where it is called Primitivo, and Dalmatia, where it is known as Tribidrag.','Sigue el Zinfandel desde California hasta Puglia, donde se llama Primitivo, y Dalmacia, donde se conoce como Tribidrag.'),'Zinfandel'],
 [t('Latitude and altitude','Latitud y altitud'),t('Compare Mendoza and Cahors. Both grow Malbec. In Mendoza, higher elevations can bring cool nights even after sunny days.','Compara Mendoza y Cahors. Ambas cultivan Malbec. En Mendoza, la altitud puede refrescar las noches incluso después de días soleados.'),'Malbec'],
 [t('Acidity and fruit','Acidez y fruta'),t('Compare Chardonnay from Los Carneros and Lodi. Notice how much your mouth waters. A fruity aroma alone does not tell you how sweet a wine is.','Compara Chardonnay de Los Carneros y Lodi. Observa cuánto salivas. El aroma frutal por sí solo no indica cuánto azúcar contiene el vino.'),'Chardonnay']
 ].map(([a,b,g],i)=>'<details '+(!i?'open':'')+'><summary>'+a+'</summary><p>'+b+'</p>'+btn(g,'world('+grapes.indexOf(g)+')',true)+'</details>').join('')
}
render()
