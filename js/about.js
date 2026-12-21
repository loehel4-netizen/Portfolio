"use strict";
/* About statement words */
var ne=[{t:`I’m`},{t:`Suisei,`,em:!0},{t:`a`},{t:`recent`},{t:`graduate`},{t:`designing`},{t:`in`},{t:`Figma`},{t:`and`},{t:`building`},{t:`with`},{t:`AI,`},{t:`with`},{t:`a`},{t:`focus`},{t:`on`},{t:`ideas`},{t:`that`},{t:`are`},{t:`useful,`},{t:`beautiful,`},{t:`and`},{t:`built`},{t:`to`},{t:`last.`}];
/* About section: "Right now I'm ..." phrases (edit freely, keep each under ~18 characters) */
var ABOUT_NOW=[`designing interfaces`,`building with AI`,`sketching ideas`,`chasing details`,`open to work`],ABOUT_HOLD=3200,ABOUT_OUT=700;
function AboutRotator(){let ref=(0,b.useRef)(null),[vis,setVis]=(0,b.useState)(!1),[seen,setSeen]=(0,b.useState)(!1),[i,setI]=(0,b.useState)(0),[ph,setPh]=(0,b.useState)(`in`);
(0,b.useEffect)(()=>{let el=ref.current;if(!el)return;let io=new IntersectionObserver(([en])=>{setVis(en.isIntersecting),en.isIntersecting&&setSeen(!0)},{threshold:.3});return io.observe(el),()=>io.disconnect()},[]);
(0,b.useEffect)(()=>{if(!vis||S())return;let t1=setTimeout(()=>setPh(`out`),ABOUT_HOLD),t2=setTimeout(()=>{setI(v=>(v+1)%ABOUT_NOW.length),setPh(`in`)},ABOUT_HOLD+ABOUT_OUT);return()=>{clearTimeout(t1),clearTimeout(t2)}},[vis,i]);
return(0,x.jsxs)(`div`,{className:`about-now ab-${ph}`+(vis?` is-vis`:``)+(seen?` is-seen`:``),ref:ref,children:[(0,x.jsxs)(`p`,{className:`eyebrow about-now-label`,children:[(0,x.jsx)(`i`,{}),`Right now I’m`]}),(0,x.jsx)(`p`,{className:`about-now-text`,"aria-live":`polite`,children:(0,x.jsx)(`span`,{className:`about-now-line`,"data-dir":i%2?`d`:`u`,children:(0,x.jsx)(ae,{text:ABOUT_NOW[i]})},i)}),(0,x.jsx)(`span`,{className:`about-now-dots`,"aria-hidden":`true`,children:ABOUT_NOW.map((t,k)=>(0,x.jsx)(`i`,{className:k===i?`is-on`:void 0},k))})]})}

/* About section: switchable text (tabs). Edit the three texts here. */
var ABOUT_TABS=[
[`About`,`I’m a recent graduate based in Hanoi. I design in Figma, then use AI tools to turn those designs into working products, so I can take an idea from sketch to something people can actually use. I’m looking for my first role where I can keep learning and ship real work with a great team.`],
[`Process`,`I start in Figma with wireframes and prototypes, then shape them into clean visual systems and responsive layouts built around clarity, rhythm, and people. From there I use AI tools to turn the design into a working product, so what I design is what people actually get to use.`],
[`Next`,`I’m looking for my first role, somewhere I can keep learning, ship real work, and grow alongside a great team. If that sounds like yours, say hello at suiseipomi@gmail.com. I reply within 24 hours.`]
];

/* About section: pinned horizontal scroll. Card text comes from ABOUT_TABS above; chips and labels are in ABOUT_META below. */
var ABOUT_META=[[`Who I am`,[`Hanoi`,`Figma`,`AI tools`]],[`How I work`,[`Wireframes`,`Prototypes`,`Visual systems`]],[`What’s next`,[`Open to work`,`Reply in 24h`]]];
function AboutHScroll(){
var h=b.createElement,wr=b.useRef(null),tr=b.useRef(null),bar=b.useRef(null),pct=b.useRef(null),sw=b.useRef(null),bs=b.useState(null),breaks=bs[0],setBreaks=bs[1];
b.useEffect(function(){
var stmt=sw.current;if(!stmt)return;
var calc=function(){
if(window.innerWidth<=800){setBreaks(function(o){return o&&!o.length?o:[]});return}
var ws=Array.prototype.slice.call(stmt.querySelectorAll('.sw')).map(function(e){return e.offsetWidth}),N=ws.length,n=6;
if(!N||ws.some(function(w){return !w}))return;
var fs=parseFloat(getComputedStyle(stmt).fontSize)||80,sp=fs*.22,pre=[0],i;
for(i=0;i<N;i++)pre.push(pre[i]+ws[i]);
var lw=function(a,z){return pre[z]-pre[a]+(z-a-1)*sp},ramp=[],rs=0;
for(i=0;i<n;i++){var f=.5+.5*i/(n-1);ramp.push(f);rs+=f}
var W=(pre[N]+(N-n)*sp)/rs,minStep=.04*W,best=null,bestCost=1e18,cuts=[];
var rec=function(start,line,prevW,cost,strict){
if(cost>=bestCost)return;
if(line===n-1){var w=lw(start,N);if(strict&&w-prevW<minStep)return;var c=cost+Math.pow(w-W*ramp[line],2);if(c<bestCost){bestCost=c;best=cuts.slice()}return}
for(var e=start+1;e<=N-(n-1-line);e++){var w2=lw(start,e);if(line>0&&strict&&w2-prevW<minStep)continue;cuts.push(e);rec(e,line+1,w2,cost+Math.pow(w2-W*ramp[line],2)+(/^(a|in|and|with|to|on)$/.test(ne[e-1].t)?.03*W*W:0),strict);cuts.pop()}};
rec(0,0,0,0,true);
if(!best){bestCost=1e18;rec(0,0,0,0,false)}
if(best)setBreaks(function(o){return o&&o.join()===best.join()?o:best})};
calc();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(calc);
window.addEventListener('resize',calc);
return function(){window.removeEventListener('resize',calc)}},[LANG]);
b.useEffect(function(){
var wrap=wr.current,track=tr.current,barEl=bar.current,pctEl=pct.current,stmt=sw.current;
if(!wrap||!track)return;
var reduce=S(),fine=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches,cards=Array.prototype.slice.call(track.querySelectorAll('.about-h-card')),nums=cards.map(function(el){return el.querySelector('.about-h-num')}),words=Array.prototype.slice.call(stmt?stmt.querySelectorAll('.sw'):[]),last=[],raf=0,dist=0,hold=0,reveal=0,undo=[];
var vw=window.innerWidth,vh=window.innerHeight,centers=[],cur=-1,lastT=0,lastP=-1,lastFill=-1,lastPct=-1,lastN=[];
var update=function(){
raf=0;
if(reduce)return;
var r=wrap.getBoundingClientRect();
if(r.bottom<-vh||r.top>vh*2){cur=-1;return}
var range=Math.max(1,r.height-vh-hold-reveal),tgt=C((-r.top-reveal)/range),now=performance.now(),dt=Math.min(64,now-(lastT||now));lastT=now;if(cur<0||Math.abs(tgt-cur)>.5)cur=tgt;else{cur+=(tgt-cur)*(1-Math.exp(-dt/85));if(Math.abs(tgt-cur)<.0004)cur=tgt}var p=cur;if(cur!==tgt)raf=requestAnimationFrame(update);
if(p!==lastP){lastP=p;
track.style.transform='translate3d('+(-dist*p).toFixed(1)+'px,0,0)';
if(barEl)barEl.style.transform='scaleX('+p.toFixed(4)+')';
var pc=Math.round(p*100);if(pctEl&&pc!==lastPct){lastPct=pc;pctEl.textContent=pc+'%'}
cards.forEach(function(el,k){if(k===0)return;var n=(centers[k]-dist*p-vw/2)/vw,off=Math.abs(n)>1.3&&Math.abs(lastN[k]||0)>1.3;lastN[k]=n;if(off)return;if(nums[k])nums[k].style.setProperty('--card-shift',n.toFixed(3));el.style.setProperty('--card-dist',Math.min(1,Math.abs(n)/1.1).toFixed(3))})}
var enter=C((vh-r.top)/vh),fill=Math.round(C(enter*.5+C(-r.top/reveal)*.5)*1000)/1000;
if(fill!==lastFill){lastFill=fill;words.forEach(function(el,k){var a=C(fill*(words.length+2)-k),o=Math.round((.14+.86*a)*40)/40;if(o!==last[k]){last[k]=o;el.style.setProperty('--p',String(o))}})}};
var measure=function(){
vw=window.innerWidth;vh=window.innerHeight;
dist=Math.max(0,track.scrollWidth-vw);
hold=vh*.15;reveal=vh*.8;
wrap.style.height=reduce?'auto':Math.round(vh+reveal+dist+hold)+'px';
var tl=track.getBoundingClientRect().left;
centers=cards.map(function(el){var q=el.getBoundingClientRect();return q.left+q.width/2-tl});
lastP=-1;lastFill=-1;lastPct=-1;lastN=[];
update()};
var onScroll=function(){if(!raf)raf=requestAnimationFrame(update)};
var onResize=function(){measure()};
measure();
window.addEventListener('scroll',onScroll,{passive:!0});
window.addEventListener('resize',onResize);
window.addEventListener('load',onResize);
var t1=setTimeout(measure,400),ro=null;
if(window.ResizeObserver){ro=new ResizeObserver(function(){requestAnimationFrame(measure)});ro.observe(track)}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(onResize);
if(fine&&!reduce)cards.forEach(function(card){
if(!card.hasAttribute('data-invert'))return;
var f=card.querySelector('.about-h-face');
var mv=function(ev){var r=card.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;f.style.setProperty('--ry',((x-.5)*8).toFixed(2)+'deg');f.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg');};
var lv=function(){f.style.setProperty('--rx','0deg');f.style.setProperty('--ry','0deg')};
card.addEventListener('pointermove',mv);card.addEventListener('pointerleave',lv);
undo.push(function(){card.removeEventListener('pointermove',mv);card.removeEventListener('pointerleave',lv)})});
return function(){cancelAnimationFrame(raf);clearTimeout(t1);ro&&ro.disconnect();undo.forEach(function(u){u()});window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);window.removeEventListener('load',onResize)}},[LANG]);
var tone=['a','b','c'],n=ABOUT_TABS.length;
var intro=h('div',{className:'about-h-card about-h-card--intro'+(breaks&&breaks.length?' is-lined':''),key:'intro'},
h('p',{className:'eyebrow'},LG().about),
h('p',{className:'statement','data-invert':'1',ref:sw},ne.map(function(e,i){return h(b.Fragment,{key:i},h('span',{className:e.em?'sw sw--em':'sw'},e.t),' ',breaks&&breaks.indexOf(i+1)>-1?h('br'):null)})));
var cards=ABOUT_TABS.map(function(t,k){
var m=ABOUT_META[k]||['',[]];
return h('div',{className:'about-h-card about-h-card--'+tone[k%tone.length],key:k,'data-invert':'1'},
h('div',{className:'about-h-face'},
h('div',{className:'about-h-top'},h('span',{className:'eyebrow'},m[0]),h('span',{className:'about-h-num','aria-hidden':'true'},'0'+(k+1))),
h('div',{className:'about-h-body'},h('h3',{className:'about-h-title'},t[0]),h('span',{className:'about-h-rule','aria-hidden':'true'}),h('p',{className:'about-h-text'},t[1]),
k===n-1?h('a',{className:'text-link',href:'mailto:suiseipomi@gmail.com'},h(oe,null,LG().more),' ',h(ie,null)):null),
h('div',{className:'about-h-foot'},
h('div',{className:'about-h-chips'},m[1].map(function(c,i){return h('span',{key:i,style:{'--k':i}},c)})))))});
return h('section',{className:'about-h'+(S()?' about-h--static':''),id:'about',ref:wr},
h('div',{className:'about-h-pin'},
h('div',{className:'about-h-track',ref:tr},[intro].concat(cards)),
h('div',{className:'about-h-bar','aria-hidden':'true'},h('span',{className:'eyebrow'},LG().keep),h('div',null,h('i',{ref:bar})),h('span',{className:'eyebrow',ref:pct},'0%'))))}

function AboutSwitch(){
var h=b.createElement,st=b.useState(0),idx=st[0],setIdx=st[1],sh=b.useState(ABOUT_TABS[0][1]),shown=sh[0],setShown=sh[1],bz=b.useState(!1),busy=bz[0],setBusy=bz[1];
var raf=b.useRef(0),cur=b.useRef(ABOUT_TABS[0][1]);
b.useEffect(function(){return function(){cancelAnimationFrame(raf.current)}},[]);
var go=function(k){
if(k===idx)return;
setIdx(k);
var to=ABOUT_TABS[k][1];
cancelAnimationFrame(raf.current);
if(S()){cur.current=to;setShown(to);setBusy(!1);return}
var from=cur.current,outMs=Math.min(320,from.length*2),inMs=Math.min(900,to.length*3),t0=performance.now();
setBusy(!0);
var tick=function(now){
var e=now-t0,t;
if(e<outMs)t=from.slice(0,Math.round(from.length*(1-e/outMs)));
else if(e<outMs+inMs)t=to.slice(0,Math.round(to.length*((e-outMs)/inMs)));
else{cur.current=to;setShown(to);setBusy(!1);return}
cur.current=t;setShown(t);raf.current=requestAnimationFrame(tick)};
raf.current=requestAnimationFrame(tick)};
var onKey=function(ev){
var d=ev.key===`ArrowRight`?1:ev.key===`ArrowLeft`?-1:0;
if(!d)return;
ev.preventDefault();
var k=(idx+d+ABOUT_TABS.length)%ABOUT_TABS.length;
go(k);
var btns=ev.currentTarget.querySelectorAll(`button`);
btns[k]&&btns[k].focus()};
return h(`div`,{className:`ab-switch`},
h(`div`,{className:`ab-tabs`,role:`tablist`,"aria-label":`About me`,onKeyDown:onKey},
ABOUT_TABS.map(function(t,k){return h(`button`,{key:k,type:`button`,role:`tab`,id:`ab-tab-`+k,className:`ab-tab`,"aria-selected":k===idx,"aria-controls":`ab-panel`,tabIndex:k===idx?0:-1,onClick:function(){go(k)}},t[0])})),
h(`div`,{className:`ab-stack`,role:`tabpanel`,id:`ab-panel`,"aria-labelledby":`ab-tab-`+idx},
ABOUT_TABS.map(function(t,k){return h(`p`,{key:k,className:`ab-ghost`,"aria-hidden":!0},t[1])}),
h(`p`,{className:`ab-sr`},ABOUT_TABS[idx][1]),
h(`p`,{className:`ab-live`,"aria-hidden":!0},shown,busy?h(`span`,{className:`ab-caret`}):null)))}
