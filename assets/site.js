(()=>{const R=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* menu */
const n=$('#nav'),t=n.querySelector('.nav-toggle'),m=o=>{n.classList.toggle('open',o);t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close the menu':'Open the menu');document.body.style.overflow=o?'hidden':''};
t.onclick=()=>m(!n.classList.contains('open'));n.querySelector('.nav-links').addEventListener('click',e=>e.target.closest('a')&&m(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){m(false);t.focus()}});matchMedia('(min-width:769px)').addEventListener('change',()=>m(false));
/* phone bar: in after the opening starts, out while the form is on screen */
const bar=$('.bar'),con=$('#contact');if(bar&&con){let near=false;const f=()=>{const on=scrollY>60&&!near;bar.classList.toggle('on',on);R.classList.toggle('barred',on)};new IntersectionObserver(e=>{near=e[0].isIntersecting;f()},{rootMargin:'0px 0px -18% 0px'}).observe(con);addEventListener('scroll',f,{passive:true});f()}
/* the list */
const pick=$('#picker'),job=$('#job');let auto='';
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const line=s=>{if(!job)return;const v=job.value;if(auto&&v.startsWith(auto))job.value=s+v.slice(auto.length);else job.value=v.trim()?(s?s+'\n':'')+v:s;auto=s;if(!s)job.value=job.value.replace(/^\n/,'')};
if(pick){const V=$('.verdict'),N=$('.note'),v0=V.textContent,n0=N.textContent;
pick.addEventListener('change',()=>{const c=$$('#picker input:checked'),y=c.filter(i=>!('no'in i.dataset)).map(i=>i.value),x=c.filter(i=>'no'in i.dataset).map(i=>i.value);
 V.textContent=!c.length?v0:!x.length?'Yes, that’s us.':y.length?'Part of it is ours.':'Not us. Ask us who.';
 const s=(y.length?'I need '+list(y)+'.':'')+(x.length?(y.length?' ':'')+'I '+(y.length?'also ':'')+'need someone for '+list(x)+'. Who do you recommend?':'');
 N.textContent=!c.length?n0:'Your message starts: “'+s+'”';line(s)});}
const from={kitchen:'I need a kitchen remodel.',bathroom:'I need bathroom work.',deck:'I need deck or trim work.',repairs:'I have a list of repairs.'}[new URLSearchParams(location.search).get('job')];if(from)line(from);
const form=$('#msg');if(form)form.addEventListener('submit',e=>{e.preventDefault();form.querySelector('.sent').textContent='This is a preview, so the form is not connected yet. Call (509) 630-3192.'});
/* the joint */
if(!R.classList.contains('cine')||!$('.scene'))return;
if(!window.gsap||!window.ScrollTrigger){R.classList.remove('cine');return}
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const mm=gsap.matchMedia(),w=k=>()=>innerWidth*k,h=k=>()=>innerHeight*k;
const make=()=>gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#top',start:'top top',end:'bottom bottom',scrub:.4,invalidateOnRefresh:true}});
const home=tl=>tl.set('.whole',{visibility:'visible'},1).fromTo('.creed',{autoAlpha:0,y:26},{autoAlpha:1,y:0,duration:.22,ease:'power2.out'},1.08).to({},{duration:.42},1.3);
mm.add('(min-width:769px)',()=>{const tl=make(),H=$('h1'),shut=()=>Math.max(0,(H.clientWidth-$('h1 .a').offsetWidth-$('h1 .b').offsetWidth-parseFloat(getComputedStyle(H).fontSize)*.27)/2);
 tl.fromTo('.hl',{x:w(-.09),y:h(-.07),rotation:-1.6},{x:w(-.085),y:0,rotation:0,duration:.5,ease:'power2.inOut'},0)
 .fromTo('.hr',{x:w(.09),y:h(.08),rotation:1.3},{x:w(.085),y:0,rotation:0,duration:.5,ease:'power2.inOut'},0)
 .to('.hl',{x:0,duration:.5,ease:'power1.in'},.5).to('.hr',{x:0,duration:.5,ease:'power1.in'},.5)
 .fromTo('.hl .ply',{x:11,y:11},{x:0,y:0,duration:.4},.6).fromTo('.hr .ply',{x:-11,y:11},{x:0,y:0,duration:.4},.6)
 .fromTo('h1 .a',{x:0},{x:shut,duration:.5,ease:'power1.in'},.5).fromTo('h1 .b',{x:0},{x:()=>-shut(),duration:.5,ease:'power1.in'},.5);
 home(tl)});
mm.add('(max-width:768px)',()=>{const tl=make(),W=()=>$('.hl').offsetWidth,L=()=>$('.hl').offsetLeft;
 const S=1.25,a=()=>innerWidth*.29-L()-.235*W()*S,b=()=>innerWidth*.71-L()-.71*W()*S;
 tl.fromTo('.hl',{x:a,y:0,scale:S,transformOrigin:'0 0'},{x:w(-.09),y:0,scale:1,duration:.55,ease:'power2.inOut'},0)
 .fromTo('.hr',{x:b,y:h(.31),scale:S,transformOrigin:'0 0'},{x:w(.09),y:0,scale:1,duration:.55,ease:'power2.inOut'},0)
 .to('.hl',{x:0,duration:.45,ease:'power1.in'},.55).to('.hr',{x:0,duration:.45,ease:'power1.in'},.55)
 .fromTo('.hl .ply',{x:7,y:8},{x:0,y:0,duration:.35},.65).fromTo('.hr .ply',{x:-7,y:8},{x:0,y:0,duration:.35},.65);
 home(tl)});
document.fonts.ready.then(()=>ScrollTrigger.refresh());
})();
