'use strict';
var SMARTLINK='https://asiafilm.org/4/a94b6b0340372cd20a1033f086a19c17';
var DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
var MEALS=['Breakfast','Lunch','Dinner','Snacks'];
var THEMES={
 tomato:{name:'Tomato Kitchen',head:'#b3402a',accent:'#e8a13a',soft:'#fbeee6',ink:'#2e2118'},
 sage:{name:'Sage Garden',head:'#4a6b4f',accent:'#c9a227',soft:'#eef4ec',ink:'#22301f'},
 navy:{name:'Navy Bistro',head:'#24365e',accent:'#d97742',soft:'#eaf0fa',ink:'#1c2733'},
 berry:{name:'Berry Table',head:'#7c2d4e',accent:'#e0a458',soft:'#faeef3',ink:'#331d28'},
 teal:{name:'Teal Market',head:'#0f5e5c',accent:'#e8a13a',soft:'#e9f4f3',ink:'#17302e'}
};
var PRESETS={
 family:{title:'Our Family Week',meals:{
  Monday:['Oatmeal + berries | oats, milk, blueberries','Grilled cheese + tomato soup | bread, cheese, tomato soup','Spaghetti bolognese | pasta, ground beef, tomatoes, onion, garlic','Apple slices | apples'],
  Tuesday:['Scrambled eggs + toast | eggs, bread, butter','Chicken wraps | tortillas, chicken, lettuce, cheese','Baked salmon + rice | salmon, rice, broccoli, lemon','Yogurt cups | yogurt'],
  Wednesday:['Pancakes | flour, eggs, milk, maple syrup','Leftover spaghetti | parmesan','Chicken stir fry | chicken, bell peppers, soy sauce, rice','Carrot sticks + hummus | carrots, hummus'],
  Thursday:['Yogurt + granola | yogurt, granola, bananas','Tuna sandwiches | bread, tuna, mayonnaise, cucumber','Beef tacos | tortillas, ground beef, lettuce, tomatoes, cheese','Popcorn | popcorn kernels'],
  Friday:['Bagels + cream cheese | bagels, cream cheese','Caesar salad | romaine, chicken, parmesan, croutons','Homemade pizza | pizza dough, mozzarella, tomato sauce, pepperoni','Fruit salad | strawberries, grapes, melon'],
  Saturday:['French toast | bread, eggs, cinnamon, maple syrup','Burgers | burger buns, ground beef, cheese, lettuce, tomatoes','Roast chicken + potatoes | chicken, potatoes, carrots, onion','Cheese + crackers | cheese, crackers'],
  Sunday:['Smoothies | bananas, strawberries, yogurt, milk','Soup + rolls | bread rolls, chicken stock, carrots, celery','Slow-cooker chili | beans, ground beef, tomatoes, onion, chili powder','Baked apples | apples, cinnamon, brown sugar']}},
 healthy:{title:'Healthy Week',meals:{
  Monday:['Greek yogurt bowl | Greek yogurt, berries, walnuts','Quinoa salad | quinoa, cucumber, tomatoes, feta','Grilled chicken + greens | chicken, spinach, sweet potatoes','Almonds | almonds'],
  Tuesday:['Veggie omelette | eggs, spinach, mushrooms, peppers','Lentil soup | lentils, carrots, celery, onion','Baked cod + broccoli | cod, broccoli, lemon, garlic','Apple + peanut butter | apples, peanut butter'],
  Wednesday:['Overnight oats | oats, milk, chia seeds, blueberries','Turkey lettuce wraps | turkey, lettuce, avocado','Tofu stir fry | tofu, broccoli, bell peppers, soy sauce, brown rice','Cottage cheese | cottage cheese, pineapple'],
  Thursday:['Smoothie | spinach, bananas, protein powder, milk','Chickpea salad | chickpeas, cucumber, tomatoes, red onion','Turkey chili | ground turkey, beans, tomatoes, peppers','Trail mix | nuts, raisins'],
  Friday:['Avocado toast + egg | bread, avocado, eggs','Grilled salmon salad | salmon, mixed greens, cucumber','Chicken fajitas | chicken, peppers, onion, tortillas, avocado','Greek yogurt | Greek yogurt, honey'],
  Saturday:['Protein pancakes | oats, eggs, bananas, protein powder','Veggie soup | carrots, celery, zucchini, beans','Shrimp + quinoa | shrimp, quinoa, asparagus, garlic','Hummus + veggies | hummus, carrots, cucumber'],
  Sunday:['Egg muffins | eggs, spinach, cheese, peppers','Buddha bowl | brown rice, chickpeas, avocado, carrots','Herb roast chicken | chicken, potatoes, green beans','Berries | strawberries, blueberries']}},
 budget:{title:'Budget-Friendly Week',meals:{
  Monday:['Oatmeal | oats, milk, bananas','Peanut butter sandwiches | bread, peanut butter, jam','Rice + beans | rice, black beans, onion, cheese','Bananas | bananas'],
  Tuesday:['Eggs + toast | eggs, bread','Leftover rice bowls | eggs, frozen peas, soy sauce','Pasta + tomato sauce | pasta, tomato sauce, garlic','Carrots | carrots'],
  Wednesday:['Cereal + milk | cereal, milk','Bean burritos | tortillas, beans, rice, cheese','Potato soup | potatoes, onion, milk, carrots','Apples | apples'],
  Thursday:['Oatmeal | oats, raisins, brown sugar','Egg salad sandwiches | bread, eggs, mayonnaise','Chicken thighs + rice | chicken thighs, rice, frozen vegetables','Popcorn | popcorn kernels'],
  Friday:['Pancakes | flour, eggs, milk','Grilled cheese | bread, cheese, butter','Homemade pizza | flour, tomato sauce, mozzarella','Oranges | oranges'],
  Saturday:['French toast | bread, eggs, cinnamon','Lentil soup | lentils, carrots, onion, celery','Burgers at home | ground beef, burger buns, potatoes','Yogurt | yogurt'],
  Sunday:['Smoothies | bananas, frozen berries, yogurt','Leftover soup + rolls | bread rolls','Slow-cooker chili | beans, tomatoes, onion, ground beef','Baked potatoes | potatoes, cheese, sour cream']}}
};
var CATS=[
 ['Produce',['apple','banana','berr','strawberr','blueberr','grape','melon','orange','lemon','avocado','lettuce','romaine','spinach','greens','cucumber','tomato','carrot','celery','onion','garlic','pepper','broccoli','potato','sweet potato','zucchini','mushroom','asparagus','green bean','corn','herb','ginger','pineapple','raisin']],
 ['Meat & Seafood',['chicken','beef','turkey','salmon','cod','shrimp','tuna','pepperoni','pork','ham','bacon','sausage']],
 ['Dairy & Eggs',['milk','cheese','yogurt','egg','butter','cream','mozzarella','parmesan','feta','sour cream']],
 ['Bakery',['bread','bagel','tortilla','roll','bun','pizza dough','crouton','cracker']],
 ['Frozen',['frozen']],
 ['Pantry',['rice','pasta','oat','flour','bean','lentil','chickpea','quinoa','cereal','granola','peanut butter','jam','honey','maple','sugar','cinnamon','soy sauce','tomato sauce','tomato soup','chicken stock','chili','popcorn','nuts','almond','walnut','chia','protein','hummus','mayonnaise','oil','vinegar']]
];
function $(id){return document.getElementById(id);}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function parseEntry(v){var p=String(v||'').split('|');return{meal:(p[0]||'').trim(),items:(p[1]||'').split(',').map(function(x){return x.trim();}).filter(Boolean)};}
function categorize(item){var s=item.toLowerCase();for(var i=0;i<CATS.length;i++){for(var j=0;j<CATS[i][1].length;j++){if(s.indexOf(CATS[i][1][j])>-1)return CATS[i][0];}}return 'Other';}
function buildGrocery(entries,extra){
 var seen={},groups={};
 function add(item){var k=item.toLowerCase();if(seen[k])return;seen[k]=1;var c=categorize(item);(groups[c]=groups[c]||[]).push(item);}
 entries.forEach(function(v){parseEntry(v).items.forEach(add);});
 String(extra||'').split(/[\n,]/).map(function(x){return x.trim();}).filter(Boolean).forEach(add);
 var order=['Produce','Meat & Seafood','Dairy & Eggs','Bakery','Frozen','Pantry','Other'],out=[];
 order.forEach(function(c){if(groups[c])out.push({cat:c,items:groups[c].sort()});});
 return out;
}
function wrap(ctx,text,x,y,maxW,lh,maxLines){
 var words=String(text||'').split(/\s+/).filter(Boolean),lines=[],line='';
 words.forEach(function(w){var t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;});
 if(line)lines.push(line);
 lines=lines.slice(0,maxLines||4);
 lines.forEach(function(l,i){ctx.fillText(l,x,y+i*lh);});
 return lines.length;
}
function state(){
 var entries={};
 DAYS.forEach(function(d){entries[d]=MEALS.map(function(m,i){var el=$('meal-'+d+'-'+i);return el?el.value:'';});});
 return{title:$('title').value||'Weekly Meal Planner',week:$('week').value,theme:$('theme').value,paper:$('paper').value,extra:$('extra').value,entries:entries};
}
function drawPlanner(cv,st){
 var W=1400,H=990;cv.width=W;cv.height=H;var c=cv.getContext('2d'),t=THEMES[st.theme]||THEMES.tomato;
 c.fillStyle='#fffdf8';c.fillRect(0,0,W,H);
 c.fillStyle=t.head;c.fillRect(0,0,W,104);
 c.fillStyle='#fff';c.font='700 44px Georgia,serif';c.textAlign='left';c.fillText(st.title.slice(0,46),44,58);
 c.font='24px Verdana,sans-serif';c.fillStyle=t.accent;
 c.fillText(st.week?('Week of '+st.week):'Breakfast · Lunch · Dinner · Snacks',44,90);
 c.textAlign='right';c.fillStyle='#fff';c.font='700 22px Verdana,sans-serif';c.fillText('WeekPlate',W-44,58);
 var x0=150,y0=124,colW=(W-x0-36)/7,rowH=(H-y0-36)/4;
 DAYS.forEach(function(d,i){var x=x0+i*colW;c.fillStyle=t.soft;c.fillRect(x,y0-0,colW-6,0);
  c.fillStyle=t.head;c.font='700 21px Verdana,sans-serif';c.textAlign='center';c.fillText(d.slice(0,3).toUpperCase(),x+colW/2-3,y0+26);});
 MEALS.forEach(function(m,r){
  var y=y0+40+r*((H-y0-76)/4),h=(H-y0-76)/4;
  c.fillStyle=t.accent;c.beginPath();c.arc(72,y+h/2,34,0,7);c.fill();
  c.fillStyle='#fff';c.font='700 17px Verdana,sans-serif';c.textAlign='center';
  wrap(c,m,72,y+h/2-8,64,20,2);
  DAYS.forEach(function(d,i){
   var x=x0+i*colW;c.fillStyle=(i%2?'#ffffff':t.soft);c.strokeStyle='#ddd3c4';c.lineWidth=1.5;
   c.beginPath();if(c.roundRect)c.roundRect(x,y,colW-8,h-10,10);else c.rect(x,y,colW-8,h-10);c.fill();c.stroke();
   var meal=parseEntry(st.entries[d][r]).meal;
   c.fillStyle=t.ink;c.font='20px Verdana,sans-serif';c.textAlign='left';
   if(meal)wrap(c,meal,x+12,y+34,colW-32,25,5);
   else{c.strokeStyle='#e5ddd0';for(var k=0;k<3;k++){c.beginPath();c.moveTo(x+12,y+38+k*34);c.lineTo(x+colW-22,y+38+k*34);c.stroke();}}
  });
 });
}
function drawGrocery(cv,st){
 var W=1400,H=990;cv.width=W;cv.height=H;var c=cv.getContext('2d'),t=THEMES[st.theme]||THEMES.tomato;
 c.fillStyle='#fffdf8';c.fillRect(0,0,W,H);
 c.fillStyle=t.head;c.fillRect(0,0,W,104);
 c.fillStyle='#fff';c.font='700 44px Georgia,serif';c.textAlign='left';c.fillText('Grocery List',44,58);
 c.font='24px Verdana,sans-serif';c.fillStyle=t.accent;c.fillText(st.title.slice(0,50),44,90);
 c.textAlign='right';c.fillStyle='#fff';c.font='700 22px Verdana,sans-serif';c.fillText('WeekPlate',W-44,58);
 var flat=[];DAYS.forEach(function(d){st.entries[d].forEach(function(v){flat.push(v);});});
 var groups=buildGrocery(flat,st.extra);
 if(!groups.length){c.fillStyle=t.ink;c.font='28px Verdana,sans-serif';c.textAlign='center';
  c.fillText('Add ingredients after a | in any meal, e.g. Pasta | pasta, tomatoes, cheese',W/2,300);return groups;}
 var cols=3,colW=(W-88)/cols,x=44,y=150,col=0;
 groups.forEach(function(g){
  var need=54+g.items.length*36;
  if(y+need>H-40&&col<cols-1){col++;x=44+col*colW;y=150;}
  c.fillStyle=t.head;c.font='700 25px Georgia,serif';c.textAlign='left';c.fillText(g.cat,x,y);y+=14;
  c.strokeStyle=t.accent;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+colW-50,y);c.stroke();y+=36;
  c.fillStyle=t.ink;c.font='22px Verdana,sans-serif';
  g.items.forEach(function(it){c.strokeStyle='#b9ac97';c.lineWidth=2;c.strokeRect(x,y-19,22,22);
   c.fillText(it.slice(0,30),x+36,y);y+=36;});
  y+=26;
 });
 return groups;
}
function render(){
 var st=state();drawPlanner($('plannerCanvas'),st);var g=drawGrocery($('groceryCanvas'),st);
 var n=g.reduce(function(a,x){return a+x.items.length;},0);
 $('groceryCount').textContent=n+' grocery item'+(n===1?'':'s')+' collected automatically';
 try{localStorage.setItem('weekplate_v1',JSON.stringify(st));}catch(e){}
 return st;
}
function applyPreset(key){
 var p=PRESETS[key];if(!p)return;$('title').value=p.title;
 DAYS.forEach(function(d){MEALS.forEach(function(m,i){$('meal-'+d+'-'+i).value=p.meals[d][i];});});
 render();
}
var pendingDownload=null;
function gate(fn){pendingDownload=fn;$('step2').disabled=true;$('gate').hidden=false;}
function closeGate(){$('gate').hidden=true;pendingDownload=null;}
function downloadPNG(){gate(function(){var a=document.createElement('a');a.download='meal-planner.png';a.href=$('plannerCanvas').toDataURL('image/png');a.click();});}
function downloadPDF(){gate(function(){
 function go(){var doc=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:state().paper});
  var w=doc.internal.pageSize.getWidth(),h=doc.internal.pageSize.getHeight();
  doc.addImage($('plannerCanvas').toDataURL('image/png'),'PNG',0,0,w,h);
  doc.addPage();doc.addImage($('groceryCanvas').toDataURL('image/png'),'PNG',0,0,w,h);
  doc.save('meal-planner.pdf');}
 if(window.jspdf&&window.jspdf.jsPDF)go();
 else{var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=go;s.onerror=function(){alert('PDF library could not load. Use Print instead.');};document.head.appendChild(s);}
});}
function printSheets(){
 var w=window.open('','_blank');if(!w){alert('Allow pop-ups to print, or download the PDF.');return;}
 w.document.write('<title>Meal Planner</title><style>@page{size:landscape;margin:8mm}img{width:100%;page-break-after:always}</style>'+
 '<img src="'+$('plannerCanvas').toDataURL('image/png')+'"><img src="'+$('groceryCanvas').toDataURL('image/png')+'">');
 w.document.close();w.focus();setTimeout(function(){w.print();},350);
}
function init(){
 var grid=$('mealGrid'),html='<div class="grid-head"></div>'+DAYS.map(function(d){return '<div class="grid-head">'+d.slice(0,3)+'</div>';}).join('');
 MEALS.forEach(function(m,i){html+='<div class="grid-meal">'+m+'</div>'+DAYS.map(function(d){
  return '<textarea id="meal-'+d+'-'+i+'" rows="2" aria-label="'+d+' '+m+'" placeholder="'+m+' | ingredients"></textarea>';}).join('');});
 grid.innerHTML=html;
 var saved=null;try{saved=JSON.parse(localStorage.getItem('weekplate_v1')||'null');}catch(e){}
 if(saved&&saved.entries){$('title').value=saved.title||'';$('week').value=saved.week||'';$('theme').value=saved.theme||'tomato';$('paper').value=saved.paper||'letter';$('extra').value=saved.extra||'';
  DAYS.forEach(function(d){MEALS.forEach(function(m,i){$('meal-'+d+'-'+i).value=(saved.entries[d]||[])[i]||'';});});}
 else applyPreset('family');
 document.querySelectorAll('input,select,textarea').forEach(function(el){el.addEventListener('input',render);el.addEventListener('change',render);});
 document.querySelectorAll('[data-preset]').forEach(function(b){b.addEventListener('click',function(){applyPreset(b.dataset.preset);});});
 $('clearBtn').addEventListener('click',function(){DAYS.forEach(function(d){MEALS.forEach(function(m,i){$('meal-'+d+'-'+i).value='';});});$('extra').value='';render();});
 $('printBtn').addEventListener('click',printSheets);
 $('pngBtn').addEventListener('click',downloadPNG);
 $('pdfBtn').addEventListener('click',downloadPDF);
 $('step1').addEventListener('click',function(){window.open(SMARTLINK,'_blank','noopener');$('step2').disabled=false;});
 $('step2').addEventListener('click',function(){var fn=pendingDownload;closeGate();if(fn)fn();});
 $('gateClose').addEventListener('click',closeGate);
 render();
}
if(typeof module!=='undefined'&&module.exports){module.exports={parseEntry:parseEntry,categorize:categorize,buildGrocery:buildGrocery,PRESETS:PRESETS,DAYS:DAYS,MEALS:MEALS};}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',init);
