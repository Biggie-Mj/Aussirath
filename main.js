(()=>{
'use strict';
const {L,P,S,T,Q,A,E,D}=DB,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,' ' ).replace(/ +/g,' ').trim(),pick=a=>a[Math.floor(Math.random()*a.length)],pad=x=>String(x).padStart(2,'0'),range=n=>Array.from({length:n},(_,i)=>i),uid=()=>Date.now()+'-'+Math.random().toString(36).slice(2,7);
const icon=(k,n=22)=>`<svg width="${n}" height="${n}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[k]||icons.Star}</svg>`,btn=(a,k,t='',c='',hint='')=>`<button data-a="${esc(a)}" class="${c}" ${hint?'aria-label="'+esc(hint)+'" title="'+esc(hint)+'"':''}>${k?icon(k):''}${t}</button>`,ib=(a,k,h,c='')=>btn(a,k,'','ib '+c,h),join=(a,f)=>a.map(f).join(''),opts=(a,v,base=0)=>join(a,(t,i)=>`<option value="${i+base}" ${i+base==v?'selected':''}>${esc(t)}</option>`),sel=(a,vs,v,base=0)=>`<select aria-label="${a.split(':')[0]}" data-do="${a}">${opts(vs,v,base)}</select>`,im=assetTag,src=u=>globalThis.assets?.[u]||u,heading=(t,k='',more='')=>`<div class="heading">${k?icon(k):''}<h3>${t}</h3>${more}</div>`,block=(t,d,k='',c='')=>d?`<section class="${c}">${heading(t,k)}<p>${esc(d)}</p></section>`:'',empty=t=>`<p class="dim empty">${t}</p>`,pill=t=>`<small class="pill">${esc(t)}</small>`,row=(a,n,d='',left='',c='')=>btn(a,'',left+'<span><b>'+esc(n)+'</b>'+(d?'<small>'+esc(d)+'</small>':'')+'</span>'+icon('ChevronRight',18),'row '+c),line=(...b)=>'<div class="line">'+b.join('')+'</div>',num=i=>'<span class="num">'+pad(i+1)+'</span>';
const nav=['Session','Atlas','Personnages','Intrigues','Vérités','Improviser','Journal'],ni=['BookOpen','Map','Users','ScrollText','Eye','Dices','NotebookPen'],roman=['I','II','III','IV'],qst=['En attente','Acte I','Acte II','Acte III','Acte IV','Résolue','Abandonnée'],tst=['Masquée','Amorcée','Soupçonnée','Découverte','Exploitée'],pst=['Inconnu','Rencontré','Allié','Neutre','Hostile','Disparu','Capturé','Mort','Réanimé'],cats=['Note','Décision','Citation','Question','Mort','Butin','Piste','Conséquence','Événement'],pj=['Igor','Foof Hoon','Wonq'],spot=['Retrouver les lots partis pour Faucongris. Le lien avec la mort de Mirelle reste à établir. Ren et Iria comptent sur lui.','Jikled lui confie une reconnaissance avec Igor et Wonq. Les témoignages, les faux retours et la confiance de Clifftop sont en jeu.','Jikled lui demande d’encadrer Foof Hoon. Les absents du registre et les noms à rendre aux familles font écho à sa mission.'];
L[0].now='Artorigus annonce l’ouverture du tournoi. Il confie à Igor, Foof Hoon et Wonq la reconnaissance de Nacre et des Assises. Une patrouille de la Ligue tarde à rentrer.';
L[0].danger='Les provisions circulent déjà. Donner l’alerte sur un simple soupçon pourrait bloquer le débarquement.';
L[0].ground='Conseil de guerre, carte lestée et plateformes des navettes au-dessus du Camp du Dernier Feu.';
L[0].toward='Camp du Dernier Feu · Port-des-Balises · Fours de Nacre · Assises.';
L[3].ground='Palissades et cour de déchargement. Les mêmes treuils servent aux renforts et au sauvetage des Assises.';
L[3].danger='Condamner une brèche peut priver les civils de leur voie de sortie.';
L[3].toward='Assises pour les secours · Voies de Nereth pour préserver un passage.';
const pp=[[2,0,1,24,25],[6,4,5,3,11,10,7],[8,9,5,10],[18,15,26,27],[12,13,7,6,10],[14],[16,15,18,17],[19,20,21],[17,23],[28,19,21,23,22,29],[],[],[],[],[]],
lt=[[0,3],[0,2,1,3],[3,2,6],[4,7],[1,0,2],[3,6],[7,5,4,6],[4,9],[7,5,8,6],[9,8,6],[],[],[],[],[]],
lq=[[0,1,2],[0,1,2,6],[2,1,6],[3,4],[0,2],[1,6],[3,4,6],[4,5,3],[6,3,1],[5,4,6],[],[],[],[],[]],
qt=[[0,1,2],[3,6],[2,3,8],[4,7],[4,9],[9,4],[5,6,7,8]],
tp=[[6,12,11,7],[10,12,13],[9,10,11,5,4],[14,8,9,5],[19,20,21,22],[16,17],[14,16,29],[16,17,23,15],[17,23,10,28,5,30],[22,19,21,20]],rel=[[0,1,24],[2,3,4],[5,28,8],[6,7,12,13],[9,10,11],[15,18,26,27],[16,17,23],[19,20,21,22],[23,29,30]];
const roles=['Samouraï • Apprenti d’Igor','Archère arcanique • Écuyère','Clifftop • Maître des contrats','Iota du Tournoi','Maison Tharashk','Enquêtrice de la Ligue','Pilote des Trois Marées','Guide de Nacre','Commandant de la Ligue','Commis du port','Contrôleuse du Frostiz','Coursier des secours','Meunière de Nacre','Gardien du foyer','Éclaireuse d’Aundair','Cheffe des Dents du Défilé','Contremaître des Assises','Chevalier de la Mort','Officier de la Concorde','Éclaireuse kheltari','Veilleuse des dormeurs','Archiviste et cartographe','Reine réanimée','Liche de l’Oratoire','Commandement d’Eredhen','Lévitation du Bastion','Concorde','Concorde','Contact de l’Oratoire','Liche de la Retombée','Dépouilles'];
const world=[['Le Frostiz','Les sacs marqués circulent.','Les cuisines répartissent la farine. Rappeler les lots devient plus difficile.',0],['La patrouille d’Aundair','Un retour fictif interrompt les recherches.','Les collecteurs cherchent le livre et Lise. Les traces se brouillent.',3],['Les ouvriers des Assises','Deux ouvriers sont encore dans les cocons.','La querelle du treuil ralentit les secours.',7],['Le convoi de Gordon','Deux autres civils attendent leur transfert.','Le visa obtenu, Gordon repart. Sa roue voilée laisse une trace double.',5],['Le Linceul','Brel veut faire disparaître les avis gênants.','Les secours sont détournés vers de nouvelles prises.',2],['Les refuges kheltari','Les familles tentent de préserver leurs passages.','Un plan diffusé sans précaution expose les voies civiles.',4],['Dralven','L’Oratoire contrôle les remises par le crochet.','Une rupture du contact oblige Gordon à décider seul.',8],['La Ligue et la Concorde','Les renforts et le matériel sont disputés.','Une fermeture militaire menace l’évacuation des familles.',7]];
const coords=[[42,80],[43,87],[27.5,53],[29,85],[34,76],[31,65],[46,74],[54,78],[42,71],[63,78],[16,61],[45,62],[51,53],[67,59],[36,25]];
const fresh=(name='La relève sous la glace')=>({name,loc:0,visited:[0],act:0,status:{},where:{},custom:[],qs:Array(7).fill(0),ts:Array(10).fill(0),hints:[],pins:[],played:[],skipped:[],log:[],changes:{},points:[0,0,0],world:{},shown:[],marks:[],xy:{},media:[],start:0,elapsed:0,showTime:false,when:Date.now(),finish:-1,tab:0,side:0,view:0});
let db,book={v:2,current:0,sessions:[fresh()],font:17},s=book.sessions[0],historyList=[],stack=[],saving=false,storageOK=false,offline=false,query='',jm=-1,pm=-1,here=false,tf=-1,sl=-1,sm='',ss='',rnd={},atlas={x:0,y:0,z:1},target='',backup=[],toastTick,filterMedia='',lastExport='';
const copy=x=>typeof structuredClone==='function'?structuredClone(x):JSON.parse(JSON.stringify(x)),top=()=>stack.at(-1)?.id||'',person=i=>({...P[i]||s.custom[i-P.length],...s.changes['p'+i]}),people=()=>range(P.length+s.custom.length),place=i=>({...L[i],...s.changes['l'+i]}),locals=i=>[...new Set([...pp[i],...people().filter(p=>s.where[p]===i)])].filter(p=>s.where[p]===undefined||s.where[p]===i),at=(a,id)=>range(a.length).filter(i=>a[i].includes(id)),toggle=(a,v)=>a.includes(v)?a.splice(a.indexOf(v),1):a.push(v),pic=i=>i<10?'i/l'+i+'.jpg':'i/m'+i+'.webp',mapPic=i=>'i/m'+i+'.webp',portrait=i=>'i/p'+i+'.jpg',nameOf=id=>{let [k,v]=id.split(':'),i=+v;return ({p:()=>person(i).name,l:()=>L[i]?.name,q:()=>Q[i]?.name,t:()=>T[i]?.name,scene:()=>S[i]?.name,w:()=>world[i]?.[0],hero:()=>pj[i]})[k]?.()||''};
const toast=t=>{let b=$('#toast');b.textContent=t;b.className='up';clearTimeout(toastTick);toastTick=setTimeout(()=>b.className='',2700)};
function access(k,v){return new Promise((ok,no)=>{const tx=db.transaction('pages',v===undefined?'readonly':'readwrite'),a=tx.objectStore('pages'),r=v===undefined?a.get(k):a.put(v,k);tx.oncomplete=()=>ok(r.result);tx.onerror=tx.onabort=()=>no(tx.error)})}


let serial=0;
function sync(){let b=$('#save');if(b){b.classList.toggle('writeError',!storageOK&&!saving);b.title=saving?'Sauvegarde en cours':storageOK?'Stockage local':'Échec de sauvegarde · Exporte ta session'}if(b)b.innerHTML=icon(storageOK?'CircleCheck':'TriangleAlert',17)+' '+(saving?'Sauvegarde…':!storageOK?'Exporter !':offline?'Hors ligne prêt':'Sauvegardé')}
function remember(){historyList.push(copy(s));if(historyList.length>25)historyList.shift()}
function log(text,cat=8,link=''){s.log.unshift({text,cat,link,loc:s.loc,at:Date.now()})}
function change(fn,msg='',link='',close=false){remember();fn();if(msg)log(msg,8,link);if(close)stack.pop();store();render();if(msg)toast(msg)}
function go(id){if(top()===id)return;stack.push({id,y:0});drawModal(true)}
function back(){stack.pop();drawModal(true)}
function jump(i){stack=[];s.view=i;if(i===5){sl=s.loc;sm='';ss=''}if(i===2){pm=-1;here=false}store();render(true)}
function restore(v){book.sessions[book.current]=s=v;stack=[];store();render(true)}
function tick(){let el=$('#timer');if(el){let sec=Math.floor((s.elapsed+(s.start?Date.now()-s.start:0))/1000);el.textContent=pad(Math.floor(sec/3600))+':'+pad(Math.floor(sec/60)%60)+':'+pad(sec%60)}}
setInterval(tick,1000);
function header(){return `<header><button class="brand" data-a="nav:0">${im('dragon-192.png')}<span>AUSSIRATH<small>LE GRIMOIRE DU MJ</small></span></button><button data-a="act" class="act"><b>Acte ${roman[s.act]}</b>${icon('ChevronDown',16)}</button><div class="team">${join(pj,(v,i)=>btn('hero:'+i,'','<em>'+v[0]+'</em>'+v,'player '+(Math.max(...s.points)-s.points[i]>=5?'red':Math.max(...s.points)-s.points[i]>=2?'gold':'')))}</div><div class="stretch"></div>${s.showTime?'<button data-a="act" id="timer"></button>':''}<button class="sessionButton" data-a="sessions" aria-label="Mes sessions">${icon("BookMarked",20)}<span>${esc(s.name)}</span>${icon("ChevronDown",16)}</button><button id="save" aria-label="Stockage local" data-a="storage"></button>${ib('search','Search','Rechercher')}${ib('undo','Undo2','Annuler la dernière action')}${ib('settings','Settings','Sauvegardes et réglages')}</header>`}
const toolsBar=()=>'<footer>'+join([['roll','Dices','Improviser'],['create','UserRoundPlus','Créer un PNJ'],['clues','KeyRound','Indice'],['note','Feather','Note rapide'],['places','MapPinned','Changer de lieu']],([a,k,t],i)=>btn(a,k,t,i===0?'goldBtn':''))+'</footer>';
function render(reset=false){let scroll=all('#app .scroll').map(x=>x.scrollTop);document.documentElement.style.fontSize=book.font+'px';$('#app').innerHTML=header()+'<div class="body"><nav>'+join(nav,(v,i)=>btn('nav:'+i,ni[i],v,s.view===i?'on':''))+btn('gallery','Images','Galerie','end')+'</nav><div class="main">'+(s.view===0?session():'<div class="page scroll">'+[null,mapPage,personPage,questPage,truthPage,scenesPage,journal][s.view]()+'</div>')+toolsBar()+'</div></div>';if(!reset)all('#app .scroll').forEach((el,i)=>el.scrollTop=scroll[i]||0);drawModal();sync();tick();if(s.view===1)gestures($('#mapwrap'),atlas)}
function drawModal(newly=false){cleanPanels();let old=$('#sheet');if(old) {let e=stack.findLast(x=>x.id===old.dataset.id);if(e)e.y=old.scrollTop}
$('#app').inert=!!stack.length;
if(!top()){$('#overlay').innerHTML='';return}
let id=top(),[k,v,u]=id.split(':'),i=+v,body=modal(k,i,v,u),pin=['l','p','q','t','scene','hero','w'].includes(k);
$('#overlay').innerHTML=`<div class="scrim" data-a="back"></div><aside class="panel-${k}" role="dialog" aria-modal="true"><div class="bar">${stack.length>1?ib('back','ChevronLeft','Retour'):icon('BookOpen')}<strong>${mTitle[k]||'Grimoire'}</strong><div class="stretch"></div>${pin?ib('pin','Pin','Épingler',s.pins.includes(id)?'gold':'')+ib('note','Feather','Note liée'):''}${ib('close','X','Fermer')}</div><div id="sheet" class="scroll" data-id="${esc(id)}">${body}</div></aside>`;
$('#sheet').scrollTop=stack.at(-1).y;if(newly&&['search','note','editnote'].includes(k))$('#sheet input,#sheet textarea')?.focus()}
const mTitle={sessions:'Mes sessions',storage:'Stockage',manage:'Gérer la session',renameSession:'Renommer',pending:'Nouvelles illustrations',out:'Exporter',art:'Illustration',moveArt:'Classer',groups:'Catégories',groupEdit:'Catégorie',borrow:'Galerie de l’appareil',new:'Nouvelle session',textSave:'Sauvegarde texte',p:'Personnage',l:'Aperçu du lieu',q:'Intrigue',scene:'Micro-scène',t:'Vérité du MJ',places:'Changer de lieu',act:'Conduite de la session',hero:'Héros',settings:'Sessions et réglages',search:'Recherche universelle',roll:'Insuffler une scène',create:'Improviser un PNJ',note:'Note rapide',editnote:'Modifier la note',gallery:'Galerie',world:'Monde vivant',reserve:'Réserve du lieu',w:'Le monde vivant',clues:'Indices mobiles',pins:'Épinglés',localEdit:'Modifier le lieu',editor:'Modifier le personnage',marker:'Repère sur la carte',backup:'Restaurer',final:'Épilogue',start:'Ouverture de la session'};

const tabs=(a,vs,v)=>'<div class="tabs">'+join(vs,(r,i)=>btn(a+':'+i,r[1],r[0],v===i?'sel':''))+'</div>',title=(n,d='',actions='')=>`<div class="title"><div><h1>${esc(n)}</h1>${d?'<small>'+esc(d)+'</small>':''}</div>${actions}</div>`,subtitle=(n,d='')=>'<h2>'+esc(n)+'</h2>'+(d?'<p>'+esc(d)+'</p>':''),flair=(n,k='')=>'<div class="eyebrow">'+(k?icon(k,17):'')+esc(n)+'</div>',photo=(u,c='banner')=>btn('image:'+u,'',im(u)+icon('Maximize2'),c,'Agrandir'),face=i=>i<24?im(portrait(i),'face'):'<span class="face medal">'+icon([24,26,27].includes(i)?'Shield':i===25?'WandSparkles':i===29?'Skull':'UserRound',28)+'</span>',
pr=i=>row('p:'+i,person(i).name,(s.status[i]?pst[s.status[i]]+' · ':'')+(roles[i]||person(i).role||'Rencontre'),face(i)),
lr=i=>row('l:'+i,L[i].name,i===s.loc?'Position du groupe':s.visited.includes(i)?'Déjà visité':L[i].tag,im(pic(i),'thumb')),
tr=i=>row('t:'+i,T[i].name,tst[s.ts[i]]+' · '+countH(i)+'/3 indices',num(i),s.ts[i]>=3?'done':''),
qr=i=>row('q:'+i,Q[i].name,qst[s.qs[i]],im('i/q'+i+'.jpg','thumb')),
sr=i=>row('scene:'+i,S[i].name,S[i].mood+' · '+L[S[i].l].name+(s.played.includes(i)?' · Jouée':s.skipped.includes(i)?' · Écartée':''),icon('Drama')),
countH=i=>s.hints.filter(k=>Math.floor(k/3)===i).length,
list=(a,f,t='Aucun élément ici pour le moment.')=>a.length?'<div class="list">'+join(a,f)+'</div>':empty(t),
links=(a,k='p')=>'<div class="wrap">'+join([...new Set(a)],i=>btn(k+':'+i,{p:'UserRound',l:'MapPin',q:'ScrollText',t:'Eye',hero:'Shield'}[k],esc(nameOf(k+':'+i)),'chip'))+'</div>',
mentions=t=>people().filter(i=>{let n=person(i).name.split(' ')[0];return n.length>2&&norm(t).includes(norm(n))}),
notesOf=id=>{let n=s.log.flatMap((e,i)=>e.link===id&&e.cat!==8?[i]:[]);return n.length?heading('Notes liées','Feather')+join(n,entry):''},
mediaOf=id=>{let a=s.media.flatMap((m,i)=>m.link===id?[i]:[]);return a.length?heading('Illustrations','Images')+'<div class="gallery">'+join(a,i=>photo('custom'+i,'tile'))+'</div>':''};
function session(){let i=s.loc,l=place(i);return `<div class="split"><article class="scene scroll"><div class="hero">${im(pic(i))}<div class="shade"></div><div class="heroBtns">${ib('image:'+pic(i),'Maximize2','Voir le paysage')}${ib('pinLoc','Pin','Épingler ce lieu',s.pins.includes('l:'+i)?'gold':'')}</div><div class="heroTxt">${flair('Lieu actuel','MapPin')}<h1>${esc(l.name)}</h1><div>${esc(l.tag)}</div></div></div>${tabs('tab',[['Situation','Compass'],['Terrain','Mountain'],['Enjeux','Swords'],['Notes','Feather']],s.tab)}<div class="read">${context(i,s.tab)}</div></article><article class="side"><div class="sidehead">${heading('À portée de main','Sparkles',ib('pins','Pin','Épinglés',s.pins.length?'gold':''))}</div>${tabs('side',[['PNJ','Users'],['Quêtes','ScrollText'],['Vérités','Eye'],['Scènes','Drama']],s.side)}<div class="scroll sidebody">${side(i)}</div></article></div>`}
function context(i,v){let l=place(i),shot=i>=10,details='<div class="senses">'+join(l.details||l.tag.split(' · '),(a,j)=>'<div>'+icon(['Eye','Ear','Wind'][j]||'Sparkles',18)+esc(a)+'</div>')+'</div>';
let res=[
(l.say||l.intro?'<blockquote>'+icon('Quote',26)+'<span>'+esc(l.say||l.intro)+'</span></blockquote>':'')+block('À l’arrivée',l.now,'Compass')+block('Tension',l.conflict,'Swords','warm')+(shot?details+list(range(3).map(n=>i*15+n),sr):'')+block('Sans les héros',l.without,'Hourglass')+(!shot?details:''),
line(btn('image:'+mapPic(i),'Map','Plan tactique','primary'),btn('image:'+pic(i),'Maximize2','Illustration'))+block('Le lieu',l.concept||l.tag,'MapPin')+details+block('Ambiance',l.intro,'Ear')+block('Terrain et prises de jeu',l.ground,'Mountain')+block('Danger et arbitrage',l.danger||l.risk,'TriangleAlert','warm'),
block('Impulsion',l.impulse||l.conflict,'Flame')+block('Qui agit et pourquoi',l.who,'Users')+(l.roles?join(l.roles,o=>block(o.name,o.body)):'')+block('Menace',l.risk,'TriangleAlert')+block('Si les héros passent ailleurs',l.later||l.without,'Hourglass')+block('Indices mobiles',l.clues,'KeyRound')+block('Pistes',l.toward,'Route')+links(lt[i],'t')+links(lq[i],'q')+btn('world','Waypoints','Monde vivant'),
btn('note:l:'+i,'Feather','Note sur le lieu','primary')+list(s.log.flatMap((e,j)=>e.loc===i||e.link==='l:'+i?[j]:[]),entry,'Les notes et événements associés au lieu apparaîtront ici.')][v];return res+mediaOf('l:'+i)+line(btn('localEdit:'+i,'Pencil','Modifier le lieu'),btn('attach:l:'+i,'Images','Ajouter une image'))}
function side(i){return [()=>flair('Personnages liés · '+locals(i).length)+list(locals(i),pr,'Aucun personnage associé. Tu peux en improviser un.')+line(btn('create','UserRoundPlus','Improviser un PNJ'),i<10?btn('reserve:'+i,'List','Réserve'):''),()=>list(lq[i],qr)+row('act','Fil rouge',A[s.act].name,icon('ScrollText')),()=>list(lt[i],tr,'Les indices sont mobiles. Consulte les dix vérités pour en choisir un.')+btn('clues','KeyRound','Tous les indices','wide'),()=>btn('roll','Dices','Proposer une scène','primary wide')+list(range(15).map(n=>15*i+n),sr)][s.side]()+ (i<=1?row('start','Début fort','Edern sous la glace',icon('Flame'),'start'):'')+row('world','Monde vivant','8 situations à suivre',icon('Waypoints'))+row('image:'+mapPic(i),'Plan tactique',L[i].name,icon('Map'))}
function personPage(){let ids=people().filter(i=>(!here||locals(s.loc).includes(i))&&(pm<0||pm===(s.status[i]||0)));return title('Personnages',ids.length+' fiches · '+s.custom.length+' improvisées',line(btn('here','MapPin',here?'Ici':'Tous les lieux',here?'sel':''),sel('statusFilter',['Tous les états',...pst],pm,-1),btn('create','Plus','PNJ','primary')))+line(...pj.map((n,i)=>btn('hero:'+i,'Shield',n+' · '+s.points[i])))+'<div class="cards people">'+join(ids,i=>btn('p:'+i,'',face(i)+'<span><b>'+esc(person(i).name)+'</b><small>'+esc(roles[i]||person(i).role)+'</small>'+pill(pst[s.status[i]||0])+'</span>','character'))+'</div>'+(ids.length?'':empty('Aucun personnage pour ce filtre.'))}
function personSheet(i){let p=person(i),ts=[...new Set([...at(tp,i),...T.flatMap((t,j)=>mentions(JSON.stringify(t)).includes(i)?[j]:[])])],qs=[...new Set(ts.flatMap(t=>at(qt,t)).concat(Q.flatMap((q,j)=>mentions(JSON.stringify(q)).includes(i)?[j]:[])))],ls=range(15).filter(l=>locals(l).includes(i)),friends=[...new Set(rel.filter(r=>r.includes(i)).flat().concat(mentions(JSON.stringify(p))))].filter(v=>v!==i);
qs=[...new Set([...qs,...({0:[0],1:[0],2:[1,2],3:[2],4:[2,4],24:[0,1],25:[0],26:[3],27:[3]}[i]||[])])];return '<div class="bio">'+(i<24?photo(portrait(i),'portrait'):face(i))+'<div>'+flair(roles[i]||p.role||'Rencontre')+subtitle(p.name,p.Identité)+line(sel('status:'+i,pst,s.status[i]||0),ib('editor:'+i,'Pencil','Modifier'))+'</div></div>'+join(['Veut','Craint','Sait','Cache','Trait'],k=>block(k==='Trait'?'Trait de jeu':k,p[k],{Veut:'Flag',Craint:'ShieldAlert',Sait:'KeyRound',Cache:'Lock',Trait:'Drama'}[k],k==='Cache'?'secret':''))+block('Amorce facultative',p.cue)+heading('Localisation','MapPin')+links(ls,'l')+line(sel('move:'+i,['Lieux d’origine',...L.map(l=>l.name)],s.where[i]??-1,-1))+ (friends.length?heading('Relations','Users')+links(friends):'')+(ts.length?heading('Vérités liées','Eye')+list(ts,tr):'')+(qs.length?heading('Intrigues','ScrollText')+links(qs,'q'):'')+mediaOf('p:'+i)+line(btn('attach:p:'+i,'Images','Illustrer'),btn('note:p:'+i,'Feather','Noter'))+heading('Historique','History')+list(s.log.flatMap((e,j)=>e.link==='p:'+i?[j]:[]),entry)}
function questPage(){return title('Intrigues','Sept quêtes indépendantes',line(btn('act','ScrollText','Acte '+roman[s.act]),btn('world','Waypoints','Monde vivant'),btn('final','Flag','Épilogues')))+'<div class="cards">'+join(Q,(q,i)=>btn('q:'+i,'',im('i/q'+i+'.jpg')+'<div>'+flair('Quête '+pad(i+1)+' · '+qst[s.qs[i]])+'<h3>'+esc(q.name)+'</h3><div class="track">'+join(range(4),v=>'<i class="'+(s.qs[i]>v&&s.qs[i]!==6?'fill':'')+'"></i>')+'</div><p>'+esc(q.PROBLÉMATIQUE)+'</p></div>','card'))+'</div>'}
function questSheet(i){let q=Q[i];return photo('i/q'+i+'.jpg')+subtitle(q.name,q.body)+line(sel('quest:'+i,qst,s.qs[i]),btn('final','Flag','Épilogue'))+block('Problématique',q.PROBLÉMATIQUE,'HelpCircle')+block('Introduction en jeu',q['INTRODUCTION EN JEU'])+block('Objectif',q.OBJECTIF)+heading('Quatre actes possibles','ScrollText')+join(q.acts,(a,j)=>'<section class="frame '+(s.qs[i]===j+1?'chosen':'')+'">'+heading(roman[j]+' · '+esc(a.name),'',ib('setQ:'+i+':'+(j+1),s.qs[i]===j+1?'CircleCheck':'Circle','Choisir cet acte'))+'<p>'+esc(a.body)+'</p></section>')+block('Vérités à découvrir',q.truth,'Eye')+list(qt[i],tr)+block('Piste · '+q.end,q.path,'Flag')+links(at(lq,i),'l')+links([...new Set(qt[i].flatMap(t=>tp[t]))])+btn('attach:q:'+i,'Images','Ajouter une image')}
function truthPage(){let t=range(10).filter(i=>tf<0||s.ts[i]===tf||tf===5&&s.ts[i]>=3||tf===6&&s.ts[i]<3);return title('Vérités du MJ',s.ts.filter(v=>v>=3).length+' sur 10 découvertes · '+s.hints.length+' indices communiqués',sel('truthFilter',['Tous les états',...tst,'Connues des joueurs','Encore à découvrir'],tf,-1))+'<div class="cards twos">'+join(t,i=>btn('t:'+i,'',num(i)+'<div>'+flair(tst[s.ts[i]]+' · '+countH(i)+'/3 indices')+'<h3>'+esc(T[i].name)+'</h3><p>'+esc(T[i].ask)+'</p></div>','truth '+(s.ts[i]>=3?'done':'')))+'</div>'+(t.length?'':empty('Aucune vérité dans cet état.'))}
function truthSheet(i){let t=T[i];return subtitle(t.name,t.ask)+line(sel('truth:'+i,tst,s.ts[i]))+heading('Indices mobiles','KeyRound')+join(t.hints,(h,j)=>btn('hint:'+(3*i+j),'','<div>'+icon(s.hints.includes(i*3+j)?'CircleCheck':'Circle')+'<b>'+esc(h.name)+'</b></div><p>'+esc(h.body)+'</p>','hint '+(s.hints.includes(i*3+j)?'chosen':'')))+block('Vérité du MJ',t.body,'Lock','secret')+block('À la table',t.play,'Dices')+links(tp[i])+links(at(lt,i),'l')+links(at(qt,i),'q')}
function scenePool(l,m,used=false){return range(S.length).filter(i=>(l<0||S[i].l===l)&&(!m||m===S[i].mood)&&(used||(!s.played.includes(i)&&!s.skipped.includes(i))))}
function moods(l){return [...new Set(scenePool(l,'',true).map(i=>S[i].mood))].sort((a,b)=>a.localeCompare(b,'fr'))}
function scenesPage(){let a=scenePool(sl,sm,true).filter(i=>!ss||(ss==='1'?!s.played.includes(i)&&!s.skipped.includes(i):ss==='2'?s.played.includes(i):s.skipped.includes(i)));let m=moods(sl);return title('Improvisation',a.length+' scènes · '+s.played.length+' jouées',line(btn('rollPage','Dices','Piocher','goldBtn'),btn('create','UserRoundPlus','PNJ')))+line(sel('scLoc',['Toute la Toundra',...L.map(l=>l.name)],sl,-1),sel('scMood',['Toutes les tonalités',...m],m.indexOf(sm)+1),sel('scUsed',['Toutes','Disponibles','Jouées','Écartées'],+ss))+'<div class="cards twos">'+join(a,i=>btn('scene:'+i,'','<div>'+flair(S[i].mood+' · '+L[S[i].l].name)+(s.played.includes(i)?pill('Jouée'):s.skipped.includes(i)?pill('Écartée'):'')+'<h3>'+esc(S[i].name)+'</h3><p>'+esc(S[i].body)+'</p></div>','truth'))+'</div>'+(a.length?'':empty('Aucune scène pour cette sélection.'))}
function sceneSheet(i){let x=S[i],l=x.l;return flair(x.mood,'Drama')+subtitle(x.name)+ '<blockquote>'+esc(x.body)+'</blockquote>'+line(btn('play:'+i,'Check',s.played.includes(i)?'Remettre en jeu':'Jouée','primary'),btn('skip:'+i,'X',s.skipped.includes(i)?'Réintégrer':'Écarter'),btn('again:'+i,'Dices','Autre scène'))+links([l],'l')+heading('Personnages à portée','Users')+links([...new Set([...mentions(x.body),...locals(l)])])+heading('Indices possibles','KeyRound')+list(lt[l],tr,'Tous les indices restent mobiles.')+btn('clues','Eye','Toutes les vérités')}
function roll(l,m='',exclude=-1){let a=scenePool(l,m).filter(i=>i!==exclude);if(!a.length)return toast('Pioche épuisée pour ce filtre. Change la tonalité ou réintègre une scène.');if(top().startsWith('scene:'))stack.pop();go('scene:'+pick(a))}
function draft(l=s.loc){if(l>9)l=1;let p=L[l];rnd={l,pr:Math.floor(Math.random()*20),n:pick(p.names.filter(n=>!s.custom.some(u=>u.name===n)))||pick(p.names),a:Math.floor(Math.random()*12),r:Math.floor(Math.random()*12)}}
const field=(key,t,val='',multi=false)=>'<label>'+esc(t)+(multi?'<textarea id="'+key+'">'+esc(val)+'</textarea>':'<input autocomplete="off" id="'+key+'" value="'+esc(val)+'">')+'</label>';
function createSheet(){let {l,pr,n,a,r}=rnd,o=L[l],b=o.profiles[pr];return line(sel('genL',L.slice(0,10).map(p=>p.name),l),btn('reroll','Dices','Relancer'),btn('keep','Check','Garder','primary'))+flair('Profil local · d20')+sel('genP',o.profiles.map((p,j)=>pad(j+1)+' · '+p.name),pr)+field('gn','Nom',n)+sel('genN',['Choisir un nom',...o.names],-1,-1)+field('gr','Rôle',b.name)+field('gb','Identité et intention',b.body,true)+heading('Attitude · d12','Drama')+sel('genA',D.slice(0,12),a)+heading('Relation facultative · d12','Link2')+sel('genR',['Sans relation',...D.slice(12)],r,-1)+line(btn('keep','Check','Ajouter ici · '+L[s.loc].name,'primary'))+heading('Liens possibles','Users')+join(o.links,t=>'<p>'+esc(t)+'</p>')+heading('Réserve du lieu','BookOpen')+join(o.profiles,(p,j)=>block(pad(j+1)+' · '+p.name,p.body))}

const date=v=>new Date(v).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),entry=i=>{let e=s.log[i];return '<div class="record">'+flair(date(e.at)+' · '+cats[e.cat]+' · '+L[e.loc].name)+'<p>'+esc(e.text)+'</p>'+line(e.link?btn(e.link,'Link2',esc(nameOf(e.link)),'chip'):'',ib('editnote:'+i,'Pencil','Modifier'))+'</div>'}
function journal(){let ids=s.log.flatMap((e,i)=>jm<0||jm===e.cat?[i]:[]);return title('Journal de session',s.name,line(btn('exportLog','Download','Exporter'),btn('note','Plus','Note','primary')))+line(sel('journalFilter',['Toutes les entrées',...cats],jm,-1),pill(ids.length+' entrées'))+list(ids,entry,'Les décisions et découvertes apparaîtront ici.')}
function results(){let out=[],q=norm(query).replace(/marek/g,'gordon').replace(/ajzol/g,'azjol');let add=(id,n,v,label)=>{let b=norm(n),a=norm(JSON.stringify(v));if(!q||q.split(' ').every(w=>(b+' '+a).includes(w)))out.push({id,n,label,rank:b===q?0:b.startsWith(q)?1:b.includes(q)?2:3})};
if(q.length>1)L.slice(0,10).forEach((l,i)=>{for(let n of l.names)if(norm(n).includes(q))add('reserve:'+i,n,n,'Nom · '+l.name);for(let n of l.profiles)if(norm(n.name).includes(q))add('reserve:'+i,n.name,n,'Profil · '+l.name)});people().forEach(i=>add('p:'+i,person(i).name,person(i),'Personnage'));for(let [k,d,h] of [['l',L,'Lieu'],['t',T,'Vérité'],['q',Q,'Quête'],['scene',S,'Scène']])d.forEach((v,i)=>add(k+':'+i,v.name,k==='l'?place(i):v,h+(k==='scene'?' · '+L[v.l].name:'')));s.log.forEach((v,i)=>add('editnote:'+i,v.text,v,'Journal'));world.forEach((v,i)=>add('w:'+i,v[0],v,'Monde'));pj.forEach((v,i)=>add('hero:'+i,v,spot[i],'Héros'));s.media.forEach((v,i)=>add('image:custom'+i,v.name,v.link,'Illustration'));return list(out.sort((a,b)=>a.rank-b.rank),a=>row(a.id,a.n,a.label),'Aucun résultat. Essaie une partie du nom.')}
const placeFields={intro:'Ambiance',say:'À dire à la table',now:'À l’arrivée',conflict:'Tension',without:'Sans les héros',concept:'Concept',ground:'Terrain',danger:'Danger et arbitrage',impulse:'Impulsion',who:'Intentions',later:'Évolution',clues:'Indices',toward:'Pistes'},pFields={name:'Nom',Identité:'Identité',Veut:'Veut',Craint:'Craint',Sait:'Sait',Cache:'Cache',Trait:'Trait de jeu',cue:'Amorce ou relation'};
function modal(k,i,v,u){let id=top(),l=s.loc,body='';
switch(k){
case 'l':body=photo(pic(i))+subtitle(L[i].name,L[i].tag)+line(btn('visit:'+i,'Navigation',i===l?'Retour à la session':'Se rendre ici','goldBtn'),btn('marker:'+i,'MapPin','Repère'))+links(locals(i))+(i<10?btn('reserve:'+i,'Users','Noms et profils de réserve'):'')+context(i,0)+context(i,1)+context(i,2)+heading('Scènes','Drama')+list(range(15).map(j=>i*15+j),sr);break;
case 'p':return personSheet(i);
case 't':body=truthSheet(i);break;
case 'q':body=questSheet(i);break;
case 'scene':body=sceneSheet(i);break;
case 'hero':return subtitle(pj[i],spot[i])+heading('Moments de jeu','Sparkles')+line(ib('spot:'+i+':-1','Minus','Retirer'),'<b>'+s.points[i]+'</b>',ib('spot:'+i+':1','Plus','Ajouter'))+links([[0,1,24,12],[2,24],[2,5,14]][i])+links([[0],[2],[1,2]][i],'q')+btn('note','Feather','Note personnelle')+notesOf(id);
case 'clues':return heading('Liés à ce lieu','MapPin')+list(lt[l],tr)+heading('Autres vérités mobiles','Eye')+list(range(10).filter(j=>!lt[l].includes(j)),tr);
case 'reserve':{let o=L[i];return subtitle(o.name)+btn('draftLocal:'+i,'Dices','Improviser un personnage','primary')+heading('Noms disponibles','Users')+'<p>'+o.names.map(esc).join(' · ')+'</p>'+heading('Liens possibles','Link2')+join(o.links,t=>'<p>'+esc(t)+'</p>')+join(o.profiles,(p,j)=>block(pad(j+1)+' · '+p.name,p.body))}
case 'places':return list(range(15),j=>row('visit:'+j,L[j].name,l===j?'Ici':s.visited.includes(j)?'Revenir':'Se rendre ici',im(pic(j),'thumb')));
case 'create':return createSheet();
case 'roll':return subtitle(L[l].name,'Choisis une tonalité parmi les scènes encore disponibles.')+line(btn('random:'+l,'Dices','Surprends-moi','goldBtn'))+'<div class="wrap">'+join(moods(l),m=>scenePool(l,m).length?btn('random:'+l+':'+m,'',m+' · '+scenePool(l,m).length,'chip'):'<span class="dim">'+m+' · épuisé</span>')+'</div>'+btn('nav:5','BookOpen','Voir les 225 scènes');
case 'pins':return list(s.pins,a=>row(a,nameOf(a),mTitle[a.split(':')[0]],icon('Pin')),'Utilise l’épingle d’une fiche pour la garder ici.');
case 'search':return '<input type="search" id="query" placeholder="Lieu, nom, indice, scène…" value="'+esc(query)+'"><div id="results">'+results()+'</div>';
case 'start':return photo(pic(0))+block('Au Bastion volant','Artorigus annonce l’ouverture du tournoi. Il confie la reconnaissance à Igor, Foof Hoon et Wonq. Les armées débarquent. Une patrouille de la Ligue tarde à rentrer.','Flag')+links([24,2,0,1])+photo('i/edern.jpg')+block('Une seule urgence',L[1].say,'Flame')+block('Une fois au sec','Edern demande si la charrette est arrivée. La route de Nacre, le port et les disparus restent à explorer librement.')+line(btn('visit:1','Navigation','Rejoindre le camp','goldBtn'),btn('p:6','UserRound','Edern'))+block('La relève · secret MJ','Une patrouille d’Aundair devait remplacer la garde de Nacre. Son retour a été signé avant son départ. Ses morts et les chevaux sont partis à la Retombée. Les vivants dans le chariot de Gordon sont deux civils des Assises.','Lock','secret');
case 'act':return subtitle(s.name,'19 décembre 2026 · Toundra des Brumes Blanches')+line(btn('start','Flame','Début fort','primary'),btn('world','Waypoints','Monde vivant'),btn('final','Flag','Épilogues'))+block('Fil rouge','Le Roi de l’Hiver se sert des débarquements, du ravitaillement et des morts de ses ennemis pour renforcer son armée.','Compass')+join(A,(a,j)=>'<section class="frame '+(s.act===j?'chosen':'')+'">'+flair('Acte '+roman[j]+' · '+a.time)+heading(a.name,'',ib('setAct:'+j,s.act===j?'CircleCheck':'Circle','Acte actuel'))+'<p>'+esc(a.body)+'</p></section>')+block('Rythme','Pour 4 à 5 heures de jeu, deux ou trois intrigues peuvent suffire. Vers trois heures, garde la remise ou sa trace à portée. Réserve dix à quinze minutes à l’épilogue.')+line(btn('showTime','Clock3',s.showTime?'Masquer le temps':'Afficher le temps'),btn('chrono',s.start?'Pause':'Play',s.start?'Pause':'Démarrer'),ib('zero','RotateCcw','Remettre à zéro'));
case 'final':return subtitle('Trois épilogues','Une preuve suffit à ouvrir une piste. Les héros peuvent s’y rendre plus tard.')+join(E,(e,j)=>photo('i/e'+j+'.jpg')+block(e.name,e.body,'Flag')+block('Preuves possibles',e.proof)+links([[1,6],[0,2,6],[3,4,5]][j],'q')+btn('end:'+j,s.finish===j?'CircleCheck':'Circle',s.finish===j?'Piste retenue':'Retenir cette piste',s.finish===j?'primary':'')) + block('Le retournement','Les héros viennent combattre les morts. Le Roi de l’Hiver exploite déjà leur débarquement pour alimenter son armée.');
case 'world':return list(range(8),j=>row('w:'+j,world[j][0],s.world[j]||world[j][1],icon('Waypoints')));
case 'w':return subtitle(world[i][0],world[i][1])+block('Évolution possible',world[i][2],'Hourglass')+field('world','Situation à la table',s.world[i]||world[i][1],true)+line(btn('worldSave:'+i,'Save','Valider','primary'),btn('note','Feather','Note'))+tr(world[i][3])+notesOf(id);
case 'editnote':case 'note':{let e=k==='editnote'?s.log[i]:null,ln=e?e.link:stack.at(-1).link;return (ln?flair(nameOf(ln),'Link2'):'')+sel('cat',cats,e?.cat||0)+field('note','Texte',e?.text||'',true)+line(btn('noteSave','Check','Enregistrer','primary'),e?btn('delNote:'+i,'Trash2','Supprimer','danger'):'')}
case 'localEdit':case 'editor':{let p=k==='editor'?person(i):place(i);return subtitle(p.name)+join(Object.entries(k==='editor'?pFields:placeFields),([key,t])=>field('edit'+key,t,p[key],key!=='name'))+line(btn('fields:'+i,'Save','Enregistrer','primary'),btn('back','X','Annuler'))}
case 'gallery':return gallery();
case 'textSave':return block('Sauvegarde par copier-coller','Si le lecteur bloque les téléchargements, copie tout ce texte dans une note. Pour restaurer une partie, colle sa sauvegarde ici et touche Importer.')+field('jsonText','Données de la session',currentExport,true)+line(btn('copyJSON','Copy','Sélectionner tout'),btn('loadJSON','Upload','Importer'));
case 'settings':return settings();
case 'marker':return marker(i);
case 'new':return field('sessionName','Titre de la session','La relève sous la glace')+block('Données de départ','Duplique la partie pour préserver sa progression ou repars au Bastion avec les fiches d’origine. La session actuelle restera accessible dans les réglages.')+line(btn('newCopy','Copy','Dupliquer la partie'),btn('newClean','BookOpen','Repartir du début'));
case 'sessions':return sessionHub()
case 'manage':return manage(i)
case 'storage':return storageSheet()
case 'backup':return recoverSheet(i)
case 'renameSession':return field('sessionName','Titre de la session',book.sessions[i].name)+btn('setSessionName:'+i,'Save','Enregistrer','primary')
case 'pending':return previewImages()
case 'art':return artSheet(i)
case 'borrow':return borrowSheet()
case 'groups':return customLabels()
case 'groupEdit':return groupEdit(i)
case 'moveArt':return subtitle('Classer la sélection',selected.size+' image(s)')+list(groups(),g=>row('applyMove:'+g.id,g.name,'','<span style="color:'+g.color+'">'+icon('FolderOpen')+'</span>'))
case 'out':return outputSheet()


}
return body+notesOf(id)+(k!=='l'&&k!=='p'?mediaOf(id):'')}


function marker(i){let pt=s.xy[i]||coords[i];return subtitle(L[i].name,[1,2,3,4,13,14].includes(i)?'Repère géographique de la carte.':'Position indicative, modifiable.')+line(btn('reveal:'+i,s.shown.includes(i)?'EyeOff':'Eye',s.shown.includes(i)?'Masquer aux joueurs':'Révéler aux joueurs','primary'),btn('l:'+i,'BookOpen','Fiche'))+heading('Touche la carte pour déplacer ce repère','Move')+'<div class="mini" id="mini">'+im('i/map.webp')+'<b style="left:'+pt[0]+'%;top:'+pt[1]+'%"></b></div>'+field('annotation','Annotation confidentielle',s.marks.find(m=>m.id===i)?.text||'',true)+btn('annotate:'+i,'Save','Enregistrer')+btn('resetMarker:'+i,'RotateCcw','Position initiale')}
function mapPage(){return title('Toundra des Brumes Blanches','Atlas du MJ · '+s.visited.length+' lieux visités',line(btn('playerMap','Eye','Vue joueurs','primary'),btn('addMark','MapPinPlus','Repère')))+'<div class="atlas"><div class="viewport" id="mapwrap">'+mapContent(false)+zoomBar()+'</div><div class="scroll maplist">'+list(range(15),j=>row('l:'+j,L[j].name,j===s.loc?'Groupe ici':(s.shown.includes(j)?'Révélé':'Masqué')+(s.visited.includes(j)?' · Visité':''),num(j)))+join(s.marks.filter(m=>m.id>=15),m=>row('extra:'+m.id,m.text,'Note MJ',icon('MapPin')))+'</div></div>'}
function mapContent(players){return '<div class="stage"><div class="paper">'+im('i/'+(players?'blank':'map')+'.webp')+join(range(15).concat(s.marks.filter(m=>m.id>=15).map(m=>m.id)).filter(i=>!players||s.shown.includes(i)),i=>{let [x,y]=s.xy[i]||coords[i];return '<button class="mark '+(players?'public':i===s.loc?'current':s.visited.includes(i)?'been':'')+'" style="left:'+x+'%;top:'+y+'%" '+(players?'disabled':'data-a="'+(i>=15?'extra:':'marker:')+i+'"')+'><span>'+(players?esc(L[i].name):i>=15?'✦':pad(i+1))+'</span></button>'})+'</div></div>'}
function zoomBar(){return '<div class="zoom">'+ib('zoom:1','Plus','Agrandir')+ib('zoom:-1','Minus','Réduire')+ib('zoom:0','Focus','Recentrer')+'</div>'}
let zoomFn=()=>{},viewState={},playerMode=false;
function gestures(el,state){let stage=el.querySelector('.stage'),pts=new Map(),orig,last,dist,drag=false,mid=()=>{let [a,b]=[...pts.values()];return b?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a},gap=()=>{let [a,b]=[...pts.values()];return b?Math.hypot(a[0]-b[0],a[1]-b[1]):0};
function apply(){let w=el.clientWidth,h=el.clientHeight;state.z=Math.min(8,Math.max(1,state.z));state.x=Math.max(-w*(state.z-1)/2,Math.min(w*(state.z-1)/2,state.x));state.y=Math.max(-h*(state.z-1)/2,Math.min(h*(state.z-1)/2,state.y));stage.style.transform='translate('+state.x+'px,'+state.y+'px) scale('+state.z+')';stage.style.setProperty('--inv',1/state.z)}
zoomFn=j=>{if(!j){state.x=state.y=0;state.z=1}else state.z*=j>0?1.5:2/3;apply()};apply();
el.onpointerdown=e=>{if(e.target.closest('.zoom,.exit,.viewShare'))return;pts.set(e.pointerId,[e.clientX,e.clientY]);last=orig=mid();dist=gap();drag=pts.size>1};
el.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);let a=mid(),g=gap(),r=el.getBoundingClientRect();if(Math.hypot(a[0]-orig[0],a[1]-orig[1])>5)drag=true;if(!drag)return;el.setPointerCapture(e.pointerId);let ratio=g&&dist?Math.min(8,Math.max(1,state.z*g/dist))/state.z:1;state.x+=a[0]-last[0]+(1-ratio)*(last[0]-r.left-r.width/2-state.x);state.y+=a[1]-last[1]+(1-ratio)*(last[1]-r.top-r.height/2-state.y);state.z*=ratio;dist=g;last=a;apply()};
el.onpointerup=el.onpointercancel=e=>{pts.delete(e.pointerId);if(pts.size){last=mid();dist=gap()}};el.onclick=e=>{if(drag&&!e.target.closest('.zoom,.exit,.viewShare'))e.stopPropagation()};el.onwheel=e=>{e.preventDefault();zoomFn(e.deltaY<0?1:-1)}}
function viewer(u){playerMode=u==='players';let b=$('#viewer');b.innerHTML='<div class="viewport full">'+(playerMode?mapContent(true):'<div class="stage">'+im(u)+'</div>')+zoomBar()+(photos().some(o=>o.u===u)?ib('sendView:'+photos().find(o=>o.u===u).i,'Share2','Partager cette image','viewShare'):'')+btn('exit','X',playerMode?'Retour MJ':'','exit','Fermer')+'</div>';$('#app').inert=true;$('#overlay').inert=true;viewState={x:0,y:0,z:1};gestures(b.firstChild,viewState);hydrate()}
function exitView(){$('#viewer').innerHTML='';$('#app').inert=!!stack.length;$('#overlay').inert=false;playerMode=false;if(s.view===1)gestures($('#mapwrap'),atlas)}

function val(id){return document.getElementById(id)?.value.trim()||''}
function download(file,str,type='application/json'){let u=URL.createObjectURL(new Blob([str],{type})),a=document.createElement('a');a.href=u;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function exportState(){return sessionCopy()}



function setQ(i,j){change(()=>s.qs[i]=j,Q[i].name+' · '+qst[j],'q:'+i)}
function readFile(f){return new Promise((ok,no)=>{let r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})}



document.addEventListener('input',e=>{if(e.target.id==='query'){query=e.target.value;$('#results').innerHTML=results()}});
document.addEventListener('change',e=>{let a=e.target.dataset.do;if(!a)return;let [k,b]=a.split(':'),i=+b,j=+e.target.value;
switch(k){
case 'status':return change(()=>s.status[i]=j,person(i).name+' · '+pst[j],'p:'+i);
case 'move':return change(()=>{if(j<0)delete s.where[i];else s.where[i]=j},person(i).name+' · '+(L[j]?.name||'Lieux d’origine'),'p:'+i);
case 'truth':return change(()=>s.ts[i]=j,T[i].name+' · '+tst[j],'t:'+i);
case 'quest':return setQ(i,j);
case 'statusFilter':pm=j;break;
case 'journalFilter':jm=j;break;
case 'truthFilter':tf=j;break;
case 'scLoc':sl=j;sm='';break;
case 'scMood':sm=moods(sl)[j-1]||'';break;
case 'scUsed':ss=j?String(j):'';break;
case 'genL':draft(j);break;
case 'genP':rnd.pr=j;$('#gr').value=L[rnd.l].profiles[j].name;$('#gb').value=L[rnd.l].profiles[j].body;return;
case 'genN':if(j>=0)$('#gn').value=L[rnd.l].names[j];return;
case 'genA':rnd.a=j;return;
case 'genR':rnd.r=j;return;
case 'artSort':galSort=j;return displayGallery()
default:return}render()});
function note(link){let a=link||(nameOf(top())?top():'l:'+s.loc);stack.push({id:'note',y:0,link:a});drawModal(true)}
document.addEventListener('click',e=>{if(busy)return;if(e.target.closest('#mini')){let r=$('#mini').getBoundingClientRect(),i=+top().split(':')[1];let xy=[100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height];let text=val('annotation');change(()=>{s.xy[i]=xy;markText(i,text)},'Repère déplacé');return}
let action=e.target.closest('[data-a]')?.dataset.a;if(!action)return;let [k,v,u]=action.split(':'),i=+v,j=+u,id=top(),l=s.loc,link=action.split(':').slice(1).join(':');
switch(k){
case 'nav':return jump(i);
case 'side':s.side=i;store();render();$('.sidebody').scrollTop=0;return;
case 'tab':s.tab=i;store();render();$('.scene').scrollTop=0;return;
case 'close':stack=[];return drawModal();
case 'back':return back();
case 'undo':if(!historyList.length)return toast('Aucune action récente à annuler.');restore(historyList.pop());return toast('Dernière action annulée');
case 'visit':if(l===i)return jump(0);stack=[];return change(()=>{s.view=0;s.tab=s.side=0;s.loc=i;if(!s.visited.includes(i))s.visited.push(i);all('#app .scroll').forEach(el=>el.scrollTop=0)},'Arrivée · '+L[i].name,'l:'+i);
case 'setQ':return setQ(i,j);
case 'setAct':return change(()=>s.act=i,'Acte '+roman[i]+' · '+A[i].name);
case 'end':return change(()=>s.finish=s.finish===i?-1:i,s.finish===i?'Piste retirée':'Épilogue · '+E[i].name);
case 'worldSave':{let t=val('world');if(t)return change(()=>s.world[i]=t,world[i][0]+' · '+t,'w:'+i);return}
case 'hint':{let a=Math.floor(i/3),t=T[a],was=s.hints.includes(i);return change(()=>{toggle(s.hints,i);if(!was&&!s.ts[a])s.ts[a]=1;if(was&&!countH(a)&&s.ts[a]===1)s.ts[a]=0},(was?'Indice retiré · ':'Indice communiqué · ')+t.hints[i%3].name,'t:'+a)}
case 'pin':case 'pinLoc':{let a=k==='pin'?id:'l:'+l;change(()=>toggle(s.pins,a));return toast(s.pins.includes(a)?'Fiche épinglée':'Épingle retirée')}
case 'play':case 'skip':{let a=k==='play'?s.played:s.skipped,b=k==='play'?s.skipped:s.played,was=a.includes(i);return change(()=>{toggle(a,i);if(b.includes(i))toggle(b,i)},(was?'Scène disponible':k==='play'?'Scène jouée':'Scène écartée')+' · '+S[i].name,'scene:'+i,true)}
case 'again':return roll(S[i].l,'',i);
case 'random':return roll(i,u);
case 'rollPage':return roll(sl,sm);
case 'spot':if(!s.points[i]&&j<0)return;return change(()=>s.points[i]+=j,'Moment de jeu · '+pj[i]+' '+(j>0?'+1':'−1'),'hero:'+i);
case 'search':query='';return go(k);
case 'here':here=!here;return render();
case 'note':return note(link);
case 'noteSave':{let t=val('note'),cat=+$('#sheet select').value,ix=+id.split(':')[1],a=stack.at(-1).link;if(!t)return toast('Saisis un texte.');change(()=>{if(id==='note')log(t,cat,a);else Object.assign(s.log[ix],{text:t,cat})},'','',true);return toast('Note enregistrée')}
case 'delNote':return change(()=>s.log.splice(i,1),'','',true);
case 'fields':{let isP=id.startsWith('editor'),d={};for(let k in (isP?pFields:placeFields))d[k]=val('edit'+k);if(isP&&!d.name)return toast('Le nom est obligatoire.');return change(()=>s.changes[(isP?'p':'l')+i]=d,'','',true)}
case 'draftLocal':draft(i);return go('create');
case 'create':draft();return go(k);
case 'reroll':draft(rnd.l);stack.at(-1).y=0;$('#sheet').scrollTop=0;return drawModal();
case 'keep':{let n=val('gn'),r=val('gr'),t=val('gb'),ix=people().length;if(!n||!r)return toast('Vérifie le nom et le rôle.');let p={name:n,role:r,Identité:t,Trait:D[rnd.a],cue:rnd.r<0?'':D[rnd.r+12]};change(()=>{s.custom.push(p);s.where[ix]=l;s.status[ix]=1},n+' · Rencontre à '+L[l].name,'p:'+ix,true);return go('p:'+ix)}
case 'image':return viewer(v);
case 'playerMap':return viewer('players');
case 'exit':if(playerMode&&!confirm('Revenir aux informations confidentielles du MJ ?'))return;return exitView();
case 'zoom':return zoomFn(i);
case 'reveal':return change(()=>toggle(s.shown,i),(s.shown.includes(i)?'Masqué · ':'Révélé · ')+L[i].name,'l:'+i);
case 'resetMarker':return change(()=>delete s.xy[i]);
case 'annotate':{let t=val('annotation');return change(()=>markText(i,t),'Annotation enregistrée')}
case 'addMark':{let m=prompt('Nom du repère privé au centre de la vue');if(!m)return;let r=$('.paper').getBoundingClientRect(),w=$('#mapwrap').getBoundingClientRect(),ix=Date.now();return change(()=>{s.xy[ix]=[Math.min(98,Math.max(2,100*(w.left+w.width/2-r.left)/r.width)),Math.min(98,Math.max(2,100*(w.top+w.height/2-r.top)/r.height))];markText(ix,m)},'Repère ajouté')}
case 'extra':{let m=prompt('Renommer le repère ou vider le champ pour le retirer',s.marks.find(t=>t.id===i)?.text);if(m===null)return;return change(()=>markText(i,m))}
case 'sessions':return go('sessions')
case 'storage':case 'refreshStore':return run(refreshStore)
case 'protect':return run(protect)
case 'cleanup':return run(cleanup)
case 'switch':return run(()=>openSession(i))
case 'clone':return newSession({...sessionCopy(book.sessions[i]),name:book.sessions[i].name+' · copie'})
case 'recover':return newSession({...copy(backup[i].state),name:backup[i].state.name+' · restauration'})
case 'removeSession':return run(()=>removeSession(i))
case 'snapshot':return run(()=>snapshot(true))
case 'setSessionName':{let title=val('sessionName');if(!title)return toast('Choisis un titre.');book.sessions[i].name=title;back();store();render();return}
case 'fileText':return run(async()=>{currentExport=await fileBag[0].text();go('textSave')})
case 'textSave':return run(()=>exportFile(book.current,true))
case 'import':return $('#load').click()
case 'saveAs':return run(()=>exportFile(Number.isInteger(i)?i:book.current))
case 'sendFiles':return run(sendFiles)
case 'saveFiles':return run(saveFiles)
case 'gallery':galFilter='all';galQuery='';selected.clear();return go('gallery')
case 'attach':target=link;return $('#pic').click()
case 'keepImages':return run(keepImages)
case 'filterArt':galFilter=v;return displayGallery()
case 'choose':toggleChoice(photos()[i].key);return
case 'clearSelection':selected.clear();return drawModal()
case 'chooseAll':{let items=galleryItems();let full=items.every(x=>selected.has(x.key));items.forEach(x=>full?selected.delete(x.key):selected.add(x.key));return drawModal()}
case 'sendArt':return run(()=>sendArt(i))
case 'sendView':exitView();return run(()=>sendArt(i))
case 'removeArt':return removeArt(i)
case 'applyArt':return applyArt(i)
case 'upArt':return orderArt(i,-1)
case 'downArt':return orderArt(i,1)
case 'setGroup':return groupCommit(i)
case 'delGroup':return deleteGroup(i)
case 'applyMove':return moveArt(v)
case 'borrowOne':{let m=libraryItems()[i].m;galFilter='mine';galSort=2;galQuery='';change(()=>s.media.push({...m,link:'',id:uid()}),'','',true);displayGallery();return toast('Image ajoutée sans copie supplémentaire')}






case 'newCopy':case 'newClean':{let t=val('sessionName');if(!t)return toast('Donne un titre à la session.');return newSession(k==='newClean'?fresh(t):{...exportState(),name:t})}



case 'copyJSON':$('#jsonText').focus();$('#jsonText').select();$('#jsonText').setSelectionRange(0,$('#jsonText').value.length);return;
case 'loadJSON':return run(()=>importJSON(val('jsonText')));


case 'exportLog':return download('Journal-Aussirath.md','# '+s.name+'\n\n'+[...s.log].reverse().map(e=>'## '+date(e.at)+' · '+cats[e.cat]+' · '+L[e.loc].name+'\n\n'+e.text+'\n\n').join('')+'## Vérités découvertes\n\n'+T.filter((t,i)=>s.ts[i]>=3).map(t=>'- '+t.name).join('\n')+'\n\n## Intrigues\n\n'+Q.map((q,i)=>'- '+q.name+' · '+qst[s.qs[i]]).join('\n'),'text/markdown;charset=utf-8');
case 'font':book.font=Math.max(17,Math.min(23,book.font+i));store();return render();
case 'showTime':s.showTime=!s.showTime;store();return render();
case 'chrono':if(s.start){s.elapsed+=Date.now()-s.start;s.start=0}else{s.start=Date.now();s.showTime=true}store();return render();
case 'zero':if(confirm('Réinitialiser la durée ?'))change(()=>{s.elapsed=s.start=0});return;
case 'checkCache':return checkOffline(true);
default:if(Object.hasOwn(mTitle,k))go(action)
}});
function markText(id,text){s.marks=s.marks.filter(m=>m.id!==id);if(text)s.marks.push({id,text})}
document.addEventListener('keydown',e=>{if(busy)return;if($('#viewer').innerHTML){if(e.key==='Escape')$('.exit').click();return}if(e.key==='Escape'&&top())back();if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)){e.preventDefault();query='';go('search')}});
async function checkOffline(show=false){try{if(globalThis.assets){offline=Object.keys(globalThis.assets).length>=60}else{if(!navigator.serviceWorker||!isSecureContext)throw Error();let reg=await navigator.serviceWorker.register('./sw.js');await Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(no,20000))]);let channel=new MessageChannel;offline=await new Promise(ok=>{channel.port1.onmessage=e=>ok(e.data);reg.active.postMessage('check',[channel.port2]);setTimeout(()=>ok(false),8000)})}}catch{offline=false}sync();if(show){drawModal();toast(offline?'Ressources locales vérifiées':'Cache indisponible. Utilise le fichier autonome ou HTTPS.')}}

// Sessions and media share a transactional database. Save points contain references only.
let revision=0, queue=Promise.resolve(true), changed=false, lastError='', conflict=false, busy=false, fileBag=[], pending=[], selected=new Set(), galFilter='all',galQuery='', galSort=0, estimate={},currentExport='', cachedFiles=new Map(), ephemeral=new Map()
const fmt=n=>!Number.isFinite(n)?'Indisponible':n<1024?n+' o':(n<1048576?(n/1024).toFixed(1)+' Ko':n<1073741824?(n/1048576).toFixed(1)+' Mo':(n/1073741824).toFixed(2)+' Go').replace('.',',')
const dataSize=x=>new Blob([JSON.stringify(x)]).size
const localKey='Aussirath-Grimoire-v3',pack=()=>({book,backup}), readLocal=key=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
const sessionCopy=(v=s)=>{let o=copy(v);if(o.start){o.elapsed+=Math.max(0,Date.now()-o.start);o.start=0}return o}
function prepare(v){
 v.sid ||=uid(); v.media ||= []; v.labels ||= [];v.photoInfo ||= {};v.when ||=Date.now()
 return v
}
const problem=e=>e?.name==='QuotaExceededError'?'Stockage plein. Exporte la partie et libère de l’espace.':e?.message||'Écriture impossible. Exporte la partie.'
async function run(fn){
 if(busy)return
 busy=true;document.body.classList.add('waiting')
 try{await fn()}catch(err){toast(problem(err))}finally{busy=false;document.body.classList.remove('waiting')}
}
function atomic(payload,assets=new Map(),migrate=false,remove=[]){
 if(conflict)throw Error('Une autre fenêtre a modifié la partie. Exporte puis recharge.')
 if(!db){
  if(assets.size)throw Error('Les images nécessitent IndexedDB. Utilise la version installée.')
  let prev=readLocal(localKey)
  if((prev?.revision||0)!==revision){conflict=true;throw Error('La partie a changé dans une autre fenêtre.')}
  localStorage.setItem(localKey,JSON.stringify({...payload,revision:revision+1}));revision++;return Promise.resolve()
 }
 return new Promise((ok,no)=>{
  const tx=db.transaction('pages','readwrite'),a=tx.objectStore('pages'),r=a.get('rev3')
  let failure
  tx.oncomplete=()=>{revision++;ok()}
  tx.onabort=()=>no(failure||tx.error||Error('Écriture interrompue'))
  r.onsuccess=()=>{
   if((r.result||0)!==revision){conflict=true;failure=Error('Autre fenêtre active. Exporte ta session et recharge.');tx.abort();return}
   try{
    for(let [key,asset] of assets)a.put(asset,'img:'+key)
    for(let key of remove)a.delete('img:'+key)
    a.put(payload,'state3');a.put(revision+1,'rev3')
    if(migrate){a.delete('book');a.delete('backup')}
   }catch(e){failure=e;tx.abort()}
  }
 })
}
function persist(payload,assets,migrate=false,remove=[]){
 let k=++serial;saving=true;sync()
 queue=queue.then(()=>atomic(payload,assets,migrate,remove)).then(()=>{
  storageOK=true;lastError='';return true
 },err=>{storageOK=false;lastError=problem(err);toast(lastError);return false}).finally(()=>{if(k===serial)saving=false;sync()})
 return queue
}
function store(){s.when=Date.now();changed=true;return persist(copy(pack()))}
function checkpoint(list,part,kind='auto'){
 const c={sid:part.sid,at:Date.now(),kind,state:sessionCopy(part)}
 let n=0
 return [c,...list].filter(x=>x.sid!==c.sid||x.kind!==kind||++n<=5)
}
async function snapshot(manual=true){
 if(!manual&&(!changed||busy||conflict))return
 const current=s.sid, next=checkpoint(backup,s,manual?'manual':'auto')
 const old=backup;backup=next;changed=false
 if(await persist(copy(pack()))){
  if(manual){toast('Point enregistré · '+s.name);if(['sessions','backup'].includes(top()))drawModal()}
 }else if(backup===next&&current===s.sid){backup=old;changed=true}
}
async function openSession(j,newPart=null,assets=new Map()){
 if(!newPart&&j===book.current){stack=[];return render()}
 const next=copy(book),refs=changed?checkpoint(backup,s):backup
 next.sessions[book.current]=sessionCopy()
 if(newPart){prepare(newPart);newPart.sid=uid();newPart.start=0;newPart.when=Date.now();next.sessions.push(newPart);j=next.sessions.length-1}
 if(!next.sessions[j])throw Error('Session introuvable.')
 next.current=j
 if(!await persist({book:next,backup:refs},assets))return
 backup=refs;book=next;s=book.sessions[j];changed=false
 historyList=[];stack=[];pm=tf=jm=-1;here=false;sl=s.loc;sm=ss='';atlas={x:0,y:0,z:1}
 selected.clear();release();render(true);toast('Session ouverte · '+s.name)
}
function newSession(v){return run(()=>openSession(-1,v))}
function sessionHub(){
 const cards=book.sessions.map((v,i)=>({v,i})).sort((a,b)=>(b.i===book.current)-(a.i===book.current)||b.v.when-a.v.when)
 return '<div class="sessionNow">'+flair('En cours · Acte '+roman[s.act],'CircleCheck')+subtitle(s.name)+
 '<small>'+esc(L[s.loc].name)+' · '+s.log.length+(s.log.length===1?' entrée · ':' entrées · ')+s.media.length+(s.media.length===1?' image ajoutée':' images ajoutées')+'</small>'+
 line(btn('snapshot','Save','Sauvegarder','goldBtn'),btn('saveAs','FileDown','Exporter'),ib('renameSession:'+book.current,'Pencil','Renommer'))+
 '<small>'+(storageOK?'Sauvegarde automatique active. « Sauvegarder » crée une copie locale datée.':esc(lastError||'Stockage temporaire. Exporte avant de fermer.'))+'</small></div>'+
 line(btn('new','Plus','Nouvelle session','primary'),btn('import','Upload','Importer un JSON'),btn('backup','History','Restaurer'))+
 heading('Mes sessions · '+cards.length,'BookOpen')+
 join(cards,({v,i})=>'<div class="sessionItem '+(i===book.current?'active':'')+'">'+row('switch:'+i,v.name,(i===book.current?'En cours':'Ouvrir')+' · '+date(v.when)+' · '+L[v.loc].name,im(pic(v.loc),'thumb'))+ib('manage:'+i,'Ellipsis','Gérer '+v.name)+'</div>')+
 line(btn('storage','HardDrive','Stockage local'),btn('textSave','FileText','Copier ou coller'))+
 '<small>Les imports du Grimoire V2 et V3 créent une session distincte. Un groupe peut réutiliser les images d’une autre partie via la galerie.</small>'
}
function manage(i){
 let v=book.sessions[i]
 return subtitle(v.name,L[v.loc].name+' · Acte '+roman[v.act])+
 line(btn('switch:'+i,'BookOpen','Ouvrir','primary'),btn('renameSession:'+i,'Pencil','Renommer'),btn('clone:'+i,'Copy','Dupliquer'))+
 line(btn('saveAs:'+i,'Download','Exporter'),btn('backup:'+i,'History','Copies locales'))+
 (i===book.current?empty('Ouvre une autre session avant de retirer celle-ci.'):btn('removeSession:'+i,'Trash2','Retirer la session','danger'))
}
function recoverSheet(i){
 let v=book.sessions[Number.isInteger(i)?i:book.current],ids=backup.flatMap((x,j)=>x.sid===v.sid||x.kind==='legacy'?[j]:[])
 return subtitle(v.name,'Une restauration ouvre une copie indépendante. Les cinq derniers points manuels et les cinq derniers points automatiques de chaque partie sont conservés.')+
 list(ids,j=>row('recover:'+j,date(backup[j].at)+' · '+({auto:'Automatique',manual:'Manuel',legacy:'Ancienne version'}[backup[j].kind]),backup[j].state.name+' · '+L[backup[j].state.loc].name+' · '+backup[j].state.log.length+' entrées',icon('History')),'Aucune copie datée pour cette session.')
}
async function removeSession(i){
 if(i===book.current||!confirm('Retirer « '+book.sessions[i].name+' » et ses points de restauration de cet appareil ? Exporte-la avant de continuer.'))return
 let next=copy(book),refs=backup.filter(b=>b.sid!==next.sessions[i].sid)
 next.sessions.splice(i,1);if(next.current>i)next.current--
 if(await persist({book:next,backup:refs})){book=next;s=book.sessions[book.current];backup=refs;back()}
}
function readMedia(key){return db?access('img:'+key):Promise.resolve(ephemeral.get(key))}
function usedKeys(){return new Set([...book.sessions,...backup.map(b=>b.state),...historyList].flatMap(v=>v.media.map(m=>m.key)))}
async function stats(){
 let mgr=navigator.storage,cap={},pins=null,keys=[]
 try{cap=await mgr?.estimate?.()||{}}catch{}
 try{pins=await mgr?.persisted?.()}catch{}
 if(db)keys=await new Promise((ok,no)=>{const a=db.transaction('pages').objectStore('pages').getAllKeys();a.onsuccess=()=>ok(a.result.filter(x=>String(x).startsWith('img:')).map(x=>x.slice(4)));a.onerror=()=>no(a.error)})
 let refs=usedKeys(),lost=[...refs].filter(k=>!keys.includes(k)&&!ephemeral.has(k))
 const sizes=new Map([...book.sessions,...backup.map(b=>b.state),...historyList].flatMap(v=>v.media.map(m=>[m.key,m.size||0])))
 estimate={...cap,pins,free:keys.filter(k=>!refs.has(k)),lost,bytes:[...sizes.values()].reduce((a,b)=>a+b,0),count:sizes.size}
}
function storageSheet(){
 let o=estimate,kv=(n,v)=>'<div class="metric"><span>'+esc(n)+'</span><b>'+esc(v)+'</b></div>'
 return flair('Sur cet appareil','HardDrive')+subtitle('Stockage local')+
 kv('Écriture',storageOK?(db?'IndexedDB':'Stockage limité'):'Échec')+
 kv('Médias importés uniques',(o.count||0)+' · '+fmt(o.bytes))+
 kv('Sessions et points de reprise',fmt(dataSize(pack())))+
 kv('Espace utilisé par le site',fmt(o.usage))+kv('Quota estimé du site',fmt(o.quota))+
 kv('Protection',o.pins===true?'Accordée':o.pins===false?'Non accordée':'Non vérifiable')+
 (o.quota?'<progress max="100" value="'+Math.min(100,100*o.usage/o.quota)+'"></progress>':'')+
 (lastError?block('Dernière erreur',lastError,'TriangleAlert','warm'):'')+
 (o.lost?.length?block('Médias manquants',o.lost.length+' fichiers à rétablir à partir d’un export complet.','TriangleAlert','warm'):'')+
 line(btn('protect','Shield','Demander la protection','primary'),btn('refreshStore','RefreshCw','Actualiser'))+
 block(offline?'Ressources hors ligne vérifiées':'Ressources à vérifier',globalThis.assets?'Fichier autonome. Les ressources d’origine sont intégrées.':offline?'Le cache contient les ressources de jeu. Ouvre l’app depuis son icône pour le test en mode avion.':'Ouvre l’app en HTTPS et vérifie le cache avec une connexion disponible.','WifiOff')+
 line(btn('checkCache','CircleCheck','Vérifier'),btn('saveAs','Download','Exporter vers Fichiers'))+
 block('Copies automatiques','Un point de restauration après cinq minutes de modifications, à la mise en arrière-plan et au changement de session si la partie a changé. La capacité indiquée concerne le site entier. Le navigateur décide de la protection. Conserve une copie externe.')+
 (o.free?.length?btn('cleanup','Trash2','Nettoyer '+o.free.length+' images sans référence'):'')
}
async function refreshStore(){await stats();if(top()==='storage')drawModal();else go('storage')}
async function protect(){try{if(!navigator.storage?.persist)return toast('Demande indisponible sur ce navigateur.');let ok=await navigator.storage.persist();await refreshStore();toast(ok?'Protection accordée':'Protection non accordée. Garde un export externe.')}catch{toast('Demande indisponible. Garde un export externe.')}}
async function cleanup(){await stats();if(!estimate.free.length||!confirm('Supprimer uniquement les médias détachés de toutes les sessions, de l’historique et des sauvegardes ?'))return
 if(await persist(copy(pack()),new Map(),false,estimate.free)){release();await refreshStore();toast('Nettoyage terminé')}}
function settings(){
 return '<div class="brandcard">'+im('dragon-192.png')+'<div>'+flair('Aussirath · V3')+subtitle('Le Grimoire du MJ')+'</div></div>'+
 row('sessions','Mes sessions',s.name,icon('BookOpen'))+row('storage','Stockage local',storageOK?'Sauvegarde locale active':'Exporter la partie',icon('HardDrive'))+
 line(btn('snapshot','Save','Sauvegarder','primary'),btn('saveAs','Download','Exporter'),btn('import','Upload','Importer'))+
 block(offline?'Ressources hors ligne vérifiées':'Disponibilité hors ligne',globalThis.assets?'Fichier autonome avec ressources intégrées.':offline?'Toutes les ressources prévues sont en cache.':'Vérifie le cache pendant que la connexion est disponible.','WifiOff')+
 line(btn('checkCache','RefreshCw','Vérifier'),btn('backup','History','Restaurer'))+
 heading('Taille de lecture','Glasses')+line(ib('font:-1','Minus','Réduire'),book.font+' px',ib('font:1','Plus','Agrandir'))+line(btn('act','Clock3','Rythme et minuterie'),btn('gallery','Images','Galerie'))+
 block('Repères','Préparation du 19/12/2026 · D&D 5e (2014). Les liens entre fiches sont des suggestions. Gordon remplace Marek. Les emplacements déduits de la carte sont modifiables.')
}


function blobFromURI(uri){
 const m=/^data:(image\/(?:jpeg|jpg|webp|png|gif|avif|bmp|heic|heif));base64,/i.exec(uri)
 if(!m)throw Error('Format d’image non pris en charge.')
 const raw=atob(uri.slice(m[0].length)),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return new Blob([bytes],{type:m[1]})
}
async function digest(blob){
 if(!globalThis.crypto?.subtle)return uid()
 const hashed=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 return Array.from(new Uint8Array(hashed),n=>n.toString(16).padStart(2,'0')).join('')
}
async function stageMedia(blob,staged){
 let key=await digest(blob)
 if(!staged.has(key)&&!(await readMedia(key)))staged.set(key,blob)
 return {key,size:blob.size,type:blob.type}
}
async function normalizeMedia(v,staged){
 prepare(v)
 for(let m of v.media){
  if(m.url){Object.assign(m,await stageMedia(blobFromURI(m.url),staged));delete m.url}
  if(!m.key)throw Error('Illustration incomplète.')
  m.id ||=uid()
 }
}
function release(){for(let url of cachedFiles.values())URL.revokeObjectURL(url);cachedFiles.clear()}
async function loadAsset(img){
 let key=img.dataset.blob
 try{
  if(!cachedFiles.has(key)){
   let blob=await readMedia(key)
   if(!blob||!(blob instanceof Blob))throw Error()
   if(!img.isConnected)return
   if(!cachedFiles.has(key))cachedFiles.set(key,URL.createObjectURL(blob))
  }
  img.src=cachedFiles.get(key)
 }catch{img.alt='Image indisponible'}
}
const observe=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){observe.unobserve(e.target);loadAsset(e.target)}}),{rootMargin:'140px'}):null
function hydrate(){
 observe?.disconnect()
 for(let el of all('img[data-blob]:not([src])'))observe?observe.observe(el):loadAsset(el)
}
function assetTag(u,c=''){
 const key=u.startsWith('custom')?s.media[+u.slice(6)]?.key:u.startsWith('blobkey-')?u.slice(8):null
 return key?'<img alt="" class="'+c+'" data-blob="'+esc(key)+'">':'<img alt="" class="'+c+'" src="'+esc(src(u))+'">'
}
async function boot(){
 let prev,oldPoints=[],migrate=false,staged=new Map()
 try{
  try{db=await new Promise((ok,no)=>{const r=indexedDB.open('Aussirath-Grimoire',1);r.onupgradeneeded=()=>r.result.createObjectStore('pages');r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=no})}catch{db=null}
  let local=readLocal(localKey)
  if(db){
   revision=await access('rev3')||0
   prev=await access('state3')
  }
  if(!prev&&local){prev=local;if(!db)revision=prev.revision||0}
  if(prev){
   book=prev.book;backup=prev.backup
   if(book.v!==3)throw Error('Version de stockage inconnue')
  }else{
   let legacy=db?await access('book'):null
   if(legacy?.v===2){oldPoints=(await access('backup'))||[];migrate=true}
   else legacy=readLocal('aussirath-v2')
   if(legacy?.v===2)book=legacy
   book.v=3
   for(let v of book.sessions)await normalizeMedia(v,staged)
   for(let v of oldPoints){await normalizeMedia(v,staged);backup.push({sid:v.sid,state:v,at:v.when,kind:'legacy'})}
   if(!db&&staged.size)throw Error('Anciennes images détectées. Rouvre cette copie avec IndexedDB activé.')
   if(!await persist(copy(pack()),staged,migrate)&&migrate)throw Error('Migration interrompue. La base précédente est conservée.')
  }
  s=book.sessions[book.current];sl=s.loc;storageOK=!lastError
  render();checkOffline()
  setInterval(()=>snapshot(false),300000)
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')snapshot(false)})
  window.addEventListener('pagehide',()=>snapshot(false))
 }catch(err){
  $('#app').innerHTML='<div style="padding:32px">'+subtitle('Chargement interrompu',problem(err))+'<p>Ferme les autres fenêtres du Grimoire puis réessaie sans effacer les données du site.</p><button id="restart">Réessayer</button></div>'
  $('#restart').onclick=()=>location.reload()
 }
}
function checkPart(v){
 const ok=(x,max)=>Number.isInteger(x)&&x>=0&&x<max,ints=(xs,max)=>Array.isArray(xs)&&xs.every(x=>ok(x,max))
 if(!v||Object.entries(fresh()).some(([k,t])=>typeof t!==typeof v[k]||Array.isArray(t)!==Array.isArray(v[k])||v[k]===null))throw Error()
 const validLink=x=>{if(x==='')return true;if(typeof x!=='string'||!/^(p|l|q|t|w|hero|scene):[0-9]+$/.test(x))return false
 let [k,i]=x.split(':');return ok(+i,{p:P.length+v.custom.length,l:L.length,q:7,t:10,w:8,hero:3,scene:225}[k])}
 if(!ok(v.loc,L.length)||!ok(v.view,7)||!ok(v.act,4)||!ok(v.side,4)||!ok(v.tab,4)||!ints(v.visited,15)||!ints(v.shown,15)||!ints(v.hints,30)||!ints(v.played,225)||!ints(v.skipped,225)||!v.pins.every(validLink)||v.qs.length!==7||v.ts.length!==10||!ints(v.qs,7)||!ints(v.ts,5)||v.points.length!==3||!ints(v.points,1e9)||!v.custom.every(x=>typeof x.name==='string')||!v.log.every(x=>ok(x.loc,15)&&ok(x.cat,cats.length)&&typeof x.text==='string'&&validLink(x.link))||!Object.values(v.xy).every(a=>Array.isArray(a)&&a.length===2&&a.every(z=>Number.isFinite(z)&&z>=0&&z<=100))||!v.marks.every(m=>Number.isSafeInteger(m.id)&&m.id>=0&&(m.id<15||v.xy[m.id]))||!v.media.every(m=>typeof m.name==='string'&&validLink(m.link||'')&&typeof m.url==='string')||!Object.values(v.status).every(a=>ok(a,pst.length))||!Object.values(v.where).every(a=>ok(a,15)))throw Error()
 if(v.labels!=null&&(!Array.isArray(v.labels)||!v.labels.every(o=>typeof o.id==='string'&&/^[a-z0-9-]+$/.test(o.id)&&typeof o.name==='string'&&/^#[a-f0-9]{6}$/i.test(o.color))))throw Error()
 if(!v.photoInfo||typeof v.photoInfo!=='object'||Array.isArray(v.photoInfo))v.photoInfo={}
 if(Object.values(v.photoInfo).some(o=>!o||typeof o!=='object'||Array.isArray(o)))throw Error()
 for(let k in v.changes)if(k.startsWith('p')&&typeof v.changes[k].name!=='string')throw Error()
}
async function importJSON(text){
 let v,staged=new Map()
 try{
  let b=JSON.parse(text)
  if(!['Aussirath-2','Aussirath-3'].includes(b.format))throw Error()
  v=b.session;checkPart(v)
  v.media=v.media.map(m=>({url:m.url,name:m.name,link:m.link||'',id:/^[a-z0-9-]+$/.test(m.id||'')?m.id:uid()}))
  await normalizeMedia(v,staged)
 }catch{throw Error('Import annulé. Choisis une sauvegarde JSON complète du Grimoire V2 ou V3.')}
 v.name+=' · import'
 await openSession(-1,v,staged)
}
async function sessionData(i){
 let v=sessionCopy(book.sessions[i])
 for(let m of v.media){
  let blob=await readMedia(m.key)
  if(!blob)throw Error('Image manquante · '+m.name)
  m.url=await readFile(blob);delete m.key
 }
 return JSON.stringify({format:'Aussirath-3',exportedAt:Date.now(),session:v})
}
const clean=n=>String(n).replace(/[\\/:*?"<>|\u0000-\u001f]/g,'-').trim().slice(0,100)||'Aussirath'
async function exportFile(i=book.current,asText=false){
 currentExport=await sessionData(i)
 if(asText)return go('textSave')
 fileBag=[new File([currentExport],clean(book.sessions[i].name)+'-'+Date.now()+'.json',{type:'application/json'})]
 currentExport='';go('out')
}
async function archiveFiles(files){
 // Uncompressed ZIP for already compressed images, with UTF-8 filenames.
 const parts=[],central=[],table=range(256).map(n=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0})
 let pos=0,bytes=0
 for(let f of files){
  let name=new TextEncoder().encode(f.name),a=new Uint8Array(await f.arrayBuffer()),crc=0xffffffff
  for(let n of a)crc=table[(crc^n)&255]^(crc>>>8)
  const h=new Uint8Array(30),d=new DataView(h.buffer)
  d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint16(6,2048,true);d.setUint16(12,33,true);d.setUint32(14,(crc^0xffffffff)>>>0,true);d.setUint32(18,a.length,true);d.setUint32(22,a.length,true);d.setUint16(26,name.length,true)
  const c=new Uint8Array(46),v=new DataView(c.buffer)
  v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);c.set(h.subarray(4),6);v.setUint32(42,pos,true)
  parts.push(h,name,f);central.push(c,name);bytes+=46+name.length;pos+=30+name.length+f.size
  if(pos>0xffffffff||files.length>65535)throw Error('Sélection trop volumineuse. Exporte en plusieurs lots.')
 }
 let end=new Uint8Array(22),d=new DataView(end.buffer)
 d.setUint32(0,0x06054b50,true);d.setUint16(8,files.length,true);d.setUint16(10,files.length,true);d.setUint32(12,bytes,true);d.setUint32(16,pos,true)
 return new Blob([...parts,...central,end],{type:'application/zip'})
}
function nativeOK(){try{return !!navigator.share&&(!navigator.canShare||navigator.canShare({files:fileBag}))}catch{return false}}
function outputSheet(){
 const one=fileBag.length===1,pub=fileBag[0]?.type!=='application/json'
 return flair(pub?'Illustrations seules':'Partie complète · confidentiel','FileDown')+
 subtitle(one?fileBag[0].name:fileBag.length+' illustrations',fmt(fileBag.reduce((a,f)=>a+f.size,0)))+
 (pub?'<p>Aucune note du MJ n’est jointe. Vérifie les noms des fichiers et les éventuelles métadonnées des images avant le partage.</p>':'<p>Cette sauvegarde contient le journal, les secrets suivis et tes illustrations personnelles. Les ressources d’origine restent dans le Grimoire.</p>')+
 line(nativeOK()?btn('sendFiles','Share2','Partager','primary'):'',btn('saveFiles','Download',one?'Enregistrer le fichier':'Enregistrer le ZIP','goldBtn'))+
 (!nativeOK()?empty('Le partage direct de cette sélection est indisponible ici. Enregistre le fichier puis partage-le depuis Fichiers.'):'')+
 (pub?join(fileBag,f=>'<small>'+esc(f.name)+'</small>'):btn('fileText','FileText','Copier le texte'))
}
async function sendFiles(){
 try{await navigator.share({files:fileBag,title:fileBag.length===1?fileBag[0].name:'Illustrations'})}
 catch(e){if(e.name!=='AbortError')toast('Partage indisponible. Utilise Enregistrer.');return}
 if(fileBag[0].type!=='application/json'){
  for(let key of selected)photoMeta(key).sent=Date.now()
  selected.clear();store()
 }
 back();toast('Partage terminé')
}
async function saveFiles(){
 const a=fileBag[0]
 if(fileBag.length===1)download(a.name,a,a.type)
 else download('Illustrations-'+Date.now()+'.zip',await archiveFiles(fileBag),'application/zip')
 toast('Téléchargement demandé')
}


const baseCats=[['Lieux','#80bdd8'],['Portraits','#dca763'],['Plans','#80caa9'],['Scènes','#ad95df'],['Mes images','#eb9992']]
const groups=()=>baseCats.map(([name,color],i)=>({id:'c'+i,name,color})).concat(s.labels||[])
const photoMeta=k=>{s.photoInfo||={};return s.photoInfo[k]||=( {})}
function photos(){
 let items=[...range(10).map(i=>[pic(i),L[i].name,0,'l:'+i]),...range(24).map(i=>[portrait(i),P[i].name,1,'p:'+i]),...range(15).map(i=>[mapPic(i),'Plan · '+L[i].name,2,'l:'+i]),...range(7).map(i=>['i/q'+i+'.jpg',Q[i].name,3,'q:'+i]),['i/edern.jpg','Edern sous la glace',3,'p:6'],...range(3).map(i=>['i/e'+i+'.jpg',E[i].name,3,'']),...s.media.map((m,i)=>['custom'+i,m.name,4,m.link,m])]
 return items.map(([u,n,c,l,m],i)=>{
  let key=m?'user-'+m.id:u,a=s.photoInfo?.[key]||{}
  return {u,i,key,name:String(a.name||n),cat:a.cat||'c'+c,link:m?m.link:l,custom:m,sent:a.sent,order:a.order??i}
 })
}
function galleryItems(){
 let items=photos().filter(o=>(galFilter==='all'||o.cat===galFilter||galFilter==='mine'&&o.custom||galFilter==='selected'&&selected.has(o.key))&&norm(o.name).includes(norm(galQuery)))
 if(galSort===1)items.sort((a,b)=>a.name.localeCompare(b.name,'fr'));else if(galSort===2)items.sort((a,b)=>b.i-a.i);else items.sort((a,b)=>a.order-b.order)
 return items
}
function grid(){
 let a=galleryItems(),g=groups()
 return a.length?join(a,o=>{
  let yes=selected.has(o.key),cat=g.find(c=>c.id===o.cat)||g[4]
  return '<div class="art '+(yes?'marked':'')+'">'+
   btn('image:'+o.u,'',assetTag(o.u), 'artView','Afficher '+o.name)+ib('choose:'+o.i,yes?'CheckCircle2':'Circle',(yes?'Désélectionner ':'Sélectionner ')+o.name,'choose')+
   '<div class="artTag" style="border-color:'+cat.color+'"><div><b>'+esc(o.name)+'</b><small>'+esc(cat.name)+(o.sent?' · Partagée':'')+'</small></div>'+ib('art:'+o.i,'Ellipsis','Options pour '+o.name)+'</div></div>'
 }):empty('Aucune illustration pour cette sélection.')
}
function gallery(){
 const g=groups()
 return '<div class="gallerybar">'+line(btn('attach','ImagePlus','Importer','goldBtn'),btn('borrow','FolderOpen','Autre session'),btn('groups','Palette','Catégories'))+
 '<div class="galSearch"><input type="search" id="galSearch" placeholder="Rechercher une image" value="'+esc(galQuery)+'">'+sel('artSort',['Ordre manuel','Nom','Plus récentes'],galSort)+'</div>'+
 '<div class="cats">'+join([{id:'all',name:'Tout'}, {id:'mine',name:'Ajouts'},...g,{id:'selected',name:'Sélection'}],o=>btn('filterArt:'+o.id,'',(o.color?'<i style="background:'+o.color+'"></i>':'')+esc(o.name),galFilter===o.id?'sel':''))+'</div>'+
 '<div class="artActions">'+line(btn('chooseAll','CheckCheck',selected.size?selected.size+(selected.size===1?' sélectionnée':' sélectionnées'):'Tout choisir'),...(selected.size?[ib('clearSelection','X','Vider la sélection'),btn('sendArt','Share2','Partager','primary'),btn('moveArt','FolderSync','Classer'),ib('removeArt','Trash2','Retirer les ajouts sélectionnés')]:[]))+'</div></div><div class="artGrid" id="artGrid">'+grid()+'</div>'
}
function displayGallery(){drawModal();if(top()==='gallery')$('#sheet').scrollTop=0}
function linkChoices(){return [...range(15).map(i=>'l:'+i),...people().map(i=>'p:'+i),...range(7).map(i=>'q:'+i),...range(10).map(i=>'t:'+i)]}
function artSheet(i){
 let o=photos()[i],gs=groups()
 return photo(o.u)+field('photoName','Nom du fichier partagé',o.name)+
 heading('Catégorie','Palette')+sel('artLabel',gs.map(c=>c.name),gs.findIndex(c=>c.id===o.cat))+
 (o.custom?heading('Lier à une fiche','Link2')+sel('artLink',['Galerie seule',...linkChoices().map(nameOf)],linkChoices().indexOf(o.link),-1):'')+
 line(btn('applyArt:'+i,'Save','Enregistrer','primary'),btn('sendArt:'+i,'Share2','Partager'),btn('image:'+o.u,'Maximize2','Afficher'))+
 line(btn('upArt:'+i,'ArrowUp','Avancer'),btn('downArt:'+i,'ArrowDown','Reculer'))+
 (o.custom?line(pill(fmt(o.custom.size)),btn('removeArt:'+i,'Trash2','Retirer de la partie','danger')):'')+
 (o.sent?block('Dernier partage',date(o.sent),'Share2'):'')
}
function customLabels(){
 return line(btn('groupEdit','FolderPlus','Nouvelle catégorie','primary'))+
 list((s.labels||[]).map((_,i)=>i),i=>row('groupEdit:'+i,s.labels[i].name,photos().filter(p=>p.cat===s.labels[i].id).length+' images','<span class="num" style="color:'+s.labels[i].color+'">'+icon('FolderOpen')+'</span>'),'Crée une catégorie avec son nom et sa couleur. Les cinq catégories d’origine restent disponibles.')
}
function groupEdit(i){
 let c=s.labels?.[i]
 return field('groupName','Nom de la catégorie',c?.name||'')+'<label>Couleur<input id="groupColor" type="color" value="'+(c?.color||'#82ccdd')+'"></label>'+line(btn('setGroup:'+(c?i:'new'),'Check','Enregistrer','primary'),c?btn('delGroup:'+i,'Trash2','Supprimer','danger'):'')
}
function groupCommit(i){
 let name=val('groupName'),color=val('groupColor')
 if(!name)return toast('Donne un nom à la catégorie.')
 if(groups().some(o=>norm(o.name)===norm(name)&&o.id!==s.labels[i]?.id))return toast('Ce nom existe déjà.')
 change(()=>{if(s.labels[i])Object.assign(s.labels[i],{name,color});else s.labels.push({id:uid(),name,color})},'','',true)
}
function deleteGroup(i){
 if(!confirm('Reclasser ces images dans leurs catégories d’origine ?'))return
 let key=s.labels[i].id;galFilter='all'
 change(()=>{for(let a of Object.values(s.photoInfo))if(a.cat===key)delete a.cat;s.labels.splice(i,1)},'','',true)
}
function applyArt(i){
 let o=photos()[i],name=val('photoName'),cat=groups()[+$('#sheet select[data-do="artLabel"]').value].id
 let link=o.custom?linkChoices()[+$('#sheet select[data-do="artLink"]').value]||'':o.link
 if(!name)return toast('Nom manquant')
 galFilter='all';galQuery=''
 change(()=>{Object.assign(photoMeta(o.key),{name,cat});if(o.custom)Object.assign(o.custom,{name,link})},'','',true)
}
function orderArt(i,d){
 const a=galleryItems(),j=a.findIndex(o=>o.i===i)
 if(!a[j+d])return toast('Fin du classement.')
 const full=photos().sort((x,y)=>x.order-y.order),x=full.findIndex(o=>o.i===i),y=full.findIndex(o=>o.i===a[j+d].i)
 ;[full[x],full[y]]=[full[y],full[x]]
 galSort=0;change(()=>full.forEach((v,n)=>photoMeta(v.key).order=n),'','',true)
}
function moveArt(cat){
 const records=photos().filter(o=>selected.has(o.key))
 galFilter=cat;galQuery='';selected.clear()
 change(()=>records.forEach(o=>photoMeta(o.key).cat=cat),'','',true);displayGallery()
}
function removeArt(i){
 let a=photos().filter(o=>o.custom&&(Number.isInteger(i)?o.i===i:selected.has(o.key)))
 if(!a.length)return toast('Seules tes images ajoutées peuvent être retirées.')
 if(!confirm('Retirer '+a.length+' image(s) de cette session ? Les autres parties et les points de restauration sont conservés.'))return
 selected.clear();galFilter='all';change(()=>{s.media=s.media.filter(m=>!a.some(o=>o.custom===m));a.forEach(o=>delete s.photoInfo[o.key])},'','',top().startsWith('art:'))
}
function prepareImages(files){
 pending.forEach(p=>URL.revokeObjectURL(p.url));pending=[]
 for(let f of files)if(/^image\/(jpeg|jpg|webp|png|gif|avif|bmp|heic|heif)$/i.test(f.type)){
  pending.push({file:f,name:f.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(f)})
 }
 if(!pending.length)return toast('Sélectionne des images au format PNG, JPEG, WebP ou compatible.')
 go('pending')
}
function previewImages(){
 let cat=groups().findIndex(g=>g.id===galFilter)
 return subtitle('Importer '+pending.length+(pending.length===1?' image':' images'),fmt(pending.reduce((a,p)=>a+p.file.size,0))+' · '+s.name)+
 line(sel('quality',['Garder les originaux','Alléger les photos à 2 560 px'],0),btn('keepImages','Check','Importer','primary'))+
 '<small>Le mode allégé réduit les grandes photos JPEG et WebP. Choisis les originaux pour les plans, les transparences et les animations.</small>'+
 join(pending,(p,j)=>'<div class="pending">'+im(p.url,'thumb')+'<div>'+field('pendingName'+j,'Nom',p.name)+sel('pendingCat:'+j,groups().map(c=>c.name),cat<0?4:cat)+'</div></div>')
}
async function compact(f){
 if(!['image/jpeg','image/webp'].includes(f.type))return f
 const url=URL.createObjectURL(f)
 try{
  let image=new Image();image.src=url;await image.decode()
  let r=2560/Math.max(image.naturalWidth,image.naturalHeight)
  if(r>=1)return f
  let c=document.createElement('canvas');c.width=Math.round(image.naturalWidth*r);c.height=Math.round(image.naturalHeight*r)
  c.getContext('2d').drawImage(image,0,0,c.width,c.height)
  let blob=await new Promise(ok=>c.toBlob(ok,f.type,.89))
  return blob&&blob.size<f.size?blob:f
 }finally{URL.revokeObjectURL(url)}
}
async function keepImages(){
 const refs=new Map(),add=[],gs=groups(),q=+$('#sheet select[data-do="quality"]').value
 for(let [j,p] of pending.entries()){
  let data=await stageMedia(q?await compact(p.file):p.file,refs)
  let name=val('pendingName'+j)||p.name,id=uid(),cat=gs[+$('#sheet select[data-do="pendingCat:'+j+'"]').value].id
  add.push({id,name,cat,...data,link:target})
 }
 let next=copy(book),part=next.sessions[next.current]
 for(let {cat,...m} of add){part.media.push(m);part.photoInfo['user-'+m.id]={cat}}
 part.when=Date.now()
 if(!await persist({book:next,backup},refs))return
 remember();book=next;s=part;changed=true
 galFilter='mine';galQuery='';galSort=2;selected.clear();stack.pop();render();if(top()==='gallery')$('#sheet').scrollTop=0
 toast(add.length+(add.length===1?' image intégrée':' images intégrées'))
}
function libraryItems(){
 let seen=new Set(s.media.map(m=>m.key)),out=[]
 book.sessions.forEach((v,i)=>{if(v===s)return;for(let m of v.media)if(!seen.has(m.key)){seen.add(m.key);out.push({m,v})}})
 return out
}
function borrowSheet(){
 let a=libraryItems()
 return subtitle('Depuis une autre session','Les images sont partagées sur cet appareil. Le classement et les liens restent propres à chaque partie.')+
 list(a,({m,v},i)=>row('borrowOne:'+i,m.name,v.name,assetTag('blobkey-'+m.key,'thumb')),'Aucune autre image personnelle disponible.')
}
async function sendArt(i){
 let items=photos().filter(o=>Number.isInteger(i)?o.i===i:selected.has(o.key))
 if(!items.length)return toast('Sélectionne au moins une image.')
 let bag=[]
 for(let o of items){
  let blob
  if(o.custom)blob=await readMedia(o.custom.key)
  else{
   let res=await fetch(src(o.u))
   if(!res.ok)throw Error('Illustration indisponible · '+o.name)
   blob=await res.blob()
  }
  if(!blob)throw Error('Fichier manquant · '+o.name)
  const type=o.custom?.type|| (o.u.endsWith('.webp')?'image/webp':'image/jpeg')
  const ext=type==='image/jpeg'?'jpg':type.split('/')[1],base=clean(o.name).replace(/\.(png|jpe?g|webp|gif|avif|bmp|heif|heic)$/i,'')
  let name=base+'.'+ext,n=1
  while(bag.some(f=>f.name===name))name=base+'-'+(++n)+'.'+ext
  bag.push(new File([blob],name,{type}))
 }
 selected=new Set(items.map(o=>o.key));fileBag=bag;go('out')
}


function toggleChoice(k){if(selected.has(k))selected.delete(k);else selected.add(k);drawModal()}
function cleanPanels(){
 if(!stack.some(x=>x.id==='pending')&&pending.length){pending.forEach(p=>URL.revokeObjectURL(p.url));pending=[]}
 if(!stack.some(x=>x.id==='out'))fileBag=[]
 if(!stack.some(x=>x.id==='textSave'))currentExport=''
 queueMicrotask(hydrate)
}
$('#pic').onchange=e=>{if(e.target.files.length)prepareImages([...e.target.files]);e.target.value=''}
$('#load').onchange=e=>{let f=e.target.files[0];e.target.value='';if(f)run(async()=>importJSON(await f.text()))}
document.addEventListener('input',e=>{if(e.target.id==='galSearch'){galQuery=e.target.value;$('#artGrid').innerHTML=grid();hydrate()}})



boot();
})();
