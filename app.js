'use strict';
const $=s=>document.querySelector(s),host=$('#controls'),art=$('#artwork');
const descriptions=['','TASTEON. TASTE. ENCODE. TRANSFORM. A Healthier Tomorrow.','Create Your Account. Start a new taste experience.','Unlock Your Taste. Take out the chip and place it in your mouth.','Molecular Cube. Four Natural Energies. A Lighter Tomorrow. T-M01, T-V02, T-S03, T-B04.','Scan Product. Scan the QR code on the product to continue.','Customize Your Taste. T-M01. Meat Type. Cooking Style. Taste Intensity.','Customize Your Taste. T-M01. Flavor Settings. Overall Taste Profile.','Connect the Device. Activate your taste experience.','Generating Your Taste. Crafting the flavor experience just for you.','Connection Successful. Your device is now linked. Taste is ready to be activated.','Customize Your Taste. T-S03. Soup Flavor. Serving Style. Taste Intensity.','Customize Your Taste. T-S03. Flavor Settings. Overall Taste Profile.','Connection Successful. Your device is now linked. Taste is ready to be activated.',"Today's Intake Analysis. Balanced Nutrition. A Lighter You. Nutrient Balance 76% of daily goal. Protein 32%, Fiber 26%, Vitamins 22%, Minerals 20%.",'Your Nutrition Map. Targeted Supplementation. A Healthier You. Vitamin D Optimal. Omega-3 Optimal. Fiber Low. Consider increasing Fiber intake.','User_2046. Edit Profile. Personal Information. Taste Profile. My Data. Reminders. Settings. Help & Support.'];
let variant=null;
let page=1,product='meat',timers=[],historyPages=[],noticeTimer;
const defaults={meat:[70,30,55,20,10,5],soup:[85,15,35,10,5,15]};
const state={meat:{type:0,style:0,intensity:70,flavors:[...defaults.meat]},soup:{type:0,style:0,intensity:70,flavors:[...defaults.soup]}};
const types={meat:['BEEF','PORK','CHICKEN','LAMB'],soup:['MUSHROOM','CARROT','CORN','TOMATO']},styles={meat:['BRAISED','ROASTED','PAN-SEARED','STEWED'],soup:['CLASSIC','CREAMY','CLEAR','WITH BITS']};
function rect(el,x,y,w,h){Object.assign(el.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});return el}
function layer(cls,x,y,w,h){const e=document.createElement('div');e.className=cls;rect(e,x,y,w,h);host.append(e);return e}
function button(label,x,y,w,h,fn){const e=document.createElement('button');e.className='hotspot';e.type='button';e.setAttribute('aria-label',label);rect(e,x,y,w,h);e.onclick=fn;host.append(e);return e}
function message(s){$('#notice').textContent=s;$('#notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').hidden=true,4200)}
function missing(){message('原图未提供此入口的后续页面，已保留原有内容。')}
function later(fn,ms){timers.push(setTimeout(fn,ms))}
function navigate(n,{replace=false,auto=true}={}){if(!Number.isInteger(n)||n<1||n>16)throw Error('Invalid page');if(!replace&&n!==page)historyPages.push(page);timers.forEach(clearTimeout);timers=[];page=n;art.src=`P${n}.png`;art.alt=descriptions[n];host.replaceChildren();host.setAttribute('aria-label',descriptions[n]);document.title='TASTEON';$('#app').dataset.page=n;window.scrollTo({top:0,behavior:'instant'});cropDevice(n);render(auto);if(variant)renderVariant()}
function back(){navigate(historyPages.pop()||4,{replace:true,auto:false})}
function nav(y=89){button('Product',12,y,23,7,()=>navigate(4));button('Data',39,y,23,7,()=>navigate(14));button('Profile',66,y,23,7,()=>navigate(16))}
function addRange(label,value,x,y,w,h,outRect,onchange,accent){const r=document.createElement('input');r.type='range';r.className='range';r.min=0;r.max=100;r.step=1;r.value=value;r.setAttribute('aria-label',label);r.setAttribute('aria-valuetext',value+'%');rect(r,x,y,w,h);host.append(r);let out,cover;function update(){if(!cover){cover=layer('range-cover',x-1.2,y-0.5,w+2.4,h+1);host.insertBefore(cover,r)}r.classList.add('live');r.style.top=(y+h/2-.6)+'%';r.style.setProperty('--fill',r.value+'%');r.style.setProperty('--accent',accent||'#ff945b');if(!out){out=layer('value'+(w<60?' small':''),...outRect)}out.textContent=r.value+'%';r.setAttribute('aria-valuetext',r.value+'%');onchange(Number(r.value))}r.oninput=update;return r}
function choices(kind,row,x,y,w,h,step){const s=state[kind],names=row==='type'?types[kind]:styles[kind];let selection,mask,dot;const draw=()=>{selection?.remove();mask?.remove();dot?.remove();if(s[row]!==0){mask=layer('original-selected-mask',x,y,w,h);dot=layer('mask-dot',x+w*.78,y+h*.05,3.2,1.8);selection=layer('selection',x+step*s[row],y,w,h);selection.style.setProperty('--accent',kind==='soup'?'#ffb138':'#ff987c')}host.querySelectorAll(`[data-choice="${row}"]`).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s[row])))};names.forEach((name,i)=>{const b=button(name,x+i*step,y,w,h,()=>{s[row]=i;draw()});b.dataset.choice=row;b.setAttribute('aria-pressed',String(i===s[row]))});draw()}
function customize(kind){product=kind;const s=variant?variants[variant].state:state[kind],soup=kind==='soup';if(!variant){choices(kind,'type',soup?6.6:6.5,soup?49:48.9,soup?20.4:20.4,soup?9.9:10.8,soup?22:22.1);choices(kind,'style',soup?6.6:6.5,soup?64.1:65.9,20.4,soup?9.6:10.7,soup?22:22.1);}const r=addRange('Taste Intensity',s.intensity,7.5,soup?79.3:82.5,85,3.1,[81,soup?76.5:79.5,9.5,2.6],v=>s.intensity=v,soup?'#ffb632':'#ff945b');if(s.intensity!==70)r.dispatchEvent(new Event('input'));button('APPLY TASTE',5,87.2+(soup?0:3),90,7.2,()=>navigate(soup?12:7));button(soup?'Soup Flavor':'Meat Type',87,soup?45:44.4,8,4,()=>navigate(soup?12:7));button(soup?'Serving Style':'Cooking Style',87,soup?60.5:61.7,8,4,()=>navigate(soup?12:7))}
function flavorSettings(kind){product=kind;const soup=kind==='soup',s=variant?variants[variant].state:state[kind];if(!variant&&s.type!==0){const text=layer('summary',25.5,soup?44.6:44.7,22,3.2);text.textContent=types[kind][s.type]}if(!variant&&s.style!==0){const text=layer('summary',68,soup?44.6:44.7,25,3.2);text.textContent=styles[kind][s.style]}button(types[kind][s.type],5,42.5,43,8,()=>navigate(soup?11:6));button(styles[kind][s.style],51,42.5,43,8,()=>navigate(soup?11:6));const labels=['Umami','Sweetness','Saltiness','Sourness','Spiciness','Bitterness'];labels.forEach((name,i)=>{const yy=(soup?55.2:55.9)+i*(soup?3.31:3.48);const r=addRange(name,s.flavors[i],31.4,yy,51.3,2.2,[85.5,yy-.1,7.5,2.4],v=>s.flavors[i]=v,soup?'#f8ad35':'#ff915f');if(s.flavors[i]!==defaults[kind][i])r.dispatchEvent(new Event('input'))});button('Reset',78,51.5,15,4,()=>{s.flavors=[...defaults[kind]];navigate(page,{replace:true})});button('CONFIRM',5.5,soup?88.7:91.3,89,7.1,()=>navigate(8))}
function render(auto){if(page!==1&&page!==16)button('Back',page===4?8:page===5?11:page===14||page===15?9:page===6||page===7||page===11||page===12?4:13,page===6||page===7||page===11||page===12?1:page===4?7.9:page===14||page===15?8.5:9.7,8,4.5,back);
 switch(page){case 1:button('Get Started',14.5,83.2,60.5,7.2,()=>navigate(2));break;
 case 2:{const form=document.createElement('form');form.autocomplete='off';host.append(form);[['Name','text',40.5],['Email','email',48.4],['Password','password',56.4]].forEach(([name,type,y])=>{const input=document.createElement('input');input.className='field';input.type=type;input.placeholder=name;input.setAttribute('aria-label',name);input.autocomplete=type==='password'?'new-password':'off';input.required=true;if(type==='password')input.minLength=6;rect(input,26.9,y-.3,47,3.8);form.append(input)});button('Show password',76,55.3,7,5,()=>{const input=form.querySelector('[aria-label="Password"]');input.type=input.type==='password'?'text':'password'});const submit=button('Create Account',14.4,63.3,71,7.3,()=>{if(form.reportValidity()){form.reset();navigate(3)}});form.onsubmit=e=>{e.preventDefault();submit.click()};button('Continue with Apple',33.5,76.9,12,7,()=>message('这是原图交互演示，尚未接入 Apple 登录。'));button('Continue with Google',54.5,76.9,12,7,()=>message('这是原图交互演示，尚未接入 Google 登录。'));button('Terms of Service and Privacy Policy',27,87.9,46,2.5,missing);break}
 case 3:button('Unlock Your Taste',38,49,23,14,()=>navigate(4));layer('pulse',39,50,22,13);if(auto)later(()=>navigate(4),3200);break;
 case 4:button('T-M01',7,26.3,42,29,()=>{variant=null;product='meat';navigate(5)});button('T-V02',50,26.3,42,29,()=>openVariant('plant'));button('T-S03',7,56.6,42,29.5,()=>{variant=null;product='soup';navigate(11)});button('T-B04',50,56.6,42,29.5,()=>openVariant('drink'));nav(89.8);break;
 case 5:button('Scan Product',24,49,52,28,()=>navigate(product==='soup'?11:6));layer('scan',25,52,48,.2);if(auto)later(()=>navigate(product==='soup'?11:6),3200);break;
 case 6:customize('meat');break;case 7:flavorSettings('meat');break;
 case 8:button('Connect the Device',39,54,21,13,()=>navigate(9));layer('pulse',39,54,21,13);if(auto)later(()=>navigate(9),2500);break;
 case 9:button('Generating Your Taste',14,72,71,14,()=>navigate(product==='soup'?13:10));renderGeneration(auto);break;
 case 10:case 13:button('Continue',19.5,85.3,61,6.2,()=>navigate(14));break;
 case 11:customize('soup');break;case 12:flavorSettings('soup');break;
 case 14:case 15:{['Day','Week','Month'].forEach((name,i)=>button(name,55+i*12.3,page===14?14.2:14.3,12.3,3.6,()=>{if(name!=='Day')message('原图只提供 Day 数据，尚无 '+name+' 页面。')}));if(page===14){button('Your Nutrition Map',83.5,21.3,9,5,()=>navigate(15));button('Details',74.5,51.5,18,4.1,()=>navigate(15));button('T-M01',8,56,42,15,()=>{variant=null;navigate(6)});button('T-V02',51,56,42,15,()=>openVariant('plant'));button('T-S03',8,72,42,15,()=>{variant=null;navigate(11)});button('T-B04',51,72,42,15,()=>openVariant('drink'))}else {
 const clean=document.createElement('img');clean.src='P15-clean.png';clean.alt='';clean.className='fiber-clean';clean.setAttribute('aria-hidden','true');host.append(clean);
 const dismiss=button('收起 Fiber 提示',8,24,83,49,()=>setFiber(false));dismiss.hidden=true;dismiss.classList.add('fiber-dismiss');
 const card=layer('fiber-card',55.7,50.1,37,12.1);card.id='fiber-card';card.hidden=true;card.setAttribute('role','region');card.setAttribute('aria-label','Fiber Low');card.innerHTML='<svg class="fiber-warning" viewBox="0 0 64 58" aria-hidden="true"><path d="M27 5a6 6 0 0 1 10 0l25 44a6 6 0 0 1-5 9H7a6 6 0 0 1-5-9Z" fill="#ff785e" stroke="white" stroke-width="1.3"/><path d="M32 18v16" stroke="white" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="43" r="2.7" fill="white"/></svg><div class="fiber-copy"><h2>Fiber</h2><strong>Low</strong><p>May affect digestive<br>health and satiety.</p></div><button class="fiber-details" aria-label="View Fiber intake details"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button>';card.querySelector('button').onclick=()=>navigate(14);
 const hip=button('查看人物右胯部 Fiber 提示',46.5,47.5,13,10,()=>setFiber(hip.getAttribute('aria-expanded')!=='true'));hip.classList.add('hip-trigger');hip.setAttribute('aria-expanded','false');hip.setAttribute('aria-controls','fiber-card');
 function setFiber(visible){card.hidden=!visible;dismiss.hidden=!visible;hip.setAttribute('aria-expanded',String(visible));}hip.onkeydown=e=>{if(e.key==='Escape')setFiber(false)};card.onkeydown=e=>{if(e.key==='Escape'){setFiber(false);hip.focus()}};art.alt='Your Nutrition Map. Targeted Supplementation. A Healthier You. Vitamin D Optimal. Omega-3 Optimal.';
 }nav(88.5);break}
 case 16:button('Settings',83,8.8,8,4.2,missing);button('Edit Profile',39,36,23,3,missing);button('Personal Information',9,41.1,82,6.5,missing);button('Taste Profile',9,47.7,82,6.5,()=>navigate(product==='soup'?12:7));button('My Data',9,54.4,82,6.4,()=>navigate(14));button('Reminders',9,61,82,6.4,missing);button('Settings',9,67.5,82,6.5,missing);button('Help & Support',9,74,82,6.5,missing);nav(87.5);break;
 }}
const variants={
 plant:{code:'T-V02',color:'#9fbe62',type:['SPINACH','BROCCOLI','KALE','CUCUMBER'],style:['STEAMED','FRESH','SAUTÉED','BLENDED'],state:{type:0,style:0,intensity:70,flavors:[...defaults.meat]}},
 drink:{code:'T-B04',color:'#68bfb9',type:['MINT','CITRUS','BERRY','ORIGINAL'],style:['COOL','ROOM TEMP','SPARKLING','STILL'],state:{type:0,style:0,intensity:70,flavors:[...defaults.soup]}}
};
function openVariant(key){
 variant=key;
 product=key==='plant'?'meat':'soup';
 navigate(5);
}
function renderVariant(){
 const data=variants[variant], drink=variant==='drink';
 if([6,7,11,12,10,13].includes(page)){
   const result=page===10||page===13;
   const box=layer('variant-art',result?30:15,result?39:4,result?40:70,result?23:drink?29:28);
   const img=document.createElement('img');img.src=''+variant+'.png';img.alt=data.code;box.append(img);
 }
 if(![6,7,11,12].includes(page))return;
 const settings=page===7||page===12;
 layer('variant-code',71,settings?36:drink?37:36,24,5).textContent=data.code;
 if(settings){
   layer('variant-summary',5,43,90,6).textContent=data.type[data.state.type]+'  ·  '+data.style[data.state.style];
   return;
 }
 for(const [row,y] of [['type',49],['style',drink?64:66]]){
   const heading=layer('variant-summary',6,y-4,45,3);
   heading.textContent=row==='type'?(drink?'Drink Flavor':'Plant Type'):(drink?'Serving Style':'Preparation Style');
   const group=layer('variant-options',6,y,88,10);
   group.style.setProperty('--product',data.color);
   data[row].forEach((label,index)=>{
     const option=document.createElement('button');
     option.textContent=label;
     option.setAttribute('aria-pressed',String(index===data.state[row]));
     option.onclick=()=>{data.state[row]=index;for(const [i,el] of [...group.children].entries())el.setAttribute('aria-pressed',String(i===index))};
     group.append(option);
   });
 }
}

const deviceCrops={
 1:[9.5,8.8,8,6],
 2:[9.3,9.3,8.4,5.7],
 3:[9.5,9.6,8.5,5.3],
 4:[6.6,6.7,7.8,4.8],
 5:[8,8,8,5.2],
 8:[9.7,10,8.8,5.2],
 9:[9.7,10,8.8,5.2],
 10:[9.7,10,8.8,5.2],
 13:[9.7,10,8.8,5.2],
 14:[7.5,7.5,7.6,5.2],
 15:[7.7,7.7,7.6,5.2],
 16:[7.7,7.7,7.6,5.5]
};
function cropDevice(n){
 const screen=$('#screen');
 const [left,right,top,bottom]=deviceCrops[n]??[0,0,0,0];
 const width=100-left-right;
 const height=100-top-bottom-(deviceCrops[n]?1.4:0);
 screen.style.setProperty('--screen-width',10000/width+'%');
 screen.style.setProperty('--screen-height',10000/height+'%');
 screen.style.setProperty('--screen-left',-100*left/width+'%');
 screen.style.setProperty('--screen-top',-100*top/height+'%');
}
function renderGeneration(auto){
 const value=layer('generation-value',38,72.6,24,6);
 layer('generation-cover',13.5,78.4,72,3.5);
 const track=layer('generation-track',14.7,79.8,69.5,.8);
 for(const name of ['generation-fill','generation-dot']){
   const part=document.createElement('div');part.className=name;track.append(part);
 }
 track.setAttribute('role','progressbar');
 track.setAttribute('aria-label','Generating Your Taste');
 function draw(percent){
   track.style.setProperty('--completion',percent+'%');
   track.setAttribute('aria-valuenow',percent);
   value.textContent=percent+'%';
 }
 draw(68);
 if(!auto)return;
 for(let step=1;step<=32;step++)later(()=>draw(68+step),step*105);
 later(()=>navigate(product==='soup'?13:10),3800);
}

// Images remain byte-for-byte originals; form credentials are never persisted or transmitted.
for(let i=2;i<=16;i++){const im=new Image();im.src=`P${i}.png`}
navigate(location.hash==='#nutrition-map'?15:1,{replace:true,auto:false});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(document.modelContext?.registerTool){const lifecycle=new AbortController();window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});try{Promise.resolve(document.modelContext.registerTool({name:'navigate_tasteon_screen',title:'Open TASTEON screen',description:'Navigate the original TASTEON prototype to one of its 16 supplied screens. Does not create accounts or connect real devices.',inputSchema:{type:'object',properties:{page:{type:'integer',minimum:1,maximum:16}},required:['page'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){if(!input||!Number.isInteger(input.page)||input.page<1||input.page>16)throw Error('page must be an integer from 1 to 16');navigate(input.page,{auto:false});return{page,description:descriptions[page]}}},{signal:lifecycle.signal})).catch(()=>{})}catch{}}
