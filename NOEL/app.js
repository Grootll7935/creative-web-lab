
'use strict';
const W=1600,H=900,pi=Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),ease=t=>clamp(t)**2*(3-2*clamp(t)),lerp=(a,b,f)=>a+(b-a)*f;
const ink='#22231e',red='#a0202c',snow='#faf8f1',textFace='"Helvetica Neue", Arial, sans-serif',serif='"Times New Roman", Times, serif'
function font(fs,b=400,fam=textFace,ital=false){c.font=(ital?'italic ':'')+b+' '+fs+'px '+fam}
function txt(s,x,y,fs=16,color=ink,b=400,fam=textFace,align='left',spacing=0,ital=false){
 font(fs,b,fam,ital);c.fillStyle=color;c.textBaseline='alphabetic';c.textAlign='left'
 let sw=c.measureText(s).width
 if(spacing)sw=Array.from(s).reduce((a,q)=>a+c.measureText(q).width+spacing,0)-spacing
 if(align=='center')x-=sw/2;else if(align=='right')x-=sw
 if(!spacing)c.fillText(s,x,y)
 else for(let q of s){c.fillText(q,x,y);x+=c.measureText(q).width+spacing}
 return sw
}
function path(s,stroke,width=1,fill=null){
 let p=new Path2D(s);c.lineJoin=c.lineCap='round'
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
}
function rect(x,y,w,h,r,fill,stroke=null,sz=1){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=sz;c.stroke()}}
function oval(x,y,rx,ry,fill,stroke,width=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}}
function glow(x,y,rx,ry,color){
 c.save();c.translate(x,y);c.scale(rx,ry);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function grad(x,y,xx,yy,arr){let g=c.createLinearGradient(x,y,xx,yy);arr.forEach(([u,v])=>g.addColorStop(u,v));return g}
function icon(name,x,y,s,col,wd=1.6){
 c.save();c.translate(x,y);c.scale(s/24,s/24)
 const paths={
 prev:'M21 12H3 M11 4L3 12L11 20',next:'M3 12H21 M13 4L21 12L13 20',
 reset:'M3 3V9H9 M3 9A9.2 9.2 0 1 1 3 16',check:'M4 12L10 18L21 6',plus:'M4 12H20 M12 4V20',
 moon:'M20.9 14A9.2 9.2 0 0 1 10 3A9.4 9.4 0 1 0 20.9 14Z',
 sun:'M12 1V4 M12 20V23 M1 12H4 M20 12H23 M4 4L6 6 M18 18L20 20 M4 20L6 18 M18 6L20 4 M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12',
 down:'M5 9L12 16L19 9',heart:'M12 21Q0 13 2 7Q5 0 12 6Q19 0 22 7Q24 13 12 21Z'}
 if(name==='flake'){for(let i=0;i<6;i++){path('M0 0V-11 M-3 -8L0 -5L3 -8',col,wd);c.rotate(pi/3)}}
 else{c.translate(-12,-12);path(paths[name],col,wd)}
 c.restore()
}
function mark(x,y,col){c.save();c.translate(x,y);for(let z=0;z<8;z++){c.rotate(pi/4);path('M0 -21 Q2 -10 3 -7 L0 -2 L-3 -7 Q-2 -10 0 -21Z',null,0,col)}c.restore()}
function cursor(x,y,s,a=1){
 c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha*=a
 c.shadowColor='#0005';c.shadowBlur=5;c.shadowOffsetY=3
 path('M0 0L0 34L9 25L16 41L23 38L16 22L29 22Z','#fff',2.2,'#13151b')
 c.restore()
}
function hs(k){return Math.sin(Math.PI*clamp(k))}
function shine(x,y,r,v=1){
 c.save();c.translate(x,y);c.globalAlpha*=clamp(v)
 glow(0,0,r*1.4,r*1.4,'#ffbf5574')
 c.scale(r,r)
 path('M0 -1 Q.025 -.082 .11 -.06 L.8 0 Q.052 .04 .043 .147 L0 1 Q-.023 .09 -.089 .05 L-.8 0 Q-.055 -.052 -.044 -.142 Z',null,1,'#fff6d4')
 c.restore()
}
const names=['Camellia','First light','Scarlet curl','Flowering stag','Lighthouse whale','Moon cabin','Balloon','North star','Blue planet','Love train','Air mail','Sailboat','Ember','Solstice','Snow blossom']
const shapes=['Snow globe','Glass bell','Retro TV'],cases=[[169,333],[492,320],[828,327]],preset=[[0,3,7,9],[1,5,6,10],[0,4,13,11]]
const inside=['M169 35A131 131 0 0 1 259 262 Q248 294 82 265 A131 131 0 0 1 169 35Z','M481 65 Q546 62 562 117 C579 162 578 222 613 297 Q525 321 373 299 C404 220 405 146 422 112 Q436 74 481 65Z','M732 112 C754 103 848 101 875 112 Q898 122 897 178 C898 225 894 247 868 252 Q810 260 743 253 C712 248 711 227 710 182 Q710 124 732 112Z']
const map=[[0,0,333,336],[337,0,315,336],[666,0,332,336]],params=[[169,166,134],[492,187,121],[803,181,95]]
const slots=[[[120,256,191],[211,261,111],[210,140,72],[164,276,55]],[[459,282,178],[541,286,87],[526,183,60],[490,301,52]],[[763,239,124],[843,241,78],[835,160,42],[798,252,41]]]
let spheres,sprites,c,tiles=[],night=1,activeNight=true,lowMotion=false,vesselIdx=2,motion=null,hover='',focusKey='',flurry=-5000
let sequence=[],shiftLight=null,targets={},drag=null,buttons={},active=new Set(),inFlight=new Map()
function rand(i){return Math.abs(Math.sin(i*140.25+91.3)*2688.17)%1}
function prepare(){tiles=[[122,11,267,489],[98,521,316,493],[87,1035,337,489],[563,33,409,446],[547,553,441,429],[568,1063,400,434],[1129,31,302,449],[1058,534,444,467],[1065,1082,430,396],[1585,30,413,451],[1571,592,441,352],[1577,1056,429,448],[2091,12,426,488],[2061,546,485,444],[2085,1034,438,491]].map(uv=>[sprites,...uv])}
function obj(i,x,y,h,r=0,sx=1,sy=1){
 let [s,u,v,w,k]=tiles[i],width=h*w/k;
 c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy)
 c.drawImage(s,u,v,w,k,-width/2,-h,width,h);c.restore()
}
const homeX=i=>103+i*97+Math.floor(i/3)*10
const group=k=>k>=12?2:Math.floor(k/3)
function measure(i){
 let [x,y,h]=slots[vesselIdx][group(i)],scale=[1,1,.80,.92,1,1,1,1,1,1,.88,1,.94,1,.92][i]
 return [x,y,h*Math.min(scale,1.27*tiles[i][4]/tiles[i][3])]
}
const sil=[
'M73 277 C45 248 30 208 31 166 A138 138 0 0 1 307 166 Q307 229 264 277 L264 314 Q263 328 165 324 Q77 324 71 316Z',
'M477 46 A21 21 0 1 1 511 36 Q532 41 551 28 Q569 17 572 49L571 54 552 55 605 101 574 95 579 137 575 134 C587 186 592 221 620 293 L624 312 Q556 331 359 314 L363 296 C399 211 396 118 419 96 Q430 68 478 56Z M482 36 Q495 28 508 34 A14 14 0 1 0 482 36Z',
'M677 120Q680 76 713 74L816 71Q829 55 845 71L890 71L897 67 903 69 921 62 934 63 949 68 958 73Q979 77 979 132L977 244Q975 285 939 290L945 319L931 321L914 292L733 292L718 321L708 321L716 290Q677 289 677 248Z']
function sceneCard(i,x,y,s){
 let [u,v,w,h]=map[i],cx=cases[i][0]
 c.save();c.translate(x-cx*s,y);c.scale(s,s)
 if(night<1){
  c.save();c.globalAlpha*=1-night;c.globalCompositeOperation='multiply'
  c.drawImage(spheres,u*2.164,0,w*2.164,727,u,0,w,336);c.restore()
 }
 if(night>0){
  c.save();c.globalAlpha*=night
  glow(cx,319,i===2?168:147,18,'#ffb86768')
  glow(cx,319,139,9,'#050d1adf')
  c.save();c.clip(new Path2D(sil[i]),'evenodd')
  c.drawImage(spheres,u*2.164,0,w*2.164,727,u,0,w,336)
  if(i<2){
   c.globalCompositeOperation='multiply'
   c.fillStyle=grad(0,0,0,320,[[0,'#b4c6e2'],[.29,'#8095ae'],[.55,'#6b7f9c'],[.82,'#fcf0df'],[1,'#ffdcac']])
   c.fillRect(u,0,w,336)
   if(s<1){c.globalCompositeOperation='source-over';c.fillStyle='#243f60b0';c.fill(new Path2D(inside[i]))}
  }
  c.restore()
  if(i===2){
   for(let [a,b] of [[788,13],[872,11]]){
    path('M828 65L'+a+' '+b,'#c08b3e',3.2);path('M828 65L'+a+' '+b,'#fff2bf',1)
    oval(a,b,4,4,'#e0a45b');oval(a-1,b-1,1.6,1.6,'#ffefd1')
   }
  }else path(sil[i],'#fff6d2ad',.82)
  c.restore()
 }
 c.restore()
}
function tone(a,b){
 const rgb=n=>[n>>16,n>>8&255,n&255]
 let x=rgb(a),y=rgb(b)
 return 'rgb('+x.map((v,i)=>Math.round(lerp(v,y[i],night))).join(',')+')'
}
let evening
function skyPaint(t){
 if(!night)return
 if(!evening){
  const orig=c
  evening=document.createElement('canvas');evening.width=1920;evening.height=1080
  c=evening.getContext('2d');c.scale(1.2,1.2)
  c.fillStyle=grad(0,0,0,900,[[0,'#03091b'],[.28,'#0a1b39'],[.62,'#193c5d'],[.76,'#142b46'],[1,'#050b18']]);c.fillRect(0,0,W,H)
  glow(794,400,732,481,'#417bb086')
  glow(700,606,601,156,'#ffb16354')
  glow(200,270,409,416,'#060819b5');glow(1547,293,528,639,'#060b1bae')
  for(let k=0;k<2;k++){
   c.fillStyle=k?'#08152b':'#112745'
   c.beginPath();c.moveTo(0,690)
   for(let a=0;a<=1600;a+=5){
    let y=530+k*66+Math.sin(.008*a+.4+k)*22+Math.sin(.033*a+1.4)*5+100*Math.sin(pi*a/1600)
    c.lineTo(a,y)
   }
   c.lineTo(1600,690);c.closePath();c.fill()
   for(let j=0;j<170;j++){
    let a=rand(521+j+k*27)*1600,y=531+k*66+Math.sin(.008*a+.4+k)*22+Math.sin(.033*a+1.4)*5+100*Math.sin(pi*a/1600)
    let h=(.25+rand(j+51))*(k?72:31)*(.36+Math.pow(Math.abs(800-a)/800,2))
    c.beginPath()
    for(let l=0;l<4;l++){
     c.moveTo(a,y-h+l*h*.19);c.lineTo(a-h*(.075+l*.035),y-h*.6+l*h*.22);c.lineTo(a+h*(.075+l*.035),y-h*.6+l*h*.22);c.closePath()
    }
    c.fill()
   }
  }
  for(let j=0;j<66;j++){
   let x=rand(j+20)*1650,y=592+rand(j+350)*87
   if(x>560&&x<1040)continue
   let r=1+rand(j+97)**3*8
   glow(x,y,r*2.3,r*2.3,'#ff9e365f');oval(x,y,r*.47,r*.47,'#ffd4969e')
  }
  c.fillStyle=grad(0,588,0,900,[[0,'#050a1400'],[.31,'#080f20'],[.6,'#0e192b'],[1,'#060c1b']]);c.fillRect(0,588,1600,312)
  glow(804,598,389,55,'#ffbe6d65')
  for(let i=0;i<195;i++){
   let x=rand(i+8)*1600,y=rand(i+130)*525
   if(y<92||x>1150&&y>155||x<515&&y>208)continue
   oval(x,y,.44+rand(i+31),.44+rand(i+31),'#fffaff94')
  }
  glow(298,156,100,100,'#ffe89a2b')
  path('M311 124 A32 32 0 1 0 330 169 A29 29 0 0 1 311 124',null,1,'#ffdfa1')
  c=orig
 }
 c.save();c.globalAlpha*=night;c.drawImage(evening,0,0,1600,900)
 for(let j=0;j<113;j++){
  let a=rand(j+191)*1600+14*Math.sin(t*.91+j),b=(rand(j+218)*723+723+t*(21+rand(j+171)*48))%723-52
  let r=.73+rand(j+93)**4*3.6
  c.globalAlpha=night*(b>580?.22:a>1120||a<540&&b>202?.29:.66)
  if(r>2.6)glow(a,b,r*1.44,r*1.44,'#e8f5ffec');else oval(a,b,r,r,'#e4f5ff')
 }
 c.globalAlpha=night
 for(let [i,[x,y,r]] of [[0,[213,189,9]],[1,[438,239,15]],[2,[346,113,6]],[3,[1098,262,9]],[4,[524,383,9]],[5,[1139,453,13]]])shine(x,y,r,.66+.32*Math.sin(t*2+i*3))
 c.restore()
}

function field(t,i){
 let [x,y,r]=params[i]
 c.save();c.clip(new Path2D(inside[i]))
 let lt=night
 if(i===2&&lt<1){
  c.fillStyle='#071322b0';c.fillRect(705,100,196,162)
  glow(x,y,r,2+6*lt,'#fffcdfec')
  if(lt>0)rect(x-r,y-81*lt,2*r,162*lt,2,null)
  else rect(0,0,1,1,0,null)
  c.clip()
 }else c.globalAlpha*=lt
 let g=grad(0,y-r,0,y+r,[[0,'#071733'],[.4,'#0c304b'],[.68,'#276383'],[.88,'#f6cea1'],[1,'#ffe9d5']])
 c.fillStyle=g;c.fillRect(x-150,y-160,300,330)
 glow(x-r*.5,y+r*.21,r*1.3,r*1.2,'#30ccbf5e');glow(x+r*.54,y+.39*r,.94*r,.87*r,'#ff99614f')
 for(let j=0;j<48;j++){
  let a=x+r*(rand(j+11)*2-1),b=y+r*(rand(j+71)*1.6-1)
  if(j%7===0)shine(a,b,2+rand(j+43)*4,.69+.28*Math.sin(t*2+j))
  else oval(a,b,.48,.48,'#fbf5d7aa')
 }
 let base=slots[i][0][1]
 for(let j=0;j<3;j++){
  c.beginPath();c.moveTo(x-146,base+55)
  for(let l=-146;l<=150;l+=3){
   let a=x+l,b=base-19+j*11+Math.sin(l*.036+2*j)*6+Math.cos(l*.062+j*2)*2
   c.lineTo(a,b)
  }
  c.lineTo(x+150,base+55);c.closePath();c.fillStyle=['#8eafc9','#ccdeec','#fff9ec'][j];c.fill()
 }
 c.restore()
}
function seat(k,t){
 let [x,y,h]=measure(k),s=group(k),i=vesselIdx
 if(s===2&&k<12){y+=2.8*Math.sin(1.5*t);x+=Math.sin(1.3*t)*1.6}
 if(s===3){x+=6*Math.sin(t*1.2);if(k===10)y-=6}
 return [x,y,h]
}
function showItem(k,t){
 let [x,y,h]=seat(k,t),j=group(k),flight=inFlight.get(k)
 let p=flight?(t*1000-flight.at-flight.duration)/1000:1
 if(p<0)return
 let squash=p<.47?.067*Math.sin(p*24)*Math.exp(-p*7):0
 if(k>=12){
  const pivot=[37,72,100][vesselIdx],len=y-pivot-h
  
  const theta=.058*Math.sin(t*2.95)+.31*Math.exp(-Math.max(0,p)*3)*Math.sin(p*8)
  c.save();c.translate(x,pivot);c.rotate(theta)
  path('M0 0V'+(len+3),'#ffdda7',.93)
  glow(0,len+h*.5,h*.81,h*.72,'#ffd07b61')
  obj(k,0,len+h,h)
  shine(-h*.27,len+.26*h,5,.45+.41*Math.sin(t*3))
  c.restore();return
 }
 if(j!==2)glow(x,y,h*.45,4.3,'#3210137a')
 c.save()
 if(night)glow(x,y-h*.44,h*.82,h*.8,'#ffcc664f')
 obj(k,x,y,h,0,1+squash,1-squash)
 if(night){
  c.globalCompositeOperation='screen'
  let u=clamp(p*1.7)
  for(let n=0;n<(j?3:7);n++){
   let l=n/(j?3:7),b=x+Math.sin(15*l)*h*(j?.20:.19)*(1-l)
   if(l>u)continue
   let strength=.5+.5*Math.sin(t*3+n*2)
   glow(b,y-h*(.12+.84*l),h*.132,h*.123,'#ff9b337a')
   shine(b,y-h*(.12+.84*l),h*(.018+.036*strength),.48+.46*strength)
  }
 }
 c.restore()
}
function display(i,t){
 let [x,y,r]=params[i]
 field(t,i)
 c.save();c.clip(new Path2D(inside[i]))
 if(i===2){rect(x-r,y-81*night,190,Math.max(.01,162*night),2,null);c.clip()}
 for(let j of [2,0,1,3])for(let k of active)if(group(k)===j)showItem(k,t)
 const diff=(t*1000-flurry)/1000
 if(night||(diff>0&&diff<2&&i!==2)){
  for(let j=0;j<97;j++){
   let a=x-r+rand(j+16)*2*r+5*Math.sin(j*1.5+t*1.8),b=y-r+(r*4+rand(j+23)*r*2+t*(14+rand(j+31)*38))%(2*r),rr=.34+1.11*rand(j+41)**2
   oval(a,b,rr,rr,j%4?'#fffef7ba':'#ffe4a9dc')
  }
 }
 if(i===2){
  for(let j=0;j<77;j++){c.fillStyle='#ffffff0a';c.fillRect(707,104+j*2,190,.46)}
  path('M716 153 Q723 107 763 112 Q727 183 720 194Z',null,1,'#ffffff1a')
 }else{
  path(i?'M414 194 Q423 85 468 81 Q445 95 434 173Z':'M53 132 Q69 79 117 51 Q78 97 76 141Z',null,1,'#ffffff40')
 }
 c.restore()
 if(i===2){oval(934,133,11,11,null,'#874a2655',.6);c.save();c.translate(934,133);c.rotate(-1+night*1.9);path('M0 -12V-7','#613307',1.5);c.restore()}
}
function control(id,x,y,w,h){targets[id]=[x,y,w,h];return hover===id||focusKey===id}
const start=31,unit=1.79
function caseAt(t,x,y,s){
 let i=vesselIdx
 c.save();c.translate(x-cases[i][0]*s,y);c.scale(s,s)
 sceneCard(i,cases[i][0],0,1)
 display(i,t)
 c.restore()
}
function stopAutoPlay(){sequence=[]}
function lighting(on,t){activeNight=on;shiftLight=lowMotion?null:{at:t,to:+on,from:night};if(lowMotion)night=+on;flurry=t}
function toggleItem(k,t,origin){
 if(active.has(k)&&!origin){active.delete(k);inFlight.delete(k);return}
 for(let a of active)if(group(k)===group(a)){active.delete(a);inFlight.delete(a)}
 active.add(k)
 if(!lowMotion)inFlight.set(k,{at:t,duration:origin?442:735,x:origin?origin.x:homeX(k),y:origin?origin.y:780})
 if(!activeNight)lighting(true,t)
 flurry=t+500
}
function runAutoReel(t){
 active=new Set(preset[vesselIdx]);inFlight.clear();motion=null
 if(lowMotion){lighting(true,t);return}
 night=0;lighting(true,t);const chosen=preset[vesselIdx][vesselIdx===2?2:0];active.delete(chosen);toggleItem(chosen,t)
}
function action(id,t,origin){
 stopAutoPlay()
 if(id==='reset'){active.clear();inFlight.clear();motion=null}
 if(id==='night'||id==='globe')lighting(!activeNight,t)
 if(id==='play')runAutoReel(t)
 if(id.startsWith('pick'))toggleItem(+id.slice(4),t,origin)
 if(id==='prev'||id==='next'||id.startsWith('shape')){
  let next=id.startsWith('shape')?+id.slice(5):(vesselIdx+(id==='next'?1:2))%3
  if(next!==vesselIdx){
   motion=lowMotion?null:{at:t,dir:(next-vesselIdx+3)%3===1?1:-1}
   vesselIdx=next;inFlight.clear();flurry=t
  }
 }
}
function update(t){
 if(motion&&t>motion.at+500)motion=null
 if(shiftLight){let u=clamp((t-shiftLight.at)/576);night=lerp(shiftLight.from,shiftLight.to,ease(u));if(u===1)shiftLight=null}
 for(let [k,v] of inFlight)if(t>v.at+v.duration+530)inFlight.delete(k)
}
function fly(t){
 for(let [k,f] of inFlight){
  let u=clamp((t*1000-f.at)/f.duration)
  if(u>=1)continue
  let [x,y,h]=seat(k,t);x=(x-cases[vesselIdx][0])*unit+800;y=y*unit+start
  let v=ease(u),xx=lerp(f.x,x+.01,v),yy=lerp(f.y,y-h*unit/2,u)-Math.sin(Math.PI*u)*Math.min(231,94+Math.abs(f.x-x)*.25)
  let size=lerp(100,h*unit,v)+35*hs(u)
  c.save();c.translate(xx,yy);c.rotate((x-f.x)*.00041*hs(u));glow(0,0,size*.81,size*.81,'#faba516a');obj(k,0,size*.5,size);c.restore()
 }
 if(drag&&drag.k>=0&&drag.moved)obj(drag.k,drag.x,drag.y+64,128,-.04)
}
function paint(ms){
 let t=ms/1000,red=tone(0xa0202c,0xffdc99),ink=tone(0x22231e,0xfffbf0),muted=tone(0x6b6056,0xd2dcec),line=night>.5?'#efddb941':'#30251825'
 c.save()
 c.fillStyle=grad(0,0,0,900,[[0,'#faf8f3'],[.73,'#f4f0e8'],[1,'#fffdf8']]);c.fillRect(0,0,1600,900)
 glow(800,321,694,430,'#fffffffa')
 skyPaint(t)
 mark(73,61,red);txt('NOËL',110,75,39,red,500,serif,'left',3)
 for(let [i,key,s] of [[0,'night',activeNight?'Night':'Day'],[1,'play','Replay'],[2,'reset','Clear']]){
  let x=[1187,1335,1462][i],col=control(key,x-21,33,117,53)?red:ink
  if(i===0){
    rect(x-21,35,119,48,24,night>.5?'#13223e':'#fffaf4',hotColor(),1.3)
    function hotColor(){return hover==='night'?red:night>.5?'#ffdda6ad':'#b59975a0'}
    col=red
  }
  if(i!==1)icon(i?'reset':activeNight?'moon':'sun',x,59,21,col)
  else path('M1329 50L1343 59L1329 68Z',col,1.8)
  txt(s,x+21,65,18,col,500)
 }
 let drift=motion?1-ease((ms-motion.at)/500):0
 c.save();c.globalAlpha=1-.63*drift
 caseAt(t,800+drift*(motion?.dir||1)*131,start+drift*29,unit-.09*drift)
 c.restore()
 control('globe',536,118,528,480)
 const calligraphy='"Snell Roundhand","Apple Chancery","URW Chancery L","Times New Roman",serif'
 function cursive(s,x,y,w){
  c.save();font(120,500,calligraphy);let z=w/c.measureText(s).width;c.translate(x,y);c.scale(z,z);let gold=grad(0,-111,0,24,[[0,tone(0xa0202c,0xffcb78)],[.44,tone(0xa0202c,0xfff6d3)],[1,tone(0xa0202c,0xffbc69)]])
  if(night){c.shadowColor='#fdb94444';c.shadowBlur=12*night}
  txt(s,0,0,120,gold,500,calligraphy,'center');c.restore()
 }
 cursive('Merry',281,306,244);cursive('Christmas',275,411,418)
 txt('S T A I N E D   G L A S S',278,485,15,tone(0x886d50,0xe6d2b4),500,textFace,'center',1.7)
 for(let i=0;i<3;i++){
  let y=212+i*140,x=1269,hot=control('shape'+i,x-60,y-60,308,116),on=vesselIdx===i
  sceneCard(i,x,y-50-(hot?4:0),.30)
  txt(shapes[i],x+79,y+8,23,on||hot?red:muted,on?600:400,textFace)
  if(on)oval(x+238,y,4.8,4.8,red)
  if(i<2)path('M1210 '+(y+70)+'h308',line,1)
 }
 for(let j=0;j<2;j++){
  let x=687+226*j,key=j?'next':'prev',hot=control(key,x-32,613,64,54)
  icon(key,x,639,hot?26:23,hot?red:ink)
 }
 txt('0'+(vesselIdx+1)+'    /    03',800,646,18,ink,500,textFace,'center',1.3)
 path('M57 682H1543',line,1)
 for(let i=0;i<15;i++){
  let x=homeX(i),hot=control('pick'+i,x-48,690,96,158),on=active.has(i)
  let h=Math.min(103,81*tiles[i][4]/tiles[i][3]),y=810-(hot?9:0)
  if(i%3===0&&i)path('M'+(x-53.5)+' 718v94',line,1)
  glow(x,811,50,6,'#4b2f181e')
  if(night){c.save();c.globalAlpha=night;glow(x,775,69,76,'#ffdea022');c.restore()}
  if(!(drag?.moved&&drag.k===i))obj(i,x,y,h,0,hot?1.07:1,hot?1.07:1)
  if(on)oval(x,830,4,4,red)
 }
 for(let j=0;j<5;j++)txt(['TREES','STORIES','SKY','VOYAGES','CHARMS'][j],homeX(j*3+1),871,15,muted,500,textFace,'center',3.4)
 fly(t)
 c.restore()
}

const get=id=>document.getElementById(id),stage=get('stage'),view=get('view')
const labels={prev:'Previous setting',next:'Next setting',night:'Switch between day and night',play:'Replay the animation',reset:'Clear the scene',globe:'Switch the lights or swipe to change glass'}
let job=0,prevBg=''
lowMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
function queue(){if(!job&&c)job=requestAnimationFrame(render)}
function render(ms){
 job=0;update(ms);paint(ms)
 let col='rgb('+[249,248,244].map((n,i)=>Math.round(lerp(n,[4,10,24][i],night))).join(',')+')'
 if(col!==prevBg){document.body.style.backgroundColor=col;prevBg=col}
 sync()
 if(shiftLight||motion||inFlight.size||(!lowMotion&&(ms-flurry<2320||night||vesselIdx!==2)))queue()
}
function choose(id,origin){
 action(id,performance.now(),origin)
 if(id.startsWith('pick')){
   let k=+id.slice(4)
   get('status').textContent=names[k]+(active.has(k)?' added':' removed')
 }else get('status').textContent=shapes[vesselIdx]+', '+active.size+' miniatures'
 queue()
}
function point(e){
 let r=view.getBoundingClientRect()
 return {x:(e.clientX-r.left)*1600/r.width,y:(e.clientY-r.top)*900/r.height}
}
function begin(e,id,b){
 if(drag||!e.isPrimary||e.button!==0)return
 e.preventDefault()
 const k=id==='globe'?-1:+id.slice(4)
 const {x,y}=point(e)
 drag={k,id,x,y,sx:x,sy:y,moved:false,pid:e.pointerId}
 b.setPointerCapture(e.pointerId);stage.classList.add('dragging')
}
function move(e){
 if(!drag||e.pointerId!==drag.pid)return
 let p=point(e)
 if(!drag.moved&&Math.hypot(p.x-drag.sx,p.y-drag.sy)>13){
  drag.moved=true;stopAutoPlay()
 }
 if(drag.moved){drag.x=Math.min(1550,Math.max(50,p.x));drag.y=Math.min(840,Math.max(58,p.y));queue()}
}
function finish(e){
 if(!drag||e.pointerId!==drag.pid)return
 const d=drag;drag=null;stage.classList.remove('dragging');hover=''
 queue()
 if(e.type!=='pointerup')return
 const {x,y}=point(e),dx=x-d.sx,dy=y-d.sy
 if(!d.moved&&Math.hypot(dx,dy)<18){choose(d.id);return}
 if(d.k===-1){
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))choose(dx<0?'next':'prev')
   else if(!lowMotion){flurry=performance.now()}
 }else if(dy<-52||y<695){
   choose(d.id,{x:Math.max(48,Math.min(1552,x)),y:Math.max(62,Math.min(729,y))})
 }
}
function sync(){
 for(const [id,box] of Object.entries(targets)){
  let b=buttons[id]
  const pick=id.startsWith('pick'),key=pick?+id.slice(4):-1
  if(!b){
   b=document.createElement('button');b.type='button';b.dataset.id=id;buttons[id]=b
   let [x,y,w,h]=box;b.style.cssText='left:'+x/16+'%;top:'+y/9+'%;width:'+w/16+'%;height:'+h/9+'%'
   b.setAttribute('aria-label',labels[id]||(pick?names[key]:shapes[+id.slice(5)]))
   b.onpointerenter=e=>{if(e.pointerType!=='touch'&&!drag){hover=id;queue()}}
   b.onpointerleave=()=>{if(hover===id)hover='';queue()}
   b.onfocus=()=>{focusKey=b.matches(':focus-visible')?id:'';queue()}
   b.onblur=()=>{focusKey='';queue()}
   if(id==='globe'||pick){
    b.onpointerdown=e=>begin(e,id,b);b.onpointermove=move
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=finish
    b.onclick=e=>{if(e.detail===0)choose(id)}
   }else b.onclick=()=>choose(id)
   get('controls').append(b)
  }
  let state=pick?active.has(key):id==='night'?activeNight:id.startsWith('shape')?vesselIdx===+id.slice(5):null
  if(state!==null&&state!==b.checkedState){b.setAttribute('aria-pressed',String(state));b.checkedState=state}
 }
}
window.addEventListener('keydown',e=>{
 if(drag||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!c)return
 let id={ArrowRight:'next',ArrowLeft:'prev',r:'play',R:'play',n:'night',N:'night',Escape:'reset'}[e.key]
 if(/^[1-9]$/.test(e.key))id='pick'+(Number(e.key)-1)
 if(id){e.preventDefault();choose(id)}
})
window.addEventListener('blur',()=>{drag=null;hover='';stage.classList.remove('dragging');queue()})
async function init(){
 spheres=get('glassPic');sprites=get('itemPic')
 await Promise.all([spheres.decode(),sprites.decode()]);prepare()
 c=view.getContext('2d',{alpha:false});c.scale(1.2,1.2);c.imageSmoothingQuality='high'
 get('loading').hidden=true;vesselIdx=0;active=new Set([1,3,7,9]);queue()
}
init().catch(e=>{get('loading').textContent='Open in a modern browser';console.error(e)})

