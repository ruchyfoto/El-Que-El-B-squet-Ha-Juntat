(function(){
'use strict';
var CATS=[
 {k:'detall',n:'Un detall',p:1,e:'Bon dia, que tinguis un dia genial'},
 {k:'maca',n:'Una cosa maca',p:2,e:'Avui t\'he trobat molt guapa o guapo'},
 {k:'molt',n:'Molt maca',p:3,e:'Em fas riure com ningú'},
 {k:'cor',n:'Al cor',p:5,e:'Et trobo a faltar i et vull molt'},
 {k:'peli',n:'De pel·lícula',p:10,e:'M\'ha fet plorar d\'alegria'}
];
var REPTE={k:'repte',n:'Repte de la setmana',p:5};
var CHALL=[
 'Digues-li una cosa que t\'ha fet somriure aquesta setmana.',
 'Recorda un moment que heu viscut a la pista.',
 'Digues una cosa que admires de la teva parella.',
 'Explica què és el que més trobes a faltar.',
 'Envia una nota de veu només per dir una cosa maca.',
 'Digues què t\'agrada del seu riure o de la seva manera de ser.',
 'Descriu un pla que vols fer quan us torneu a veure.',
 'Dona les gràcies per una cosa petita que ha fet per tu.',
 'Explica una cosa que has après gràcies a ella o ell.',
 'Escriu tres motius pels quals t\'ha alegrat el dia.',
 'Explica quin és el teu record preferit juntes o junts.',
 'Posa-li un renom nou i explica per què.'
];
var STEP=50;
var FACTS=[
 "Els pops tenen tres cors: dos envien la sang a les brànquies i un la fa arribar a la resta del cos.",
 "La mel gairebé no es fa malbé: s'han trobat pots de mel de milers d'anys en tombes egípcies que encara eren comestibles.",
 "El bàsquet el va inventar James Naismith el 1891. Els primers partits es jugaven amb cistelles de préssecs que tenien fons, i algú havia de pujar a recollir la pilota cada vegada que s'anotava.",
 "La cistella de bàsquet és a 3,05 metres d'alçada, i no ha canviat des de la primera, fa més de cent anys.",
 "El primer partit de bàsquet de la història es va jugar amb nou jugadors per equip.",
 "El rècord de punts en un partit de la NBA és de 100, de Wilt Chamberlain, el 1962.",
 "Pau Gasol va ser el primer jugador espanyol campió de la NBA, el 2009 amb els Lakers.",
 "Michael Jordan no va entrar a l'equip principal del seu institut el segon any. Diu que això el va motivar a entrenar més.",
 "La línia de triple de la FIBA és a 6,75 metres de la cistella.",
 "El bàsquet és esport olímpic masculí des del 1936, als Jocs de Berlín.",
 "Els flamencs neixen de color gris: el rosa els ve dels pigments dels aliments que mengen.",
 "A tot el món cauen uns 40 llamps cada segon.",
 "A Venus un dia dura més que un any: triga més a girar sobre si mateix que a fer la volta al Sol.",
 "Els plàtans són lleugerament radioactius pel potassi que contenen, però és totalment inofensiu.",
 "La llengua d'una balena blava pot pesar tant com un elefant.",
 "Els koales tenen empremtes dactilars gairebé idèntiques a les humanes.",
 "Austràlia té més camells salvatges que cap altre país del món.",
 "Els wombats fan caques en forma de cub.",
 "Austràlia és més ampla que el diàmetre de la Lluna.",
 "A Austràlia les estacions són al revés que aquí: Nadal arriba en ple estiu.",
 "La Gran Barrera de Corall és l'estructura viva més gran del món i fa uns 2.300 quilòmetres.",
 "La coberta de l'Òpera de Sydney està feta amb més d'un milió de teules ceràmiques.",
 "Els ornitorrincs són mamífers, però ponen ous.",
 "El nom d'Austràlia ve del llatí «terra australis», que vol dir «terra del sud».",
 "La construcció de la Sagrada Família va començar el 1882 i encara no s'ha acabat.",
 "Els castells, les torres humanes catalanes, són Patrimoni Immaterial de la Humanitat per la UNESCO des del 2010.",
 "El català es parla en quatre estats: Andorra, Espanya, França i Itàlia (a l'Alguer).",
 "Andorra és l'únic país del món on el català és l'única llengua oficial.",
 "Un adult té 206 ossos, però un nadó en neix amb uns 300 que es van soldant.",
 "L'os més petit del cos humà és l'estrep, dins de l'orella.",
 "El cor humà batega unes 100.000 vegades al dia.",
 "No et pots fer pessigolles a tu mateix perquè el teu cervell ja preveu el moviment.",
 "Abraçar allibera oxitocina, l'hormona que ajuda a crear vincle.",
 "Segons un estudi, un petó llarg pot fer passar uns 80 milions de bacteris d'una boca a l'altra.",
 "La llum del Sol triga uns 8 minuts i 20 segons a arribar a la Terra.",
 "Un dia a Mart dura uns 24 hores i 37 minuts, molt semblant al nostre.",
 "Olympus Mons, a Mart, és el volcà més gran del sistema solar: fa unes dues vegades i mitja l'alçada de l'Everest.",
 "Saturn flotaria a l'aigua, perquè és menys dens que ella.",
 "La Gran Muralla xinesa no es veu a simple vista des de l'espai.",
 "Les abelles ballen per explicar a les altres on hi ha les flors.",
 "Una formiga pot arribar a aixecar entre 10 i 50 vegades el seu pes.",
 "Els dofins dormen amb només la meitat del cervell alhora.",
 "Els gats dormen entre 12 i 16 hores al dia.",
 "Les girafes tenen set vèrtebres al coll, igual que nosaltres.",
 "Les tortugues marines tornen a pondre a la platja on van néixer.",
 "El colibrí és l'únic ocell que pot volar cap enrere.",
 "El pingüí emperador mascle incuba l'ou damunt dels peus durant uns dos mesos.",
 "Els ratpenats són els únics mamífers que volen de veritat.",
 "Un panda pot passar fins a 14 hores al dia menjant bambú.",
 "Les llúdries marines es donen la mà quan dormen perquè el corrent no les separi.",
 "Alguns pingüins ofereixen una pedra a la seva parella com a regal.",
 "Els albatros fan parella durant molts anys i fins i tot es fan danses per reconèixer-se.",
 "La Terra gira a uns 1.600 quilòmetres per hora a l'equador.",
 "La Lluna s'allunya de la Terra uns 3,8 centímetres cada any.",
 "La llum pot donar set voltes i mitja a la Terra en un sol segon.",
 "El so no es pot propagar en el buit, per això a l'espai no s'escolta res.",
 "Una cullerada de material d'una estrella de neutrons pesaria milers de milions de tones.",
 "Coneixem millor la superfície de la Lluna que el fons dels oceans.",
 "Fa uns 6.000 anys el Sàhara era verd, ple de rius i llacs.",
 "L'Everest creix uns 4 mil·límetres cada any.",
 "El 71% de la superfície de la Terra és coberta d'aigua.",
 "Al món es parlen més de 7.000 llengües.",
 "Els grans de cafè són en realitat les llavors d'una baia.",
 "Una síndria és aproximadament un 92% aigua.",
 "Una maduixa té unes 200 llavors a la pell.",
 "Els tomàquets van arribar a Europa des d'Amèrica al segle XVI.",
 "Els antics mesoamericans prenien la xocolata com una beguda amarga i especiada.",
 "El primer SMS de la història es va enviar el 1992 i deia «Merry Christmas».",
 "El primer correu electrònic es va enviar el 1971.",
 "La paraula «robot» ve del txec «robota», que vol dir treball forçat, i la va popularitzar una obra de teatre del 1920.",
 "El nostre cos conté més de 30 bilions de cèl·lules.",
 "Els óssos polars tenen la pell negra i el pèl transparent.",
 "Un llamp pot escalfar l'aire fins a cinc vegades més que la superfície del Sol.",
 "Les cebes no et fan plorar pel tall, sinó per un gas que alliberen i que irrita els ulls."
 ];
var T=[
 ["Platja","Muntanya"],["Pizza","Sushi"],["Matinar","Vetllar"],["Gat","Gos"],["Dolç","Salat"],
 ["Cinema","Sèrie"],["Estiu","Hivern"],["Llegir","Veure una pel·li"],["Cafè","Te"],["Xocolata","Gelat"],
 ["Pla tranquil","Pla improvisat"],["Ciutat","Poble"],["Cuinar","Demanar a domicili"],["Música d'estudi","Silenci total"],["Davant","Defensa"],
 ["Entrenar sol","Entrenar en equip"],["Anar a la platja d'hora","Anar-hi a la tarda"],["Pa amb tomàquet","Sandvitx"],["Truita de patates amb ceba","Truita de patates sense ceba"],["Tren","Cotxe"],
 ["Avió","Autocar"],["Tots els partits a casa","Tots els partits a fora"],["Pel·lícula de por","Comèdia"],["Dutxa","Bany"],["Aigua amb gas","Aigua sense gas"],
 ["Pasta","Arròs"],["Pluja","Calor"],["Anar de càmping","Dormir en un hotel"],["Videojocs","Jocs de taula"],["Missatge de text","Nota de veu"],
 ["Trucada","Videotrucada"],["Fer la maleta amb temps","Fer la maleta a l'últim moment"],["Esmorzar fort","Només un cafè"],["Ser el més ràpid","Ser el més precís"],["Marcar el tir guanyador","Fer l'última assistència"],
 ["Concert","Festival"],["Museu","Parc d'atraccions"],["Caminar","Córrer"],["Entrepà de truita","Entrepà de pernil"],["Gelat de vainilla","Gelat de nata"],
 ["Pelar-te de fred","Morir-te de calor"],["Tenir sempre raó","Ser feliç"],["Viure al mar","Viure a la muntanya"],["Mai més internet","Mai més música"],["Parlar tots els idiomes","Tocar tots els instruments"],
 ["Un dia sense mòbil","Un dia sense música"],["Sopar a les 8","Sopar a les 11"],["Postres","Un segon plat"],["Cervesa","Vi"],["Fer una migdiada","Una passejada"],
 ["Fer un esport nou","Veure un partit"],["Natació","Ciclisme"],["Foto sense filtre","Foto amb filtre"],["Hivern a la neu","Estiu a la platja"],["Sorpresa","Pla organitzat"]
];
var QPTS=2,TPTS=1;


var S={authed:false,setup:false,names:null,cfgLoaded:false,moments:[],rewards:{},answers:[],ai:{},hugs:[],kisses:[],surprises:[],wx:{},places:{a:null,b:null},letters:[],offers:[],redeems:[],c4:[],chat:[],chatOpen:false,dates:[],calSel:null,calMonth:null,dateForm:null,ltr:null,openL:null,editPlace:false,lsig:'',colors:{a:null,b:null},colorsOpen:false,pushOpen:false,pushSub:false,pushSynced:'',who:null,speaker:null,cat:'maca',editNames:false,confirmDel:null,saving:false,sig:''};
try{S.who=localStorage.getItem('who')||null;}catch(e){}

function h(tag,props){
  var e=document.createElement(tag),k,v,kids=Array.prototype.slice.call(arguments,2);
  for(k in (props||{})){v=props[k];
    if(k==='class')e.className=v;
    else if(k.indexOf('on')===0)e.addEventListener(k.slice(2),v);
    else if(v===true)e.setAttribute(k,'');
    else if(v!==false&&v!=null)e.setAttribute(k,v);
  }
  (function add(list){list.forEach(function(c){
    if(c==null||c===false)return;
    if(Array.isArray(c))return add(c);
    e.append(c.nodeType?c:document.createTextNode(String(c)));
  });})(kids);
  return e;
}
function $(id){return document.getElementById(id);}
function put(id,node){var el=$(id);el.replaceChildren();if(node)el.append(node);}
function pad(n){return String(n).padStart(2,'0');}
function dayKey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function weekInfo(d){
  var t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
  var day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);
  var y=t.getUTCFullYear(),w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);
  return {key:y+'-W'+pad(w),n:y*53+w};
}
var WEEK=weekInfo(new Date());
var CHALLENGE=CHALL[WEEK.n%CHALL.length];

function toast(msg){
  var t=$('toast');t.textContent=msg;t.hidden=false;
  clearTimeout(toast.t);toast.t=setTimeout(function(){t.hidden=true;},3200);
}
function nm(p){return (S.names&&S.names[p])||(p==='a'?'Jugador 1':'Jugador 2');}
function other(p){return p==='a'?'b':'a';}
function catOf(k){return k==='repte'?REPTE:(CATS.filter(function(c){return c.k===k;})[0]||CATS[0]);}
function score(p){return S.moments.reduce(function(s,m){return m.speaker===p?s+(+m.pts||0):s;},0)+gamePts(p)+hugPts(p)+kissPts(p);}
function level(p){return Math.floor(score(p)/STEP);}
function streak(p){
  var days={};S.moments.forEach(function(m){if(m.speaker===p)days[m.day]=1;});S.answers.forEach(function(a){if(a.player===p)days[a.day]=1;});(S.trivia||[]).forEach(function(a){if(a.player===p)days[a.day]=1;});S.hugs.forEach(function(x){if(x.from_player===p)days[x.day]=1;if(x.status==='returned'&&x.from_player!==p&&x.ret_day)days[x.ret_day]=1;});S.kisses.forEach(function(x){if(x.from_player===p)days[x.day]=1;if(x.status==='returned'&&x.from_player!==p&&x.ret_day)days[x.ret_day]=1;});
  var d=new Date();d.setHours(12,0,0,0);
  if(!days[dayKey(d)])d.setDate(d.getDate()-1);
  var n=0;while(days[dayKey(d)]){n++;d.setDate(d.getDate()-1);}
  return n;
}
function reptDone(p){return S.moments.some(function(m){return m.speaker===p&&m.cat==='repte'&&m.wk===WEEK.key;});}
function ready(){return S.cfgLoaded&&S.names&&S.names.a&&S.names.b;}

/* ---------- jocs diaris ---------- */
function gameDay(){
  try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());}
  catch(e){return dayKey(new Date());}
}
function dayNum(s){var p=s.split('-');return Math.floor(Date.UTC(+p[0],+p[1]-1,+p[2])/864e5);}
function ans(day,game,slot,p){return S.ai[day+'|'+game+'|'+slot+'|'+p];}
function gamePts(p){
  var n=tvPts(p);
  S.answers.forEach(function(a){
    if(a.player!==p)return;
    if(a.game==='q')n+=QPTS;
    else{var o=ans(a.day,'t',a.slot,other(p));if(o&&o.answer===a.answer)n+=TPTS;}
  });
  return n;
}
var gSaving=false;
function saveAns(row,after){
  if(gSaving)return;gSaving=true;
  api.saveAnswer(row).then(function(){if(after)after();}).catch(function(e){toast(saveErr(e));}).then(function(){gSaving=false;});
}
function nameChip(p){return h('span',{class:'nm2'},h('span',{class:'dot',style:'background:var(--'+p+')'}),nm(p));}
var fSaving=false;
function factFor(day,dn){
  var ad=(S.facts||[]).filter(function(f){return f.show_day===day;})[0];
  return ad?{text:ad.text,by:ad.from_player}:{text:FACTS[((dn%FACTS.length)+FACTS.length)%FACTS.length],by:null};
}
function nextFactDay(day){
  var used={},p=day.split('-'),i,k;
  (S.facts||[]).forEach(function(f){used[f.show_day]=1;});
  for(i=1;i<400;i++){
    var d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]+i));
    k=d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate());
    if(!used[k])return k;
  }
  return k;
}
function fmtFactDay(k){return new Date(k+'T12:00:00').toLocaleDateString('ca',{day:'numeric',month:'long'});}
var TRIV=[["Geografia","Quina és la capital d'Austràlia?","Canberra","Sydney","Melbourne","Brisbane"],
["Geografia","Quin és el riu més llarg d'Europa?","El Volga","El Danubi","El Rin","L'Ebre"],
["Geografia","Quin és el país més gran del món per superfície?","Rússia","El Canadà","La Xina","Els Estats Units"],
["Geografia","Quin és el desert calent més gran del món?","El Sàhara","El Gobi","El Kalahari","L'Atacama"],
["Geografia","Quina és la capital del Canadà?","Ottawa","Toronto","Vancouver","Mont-real"],
["Geografia","Quin és l'oceà més gran de la Terra?","El Pacífic","L'Atlàntic","L'Índic","L'Àrtic"],
["Geografia","A quin continent és Egipte (majoritàriament)?","Àfrica","Àsia","Europa","Amèrica"],
["Geografia","Quina és la muntanya més alta del món sobre el nivell del mar?","L'Everest","El K2","El Kilimanjaro","El Mont Blanc"],
["Geografia","Quin país té forma de bota?","Itàlia","Grècia","Portugal","Croàcia"],
["Geografia","Quina és la capital del Japó?","Tòquio","Kyoto","Osaka","Seül"],
["Geografia","Quin riu passa per París?","El Sena","El Roine","El Loira","El Garona"],
["Geografia","Quin és l'únic continent que no té països?","L'Antàrtida","Oceania","Europa","Àsia"],
["Geografia","Quina és la capital del Brasil?","Brasília","Rio de Janeiro","São Paulo","Salvador"],
["Geografia","Quin és el llac més profund del món?","El Baikal","El Superior","El Victòria","El Tanganyika"],
["Geografia","Quina és la capital de Nova Zelanda?","Wellington","Auckland","Christchurch","Queenstown"],
["Geografia","A quin país és Machu Picchu?","Perú","Mèxic","Bolívia","Colòmbia"],
["Geografia","Quin estret separa Europa i Àfrica a l'oest de la Mediterrània?","L'estret de Gibraltar","El Bòsfor","El canal de la Mànega","L'estret de Messina"],
["Geografia","Quina és la ciutat més poblada de l'Estat espanyol?","Madrid","Barcelona","València","Sevilla"],
["Geografia","Quin país té Reykjavík com a capital?","Islàndia","Noruega","Finlàndia","Irlanda"],
["Geografia","Quin és el país més poblat del món actualment?","L'Índia","La Xina","Els Estats Units","Indonèsia"],
["Geografia","Quina és la capital de Portugal?","Lisboa","Porto","Coïmbra","Faro"],
["Geografia","Quin és el cim més alt de Catalunya?","La Pica d'Estats","L'Aneto","El Puigmal","El Montseny"],
["Geografia","Quina és la capital d'Escòcia?","Edimburg","Glasgow","Aberdeen","Dundee"],
["Geografia","Quina és la ciutat més gran d'Austràlia?","Sydney","Melbourne","Brisbane","Perth"],
["Geografia","A quin estat australià és Brisbane?","Queensland","Nova Gal·les del Sud","Victòria","Austràlia Occidental"],
["Geografia","Com es diu el gran monòlit vermell al centre d'Austràlia?","Uluru","El mont Kosciuszko","El mont Wellington","Cradle Mountain"],
["Història","En quin any va començar la Revolució Francesa?","1789","1492","1815","1914"],
["Història","Qui va ser el primer ésser humà a trepitjar la Lluna?","Neil Armstrong","Buzz Aldrin","Iuri Gagarin","Michael Collins"],
["Història","En quin any va caure el mur de Berlín?","1989","1961","1975","1991"],
["Història","Quin navegant va arribar a Amèrica el 1492 amb tres caravel·les?","Cristòfor Colom","Vasco da Gama","Magallanes","Amerigo Vespucci"],
["Història","Quina civilització va construir Machu Picchu?","Els inques","Els asteques","Els maies","Els olmeques"],
["Història","En quin any va acabar la Segona Guerra Mundial?","1945","1939","1918","1950"],
["Història","Qui va ser la primera dona a guanyar un Premi Nobel?","Marie Curie","Rosalind Franklin","Mare Teresa de Calcuta","Florence Nightingale"],
["Història","Quin imperi tenia Cuzco com a capital?","L'Imperi Inca","L'Imperi Asteca","L'Imperi Romà","L'Imperi Otomà"],
["Història","En quin any va arribar l'home a la Lluna?","1969","1957","1972","1961"],
["Història","Qui va ser el primer president dels Estats Units?","George Washington","Abraham Lincoln","Thomas Jefferson","John Adams"],
["Història","En quina ciutat es van celebrar els Jocs Olímpics del 1992?","Barcelona","Atlanta","Seül","Los Angeles"],
["Història","En quin any va caure Constantinoble en mans dels otomans?","1453","1492","1204","1571"],
["Història","Quin faraó és famós per la seva tomba descoberta el 1922?","Tutankamon","Ramsès II","Keops","Akenaton"],
["Història","Quin dia és la Diada Nacional de Catalunya?","L'11 de setembre","El 23 d'abril","El 24 de juny","L'1 d'octubre"],
["Història","Qui va ser l'últim tsar de Rússia?","Nicolau II","Alexandre III","Ivan el Terrible","Pere el Gran"],
["Història","Qui van fer el primer vol amb motor, el 1903?","Els germans Wright","Els germans Lumière","Els germans Montgolfier","Els germans Marx"],
["Història","Qui va ser el primer ésser humà a l'espai?","Iuri Gagarin","Neil Armstrong","Alan Shepard","Buzz Aldrin"],
["Ciència","Quin és el planeta més proper al Sol?","Mercuri","Venus","Mart","Júpiter"],
["Ciència","Quants ossos té un adult?","206","156","306","256"],
["Ciència","Quin gas és el més abundant a l'aire que respirem?","El nitrogen","L'oxigen","El diòxid de carboni","L'hidrogen"],
["Ciència","Quin és el símbol químic de l'or?","Au","Ag","Or","Go"],
["Ciència","Quina és la fórmula química de l'aigua?","H₂O","CO₂","O₂","NaCl"],
["Ciència","Quants planetes té el sistema solar?","8","9","7","10"],
["Ciència","Quin és l'òrgan més gran del cos humà?","La pell","El fetge","Els pulmons","L'intestí"],
["Ciència","Quin és l'únic metall líquid a temperatura ambient?","El mercuri","El ferro","El coure","L'alumini"],
["Ciència","Quina és la velocitat aproximada de la llum?","300.000 km/s","30.000 km/s","3.000 km/s","3.000.000 km/s"],
["Ciència","Qui va formular la teoria de la relativitat?","Albert Einstein","Isaac Newton","Niels Bohr","Galileu Galilei"],
["Ciència","Quin planeta és conegut com «el planeta vermell»?","Mart","Venus","Saturn","Mercuri"],
["Ciència","Quin és l'element més abundant de l'univers?","L'hidrogen","L'heli","L'oxigen","El carboni"],
["Ciència","Qui va descobrir la penicil·lina?","Alexander Fleming","Louis Pasteur","Marie Curie","Charles Darwin"],
["Ciència","A quants graus bull l'aigua al nivell del mar?","100 °C","90 °C","120 °C","80 °C"],
["Ciència","De quin element està fet principalment un diamant?","Carboni","Quars","Calci","Ferro"],
["Ciència","Quin instrument serveix per mesurar la temperatura?","El termòmetre","El baròmetre","L'higròmetre","L'anemòmetre"],
["Ciència","Quin planeta és famós pels seus anells?","Saturn","Mart","Mercuri","Venus"],
["Ciència","Quina és la velocitat aproximada del so a l'aire?","340 m/s","34 m/s","3.400 m/s","3 m/s"],
["Ciència","Quants graus sumen els angles d'un triangle?","180","90","360","270"],
["Ciència","Quina vitamina ens ajuda a produir el sol a la pell?","La vitamina D","La vitamina C","La vitamina A","La vitamina B12"],
["Ciència","Quin planeta és el més gran del sistema solar?","Júpiter","Saturn","Neptú","La Terra"],
["Natura","Quin és l'animal terrestre més ràpid?","El guepard","El lleó","El cavall","L'antílop"],
["Natura","Quin és l'animal més gran del món?","La balena blava","L'elefant africà","El tauró balena","La girafa"],
["Natura","Quantes potes té una aranya?","8","6","10","4"],
["Natura","De quin color és la sang dels pops?","Blava","Vermella","Verda","Transparent"],
["Natura","Quin ocell que no vola viu a l'Antàrtida?","El pingüí","L'albatros","El colibrí","El pelicà"],
["Natura","Quin animal salta i és símbol d'Austràlia?","El cangur","El koala","El wombat","El dingo"],
["Natura","Quin arbre produeix glans?","El roure","El pi","L'om","L'avet"],
["Natura","Quin animal fa servir l'ecolocalització per volar de nit?","El ratpenat","El mussol","El colibrí","L'àguila"],
["Natura","Quin mamífer posa ous?","L'ornitorrinc","El cangur","El ratpenat","El dofí"],
["Natura","Quin és el peix més gran del món?","El tauró balena","La balena blava","El tauró blanc","El peix espasa"],
["Natura","Quina part de la planta fa principalment la fotosíntesi?","Les fulles","Les arrels","La tija","Les flors"],
["Natura","Quin insecte produeix mel?","L'abella","La vespa","El borinot","La formiga"],
["Natura","Quin tipus d'animal és una balena?","Un mamífer","Un peix","Un rèptil","Un amfibi"],
["Natura","Quants cors té un pop?","Tres","Un","Dos","Quatre"],
["Natura","Quin animal de Madagascar té la cua anellada en blanc i negre?","El lèmur","El mandril","La mangosta","El lloro"],
["Esport","Quants jugadors d'un equip són a la pista alhora al bàsquet?","5","6","7","4"],
["Esport","Quants punts val una cistella llançada des de darrere de la línia de tres?","3","2","4","1"],
["Esport","A quin esport es juga a Wimbledon?","Tennis","Golf","Cricket","Rugbi"],
["Esport","Cada quants anys se celebren els Jocs Olímpics d'estiu?","Cada 4 anys","Cada 2 anys","Cada 3 anys","Cada 5 anys"],
["Esport","Quin país va guanyar el Mundial de futbol del 2010?","Espanya","Alemanya","Països Baixos","Brasil"],
["Esport","Quants jugadors té un equip de futbol al camp?","11","10","9","12"],
["Esport","Quin jugador va portar el número 23 als Chicago Bulls?","Michael Jordan","Scottie Pippen","Dennis Rodman","Magic Johnson"],
["Esport","Quants minuts dura un quart de bàsquet FIBA?","10","12","15","20"],
["Esport","Quin equip de bàsquet juga al Palau Blaugrana?","El FC Barcelona","El Joventut","El Real Madrid","El Baskonia"],
["Esport","Quant fa de llarg una pista de bàsquet FIBA?","28 metres","20 metres","35 metres","24 metres"],
["Esport","Quin esport practica Rafael Nadal?","Tennis","Golf","Pàdel","Futbol"],
["Esport","En quin país es va inventar el bàsquet?","Els Estats Units","El Canadà","Anglaterra","Espanya"],
["Esport","Quants segons té un equip per llançar a cistella al bàsquet FIBA?","24","30","20","35"],
["Esport","De quin color és el mallot del líder del Tour de França?","Groc","Verd","Blanc","Vermell"],
["Esport","Quin jugador té el rècord de punts de tota la història de la NBA?","LeBron James","Kareem Abdul-Jabbar","Michael Jordan","Kobe Bryant"],
["Esport","Quants anells té la bandera olímpica?","5","4","6","7"],
["Esport","Quants jugadors té un equip de voleibol al camp?","6","5","7","8"],
["Esport","Quin any es va fundar el FC Barcelona?","1899","1902","1910","1920"],
["Esport","Quin país va guanyar el Mundial de bàsquet del 2006?","Espanya","Grècia","Els Estats Units","Argentina"],
["Esport","Quin any va guanyar Espanya el seu primer Mundial de futbol?","2010","2006","2014","2008"],
["Cultura","Qui va pintar la «Mona Lisa»?","Leonardo da Vinci","Miquel Àngel","Rafael","Caravaggio"],
["Cultura","Qui va pintar «La nit estrellada»?","Vincent van Gogh","Claude Monet","Pablo Picasso","Salvador Dalí"],
["Cultura","Qui va compondre «Les quatre estacions»?","Antonio Vivaldi","J. S. Bach","Mozart","Beethoven"],
["Cultura","Quin pintor és famós pels rellotges tous?","Salvador Dalí","Joan Miró","Pablo Picasso","Antoni Tàpies"],
["Cultura","Qui va escriure «Romeu i Julieta»?","William Shakespeare","Charles Dickens","Oscar Wilde","Molière"],
["Cultura","Qui va escriure «Cent anys de solitud»?","Gabriel García Márquez","Mario Vargas Llosa","Jorge Luis Borges","Julio Cortázar"],
["Cultura","A quina pel·lícula apareix el personatge de Simba?","El rei lleó","Bambi","Dumbo","El llibre de la selva"],
["Cultura","Qui va dirigir «Titanic» (1997)?","James Cameron","Steven Spielberg","Ridley Scott","Christopher Nolan"],
["Cultura","A quina ciutat és el Museu del Louvre?","París","Londres","Roma","Madrid"],
["Cultura","Qui va escriure «La plaça del Diamant»?","Mercè Rodoreda","Carme Riera","Maria Aurèlia Capmany","Ana María Matute"],
["Cultura","Qui va escriure «Canigó»?","Jacint Verdaguer","Joan Maragall","Ramon Llull","Ausiàs March"],
["Cultura","Quin grup britànic va fer «Hey Jude»?","The Beatles","The Rolling Stones","Queen","Pink Floyd"],
["Cultura","Quin cantant és conegut com «el rei del pop»?","Michael Jackson","Elvis Presley","Prince","Justin Timberlake"],
["Cultura","Quin arquitecte va dissenyar la Sagrada Família?","Antoni Gaudí","Lluís Domènech i Montaner","Josep Puig i Cadafalch","Le Corbusier"],
["Cultura","Quin personatge de «El Senyor dels Anells» ha de portar l'Anell fins a Mordor?","Frodo","Gandalf","Aragorn","Legolas"],
["Cultura","Quin bruixot protagonista té una cicatriu en forma de llamp?","Harry Potter","Gandalf","Merlí","Dumbledore"],
["Cultura","Quin pintor va fer el «Guernica»?","Pablo Picasso","Salvador Dalí","Joan Miró","Francisco de Goya"],
["Cultura","Quants colors té tradicionalment l'arc de Sant Martí?","7","5","6","8"],
["Cultura","Quin grup va fer «Bohemian Rhapsody»?","Queen","Led Zeppelin","The Who","Genesis"],
["Cultura","A quina pel·lícula de Pixar un robot neteja la Terra?","WALL·E","Cars","Up","Brave"],
["Cultura","Qui va crear Mickey Mouse?","Walt Disney","Tex Avery","Matt Groening","Hanna-Barbera"],
["Cultura","Quantes cordes té una guitarra clàssica?","6","4","5","7"],
["Cultura","Qui va escriure «El Quixot»?","Miguel de Cervantes","Lope de Vega","Quevedo","Calderón de la Barca"],
["Cultura","Qui va pintar el sostre de la Capella Sixtina?","Miquel Àngel","Leonardo da Vinci","Rafael","Botticelli"],
["Cultura","D'on és originari el flamenc?","Espanya","Portugal","Mèxic","Cuba"],
["Catalunya","Quina és la capital de Catalunya?","Barcelona","Girona","Tarragona","Lleida"],
["Catalunya","Quin riu desemboca al delta que porta el seu nom, a Tarragona?","L'Ebre","El Llobregat","El Ter","El Segre"],
["Catalunya","Quina festa se celebra la nit del 23 de juny?","Sant Joan","Sant Jordi","La Mercè","Nadal"],
["Catalunya","Quin dia se celebra Sant Jordi?","El 23 d'abril","El 24 de juny","El 12 d'octubre","El 6 de gener"],
["Catalunya","Com es diu el ball tradicional català en rotllana?","La sardana","El ball de bastons","La jota","El flamenc"],
["Catalunya","Quin és el santuari de la patrona de Catalunya?","Montserrat","Núria","Meritxell","El Miracle"],
["Catalunya","Quin dolç es menja per Tots Sants?","Els panellets","El torró","El tortell de Reis","La crema catalana"],
["Catalunya","Quin tronc «caga» regals per Nadal a Catalunya?","El Tió","El Caganer","El Pessebre","El Tortell"],
["Menjar","De quin país és originària la pizza?","Itàlia","Grècia","França","Turquia"],
["Menjar","De quin país és originari el sushi?","El Japó","La Xina","Corea","Tailàndia"],
["Menjar","Quin ingredient principal té el guacamole?","L'alvocat","El tomàquet","El pebrot","El cogombre"],
["Menjar","Quina fruita seca s'utilitza per fer el massapà?","L'ametlla","La nou","L'avellana","El cacauet"],
["Menjar","Quin formatge tradicional porta la pizza margarida?","La mozzarella","El gorgonzola","El cheddar","El manxec"],
["Menjar","Quin és l'ingredient principal del hummus?","Els cigrons","Les llenties","Les mongetes","Els pèsols"],
["Menjar","Quina espècia dona color groc a la paella?","El safrà","El pebre vermell","El comí","La canyella"],
["Menjar","Quina fruita és la base del vi?","El raïm","La poma","La pruna","La cirera"],
["Menjar","D'on es creu que és originari el cafè?","Etiòpia","Colòmbia","Brasil","Vietnam"],
["Menjar","De quin país és l'origami, l'art de plegar paper?","El Japó","La Xina","Corea","Tailàndia"],
["Menjar","Quin color s'obté barrejant blau i groc?","Verd","Taronja","Lila","Marró"],
["Varis","Quin és l'idioma amb més parlants nadius del món?","El mandarí","L'anglès","L'espanyol","L'hindi"],
["Varis","Quants dies té un any de traspàs?","366","365","364","367"],
["Varis","Quants segons té una hora?","3.600","360","6.000","1.800"],
["Varis","Quin nombre és la L en xifres romanes?","50","5","500","100"],
["Varis","Quants costats té un hexàgon?","6","5","7","8"],
["Varis","Quant fa 12 × 12?","144","124","122","148"],
["Varis","Quin d'aquests és un nombre primer?","17","15","21","27"],
["Varis","Quin animal té el logotip de Ferrari?","Un cavall","Un lleó","Un toro","Una àguila"],
["Varis","Quina marca de cotxes té un toro al logotip?","Lamborghini","Ferrari","Porsche","Audi"],
["Varis","Quina aerolínia australiana té un cangur al logotip?","Qantas","Virgin Australia","Jetstar","Rex"],
["Varis","Què significa ATC a l'aviació?","Control de trànsit aeri","Autorització tècnica de combustible","Avió de transport civil","Altímetre de tres canals"]];
/* ---------- trivial: una pregunta al dia + extres (ordre fix: afegeix-ne sempre al final) ---------- */
var TVD=2,TVX=1,TVXMAX=5;
var tvPerm=(function(){var a=TRIV.map(function(_,i){return i;}),t=20261211;
  function r(){t=(t+0x6D2B79F5)|0;var x=Math.imul(t^(t>>>15),1|t);x=(x+Math.imul(x^(x>>>7),61|x))^x;return((x^(x>>>14))>>>0)/4294967296;}
  for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),k=a[i];a[i]=a[j];a[j]=k;}return a;})();
function tvOpts(id){
  var q=TRIV[id],o=[{t:q[2],ok:true},{t:q[3],ok:false},{t:q[4],ok:false},{t:q[5],ok:false}],t=id*2654435761%4294967296;
  function r(){t=(t+0x6D2B79F5)|0;var x=Math.imul(t^(t>>>15),1|t);x=(x+Math.imul(x^(x>>>7),61|x))^x;return((x^(x>>>14))>>>0)/4294967296;}
  for(var i=3;i>0;i--){var j=Math.floor(r()*(i+1)),k=o[i];o[i]=o[j];o[j]=k;}
  return o;
}
function tvDaily(day){return tvPerm[dayNum(day)%tvPerm.length];}
function tvRows(p){return (S.trivia||[]).filter(function(x){return x.player===p;});}
function tvPts(p){
  var n=0,per={};
  tvRows(p).slice().sort(function(a,b){return a.ts-b.ts;}).forEach(function(x){
    if(!x.ok)return;
    if(x.daily)n+=TVD;else{per[x.day]=(per[x.day]||0)+1;if(per[x.day]<=TVXMAX)n+=TVX;}
  });
  return n;
}
function tvExtraToday(p,day){return tvRows(p).filter(function(x){return !x.daily&&x.ok&&x.day===day;}).length;}
function tvNext(p,day,skip){
  var mine={};tvRows(p).forEach(function(x){mine[x.qid]=1;});
  var d=tvDaily(day),i;
  for(i=0;i<tvPerm.length;i++){var id=tvPerm[i];if(!mine[id]&&id!==d&&id!==skip)return id;}
  return null;
}
var tvSaving=false;
function renderTrivia(){
  var z=$('trivia');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me),day=gameDay(),dq=tvDaily(day);
  var mine={},theirs={};tvRows(me).forEach(function(x){mine[x.qid]=x;});tvRows(ot).forEach(function(x){theirs[x.qid]=x;});
  var id=(S.tvDay===day&&S.tvCur!=null)?S.tvCur:dq;
  if(id==null){
    z.replaceChildren(h('section',{class:'card trv'},h('h2',null,'Trivial'),h('p',{class:'tiny'},'Has contestat totes les preguntes que hi ha! N’afegirem de noves aviat.')));return;
  }
  var q=TRIV[id],opts=tvOpts(id),row=mine[id],isDaily=id===dq;
  function answer(i){
    if(tvSaving||mine[id])return;
    tvSaving=true;S.tvCur=id;S.tvDay=day;
    api.saveTrivia({player:me,qid:id,choice:i,ok:opts[i].ok,daily:isDaily,day:day})
      .catch(function(e){toast(saveErr(e));}).then(function(){tvSaving=false;});
  }
  var btns=opts.map(function(o,i){
    var cls='tvo';
    if(row){if(o.ok)cls+=' good';else if(row.choice===i)cls+=' bad';}
    return h('button',{type:'button',class:cls,disabled:!!row,onclick:function(){answer(i);}},
      h('span',null,o.t),row&&o.ok?h('i',{'aria-hidden':'true'},'✓'):(row&&row.choice===i?h('i',{'aria-hidden':'true'},'✗'):null));
  });
  var res=null;
  if(row){
    var gained=row.ok?(isDaily?TVD:(tvExtraToday(me,day)<=TVXMAX?TVX:0)):0;
    res=h('p',{class:'tvr '+(row.ok?'ok':'ko')},row.ok?('Correcte!'+(gained?' +'+gained+(gained===1?' punt':' punts'):'')):'Ben intentat! La resposta era «'+q[2]+'».');
  }
  var oth=null;
  if(isDaily&&row){
    var o=theirs[dq];
    oth=h('p',{class:'tiny'},o?nm(ot)+(o.ok?' també l’ha encertada.':' l’ha fallada.'):nm(ot)+' encara no l’ha contestat.');
  }
  var nxt=null;
  if(row){
    var n2=tvNext(me,day,id);
    nxt=n2!=null?h('button',{class:'btn sm '+me,type:'button',onclick:function(){S.tvCur=n2;S.tvDay=day;renderTrivia();}},'Una altra pregunta →'):h('p',{class:'tiny'},'Ja has contestat totes les preguntes!');
  }
  var st=['a','b'].map(function(p){var r=tvRows(p),k=r.filter(function(x){return x.ok;}).length;
    return h('span',{class:'tvs'},h('span',{class:'dot',style:'background:var(--'+p+')'}),nm(p)+': '+k+'/'+r.length);});
  var left=TRIV.length-tvRows(me).length;
  z.replaceChildren(h('section',{class:'card trv'},
    h('h2',null,'Trivial'),
    h('p',{class:'tiny',style:'margin:-4px 0 12px'},'Una pregunta al dia (+'+TVD+') i, si en vols més, tantes com vulguis (+'+TVX+', fins a '+TVXMAX+' encerts extra al dia).'),
    h('div',{class:'tvk'},isDaily?'Pregunta del dia':'Pregunta extra',h('span',null,q[0])),
    h('p',{class:'qt'},q[1]),
    h('div',{class:'tvl'},btns),res,oth,nxt,
    h('div',{class:'tvst'},st,h('span',{class:'tvs'},left+' per contestar'))));
}

/* ---------- calculadora d'hores: poses una hora i veus quina hora és a l'altra punta del món ---------- */
var HC={side:'me',t:{h:12,m:0},ref:null,drag:null,init:false};
function hcFmt(mins){mins=((mins%1440)+1440)%1440;return pad(Math.floor(mins/60))+':'+pad(mins%60);}
function hcDur(m){var h=Math.floor(m/60),r=m%60;return (h?h+' h':'')+(h&&r?' ':'')+(r||!h?r+' min':'');}
function hcDayTag(total){var d=Math.floor(total/1440);return d===0?'':(d>0?(d===1?' · demà':' · d’aquí '+d+' dies'):(d===-1?' · ahir':' · fa '+(-d)+' dies'));}
function hcTzOff(tz,date){
  var f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}),o={};
  f.formatToParts(date).forEach(function(x){o[x.type]=+x.value;});
  return Math.round((Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)-Math.floor(date.getTime()/1000)*1000)/60000);
}
var HC_FB={a:{name:'Alella',tz:'Europe/Madrid'},b:{name:'Brisbane',tz:'Australia/Brisbane'}};
function hcEnd(p){
  var pl=S.places&&S.places[p],fb=HC_FB[p]||HC_FB.a,now=new Date(),off;
  try{off=hcTzOff((pl&&pl.tz)||fb.tz,now);}catch(e){off=pl?placeOff(pl,now):-now.getTimezoneOffset();}
  return {off:off,place:pl&&pl.name?shortPlace(pl.name):fb.name};
}
function hcSet(h,m){HC.t.h=((h%24)+24)%24;HC.t.m=((m%60)+60)%60;}
function hcAdd(dh,dm){var tot=HC.t.h*60+HC.t.m+dh*60+dm;hcSet(Math.floor(tot/60),((tot%60)+60)%60);hcUpdate();}
function hcNow(){
  var me=S.who,e=hcEnd(me),n=new Date(),tot=Math.floor(n.getTime()/60000)+e.off,mm=((tot%1440)+1440)%1440;
  HC.side='me';hcSet(Math.floor(mm/60),Math.round(mm%60/5)*5);
}
function renderHcalc(){
  var z=$('hcalc');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();HC.ref=null;return;}
  if(HC.drag)return;
  if(HC.ref&&z.contains(HC.ref.card)){hcUpdate();return;}
  if(!HC.init){hcNow();HC.init=true;}
  var R={};HC.ref=R;
  var face=sv('svg',{viewBox:'0 0 200 200',class:'hcface',role:'img','aria-label':'Rellotge: arrossega les agulles per triar l’hora'});
  face.append(sv('circle',{cx:100,cy:100,r:94,class:'hcr'}));
  for(var i=0;i<60;i++){var an=i*6*Math.PI/180,big=i%5===0,r1=big?80:86,r2=90;
    face.append(sv('line',{x1:100+Math.sin(an)*r1,y1:100-Math.cos(an)*r1,x2:100+Math.sin(an)*r2,y2:100-Math.cos(an)*r2,class:big?'hct big':'hct'}));}
  for(var n=1;n<=12;n++){var a2=n*30*Math.PI/180,tx=sv('text',{x:100+Math.sin(a2)*66,y:100-Math.cos(a2)*66+5,class:'hcn','text-anchor':'middle'});tx.textContent=String(n);face.append(tx);}
  R.hh=sv('line',{x1:100,y1:100,x2:100,y2:56,class:'hch'});R.mh=sv('line',{x1:100,y1:100,x2:100,y2:24,class:'hcm'});
  R.ht=sv('circle',{r:11,class:'hck hh'});R.mt=sv('circle',{r:11,class:'hck mm'});
  face.append(R.hh,R.mh,R.ht,R.mt,sv('circle',{cx:100,cy:100,r:5,class:'hcc'}));
  function pt(ev){var b=face.getBoundingClientRect();return {x:(ev.clientX-b.left)/b.width*200,y:(ev.clientY-b.top)/b.height*200};}
  face.addEventListener('pointerdown',function(ev){
    var p=pt(ev),t=HC.t,ah=(t.h%12+t.m/60)*30*Math.PI/180,am=t.m*6*Math.PI/180;
    var dh=Math.hypot(p.x-(100+Math.sin(ah)*44),p.y-(100-Math.cos(ah)*44)),dm=Math.hypot(p.x-(100+Math.sin(am)*76),p.y-(100-Math.cos(am)*76));
    var rad=Math.hypot(p.x-100,p.y-100);
    HC.drag=(rad<58&&dh<=dm+14)||dh+8<dm?'h':'m';
    try{face.setPointerCapture(ev.pointerId);}catch(e){}
    ev.preventDefault();hcMove(ev);
  });
  function hcMove(ev){
    if(!HC.drag)return;var p=pt(ev),ang=Math.atan2(p.x-100,-(p.y-100))*180/Math.PI;if(ang<0)ang+=360;
    var t=HC.t;
    if(HC.drag==='m'){
      var m=Math.round(ang/6)%60,pm=t.m,h=t.h;
      if(pm>=45&&m<=15)h++;else if(pm<=15&&m>=45)h--;
      hcSet(h,m);
    }else{
      hcSet((t.h>=12?12:0)+Math.round(ang/30)%12,t.m);
    }
    hcUpdate();
  }
  face.addEventListener('pointermove',hcMove);
  function end(){HC.drag=null;}
  face.addEventListener('pointerup',end);face.addEventListener('pointercancel',end);
  function side(k){
    var bt=h('button',{type:'button',class:'hcside','data-s':k,onclick:function(){if(HC.side!==k){var x=hcVals();HC.side=k;var v=k==='me'?x.me:x.ot;hcSet(Math.floor(((v%1440)+1440)%1440/60),((v%60)+60)%60);}hcUpdate();}},
      h('span',{class:'hcw'},h('i',{class:'dot'}),h('b',{class:'hcnm'},'')),h('span',{class:'hcpl'},''),h('span',{class:'hct2'},''),h('span',{class:'hcdy'},''));
    return bt;
  }
  R.me=side('me');R.ot=side('ot');
  R.ampm=h('button',{type:'button',class:'btn sm ghost',onclick:function(){hcSet(HC.t.h+12,HC.t.m);hcUpdate();}},'');
  var step=h('div',{class:'hcs'},[['−1 h',-1,0],['+1 h',1,0],['−5′',0,-5],['+5′',0,5]].map(function(x){return h('button',{type:'button',class:'btn sm ghost',onclick:function(){hcAdd(x[1],x[2]);}},x[0]);}));
  R.diff=h('p',{class:'tiny hcdf'});
  R.card=h('section',{class:'card hc'},h('h2',null,'Hora a l’altra punta del món'),
    h('p',{class:'tiny',style:'margin:-4px 0 10px'},'Posa una hora arrossegant les agulles (la curta, hores; la llarga, minuts) i veuràs al moment quina hora és a l’altre lloc. Toca un dels dos per triar de quin costat poses l’hora.'),
    h('div',{class:'hcpair'},R.me,R.ot),face,h('div',{class:'hcs'},R.ampm,h('button',{type:'button',class:'btn sm ghost',onclick:function(){hcNow();hcUpdate();}},'Ara')),step,R.diff);
  z.replaceChildren(R.card);hcUpdate();
}
function hcVals(){
  var me=S.who,ot=other(me),em=hcEnd(me),eo=hcEnd(ot),diff=eo.off-em.off,t=HC.t.h*60+HC.t.m;
  return {me:HC.side==='me'?t:t-diff,ot:HC.side==='me'?t+diff:t,diff:diff,em:em,eo:eo};
}
function hcUpdate(){
  var R=HC.ref;if(!R)return;
  var t=HC.t,ah=(t.h%12+t.m/60)*30*Math.PI/180,am=t.m*6*Math.PI/180;
  function pos(el,a,r){el.setAttribute('x2',100+Math.sin(a)*r);el.setAttribute('y2',100-Math.cos(a)*r);}
  pos(R.hh,ah,44);pos(R.mh,am,76);
  R.ht.setAttribute('cx',100+Math.sin(ah)*44);R.ht.setAttribute('cy',100-Math.cos(ah)*44);
  R.mt.setAttribute('cx',100+Math.sin(am)*76);R.mt.setAttribute('cy',100-Math.cos(am)*76);
  R.ampm.textContent=t.h>=12?'Tarda / nit · canvia a matí':'Matí · canvia a tarda';
  var v=hcVals(),me=S.who,ot=other(me);
  [['me',R.me,me,v.me,v.em],['ot',R.ot,ot,v.ot,v.eo]].forEach(function(x){
    var el=x[1],on=HC.side===x[0];
    var rel=on?0:Math.floor(x[3]/1440);
    el.className='hcside '+x[2]+(on?' on':'');el.setAttribute('aria-pressed',on?'true':'false');
    el.querySelector('.dot').style.background='var(--'+x[2]+')';
    el.querySelector('.hcnm').textContent=nm(x[2]);
    el.querySelector('.hcpl').textContent=x[4].place;
    el.querySelector('.hct2').textContent=hcFmt(x[3]);
    el.querySelector('.hcdy').textContent=on?'poses l’hora aquí':(rel===0?'el mateix dia':hcDayTag(rel*1440).replace(' · ',''));
  });
  var d=Math.abs(v.diff);
  R.diff.textContent='Diferència horària ara: '+hcDur(d)+(v.diff>=0?' més a '+nm(ot):' menys a '+nm(ot))+'. El canvi d’hora d’Europa la fa variar sola (8 h a l’estiu, 9 h a l’hivern).';
}
function renderGames(){
  var z=$('games');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var prev=document.getElementById('qans'),keep=prev?prev.value:'',had=prev&&document.activeElement===prev;
  var me=S.who,ot=other(me),day=gameDay(),dn=dayNum(day);

  /* dada curiosa del dia */
  var fct=factFor(day,dn),factIn=prev?prev.value:'';
  var ft=h('textarea',{id:'qans',maxlength:'300',placeholder:'Escriu una dada curiosa (que sigui certa!)'});ft.value=factIn;
  var fb=h('button',{class:'btn sm '+me,type:'button'},'Afegir-la');
  fb.addEventListener('click',function(){
    var t=ft.value.trim();
    if(t.length<8){toast('Escriu una mica més.');ft.focus();return;}
    if(fSaving)return;
    var sd=nextFactDay(day);fSaving=true;fb.disabled=true;ft.value='';
    api.addFact({text:t,from_player:me,show_day:sd}).then(function(){toast('Afegida. Sortirà el '+fmtFactDay(sd)+'.');})
      .catch(function(e){ft.value=t;toast(saveErr(e));}).then(function(){fSaving=false;fb.disabled=false;});
  });
  var mineQ=(S.facts||[]).filter(function(f){return f.from_player===me&&f.show_day>day;}).sort(function(x,y){return x.show_day<y.show_day?-1:1;});
  var queue=mineQ.length?h('div',{class:'fqueue'},h('div',{class:'tiny'},'Les teves dades pendents:'),mineQ.map(function(f){
    return h('div',{class:'fq'},h('span',null,h('b',null,fmtFactDay(f.show_day)+': '),f.text),
      h('button',{class:'link',type:'button',onclick:function(){if(confirm('Esborrar aquesta dada?'))lAct(function(){return api.delFact(f.id);});}},'Esborra'));
  })):null;
  var past=[1,2,3,4,5].map(function(i){
    var d=new Date(dn*864e5-i*864e5),k=d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate()),ff=factFor(k,dn-i);
    return h('div',{class:'pl'},h('b',null,fmtFactDay(k)+': '),ff.text);
  });
  var fcard=h('div',{class:'game fact'},h('div',{class:'k'},'Dada curiosa del dia'),h('p',{class:'qt'},fct.text),
    fct.by?h('p',{class:'tiny',style:'margin:0 0 8px'},'Afegida per '+nm(fct.by)+' ♥'):null,
    h('details',{class:'hist',open:!!(factIn||(prev&&document.activeElement===prev))},h('summary',null,'Afegeix-ne una'),
      h('p',{class:'tiny',style:'margin:6px 0'},'Sortirà el primer dia lliure a partir de demà, i l’altra persona la veurà aquell dia.'),ft,h('div',{class:'row',style:'margin-top:8px'},fb),queue),
    h('details',{class:'hist'},h('summary',null,'Dades dels últims dies'),past));

  /* això o allò */
  var rows=[0,1,2].map(function(i){
    var pr=T[(dn*3+i)%T.length],m=ans(day,'t',i,me),o=ans(day,'t',i,ot),body;
    if(!m){
      body=h('div',{class:'opts'},[0,1].map(function(k){
        return h('button',{class:'opt',type:'button',onclick:function(){saveAns({day:day,game:'t',slot:i,player:me,answer:String(k),prompt:pr[0]+'|'+pr[1]});}},pr[k]);
      }));
    }else if(!o){
      body=h('div',{class:'tiny'},'Has triat '+pr[+m.answer]+'. Esperant '+nm(ot)+'.');
    }else{
      var same=m.answer===o.answer;
      body=h('div',{class:same?'ok':'pend'},nm(me)+': '+pr[+m.answer]+' · '+nm(ot)+': '+pr[+o.answer]+(same?' · Coincidiu! +'+TPTS+' a cadascú':' · Cadascú la seva'));
    }
    return h('div',{class:'trow'},h('div',{class:'tt'},pr[0]+' o '+pr[1]+'?'),body);
  });
  var tcard=h('div',{class:'game'},h('div',{class:'k'},'Això o allò · +'+TPTS+' a cadascú si coincidiu'),rows);

  /* dies anteriors */
  var days={};
  S.answers.forEach(function(a){if(a.day<day)days[a.day]=1;});
  var past=Object.keys(days).sort().reverse().slice(0,7),items=[];
  past.forEach(function(d){
    var lines=[],qa=ans(d,'q',0,'a'),qb=ans(d,'q',0,'b');
    if(qa&&qb){
      lines.push(h('div',{class:'ph'},qa.prompt||'Pregunta'));
      ['a','b'].forEach(function(p){lines.push(h('div',{class:'pl'},h('b',null,nm(p)+': '),ans(d,'q',0,p).answer));});
    }
    [0,1,2].forEach(function(i){
      var x=ans(d,'t',i,'a'),y=ans(d,'t',i,'b');
      if(x&&y){
        var pr=(x.prompt||'|').split('|'),same=x.answer===y.answer;
        lines.push(h('div',{class:'pl'},h('b',null,(pr[0]||'?')+' o '+(pr[1]||'?')+': '),nm('a')+' '+(pr[+x.answer]||'?')+', '+nm('b')+' '+(pr[+y.answer]||'?')+(same?' (coincidència)':'')));
      }
    });
    if(lines.length){
      var dd=new Date(d+'T12:00:00');
      items.push(h('div',{class:'pday'},h('div',{class:'lv'},dd.toLocaleDateString('ca',{weekday:'long',day:'numeric',month:'long'})),lines));
    }
  });
  var hist=items.length?h('details',{class:'hist'},h('summary',null,'Dies anteriors'),items):null;
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Per avui'),
    h('p',{class:'tiny',style:'margin:-4px 0 12px'},'Això o allò es revela quan heu triat tots dos. Màxim '+(3*TPTS)+' punts al dia.'),
    fcard,tcard,hist));
}

/* ---------- abraçades ---------- */
var HUGPTS=1;
function hugPts(p){
  var n=0;
  S.hugs.forEach(function(x){
    if(x.kind==='give'){if(x.from_player===p)n+=HUGPTS;}
    else if(x.status==='returned')n+=HUGPTS;
  });
  return n;
}
var hSaving=false;
function hugAct(fn,msg){
  if(hSaving)return;hSaving=true;
  fn().then(function(){toast(msg);}).catch(function(e){toast(saveErr(e));}).then(function(){hSaving=false;renderHugs();});
}
function fmtWhen(ts){var d=new Date(ts);return d.toLocaleDateString('ca',{day:'numeric',month:'short'})+', '+pad(d.getHours())+':'+pad(d.getMinutes());}
function renderHugs(){
  var z=$('hugs');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me);
  var inc=S.hugs.filter(function(x){return x.kind==='ask'&&x.status==='pending'&&x.from_player===ot;});
  var out=S.hugs.filter(function(x){return x.kind==='ask'&&x.status==='pending'&&x.from_player===me;});
  var give=h('button',{class:'btn sm '+me,type:'button',onclick:function(){hugAct(function(){return api.giveHug();},'Abraçada donada: +'+HUGPTS);}},'Donar abraçada · +'+HUGPTS);
  var ask=h('button',{class:'btn sm ghost',type:'button',disabled:out.length>0,onclick:function(){hugAct(function(){return api.askHug();},'Abraçada demanada');}},out.length?'Ja n\'has demanat una':'Demanar abraçada');
  var parts=[h('div',{class:'hugbtns'},give,ask)];
  inc.forEach(function(x){
    parts.push(h('div',{class:'hugreq'},h('div',null,h('b',null,nm(ot)),' et demana una abraçada.'),
      h('button',{class:'btn sm '+me,type:'button',onclick:function(){hugAct(function(){return api.returnHug(x.id);},'Abraçada tornada: +'+HUGPTS+' per als dos');}},'Tornar l\'abraçada · +'+HUGPTS+' per als dos')));
  });
  if(out.length)parts.push(h('p',{class:'tiny',style:'margin:10px 0 0'},'Esperant que '+nm(ot)+' et torni l\'abraçada. Si la torna, sumeu '+HUGPTS+' punt cadascú.'));
  var rows=S.hugs.slice().sort(function(x,y){return y.ts-x.ts;}).slice(0,6).map(function(x){
    var txt;
    if(x.kind==='give')txt=nm(x.from_player)+' ha donat una abraçada · +'+HUGPTS;
    else if(x.status==='returned')txt=nm(other(x.from_player))+' ha tornat l\'abraçada a '+nm(x.from_player)+' · +'+HUGPTS+' cadascú';
    else txt=nm(x.from_player)+' ha demanat una abraçada · pendent';
    return h('div',{class:'hugrow'},h('span',null,txt),h('span',{class:'tiny'},fmtWhen(x.ts)));
  });
  if(rows.length)parts.push(h('div',{class:'hugs'},rows));
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Abraçades'),parts));
}

/* ---------- sorpreses: pluja de cors ---------- */
var HEARTCOL=['#ff6b8b','#ff9eb5','#f4c98b','#ffffff','#e23e6b','#ffc1d0'];
function surpriseOverlay(from,msg,onClose){
  var old=document.getElementById('surprise');if(old)old.remove();
  var rain=h('div',{class:'srain','aria-hidden':'true'}),i;
  for(i=0;i<64;i++){
    var s=document.createElement('span');s.className='hrt';s.textContent='♥';
    s.style.left=(Math.random()*100).toFixed(1)+'%';
    s.style.fontSize=(14+Math.random()*34).toFixed(0)+'px';
    s.style.color=HEARTCOL[i%HEARTCOL.length];
    s.style.animationDuration=(4.5+Math.random()*5).toFixed(1)+'s';
    s.style.animationDelay=(-Math.random()*9).toFixed(1)+'s';
    s.style.opacity=(0.55+Math.random()*0.45).toFixed(2);
    rain.append(s);
  }
  var len=msg.length,cls=len>28?' xs':(len>14?' sm':'');
  var btn=h('button',{class:'sbtn',type:'button',onclick:function(){ov.remove();document.body.classList.remove('nosc');if(onClose)onClose();}},'♥ Tancar');
  var ov=h('div',{id:'surprise',class:'sur',role:'dialog','aria-modal':'true','aria-label':'Una sorpresa per a tu'},
    rain,
    h('div',{class:'sbox'},
      h('div',{class:'sfrom'},from?'Una sorpresa de '+from:'Una sorpresa'),
      h('div',{class:'smsg'+cls},msg),
      h('div',{class:'sbig','aria-hidden':'true'},'♥'),
      btn));
  document.body.classList.add('nosc');
  document.body.append(ov);
  setTimeout(function(){try{btn.focus({preventScroll:true});}catch(e){}},50);
}
function checkSurprise(){
  if(!S.authed||!ready()||!S.who||document.hidden)return;
  var me=S.who,list=S.surprises.filter(function(x){return x.to_player===me&&!x.seen;}).sort(function(a,b){return a.ts-b.ts;});
  var x=list[0];
  if(!x||S.surShown===x.id||document.getElementById('surprise'))return;
  S.surShown=x.id;
  surpriseOverlay(nm(x.from_player),x.message,function(){api.seeSurprise(x.id).catch(function(){});});
}
document.addEventListener('visibilitychange',function(){if(!document.hidden)checkSurprise();});
function renderSurpriseCard(){
  var z=$('surp');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  var ae=document.activeElement;if(z.firstChild&&ae&&ae.id==='surmsg')return;
  var me=S.who,ot=other(me),prev=document.getElementById('surmsg'),keep=prev?prev.value:'T’estimo';
  var pend=S.surprises.filter(function(x){return x.from_player===me&&!x.seen;});
  var inp=h('input',{type:'text',id:'surmsg',maxlength:'80',value:keep,'aria-label':'Missatge de la sorpresa'});
  var parts=[
    h('p',{class:'tiny',style:'margin:0 0 10px'},'Una pluja de cors amb el missatge que triïs. A '+nm(ot)+' li sortirà la propera vegada que obri l’aplicació, sense cap avís previ perquè sigui sorpresa.'),
    inp,
    h('div',{class:'row',style:'margin-top:10px'},
      h('button',{class:'btn sm '+me,type:'button',style:'flex:1',onclick:function(){
        var m=inp.value.trim();if(!m){toast('Escriu el missatge.');return;}
        lAct(function(){return api.sendSurprise({from_player:me,to_player:ot,message:m});},'Sorpresa enviada. La veurà quan obri l’aplicació.');
      }},'Enviar la sorpresa'),
      h('button',{class:'btn sm',type:'button',style:'flex:none;background:var(--soft);color:var(--fg)',onclick:function(){
        surpriseOverlay(nm(me),inp.value.trim()||'T’estimo',null);
      }},'Veure com queda'))];
  if(pend.length)parts.push(h('p',{class:'tiny',style:'margin:10px 0 0'},pend.length===1?'Hi ha 1 sorpresa esperant que '+nm(ot)+' obri l’aplicació.':'Hi ha '+pend.length+' sorpreses esperant que '+nm(ot)+' obri l’aplicació.'));
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Sorpresa'),parts));
}

/* ---------- calendari d'advent (secret: el servidor no envia res fins a l'hora) ---------- */
var ADVK={missatge:['✉','Un missatge per a tu'],pla:['🗓','Un pla per fer junts'],repte:['🎯','Un repte'],record:['📷','Un record'],regal:['🎁','Un regalet']};
function adventModal(x){
  var old=document.getElementById('advm');if(old)old.remove();
  var k=ADVK[x.kind]||ADVK.missatge;
  function close(){ov.remove();document.body.classList.remove('nosc');}
  var btn=h('button',{class:'btn',type:'button',onclick:close},'♥ Tancar');
  var ov=h('div',{id:'advm',class:'advm',role:'dialog','aria-modal':'true','aria-label':'Casella '+x.day+' del calendari d’advent',onclick:function(e){if(e.target===ov)close();}},
    h('div',{class:'advbox'},
      h('div',{class:'advday'},'Casella '+x.day),
      h('div',{class:'advk'},k[0]+' '+k[1]),
      h('h3',{class:'advt'},x.title),
      h('p',{class:'advb'},x.body),
      btn));
  document.body.classList.add('nosc');document.body.append(ov);
  setTimeout(function(){try{btn.focus({preventScroll:true});}catch(e){}},50);
}
function renderAdvent(){
  var z=$('adv');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  var mine=(S.advent||[]).filter(function(x){return x.to_player===S.who;});
  if(!mine.length){z.replaceChildren();return;}   // abans de l'1 de desembre el servidor no envia res: no es veu res
  var byDay={};mine.forEach(function(x){byDay[x.day]=x;});
  var cells=[],d,left=0;
  for(d=1;d<=25;d++){
    (function(d){
      var x=byDay[d];
      if(!x){cells.push(h('div',{class:'advc lock','aria-label':'Casella '+d+', encara tancada'},h('b',null,String(d)),h('i',null,'🔒')));return;}
      if(!x.opened)left++;
      cells.push(h('button',{type:'button',class:'advc '+(x.opened?'done':'new'),'aria-label':'Casella '+d+(x.opened?', oberta':', per obrir'),onclick:function(){
        adventModal(x);
        if(!x.opened){x.opened=true;api.openAdvent(x.id).catch(function(){});}
      }},h('b',null,String(d)),h('i',null,x.opened?(ADVK[x.kind]||ADVK.missatge)[0]:'🎁')));
    })(d);
  }
  z.replaceChildren(h('section',{class:'card advent'},
    h('h2',null,'Calendari d’advent'),
    h('p',{class:'tiny',style:'margin:0 0 12px'},left?(left===1?'Tens 1 casella per obrir.':'Tens '+left+' caselles per obrir.'):'Has obert totes les caselles d’avui. Demà n’hi haurà una de nova.'),
    h('div',{class:'advgrid'},cells)));
}

/* ---------- petons (màxim 3 al dia per persona) ---------- */
var KISSPTS=1,KISSMAX=3;
function kissPts(p){
  var n=0;
  S.kisses.forEach(function(x){
    if(x.kind==='give'){if(x.from_player===p)n+=KISSPTS;}
    else if(x.status==='returned')n+=KISSPTS;
  });
  return n;
}
function kissesToday(p){var k=dayKey(new Date());return S.kisses.filter(function(x){return x.from_player===p&&x.day===k;}).length;}
var kSaving=false;
function kissAct(fn,msg){
  if(kSaving)return;kSaving=true;
  fn().then(function(){toast(msg);}).catch(function(e){toast(saveErr(e));}).then(function(){kSaving=false;renderKisses();});
}
function renderKisses(){
  var z=$('kisses');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me),used=kissesToday(me),left=Math.max(0,KISSMAX-used);
  var inc=S.kisses.filter(function(x){return x.kind==='ask'&&x.status==='pending'&&x.from_player===ot;});
  var out=S.kisses.filter(function(x){return x.kind==='ask'&&x.status==='pending'&&x.from_player===me;});
  var give=h('button',{class:'btn sm '+me,type:'button',disabled:left<1,onclick:function(){kissAct(function(){return api.giveKiss();},'Petó donat: +'+KISSPTS);}},left<1?'Límit d\'avui assolit':'Donar petó · +'+KISSPTS);
  var ask=h('button',{class:'btn sm ghost',type:'button',disabled:out.length>0||left<1,onclick:function(){kissAct(function(){return api.askKiss();},'Petó demanat');}},out.length?'Ja n\'has demanat un':'Demanar petó');
  var dots=[];for(var i=0;i<KISSMAX;i++)dots.push(h('span',{class:'kdot'+(i<used?' on':'')},'♥'));
  var parts=[h('div',{class:'hugbtns'},give,ask),
    h('div',{class:'kleft'},h('span',{class:'tiny'},'Petons d\'avui: '+used+' de '+KISSMAX),h('span',{class:'kdots','aria-hidden':'true'},dots))];
  inc.forEach(function(x){
    parts.push(h('div',{class:'hugreq'},h('div',null,h('b',null,nm(ot)),' et demana un petó.'),
      h('button',{class:'btn sm '+me,type:'button',onclick:function(){kissAct(function(){return api.returnKiss(x.id);},'Petó tornat: +'+KISSPTS+' per als dos');}},'Tornar el petó · +'+KISSPTS+' per als dos')));
  });
  if(out.length)parts.push(h('p',{class:'tiny',style:'margin:10px 0 0'},'Esperant que '+nm(ot)+' et torni el petó. Si el torna, sumeu '+KISSPTS+' punt cadascú.'));
  var rows=S.kisses.slice().sort(function(x,y){return y.ts-x.ts;}).slice(0,6).map(function(x){
    var txt;
    if(x.kind==='give')txt=nm(x.from_player)+' ha donat un petó · +'+KISSPTS;
    else if(x.status==='returned')txt=nm(other(x.from_player))+' ha tornat el petó a '+nm(x.from_player)+' · +'+KISSPTS+' cadascú';
    else txt=nm(x.from_player)+' ha demanat un petó · pendent';
    return h('div',{class:'hugrow'},h('span',null,txt),h('span',{class:'tiny'},fmtWhen(x.ts)));
  });
  if(rows.length)parts.push(h('div',{class:'hugs'},rows));
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Petons'),parts));
}

/* ---------- retrobada i hora de l'altre ---------- */
function tzOffMin(tz,date){
  try{
    var o={};new Intl.DateTimeFormat('en-GB',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(date).forEach(function(x){o[x.type]=x.value;});
    var u=Date.UTC(+o.year,+o.month-1,+o.day,+o.hour,+o.minute,+o.second);
    return Math.round((u-Math.floor(date.getTime()/1000)*1000)/60000);
  }catch(e){return null;}
}
function placeOff(pl,date){var o=pl.tz?tzOffMin(pl.tz,date):null;return o==null?Math.round(pl.lon/15)*60:o;}
function nextAug1(){var n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),d=new Date(n.getFullYear(),7,1);if(d<t)d=new Date(n.getFullYear()+1,7,1);return d;}
function parseDay(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');return m?new Date(+m[1],+m[2]-1,+m[3]):null;}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function meetInfo(){
  var n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate()),d=parseDay(S.meet),exact=true;
  if(!d||d<today){d=nextAug1();exact=false;}
  var ls=parseDay(S.lastSeen),since=(ls&&ls<=today)?Math.round((today-ls)/864e5):null,until=Math.round((d-today)/864e5);
  return {d:d,days:until,exact:exact,ls:ls,since:since,pct:(since!=null&&since+until>0)?Math.max(0,Math.min(100,since/(since+until)*100)):null};
}

/* vistes del temps que queda */
var MVIEWS=[['dies','Dies'],['setmanes','Setmanes'],['mesos','Mesos'],['live','En directe'],['caps','Caps de setmana'],['llunes','Llunes plenes'],['peli','Pel·lícules'],['partits','Partits'],['nits','Bones nits'],['mosaic','Mosaic'],['cami','Pel camí']];
function getMV(){
  if(S.meetView)return S.meetView;
  var v=null;try{v=localStorage.getItem('meetview');}catch(e){}
  S.meetView=MVIEWS.some(function(x){return x[0]===v;})?v:'dies';
  return S.meetView;
}
function setMV(v){S.meetView=v;try{localStorage.setItem('meetview',v);}catch(e){}}
function fmtN(n){return Math.round(n).toLocaleString('ca');}
function liveTxt(d){
  var s=Math.max(0,Math.floor((d.getTime()-Date.now())/1000)),dd=Math.floor(s/86400),hh,mm;
  s%=86400;hh=Math.floor(s/3600);s%=3600;mm=Math.floor(s/60);s%=60;
  return dd+' d '+pad(hh)+' h '+pad(mm)+' min '+pad(s)+' s';
}
function monthsDiff(a,b){
  var m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth(),t=new Date(a.getFullYear(),a.getMonth()+m,a.getDate());
  if(t>b){m--;t=new Date(a.getFullYear(),a.getMonth()+m,a.getDate());}
  return {m:m,d:Math.round((b-t)/864e5)};
}
function weekendsBetween(a,b){var n=0,d=new Date(a);for(;d<b;d.setDate(d.getDate()+1))if(d.getDay()===6)n++;return n;}
function fullMoons(from,to){
  var E=Date.UTC(2000,0,6,18,14),L=29.530588853*864e5,k=Math.ceil((from.getTime()-E)/L-0.5),n=0,tt;
  for(;;k++){tt=E+(k+0.5)*L;if(tt>to.getTime())break;if(tt>from.getTime())n++;}
  return n;
}
function pathEvents(today,until){
  var m={},order=[],d=new Date(today.getFullYear(),today.getMonth(),today.getDate()+1);
  for(;d<until;d.setDate(d.getDate()+1)){
    S.dates.forEach(function(ev){
      if(occursOn(ev,d.getFullYear(),d.getMonth()+1,d.getDate())){
        if(!m[ev.title]){m[ev.title]={n:0,first:new Date(d)};order.push(ev.title);}
        m[ev.title].n++;
      }
    });
  }
  return order.map(function(x){return {t:x,n:m[x].n,first:m[x].first};}).sort(function(a,b){return a.first-b.first;});
}
/* retorna {num,lab,extra,live} segons la vista triada */
function meetBig(mi){
  var v=getMV(),n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate()),days=mi.days,ms=mi.d.getTime()-n.getTime();
  var dies={num:fmtN(days),lab:(days===1?'dia':'dies')+' per veure’ns'};
  if(v==='setmanes'){var w=Math.floor(days/7),r=days%7;if(w<1)return dies;return {num:fmtN(w),lab:(w===1?'setmana':'setmanes')+(r?' i '+r+(r===1?' dia':' dies'):'')+' per veure’ns'};}
  if(v==='mesos'){var md=monthsDiff(today,mi.d);if(md.m<1)return dies;return {num:String(md.m),lab:(md.m===1?'mes':'mesos')+(md.d?' i '+md.d+(md.d===1?' dia':' dies'):'')+' per veure’ns'};}
  if(v==='live')return {live:true,txt:liveTxt(mi.d),lab:'exactes per veure’ns (fins a les 00:00 del dia)'};
  if(v==='caps'){var c=weekendsBetween(today,mi.d);return {num:String(c),lab:(c===1?'cap de setmana':'caps de setmana')+' per veure’ns'};}
  if(v==='llunes'){var l=fullMoons(n,mi.d);return {num:String(l),lab:(l===1?'lluna plena':'llunes plenes')+' pel camí (aprox.)',extra:'Sempre és la mateixa lluna per als dos, vagis on vagis.'};}
  if(v==='peli'){return {num:fmtN(ms/36e5/2),lab:'pel·lícules de 2 hores per veure’ns'};}
  if(v==='partits'){return {num:fmtN(ms/6e4/40),lab:'partits de bàsquet de 40 minuts'};}
  if(v==='nits')return {num:fmtN(days),lab:(days===1?'bona nit':'bones nits')+' per dir-nos abans de veure’ns',extra:'Una cada nit, per molt lluny que sigueu.'};
  if(v==='mosaic')return {mosaic:true,since:mi.since!=null?mi.since:0,days:days};
  if(v==='cami'){
    var ev=pathEvents(today,mi.d),tot=ev.reduce(function(s,x){return s+x.n;},0);
    return {num:String(tot),lab:(tot===1?'data assenyalada':'dates assenyalades')+' pel camí',path:ev.slice(0,8)};
  }
  return dies;
}
setInterval(function(){
  var el=document.getElementById('mlive');
  if(el&&S.authed){var mi=meetInfo();el.textContent=liveTxt(mi.d);}
},1000);

function backfillTz(){
  var m=S.who&&S.places&&S.places[S.who];
  if(!m||m.tz||S.tzTry===S.who+'|'+m.name)return;
  S.tzTry=S.who+'|'+m.name;
  searchCity(shortPlace(m.name)).then(function(list){
    var best=null,bd=1e9;
    list.forEach(function(x){if(!x.tz)return;var dd=haversine(+m.lat,+m.lon,x.lat,x.lon);if(dd<bd){bd=dd;best=x;}});
    if(best&&bd<60)return api.savePlace({player:S.who,name:m.name,lat:m.lat,lon:m.lon,tz:best.tz});
  }).catch(function(){});
}
function renderMeet(){
  var z=$('meet');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  if(S.meetEdit&&z.firstChild)return;
  var me=S.who,ot=other(me),mi=meetInfo(),parts=[];
  var dtxt=mi.d.toLocaleDateString('ca',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  var mb=meetBig(mi),big;
  if(mi.days===0)big=h('div',{class:'mbig'},'Avui us veieu ',h('span',{class:'heart'},'\u2665'));
  else if(mb.mosaic){
    var per=(mb.since+mb.days)>400?7:1,cnt=Math.ceil((mb.since+mb.days)/per),pass=Math.floor(mb.since/per),dots=[],di;
    for(di=0;di<cnt;di++)dots.push(h('span',{class:'md'+(di<pass?' p':'')+(di===pass?' t':'')}));
    dots.push(h('span',{class:'md e'},'\u2665'));
    big=h('div',null,h('div',{class:'mdots',role:'img','aria-label':'Mosaic: '+mb.since+' dies passats i '+mb.days+' per arribar'},dots),
      h('div',{class:'tiny'},'Cada punt és un '+(per===1?'dia':'setmana')+'. Els rosats ja han passat i el cor és el dia de la retrobada.'));
  }
  else if(mb.live)big=h('div',null,h('div',{class:'mlive',id:'mlive'},mb.txt),h('div',{class:'mlab'},mb.lab));
  else big=h('div',null,h('div',{class:'mrow'},h('span',{class:'mnum'},mb.num),h('span',{class:'mlab'},mb.lab)),
    mb.extra?h('div',{class:'tiny',style:'margin-top:4px'},mb.extra):null,
    mb.path?h('div',{class:'mpath'},mb.path.map(function(x){return h('span',{class:'mpi'},x.t+(x.n>1?' \u00d7'+x.n:'')+' \u00b7 '+x.first.toLocaleDateString('ca',{day:'numeric',month:'short'}));})):null);
  parts.push(big,h('div',{class:'tiny'},(mi.exact?'':'Data orientativa: ')+dtxt));
  var cur=getMV();
  parts.push(h('div',{class:'mviews',role:'group','aria-label':'Com vols veure el temps que queda'},MVIEWS.map(function(x){
    return h('button',{class:'mv',type:'button','aria-pressed':String(cur===x[0]),onclick:function(){setMV(x[0]);z.replaceChildren();renderMeet();}},x[1]);
  })));
  if(mi.since!=null){
    var lsTxt=mi.ls.toLocaleDateString('ca',{day:'numeric',month:'long'});
    parts.push(h('div',{class:'msince'},
      mi.since===0?h('span',{class:'msl'},'Avui us heu vist \u2665'):h('span',{class:'msn'},String(mi.since)),
      mi.since===0?null:h('span',{class:'msl'},(mi.since===1?'dia':'dies')+' sense veure\u2019ns \u00b7 des del '+lsTxt)),
      mi.pct!=null?h('div',{class:'mbar',role:'img','aria-label':'Heu fet el '+Math.round(mi.pct)+' % del camí fins a la retrobada'},h('i',{style:'width:'+mi.pct.toFixed(1)+'%'}),h('b',{style:'left:'+mi.pct.toFixed(1)+'%'},'\u2665')):null);
  }
  if(S.meetEdit){
    var inp=h('input',{type:'date',id:'meetd',value:mi.exact?ymd(mi.d):''});
    var inl=h('input',{type:'date',id:'lastd',value:mi.ls?ymd(mi.ls):''});
    function closeEdit(){S.meetEdit=false;z.replaceChildren();renderMeet();}
    parts.push(h('label',{class:'lab',for:'meetd'},'Quan us veureu (si ho sabeu)'),inp,
      h('label',{class:'lab',for:'lastd'},'L\u00faltima vegada que us vau veure'),inl,
      h('div',{class:'row',style:'margin-top:12px'},
        h('button',{class:'btn sm '+me,type:'button',style:'flex:1',onclick:function(){
          var o={},md=parseDay(inp.value),ld=parseDay(inl.value);
          if(md)o.meet_date=ymd(md);
          if(ld)o.last_seen=ymd(ld);
          if(!md&&!ld){toast('Tria alguna data.');return;}
          lAct(function(){return api.saveExtra(o);},'Dates guardades').then(closeEdit);
        }},'Guardar')),
      h('div',{class:'row',style:'margin-top:8px;gap:14px'},
        h('button',{class:'link',type:'button',onclick:function(){lAct(function(){return api.saveExtra({meet_date:null});},'Tornem a l\u20191 d\u2019agost').then(closeEdit);}},'Encara no sabem el dia de la retrobada'),
        h('button',{class:'link',type:'button',onclick:closeEdit},'Cancel\u00b7lar')));
  }else{
    parts.push(h('button',{class:'link',type:'button',onclick:function(){S.meetEdit=true;z.replaceChildren();renderMeet();}},'Canviar les dates'));
  }
  var pl=S.places&&S.places[ot];
  if(pl){
    var now=new Date(),off=placeOff(pl,now),d=new Date(now.getTime()+off*60000),hh=d.getUTCHours(),mm=d.getUTCMinutes();
    var mine=S.places[me],myOff=mine?placeOff(mine,now):-now.getTimezoneOffset(),diff=(off-myOff)/60;
    var approx=!(pl.tz&&tzOffMin(pl.tz,now)!=null);
    var day=sunUp(+pl.lat,+pl.lon,now),dtx=diff===0?'la mateixa hora':(diff>0?'+':'−')+Math.abs(Math.round(diff*10)/10).toString().replace('.',',')+' h respecte a tu';
    parts.push(h('div',{class:'mclock'},h('span',{class:'sun'},day?'☀':'☾'),
      h('div',null,h('div',{class:'ctime'},nm(ot)+' · '+pad(hh)+':'+pad(mm)),
        h('div',{class:'tiny'},shortPlace(pl.name)+' · '+(day?'de dia':'de nit')+' · '+dtx+(approx?' (aprox.)':'')))));
  }
  z.replaceChildren(h('section',{class:'card meet'},parts));
}
setInterval(function(){if(S.authed&&ready()&&S.who)renderMeet();},30000);

/* ---------- el món ara mateix: dia/nit i temps ---------- */
var WX_TTL=15*60000;
function wmo(code,isDay){
  var c=+code;
  if(c===0)return isDay?['☀️','Cel serè']:['🌙','Cel serè'];
  if(c===1)return isDay?['🌤️','Sobretot serè']:['🌙','Sobretot serè'];
  if(c===2)return ['⛅','Parcialment ennuvolat'];
  if(c===3)return ['☁️','Ennuvolat'];
  if(c===45||c===48)return ['🌫️','Boira'];
  if(c>=51&&c<=57)return ['🌦️','Plugim'];
  if(c>=61&&c<=67)return ['🌧️',c>=66?'Pluja gelant':'Pluja'];
  if(c>=71&&c<=77)return ['🌨️','Neu'];
  if(c>=80&&c<=82)return ['🌦️','Ruixats'];
  if(c===85||c===86)return ['🌨️','Ruixats de neu'];
  if(c>=95)return ['⛈️','Tempesta'];
  return ['🌡️','Temps variable'];
}
function wxKey(p){return (+p.lat).toFixed(2)+','+(+p.lon).toFixed(2);}
function loadWx(p){
  var k=wxKey(p),c=S.wx[k];
  if(c&&(c.busy||Date.now()-c.ts<(c.fail?60000:WX_TTL)))return;
  S.wx[k]={busy:true,ts:Date.now(),t:c&&c.t,code:c&&c.code,day:c&&c.day};
  fetch('https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(p.lat)+'&longitude='+encodeURIComponent(p.lon)+'&current=temperature_2m,weather_code,is_day&timezone=auto')
    .then(function(r){if(!r.ok)throw new Error('wx');return r.json();})
    .then(function(j){var u=j.current||{};S.wx[k]={t:u.temperature_2m,code:u.weather_code,day:u.is_day,ts:Date.now()};renderWorld();})
    .catch(function(){var o=S.wx[k]||{};S.wx[k]={fail:true,ts:Date.now(),t:o.t,code:o.code,day:o.day};renderWorld();});
}
function sunPos(date){
  var rad=Math.PI/180,n=date.getTime()/864e5+2440587.5-2451545.0;
  var L=(280.460+0.9856474*n)%360,g=((357.528+0.9856003*n)%360)*rad;
  var lam=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*rad,eps=(23.439-0.0000004*n)*rad;
  var dec=Math.asin(Math.sin(eps)*Math.sin(lam));
  var ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam))/rad;
  var gmst=(280.46061837+360.98564736629*n)%360;
  return {lat:dec/rad,lon:((ra-gmst)%360+540)%360-180};
}
/* el sol és per sobre de l'horitzó en aquest lloc i moment? (mateixa geometria que la franja de nit del mapa) */
function sunUp(lat,lon,date){
  var sp=sunPos(date),rad=Math.PI/180;
  var H=((lon-sp.lon+540)%360-180)*rad;
  return Math.sin(lat*rad)*Math.sin(sp.lat*rad)+Math.cos(lat*rad)*Math.cos(sp.lat*rad)*Math.cos(H)>0;
}
function nightPath(date){
  var sp=sunPos(date),rad=Math.PI/180,td=Math.tan(sp.lat*rad);
  if(Math.abs(td)<1e-6)td=1e-6;
  var d='',lo,la;
  for(lo=-180;lo<=180;lo+=2){
    la=Math.atan(-Math.cos((lo-sp.lon)*rad)/td)/rad;
    d+=(lo===-180?'M':'L')+(lo+180)+' '+(90-la).toFixed(2);
  }
  d+=sp.lat>=0?'L360 180L0 180Z':'L360 0L0 0Z';
  return {d:d,sun:sp};
}
var WV={k:1,x:0,y:0,busy:0,pend:0,tap:0,tx:0,ty:0},WK_MAX=8;
function wvClamp(){
  var w=360/WV.k,hh=180/WV.k;
  WV.x=Math.max(0,Math.min(360-w,WV.x));WV.y=Math.max(0,Math.min(180-hh,WV.y));
}
function wvZoom(nk,fx,fy){ /* (fx,fy) = punt del mapa que ha de quedar quiet a la pantalla */
  nk=Math.max(1,Math.min(WK_MAX,nk));
  var w=360/WV.k,hh=180/WV.k,rx=(fx-WV.x)/w,ry=(fy-WV.y)/hh;
  WV.k=nk;WV.x=fx-rx*(360/nk);WV.y=fy-ry*(180/nk);wvClamp();
}
function worldMap(pins,date){
  var svg=sv('svg',{viewBox:'0 0 360 180',class:'lmap wmap',role:'application',tabindex:'0','aria-label':'Mapa del món amb el dia i la nit ara mateix. Arrossega per moure’l, pessiga o fes servir la roda per ampliar, doble toc per tornar a la vista inicial.',preserveAspectRatio:'xMidYMid meet',style:'aspect-ratio:2/1'});
  var defs=sv('defs',null,[]),g=sv('linearGradient',{id:'ocean2',x1:'0',y1:'0',x2:'0',y2:'1'});
  g.append(sv('stop',{offset:'0','stop-color':'var(--ocean1)'}),sv('stop',{offset:'1','stop-color':'var(--ocean2)'}));
  defs.append(g);svg.append(defs);
  svg.append(sv('rect',{x:0,y:0,width:360,height:180,fill:'url(#ocean2)'}));

  var grat='',i;
  for(i=0;i<=360;i+=30)grat+='M'+i+' 0V180';
  for(i=0;i<=180;i+=30)grat+='M0 '+i+'H360';
  svg.append(sv('path',{d:grat,class:'grat','vector-effect':'non-scaling-stroke'}));
  if(LAND.d)svg.append(sv('path',{d:LAND.d,class:'land'}));
  var nt=nightPath(date);
  svg.append(sv('path',{d:nt.d,class:'night'}));
  var sun=sv('text',{x:nt.sun.lon+180,y:90-nt.sun.lat,'text-anchor':'middle','dominant-baseline':'central','font-size':'11'},[document.createTextNode('☀️')]);
  svg.append(sun);
  var items=[];
  pins.forEach(function(p){
    var x=+p.pl.lon+180,y=90-p.pl.lat;
    var halo=sv('circle',{cx:x,cy:y,r:9,class:'halo',style:'fill:var(--'+p.who+')'}),pin=sv('circle',{cx:x,cy:y,r:4.2,class:'pin',style:'fill:var(--'+p.who+')'});
    var tx=sv('text',{x:x,y:y-9,class:'plc','font-size':'10'});tx.textContent=p.label;
    svg.append(halo,pin,tx);items.push({x:x,y:y,halo:halo,pin:pin,tx:tx});
  });

  /* pinta la vista actual i manté pins, sol i etiquetes a mida constant a qualsevol zoom */
  function apply(){
    var k=WV.k,w=360/k,hh=180/k;
    svg.setAttribute('viewBox',WV.x+' '+WV.y+' '+w+' '+hh);
    sun.setAttribute('font-size',11/k);
    items.forEach(function(it){
      var rel=(it.x-WV.x)/w,anchor=rel<.18?'start':(rel>.82?'end':'middle'),dx=anchor==='start'?-4/k:(anchor==='end'?4/k:0);
      it.halo.setAttribute('r',9/k);it.pin.setAttribute('r',4.2/k);it.pin.style.strokeWidth=(.8/k)+'px';
      it.tx.setAttribute('x',it.x+dx);it.tx.setAttribute('y',it.y-9/k);it.tx.setAttribute('text-anchor',anchor);
      it.tx.setAttribute('font-size',10/k);it.tx.style.strokeWidth=(2.2/k)+'px';
    });
  }
  function rect(){return svg.getBoundingClientRect();}
  function mapPt(cx,cy){var r=rect();return {x:WV.x+(cx-r.left)/r.width*(360/WV.k),y:WV.y+(cy-r.top)/r.height*(180/WV.k)};}
  var ptr={},ids=[];
  function endPtr(e){

    if(!ptr[e.pointerId])return;
    var q=ptr[e.pointerId],now=Date.now();
    delete ptr[e.pointerId];ids=ids.filter(function(id){return id!==e.pointerId;});
    WV.busy=ids.length;
    if(!ids.length){
      svg.classList.remove('mv');
      if(e.type==='pointerup'&&!q.moved&&!q.multi){ /* toc: el segon toc seguit torna a la vista inicial */
        if(now-WV.tap<350&&Math.abs(e.clientX-WV.tx)<30&&Math.abs(e.clientY-WV.ty)<30){WV.k=1;WV.x=0;WV.y=0;WV.tap=0;apply();}
        else{WV.tap=now;WV.tx=e.clientX;WV.ty=e.clientY;}
      }
      if(WV.pend){WV.pend=0;renderWorld();}
    }
  }
  svg.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse'&&e.button!==0)return;
    try{svg.setPointerCapture(e.pointerId);}catch(_){}

    ptr[e.pointerId]={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false,multi:false};
    ids.push(e.pointerId);WV.busy=ids.length;svg.classList.add('mv');
    if(ids.length>1)ids.forEach(function(id){ptr[id].multi=true;});
    e.preventDefault();
  });
  svg.addEventListener('pointermove',function(e){
    var q=ptr[e.pointerId];if(!q)return;
    var r=rect(),w=360/WV.k,hh=180/WV.k;
    if(Math.abs(e.clientX-q.sx)+Math.abs(e.clientY-q.sy)>8)q.moved=true;
    if(ids.length===1){
      WV.x-=(e.clientX-q.x)/r.width*w;WV.y-=(e.clientY-q.y)/r.height*hh;wvClamp();
    }else if(ids.length>=2){
      var o=ptr[ids[0]===e.pointerId?ids[1]:ids[0]];
      var pd=Math.sqrt(Math.pow(q.x-o.x,2)+Math.pow(q.y-o.y,2)),pmx=(q.x+o.x)/2,pmy=(q.y+o.y)/2;
      var nd=Math.sqrt(Math.pow(e.clientX-o.x,2)+Math.pow(e.clientY-o.y,2)),nmx=(e.clientX+o.x)/2,nmy=(e.clientY+o.y)/2;
      var f=pd>0?nd/pd:1,fp=mapPt(pmx,pmy);

      wvZoom(WV.k*f,fp.x,fp.y);
      WV.x-=(nmx-pmx)/r.width*(360/WV.k);WV.y-=(nmy-pmy)/r.height*(180/WV.k);wvClamp();
    }
    q.x=e.clientX;q.y=e.clientY;apply();e.preventDefault();
  });
  svg.addEventListener('pointerup',endPtr);svg.addEventListener('pointercancel',endPtr);svg.addEventListener('lostpointercapture',endPtr);
  svg.addEventListener('wheel',function(e){
    e.preventDefault();
    var fp=mapPt(e.clientX,e.clientY);
    wvZoom(WV.k*Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0015)),fp.x,fp.y);apply();
  },{passive:false});
  svg.addEventListener('keydown',function(e){
    var w=360/WV.k,hh=180/WV.k,c={x:WV.x+w/2,y:WV.y+hh/2},used=true;
    if(e.key==='+'||e.key==='=')wvZoom(WV.k*1.5,c.x,c.y);
    else if(e.key==='-'||e.key==='_')wvZoom(WV.k/1.5,c.x,c.y);
    else if(e.key==='0'){WV.k=1;WV.x=0;WV.y=0;}

    else if(e.key==='ArrowLeft'){WV.x-=w/5;wvClamp();}
    else if(e.key==='ArrowRight'){WV.x+=w/5;wvClamp();}
    else if(e.key==='ArrowUp'){WV.y-=hh/5;wvClamp();}
    else if(e.key==='ArrowDown'){WV.y+=hh/5;wvClamp();}
    else used=false;
    if(used){e.preventDefault();apply();}
  });
  svg.addEventListener('gesturestart',function(e){e.preventDefault();}); /* Safari: que no ampliï la pàgina */
  apply();
  return svg;
}
/* hora triada al mapa: desplaçament en minuts respecte d'ara (-720..720, pas 15) */
var WT={off:0};
function wtLabel(off){
  if(!off)return 'Ara mateix';
  var a=Math.abs(off),hr=Math.floor(a/60),mn=a%60;
  return (off>0?'+':'\u2212')+(hr?hr+' h':'')+(hr&&mn?' ':'')+(mn?mn+' min':'');
}
function wtSet(v){
  v=Math.round(v/15)*15;v=Math.max(-720,Math.min(720,v));
  WT.off=v;var r=$('wtr');if(r)r.value=v;
  wPaint();
}
/* repinta només el mapa i les fitxes; el lliscador no es toca mai, així no es talla l'arrossegament */
function wPaint(){
  var mb=$('wmapbox'),cb=$('wcolsbox');if(!mb||!cb||!ready()||!S.who)return;
  var me=S.who,ot=other(me),pm=S.places[me],po=S.places[ot];if(!pm||!po)return;
  var real=new Date(),sel=new Date(real.getTime()+WT.off*60000),cols=[],days=[];
  if(!WV.busy){ /* no repintis el mapa mentre es mou */
    mb.replaceChildren(worldMap([{pl:pm,who:me,label:shortPlace(pm.name)},{pl:po,who:ot,label:shortPlace(po.name)}],sel));
  }else WV.pend=1;
  [[me,pm],[ot,po]].forEach(function(x){
    var who=x[0],pl=x[1],off=placeOff(pl,sel),d=new Date(sel.getTime()+off*60000),hh=d.getUTCHours(),mm=d.getUTCMinutes();
    var offNow=placeOff(pl,real),dNow=new Date(real.getTime()+offNow*60000);
    var day=sunUp(+pl.lat,+pl.lon,sel),dayNow=sunUp(+pl.lat,+pl.lon,real);
    days.push(day);
    var dd=Math.floor(d.getTime()/864e5)-Math.floor(dNow.getTime()/864e5);
    var tag=dd<0?' · ahir':(dd>0?' · demà':'');
    var w=S.wx[wxKey(pl)],wl;
    if(w&&w.t!=null){
      var m=wmo(w.code,w.day===1||w.day===true||(w.day==null&&dayNow));
      wl=h('div',null,h('div',{class:'wwx'},h('span',{class:'wico','aria-hidden':'true'},m[0]),h('span',{class:'wt'},Math.round(w.t)+'°'),h('span',{class:'tiny'},m[1])),
        WT.off?h('div',{class:'tiny'},'Temps d\u2019ara mateix'):null);
    }else wl=h('div',{class:'tiny'},w&&w.fail?'No puc carregar el temps ara.':'Carregant el temps…');
    cols.push(h('div',{class:'wcol'},
      h('div',{class:'nm2'},h('span',{class:'dot',style:'background:var(--'+who+')'}),who===me?'Tu':nm(who)),
      h('div',{class:'ctime'},pad(hh)+':'+pad(mm)),
      h('div',{class:'tiny'},shortPlace(pl.name)+' · '+(day?'de dia':'de nit')+tag),wl));
  });
  cb.replaceChildren.apply(cb,cols);
  var lab=$('wtlab'),ver=$('wtver');
  if(lab)lab.textContent=wtLabel(WT.off);
  if(ver){
    ver.textContent=days[0]&&days[1]?'☀️ Als dos llocs és de dia':(!days[0]&&!days[1]?'🌙 Als dos llocs és de nit':'Un és de dia i l\u2019altre de nit');
    ver.className='wtver '+(days[0]===days[1]?'same':'diff');
  }
  var rs=$('wtnow');if(rs)rs.disabled=!WT.off;
}
function wtControl(){
  var r=h('input',{type:'range',id:'wtr',min:'-720',max:'720',step:'15',value:String(WT.off),'aria-label':'Hora del mapa respecte d\u2019ara'});
  r.addEventListener('input',function(){WT.off=+r.value;wPaint();});
  function btn(id,txt,fn,lbl){var b=h('button',{type:'button',class:'wtb',id:id,'aria-label':lbl||txt},txt);b.addEventListener('click',fn);return b;}
  return h('div',{class:'wt'},
    h('div',{class:'wtrow wttop'},h('span',{class:'wtlab',id:'wtlab','aria-live':'polite'},wtLabel(WT.off)),h('span',{class:'wtver',id:'wtver'})),
    h('div',{class:'wtrow'},
      btn('wtm','\u22121 h',function(){wtSet(WT.off-60);},'Una hora enrere'),
      r,
      btn('wtp','+1 h',function(){wtSet(WT.off+60);},'Una hora endavant')),
    h('div',{class:'wtscale tiny'},h('span',null,'\u221212 h'),h('span',null,'ara'),h('span',null,'+12 h')),
    h('div',{class:'wtrow wtend'},btn('wtnow','Torna a ara',function(){wtSet(0);})));
}
function renderWorld(){
  var z=$('world');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  loadLand();
  var me=S.who,ot=other(me),pm=S.places[me],po=S.places[ot];
  if(!pm||!po){
    z.replaceChildren(h('section',{class:'card'},h('h2',null,'El món ara mateix'),
      h('p',{class:'tiny',style:'margin:0'},'Perquè surti el mapa de dia i nit i el temps de cada ciutat, cadascú ha de dir on és a la pestanya Missatges, a l\u2019apartat Cartes.')));
    return;
  }
  [pm,po].forEach(loadWx);
  if(!$('wmapbox')||!$('wtr')){ /* esquelet: es crea una sola vegada, el lliscador no es reconstrueix */
    z.replaceChildren(h('section',{class:'card'},h('h2',null,'El món ara mateix'),
      h('div',{id:'wmapbox'}),h('div',{class:'wcols',id:'wcolsbox'}),wtControl(),
      h('p',{class:'tiny',style:'margin:10px 0 0'},'Mou el lliscador per veure quina hora i quina franja de nit hi ha als dos llocs: les hores i la nit són les de l\u2019hora triada, però el temps (temperatura i cel) és sempre el d\u2019ara mateix. Arrossega el mapa per moure\u2019l, amplia\u2019l amb dos dits o la roda, i fes doble toc per tornar a la vista inicial.')));
  }
  wPaint();
}
setInterval(function(){if(S.authed&&ready()&&S.who)renderWorld();},60000);

/* ---------- cartes ---------- */
var TRANSPORTS=[
 {k:'colom',n:'Colom missatger',kmh:55,road:1,over:0,d:'Vola en línia recta, sense pressa.',
  svg:'<path d="M3 16c3 1 6 0 8-3l2-4 2 3 5 1-4 2c-1 4-5 6-9 5l-3 2z"/><circle cx="15.5" cy="9.5" r=".6"/>'},
 {k:'cotxe',n:'Cotxe',kmh:80,road:1.25,over:0,d:'Per carretera.',
  svg:'<path d="M3 15l2-5h14l2 5v3h-3v-2H6v2H3z"/><path d="M5 10l1.5-3h11L19 10"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>'},
 {k:'vaixell',n:'Vaixell',kmh:30,road:1.15,over:240,d:'Lent, però segur. Inclou 4 h de càrrega.',
  svg:'<path d="M3 16h18l-2.5 4h-13z"/><path d="M12 3v13"/><path d="M12 4l6 9h-6"/><path d="M12 6L7 13h5"/>'},
 {k:'avio',n:'Avió',kmh:800,road:1,over:120,d:'El més ràpid. Inclou 2 h d\'aeroport.',
  svg:'<path d="M21 3L3 10l7 3 3 7z"/><path d="M10 13l5-5"/>'},
 {k:'capsula',n:'Càpsula del temps',cap:true,d:'Tu tries el dia que s\'obrirà: un aniversari, un dia difícil, d\'aquí a un any…',
  svg:'<path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>'}
];
function isCap(x){return x&&x.transport==='capsula';}
function trOf(k){return TRANSPORTS.filter(function(t){return t.k===k;})[0]||TRANSPORTS[0];}
function icon(t){var s=document.createElement('span');s.className='ico';s.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+t.svg+'</svg>';return s;}
function haversine(a,b,c,d){
  var R=6371,r=Math.PI/180,dl=(c-a)*r,dn=(d-b)*r;
  var x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a*r)*Math.cos(c*r)*Math.sin(dn/2)*Math.sin(dn/2);
  return 2*R*Math.asin(Math.min(1,Math.sqrt(x)));
}
function distKm(){var a=S.places.a,b=S.places.b;return(a&&b)?haversine(+a.lat,+a.lon,+b.lat,+b.lon):null;}
function etaMin(t,km){if(t.cap)return 1;return Math.max(1,Math.round(t.over+km*t.road/t.kmh*60));}
function fmtDur(min){
  min=Math.max(0,Math.round(min));
  if(min<60)return min+' min';
  var h=Math.floor(min/60),m=min%60;
  if(h<48)return h+' h'+(m?' '+m+' min':'');
  var d=Math.floor(h/24),hh=h%24;return d+(d===1?' dia':' dies')+(hh?' '+hh+' h':'');
}
function fmtClock(ts){
  var d=new Date(ts),n=new Date(),t=dayKey(d),today=dayKey(n),tm=new Date(n.getTime()+864e5);
  var hm=pad(d.getHours())+':'+pad(d.getMinutes());
  if(t===today)return 'avui a les '+hm;
  if(t===dayKey(tm))return 'demà a les '+hm;
  var o={day:'numeric',month:'long'};if(d.getFullYear()!==n.getFullYear())o.year='numeric';
  return d.toLocaleDateString('ca',o)+' a les '+hm;
}
function fmtKm(km){return Math.round(km).toLocaleString('ca')+' km';}
function searchCity(q){
  return fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=6&language=ca&format=json')
    .then(function(r){if(!r.ok)throw new Error('geo');return r.json();})
    .then(function(j){return (j.results||[]).map(function(x){return {name:[x.name,x.admin1,x.country].filter(Boolean).join(', '),lat:x.latitude,lon:x.longitude,tz:x.timezone||null};});});
}

/* ---------- mapa de la carta ---------- */
var LAND={d:null,state:0}; /* state: 0 pendent, 1 carregant, 2 llest, 3 error */
var LAND_URL='https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json';
function topoToPath(t){
  var sc=t.transform?t.transform.scale:[1,1],tr=t.transform?t.transform.translate:[0,0],arcs=[];
  t.arcs.forEach(function(a){var x=0,y=0,pts=[];a.forEach(function(p){if(t.transform){x+=p[0];y+=p[1];pts.push([x*sc[0]+tr[0],y*sc[1]+tr[1]]);}else pts.push([p[0],p[1]]);});arcs.push(pts);});
  function arc(i){return i<0?arcs[~i].slice().reverse():arcs[i];}
  function ring(idx){var out=[];idx.forEach(function(i,k){var a=arc(i);out=out.concat(k?a.slice(1):a);});return out;}
  var d='';
  function poly(rings){rings.forEach(function(r){var pts=ring(r);pts.forEach(function(p,i){d+=(i?'L':'M')+(p[0]+180).toFixed(1)+' '+(90-p[1]).toFixed(1);});d+='Z';});}
  function geom(g){
    if(g.type==='GeometryCollection')g.geometries.forEach(geom);
    else if(g.type==='Polygon')poly(g.arcs);
    else if(g.type==='MultiPolygon')g.arcs.forEach(poly);
  }
  Object.keys(t.objects).forEach(function(k){geom(t.objects[k]);});
  return d;
}
function loadLand(){
  if(LAND.state!==0)return;LAND.state=1;
  fetch(LAND_URL).then(function(r){if(!r.ok)throw new Error('land');return r.json();})
    .then(function(j){LAND.d=topoToPath(j);LAND.state=2;if(S.authed&&ready()&&S.who){renderLetterLists();renderWorld();}})
    .catch(function(){LAND.state=3;});
}
var SVGNS='http://www.w3.org/2000/svg';
function sv(tag,attrs,kids){
  var e=document.createElementNS(SVGNS,tag),k;
  for(k in (attrs||{}))e.setAttribute(k,attrs[k]);
  (kids||[]).forEach(function(c){e.append(c);});
  return e;
}
function shortPlace(n){return String(n||'').split(',')[0];}
/* progrés 0..1 de la carta; p1 = remitent, p2 = destinatari */
function letterMap(p1,p2,frac,from,t){
  var x1=+p1.lon+180,y1=90-p1.lat,x2=+p2.lon+180,y2=90-p2.lat;
  var cx=(x1+x2)/2,cy=(y1+y2)/2,w=Math.max(Math.abs(x2-x1)*1.7,70),h;
  w=Math.min(w,360);h=Math.min(w*0.62,180);if(h<Math.abs(y2-y1)*1.9){h=Math.min(Math.abs(y2-y1)*1.9,180);w=Math.min(h/0.62,360);}
  var vx=Math.max(0,Math.min(360-w,cx-w/2)),vy=Math.max(0,Math.min(180-h,cy-h/2));
  var k=w/380;
  var dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1,bend=len*0.22;
  var qx=cx,qy=cy-Math.max(bend,4);
  var path='M'+x1+' '+y1+' Q'+qx+' '+qy+' '+x2+' '+y2;
  var tt=Math.max(0,Math.min(1,frac)),u=1-tt;
  var mx=u*u*x1+2*u*tt*qx+tt*tt*x2,my=u*u*y1+2*u*tt*qy+tt*tt*y2;
  var svg=sv('svg',{viewBox:vx+' '+vy+' '+w+' '+h,class:'lmap',role:'img','aria-label':'Mapa del viatge de la carta de '+shortPlace(p1.name)+' a '+shortPlace(p2.name),preserveAspectRatio:'xMidYMid meet',style:'aspect-ratio:'+w.toFixed(1)+'/'+h.toFixed(1)});
  var defs=sv('defs',null,[]);
  var g=sv('linearGradient',{id:'ocean',x1:'0',y1:'0',x2:'0',y2:'1'});
  g.append(sv('stop',{offset:'0','stop-color':'var(--ocean1)'}),sv('stop',{offset:'1','stop-color':'var(--ocean2)'}));
  defs.append(g);svg.append(defs);
  svg.append(sv('rect',{x:vx,y:vy,width:w,height:h,fill:'url(#ocean)'}));
  var grat='';
  for(var lo=0;lo<=360;lo+=30)grat+='M'+lo+' 0V180';
  for(var la=0;la<=180;la+=30)grat+='M0 '+la+'H360';
  svg.append(sv('path',{d:grat,class:'grat','vector-effect':'non-scaling-stroke'}));
  if(LAND.d)svg.append(sv('path',{d:LAND.d,class:'land'}));
  svg.append(sv('path',{d:path,class:'route','vector-effect':'non-scaling-stroke'}));
  svg.append(sv('path',{d:path,class:'done','vector-effect':'non-scaling-stroke',pathLength:'1','stroke-dasharray':tt+' 1',style:'stroke:var(--'+from+')'}));
  function pin(x,y,pl,place,anchor){
    var r=3.2*k*2.9;
    var gp=sv('g',null,[sv('circle',{cx:x,cy:y,r:r*1.9,class:'halo',style:'fill:var(--'+pl+')'}),sv('circle',{cx:x,cy:y,r:r,class:'pin',style:'fill:var(--'+pl+')'})]);
    var tx=sv('text',{x:x,y:y-r*2.4,'text-anchor':anchor,class:'plc','font-size':(15*k).toFixed(2)});tx.textContent=shortPlace(place.name);
    gp.append(tx);return gp;
  }
  svg.append(pin(x1,y1,from,p1,'middle'),pin(x2,y2,from==='a'?'b':'a',p2,'middle'));
  if(tt>0&&tt<1){
    var r=6*k;
    var env=sv('g',{transform:'translate('+mx+' '+my+') scale('+(k*1.5).toFixed(3)+')'});
    env.append(sv('circle',{r:'6.5',class:'mk',style:'fill:var(--'+from+')'}),
      sv('path',{d:'M-3.6 -2.2h7.2v4.4h-7.2z M-3.6 -2.2L0 0.6L3.6 -2.2',fill:'none',stroke:'#fff','stroke-width':'1.1','stroke-linejoin':'round'}));
    svg.append(env);
  }
  return svg;
}
var lSaving=false;
function lAct(fn,msg){
  if(lSaving)return Promise.resolve();lSaving=true;
  return fn().then(function(){if(msg)toast(msg);}).catch(function(e){toast(saveErr(e));}).then(function(){lSaving=false;});
}
function placePicker(){
  var q=h('input',{type:'text',id:'cityq',maxlength:'60',placeholder:'La teva ciutat o poble',autocomplete:'off'});
  var res=h('div',{class:'cityres'});
  var go=h('button',{class:'btn sm',type:'button'},'Cercar');
  function showManual(){
    var nmI=h('input',{type:'text',id:'mname',maxlength:'60',placeholder:'Nom del lloc'});
    var la=h('input',{type:'text',id:'mlat',inputmode:'decimal',placeholder:'Latitud (ex. 41.39)'});
    var lo=h('input',{type:'text',id:'mlon',inputmode:'decimal',placeholder:'Longitud (ex. 2.17)'});
    var sv=h('button',{class:'btn sm',type:'button',onclick:function(){
      var a=parseFloat(String(la.value).replace(',','.')),b=parseFloat(String(lo.value).replace(',','.'));
      if(!nmI.value.trim()||!isFinite(a)||!isFinite(b)||Math.abs(a)>90||Math.abs(b)>180){toast('Revisa el nom i les coordenades.');return;}
      savePlace(nmI.value.trim(),a,b,null);
    }},'Guardar');
    res.append(h('p',{class:'tiny',style:'margin:8px 0'},'No trobo el lloc. Pots escriure les coordenades (a Google Maps, clic dret sobre el mapa):'),nmI,la,lo,sv);
  }
  function doSearch(){
    var v=q.value.trim();if(v.length<2){toast('Escriu el nom d\'una ciutat.');return;}
    res.replaceChildren(h('p',{class:'tiny'},'Cercant…'));
    searchCity(v).then(function(list){
      res.replaceChildren();
      if(!list.length){showManual();return;}
      list.forEach(function(x){res.append(h('button',{class:'cityopt',type:'button',onclick:function(){savePlace(x.name,x.lat,x.lon,x.tz);}},x.name));});
    }).catch(function(){res.replaceChildren();res.append(h('p',{class:'tiny'},'No puc cercar ara.'));showManual();});
  }
  go.addEventListener('click',doSearch);
  q.addEventListener('keydown',function(e){if(e.key==='Enter')doSearch();});
  return h('div',null,h('div',{class:'row'},q,go),res);
}
function savePlace(name,lat,lon,tz){
  lAct(function(){return api.savePlace({player:S.who,name:name,lat:lat,lon:lon,tz:tz||null});},'Ubicació guardada').then(function(){S.editPlace=false;S.lsig='';renderLetters();});
}
function updateCta(){
  var b=$('btn-letter');if(!b)return;
  if(!S.authed||!ready()||!S.who){b.hidden=true;return;}
  var now=Date.now(),me=S.who,n=S.letters.filter(function(x){return x.to_player===me&&x.arrive<=now&&!x.read;}).length;
  b.hidden=false;b.classList.toggle('has',n>0);
  b.textContent=n>0?'\u2709 Tens '+n+(n===1?' carta per obrir':' cartes per obrir'):'\u2709 Escriure una carta';
}
function renderLetters(){
  var z=$('letters');
  updateCta();
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me);
  var sig=JSON.stringify([me,S.names,S.places,S.editPlace]);
  if(S.lsig!==sig||!z.firstChild){
    var prev=document.getElementById('ltext'),keep=prev?prev.value:'';
    var mine=S.places[me],theirs=S.places[ot],km=distKm(),parts=[];
    if(!mine||S.editPlace){
      parts.push(h('p',{class:'tiny',style:'margin:0 0 10px'},mine?'Tria la teva nova ubicació.':'Per calcular quant triga una carta, digues on ets. Només es guarda el nom de la ciutat i la seva posició aproximada.'),placePicker());
      if(mine)parts.push(h('button',{class:'link',type:'button',onclick:function(){S.editPlace=false;S.lsig='';renderLetters();}},'Cancel·lar'));
    }else{
      parts.push(h('p',{class:'tiny',style:'margin:0 0 12px'},
        nm(me)+': '+mine.name+(theirs?' · '+nm(ot)+': '+theirs.name+' · '+fmtKm(km)+' entre vosaltres':' · Falta que '+nm(ot)+' digui on és.'),' ',
        h('button',{class:'link',type:'button',onclick:function(){S.editPlace=true;S.lsig='';renderLetters();}},'Canviar la meva ubicació')));
    }
    if(mine&&theirs&&!S.editPlace){
      var ta=h('textarea',{id:'ltext',maxlength:'2000',placeholder:'Escriu la carta per a '+nm(ot)+'…'});ta.value=keep;
      var send=h('button',{class:'btn '+me,type:'button',id:'lsend'},'Enviar carta');
      var opts=TRANSPORTS.map(function(t){
        var m=etaMin(t,km);
        return h('button',{class:'tr',type:'button','data-k':t.k,'aria-pressed':String(S.ltr===t.k),onclick:function(ev){
          S.ltr=t.k;document.getElementById('lcap').hidden=!t.cap;Array.prototype.forEach.call(document.querySelectorAll('#letters .tr'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-k')===t.k));});
          document.getElementById('lsend').textContent=t.cap?'Segellar la càpsula':'Enviar carta amb '+t.n.toLowerCase();
        }},icon(t),h('span',{class:'tn'},t.n),h('span',{class:'te'},t.cap?'Tu tries el dia':fmtDur(m)),h('span',{class:'td'},t.d));
      });
      send.addEventListener('click',function(){
        var txt=ta.value.trim();
        if(txt.length<2){toast('Escriu la carta abans d\'enviar-la.');ta.focus();return;}
        if(!S.ltr){toast('Tria com viatjarà la carta.');return;}
        var t=trOf(S.ltr),m=etaMin(t,km),row={from_player:me,to_player:ot,transport:t.k,distance_km:Math.round(km),duration_min:m,body:txt},msg;
        if(t.cap){
          var v=(document.getElementById('lopen')||{}).value,od=v?new Date(v):null;
          if(!od||isNaN(od.getTime())||od.getTime()<Date.now()+120000||od.getTime()>Date.now()+5*365*864e5){toast('Tria quan s\'obrirà (entre d\'aquí 2 minuts i 5 anys).');return;}
          row.open_at=od.toISOString();row.distance_km=0;msg='Càpsula segellada. S\'obrirà '+fmtClock(od.getTime())+'.';
        }else msg='Carta enviada. Arribarà '+fmtClock(Date.now()+m*60000)+'.';
        send.disabled=true;
        lAct(function(){return api.sendLetter(row);},msg)
          .then(function(){ta.value='';send.disabled=false;});
      });
      if(S.ltr)send.textContent=trOf(S.ltr).cap?'Segellar la càpsula':'Enviar carta amb '+trOf(S.ltr).n.toLowerCase();
      var cap=h('div',{id:'lcap',class:'lcap',hidden:S.ltr!=='capsula'},
        h('label',{class:'lab',for:'lopen'},'Quan s\'ha d\'obrir?'),
        h('input',{type:'datetime-local',id:'lopen',value:S.lopen||'',oninput:function(ev){S.lopen=ev.target.value;}}),
        h('p',{class:'tiny',style:'margin:6px 0 0'},nm(ot)+' rebrà un avís quan s\'obri, però no podrà llegir-la abans.'));
      parts.push(h('span',{class:'lab'},'Nova carta'),ta,h('span',{class:'lab'},'Com viatjarà?'),h('div',{class:'trs'},opts),cap,send);
    }
    parts.push(h('div',{id:'llists'}));
    z.replaceChildren(h('section',{class:'card'},h('h2',null,'Cartes'),parts));
    S.lsig=sig;
  }
  renderLetterLists();
}
function renderLetterLists(){
  var box=document.getElementById('llists');if(!box)return;
  loadLand();
  var me=S.who,ot=other(me),now=Date.now(),out=[];
  var ls=S.letters.slice().sort(function(a,b){return b.sent-a.sent;});
  var transit=ls.filter(function(x){return x.arrive>now;}),arrived=ls.filter(function(x){return x.arrive<=now;});
  if(transit.length){
    out.push(h('span',{class:'lab'},'En camí'));
    transit.forEach(function(x){
      var t=trOf(x.transport),tot=Math.max(1,x.arrive-x.sent),pct=Math.min(100,Math.max(2,(now-x.sent)/tot*100));
      var mineL=x.from_player===me;
      if(isCap(x)){
        out.push(h('div',{class:'lt'},h('div',{class:'lth'},icon(t),h('div',null,
          h('div',{class:'ltt'},mineL?'Càpsula del temps per a '+nm(x.to_player):'Càpsula del temps de '+nm(x.from_player)),
          h('div',{class:'tiny'},'Es podrà obrir d\'aquí '+fmtDur((x.arrive-now)/60000)+' ('+fmtClock(x.arrive)+')'))),
          h('div',{class:'prog'},h('i',{style:'width:'+pct+'%'})),
          mineL?h('div',{class:'lbody'},x.body):null));
        return;
      }
      out.push(h('div',{class:'lt'},
        h('div',{class:'lth'},icon(t),h('div',null,
          h('div',{class:'ltt'},mineL?'Per a '+nm(x.to_player)+' · '+t.n.toLowerCase():'De '+nm(x.from_player)+' · '+t.n.toLowerCase()),
          h('div',{class:'tiny'},'Arriba d\'aquí '+fmtDur((x.arrive-now)/60000)+' ('+fmtClock(x.arrive)+') · '+fmtKm(x.distance_km)))),
        (S.places[x.from_player]&&S.places[x.to_player])?letterMap(S.places[x.from_player],S.places[x.to_player],(now-x.sent)/tot,x.from_player,t):h('div',{class:'prog'},h('i',{style:'width:'+pct+'%'})),
        mineL?h('div',{class:'lbody'},x.body):null));
    });
  }
  if(arrived.length){
    out.push(h('span',{class:'lab'},'Arribades'));
    arrived.slice(0,15).forEach(function(x){
      var t=trOf(x.transport),mineL=x.from_player===me,t0=h('div',{class:'ltt'});
      if(mineL){
        out.push(h('div',{class:'lt'},h('div',{class:'lth'},icon(t),h('div',null,
          h('div',{class:'ltt'},isCap(x)?'Càpsula per a '+nm(x.to_player):'Enviada a '+nm(x.to_player)+' · '+t.n.toLowerCase()),
          h('div',{class:'tiny'},(isCap(x)?'Es va obrir ':'Va arribar ')+fmtClock(x.arrive)+(x.read?' · llegida':' · encara sense llegir')))),
          h('div',{class:'lbody'},x.body)));
      }else if(!x.read&&S.openL!==x.id){
        out.push(h('div',{class:'lt new'},h('div',{class:'lth'},icon(t),h('div',null,
          h('div',{class:'ltt'},isCap(x)?'S\'ha obert una càpsula del temps de '+nm(x.from_player):'Ha arribat una carta de '+nm(x.from_player)),
          h('div',{class:'tiny'},isCap(x)?'Segellada '+fmtClock(x.sent):'Ha viatjat en '+t.n.toLowerCase()+' (' +fmtKm(x.distance_km)+')'))),
          h('button',{class:'btn sm '+me,type:'button',onclick:function(){
            S.openL=x.id;renderLetterLists();
            lAct(function(){return api.readLetter(x.id);});
          }},isCap(x)?'Obrir càpsula':'Obrir carta')));
      }else{
        out.push(h('div',{class:'lt'},h('div',{class:'lth'},icon(t),h('div',null,
          h('div',{class:'ltt'},isCap(x)?'Càpsula de '+nm(x.from_player):'De '+nm(x.from_player)+' · '+t.n.toLowerCase()),
          h('div',{class:'tiny'},(isCap(x)?'Es va obrir ':'Va arribar ')+fmtClock(x.arrive)))),
          h('div',{class:'lbody'},x.body)));
      }
    });
  }
  if(!ls.length)out.push(h('p',{class:'tiny',style:'margin:14px 0 0'},'Encara no hi ha cap carta. La primera que envieu començarà el seu viatge.'));
  box.replaceChildren.apply(box,out);
}
setInterval(function(){if(S.authed&&ready()&&S.who)renderLetterLists();updateCta();},30000);


/* ---------- calendari de dates assenyalades ---------- */
function dimL(y,m){return new Date(y,m,0).getDate();}
function occursOn(ev,y,m,d){
  if(d!==Math.min(ev.day,dimL(y,m)))return false;
  var s=ev.since;
  if(ev.repeat==='monthly')return !(s&&y*12+m<s.y*12+s.m);
  if(ev.repeat==='yearly')return ev.month===m&&!(s&&y<s.y);
  return !!s&&s.y===y&&s.m===m&&s.d===d;
}
function countTxt(ev,y,m){
  if(!ev.since||ev.repeat==='once')return '';
  var s=ev.since,n=ev.repeat==='monthly'?y*12+m-(s.y*12+s.m):(y-s.y)*12;
  if(n<=0)return '';
  var yy=Math.floor(n/12),mm=n%12,p=[];
  if(yy)p.push(yy+(yy===1?' any':' anys'));
  if(mm)p.push(mm+(mm===1?' mes':' mesos'));
  return p.join(' i ');
}
/* dates especials d'avui en endavant: [{ev,date,days,label}] */
function calEvents(){
  var list=S.dates.map(function(e){return {ev:e,title:e.title};});
  if(S.meet){var md=parseDay(S.meet);if(md)list.push({ev:{id:'meet',title:'Retrobada',repeat:'once',day:md.getDate(),month:md.getMonth()+1,since:{y:md.getFullYear(),m:md.getMonth()+1,d:md.getDate()},fixed:true},title:'Retrobada'});}
  return list;
}
function eventsOn(y,m,d){return calEvents().filter(function(x){return occursOn(x.ev,y,m,d);});}
function upcoming(limit){
  var out=[],n=new Date(),base=new Date(n.getFullYear(),n.getMonth(),n.getDate()),all=calEvents();
  all.forEach(function(x){
    for(var i=0;i<800;i++){
      var d=new Date(base.getFullYear(),base.getMonth(),base.getDate()+i);
      if(occursOn(x.ev,d.getFullYear(),d.getMonth()+1,d.getDate())){out.push({x:x,date:d,days:i});break;}
    }
  });
  out.sort(function(a,b){return a.days-b.days;});
  return out.slice(0,limit);
}
var WD=['Dl','Dt','Dc','Dj','Dv','Ds','Dg'];
function dateFormOpen(ev){
  var n=new Date(),def=ymd(n);
  if(ev){
    var base=ev.since?ymd(new Date(ev.since.y,ev.since.m-1,ev.since.d)):ymd(new Date(n.getFullYear(),(ev.month||n.getMonth()+1)-1,Math.min(ev.day,dimL(n.getFullYear(),ev.month||n.getMonth()+1))));
    S.dateForm={id:ev.id,title:ev.title,repeat:ev.repeat,date:base,count:!!ev.since};
  }else S.dateForm={id:null,title:'',repeat:'yearly',date:def,count:true};
  renderCal(true);
}
function renderCal(force){
  var z=$('cal');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var ae=document.activeElement;
  if(!force&&z.firstChild&&S.dateForm&&ae&&(ae.id==='dtt'||ae.id==='dtd'))return;
  var me=S.who,now=new Date(),cm=S.calMonth||{y:now.getFullYear(),m:now.getMonth()+1};
  var sel=S.calSel||{y:now.getFullYear(),m:now.getMonth()+1,d:now.getDate()};
  var parts=[];
  // capçalera de mes
  function go(dm){var m=cm.m+dm,y=cm.y;if(m<1){m=12;y--;}if(m>12){m=1;y++;}S.calMonth={y:y,m:m};renderCal(true);}
  parts.push(h('div',{class:'calh'},
    h('button',{class:'link calnav',type:'button','aria-label':'Mes anterior',onclick:function(){go(-1);}},'‹'),
    h('div',{class:'calt'},new Date(cm.y,cm.m-1,1).toLocaleDateString('ca',{month:'long',year:'numeric'}).replace(' del ',' ')),
    h('button',{class:'link calnav',type:'button','aria-label':'Mes següent',onclick:function(){go(1);}},'›')));
  var grid=[];
  WD.forEach(function(w){grid.push(h('div',{class:'calw'},w));});
  var first=(new Date(cm.y,cm.m-1,1).getDay()+6)%7,dim=dimL(cm.y,cm.m),i,d;
  for(i=0;i<first;i++)grid.push(h('div'));
  for(d=1;d<=dim;d++){
    (function(d){
      var evs=eventsOn(cm.y,cm.m,d),isT=cm.y===now.getFullYear()&&cm.m===now.getMonth()+1&&d===now.getDate();
      var isS=sel.y===cm.y&&sel.m===cm.m&&sel.d===d;
      grid.push(h('button',{class:'cald'+(evs.length?' has':'')+(isT?' today':'')+(isS?' sel':''),type:'button',
        'aria-label':d+' de '+new Date(cm.y,cm.m-1,1).toLocaleDateString('ca',{month:'long'})+(evs.length?': '+evs.map(function(e){return e.title;}).join(', '):''),
        onclick:function(){S.calSel={y:cm.y,m:cm.m,d:d};renderCal(true);}},String(d),evs.length?h('span',{class:'cdot'},'♥'):null));
    })(d);
  }
  parts.push(h('div',{class:'calg'},grid));
  // dia seleccionat
  var se=eventsOn(sel.y,sel.m,sel.d);
  parts.push(h('div',{class:'calsel'},
    h('div',{class:'tiny'},new Date(sel.y,sel.m-1,sel.d).toLocaleDateString('ca',{weekday:'long',day:'numeric',month:'long',year:'numeric'})),
    se.length?se.map(function(e){var c=countTxt(e.ev,sel.y,sel.m);return h('div',{class:'ltt'},'♥ '+e.title+(c?' · '+c:''));}):h('div',{class:'tiny'},'Cap data assenyalada.')));
  // properes
  var up=upcoming(6);
  parts.push(h('span',{class:'lab'},'Properes dates'));
  up.forEach(function(u){
    var c=countTxt(u.x.ev,u.date.getFullYear(),u.date.getMonth()+1);
    var when=u.days===0?'Avui!':(u.days===1?'Demà':'D’aquí '+u.days+' dies');
    parts.push(h('div',{class:'shr'},h('div',{class:'shl'},h('div',{class:'ltt'},u.x.title+(c?' · '+c:'')),
      h('div',{class:'tiny'},when+' · '+u.date.toLocaleDateString('ca',{weekday:'long',day:'numeric',month:'long'}))),
      u.x.ev.fixed?null:h('button',{class:'link',type:'button',onclick:function(){dateFormOpen(u.x.ev);}},'Editar')));
  });
  if(!up.length)parts.push(h('p',{class:'tiny',style:'margin:0'},'Encara no hi ha dates. Afegeix-ne alguna!'));
  parts.push(h('p',{class:'tiny',style:'margin:10px 0 0'},'Rebreu un avís el mateix dia a les 00:00 (hora de Madrid). La retrobada surt automàticament del compte enrere.'));
  // formulari
  var f=S.dateForm;
  if(!f){
    parts.push(h('button',{class:'btn '+me,type:'button',onclick:function(){dateFormOpen(null);}},'Afegir una data'));
  }else{
    var ti=h('input',{type:'text',id:'dtt',maxlength:'60',placeholder:'Ex.: Aniversari, el dia que ens vam conèixer…',value:f.title,oninput:function(e){f.title=e.target.value;}});
    var di=h('input',{type:'date',id:'dtd',value:f.date,oninput:function(e){f.date=e.target.value;}});
    var rp=h('select',{id:'dtr',onchange:function(e){f.repeat=e.target.value;renderCal(true);}},
      [['yearly','Cada any'],['monthly','Cada mes'],['once','Només una vegada']].map(function(o){var op=h('option',{value:o[0]},o[1]);if(f.repeat===o[0])op.selected=true;return op;}));
    var ck=h('input',{type:'checkbox',id:'dtc',onchange:function(e){f.count=e.target.checked;}});ck.checked=!!f.count;
    parts.push(h('div',{class:'dtform'},
      h('span',{class:'lab'},f.id?'Editar la data':'Nova data'),
      ti,h('label',{class:'lab',for:'dtd'},'Dia'),di,h('label',{class:'lab',for:'dtr'},'Es repeteix'),rp,
      f.repeat!=='once'?h('label',{class:'chk'},ck,h('span',null,'Compta el temps des d’aquest dia (mesos o anys junts)')):null,
      h('div',{class:'row',style:'margin-top:12px'},
        h('button',{class:'btn sm '+me,type:'button',style:'flex:1',onclick:function(){saveDateForm();}},'Guardar'),
        h('button',{class:'btn sm',type:'button',style:'flex:none;background:var(--soft);color:var(--fg)',onclick:function(){S.dateForm=null;renderCal(true);}},'Cancel·lar')),
      f.id?h('button',{class:'link',type:'button',style:'margin-top:8px',onclick:function(){
        if(window.confirm('Esborrar «'+f.title+'»?'))lAct(function(){return api.delDate(f.id);},'Data esborrada').then(function(){S.dateForm=null;renderCal(true);});
      }},'Esborrar aquesta data'):null));
  }
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Calendari'),parts));
}
function saveDateForm(){
  var f=S.dateForm,title=(f.title||'').trim(),pd=parseDay(f.date);
  if(title.length<2){toast('Escriu un nom per a la data.');return;}
  if(!pd){toast('Tria el dia.');return;}
  var row={title:title,repeat:f.repeat,month:f.repeat==='monthly'?null:pd.getMonth()+1,day:pd.getDate(),
    since:(f.repeat==='once'||f.count)?ymd(pd):null};
  if(f.id)row.id=f.id;
  lAct(function(){return api.saveDate(row);},'Data guardada').then(function(){S.dateForm=null;renderCal(true);});
}

/* ---------- xat ---------- */
function dayLabel(ts){
  var d=new Date(ts),n=new Date(),k=dayKey(d);
  if(k===dayKey(n))return 'Avui';
  if(k===dayKey(new Date(n.getTime()-864e5)))return 'Ahir';
  var o={weekday:'long',day:'numeric',month:'long'};if(d.getFullYear()!==n.getFullYear())o.year='numeric';
  return d.toLocaleDateString('ca',o);
}
function chatUnread(){var me=S.who;return S.chat.filter(function(x){return x.from_player!==me&&!x.read;}).length;}
function renderChat(){
  var z=$('chat');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me),sig=JSON.stringify([me,S.names,S.chatOpen]);
  if(S.chsig!==sig||!z.firstChild){
    var kids=[];
    if(!S.chatOpen){
      kids.push(h('button',{class:'chhead',type:'button',onclick:function(){S.chatOpen=true;S.chsig='';renderChat();}},
        h('span',{class:'chti'},'Xat'),h('span',{class:'chpv tiny',id:'chpv'}),h('span',{class:'chbd',id:'chbd',hidden:true})));
    }else{
      var inp=h('input',{type:'text',id:'chatin',maxlength:'1000',placeholder:'Escriu un missatge a '+nm(ot)+'…',autocomplete:'off',enterkeyhint:'send'});
      var go=h('button',{class:'btn sm '+me,type:'button',id:'chatgo'},'Enviar');
      function send(){
        var v=inp.value.trim();if(!v)return;
        inp.value='';
        lAct(function(){return api.sendChat({from_player:me,body:v});}).then(function(){inp.focus();});
      }
      go.addEventListener('click',send);
      inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send();}});
      kids.push(h('div',{class:'chtop'},h('h2',{style:'margin:0'},'Xat'),
        h('button',{class:'link',type:'button',onclick:function(){S.chatOpen=false;S.chsig='';renderChat();}},'Tancar')),
        h('div',{class:'chlist',id:'chlist',role:'log','aria-live':'polite'}),
        h('div',{class:'row chrow'},inp,go));
    }
    z.replaceChildren(h('section',{class:'card chat'},kids));
    S.chsig=sig;S.chStick=true;
  }
  renderChatList();
}
function renderChatList(){
  var me=S.who;if(!me)return;
  var un=chatUnread(),last=S.chat[S.chat.length-1];
  var pv=document.getElementById('chpv'),bd=document.getElementById('chbd');
  if(pv)pv.textContent=last?(last.from_player===me?'Tu: ':'')+(last.body.length>60?last.body.slice(0,59)+'…':last.body):'Encara no hi ha missatges';
  if(bd){bd.hidden=!un;bd.textContent=String(un);}
  var list=document.getElementById('chlist');
  if(!list)return;
  var atEnd=S.chStick||(list.scrollHeight-list.scrollTop-list.clientHeight<40);
  var out=[],prevDay='',lastMineIdx=-1;
  S.chat.forEach(function(x,i){if(x.from_player===me)lastMineIdx=i;});
  S.chat.forEach(function(x,i){
    var dk=dayKey(new Date(x.ts));
    if(dk!==prevDay){out.push(h('div',{class:'chday'},dayLabel(x.ts)));prevDay=dk;}
    var d=new Date(x.ts);
    out.push(h('div',{class:'chm '+(x.from_player===me?'mine '+me:'theirs')},
      h('div',{class:'chb'},x.body),
      h('div',{class:'cht'},pad(d.getHours())+':'+pad(d.getMinutes())+(x.from_player===me&&i===lastMineIdx&&x.read?' · vist':''))));
  });
  if(!out.length)out.push(h('p',{class:'tiny',style:'text-align:center;margin:20px 0'},'Encara no hi ha missatges. Digues alguna cosa!'));
  list.replaceChildren.apply(list,out);
  if(atEnd)list.scrollTop=list.scrollHeight;
  S.chStick=false;
  if(S.chatOpen&&S.tab==='msg'&&un>0&&!document.hidden&&!S.chReading){
    S.chReading=true;
    api.readChat(other(me)).catch(function(){}).then(function(){S.chReading=false;});
  }
}
document.addEventListener('visibilitychange',function(){if(S.authed&&ready()&&S.who)renderChatList();});

/* ---------- botiga de cupons ---------- */
function spent(p){return S.redeems.reduce(function(s,x){return x.buyer===p?s+x.cost:s;},0);}
function bal(p){return score(p)-spent(p);}
var SUG=[
 ['Un sopar cuinat per mi quan ens veiem',30],['Tria tu la pel·lícula',10],['Una videotrucada de 2 hores sense mirar el mòbil',15],
 ['Una carta escrita a mà',25],['Esmorzar al llit',30],['Una cançó dedicada',10],['Tria tu el pla del dissabte',40],['Un massatge de 20 minuts',35]
];
function renderShop(){
  var z=$('shop');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me),b=bal(me);
  var sig=JSON.stringify([me,S.names,b,S.offers,S.redeems]);
  var ae=document.activeElement;
  if(z.firstChild&&(S.shsig===sig||(ae&&(ae.id==='oft'||ae.id==='ofc'))))return;
  var pt=document.getElementById('oft'),pc=document.getElementById('ofc');
  var keepT=pt?pt.value:'',keepC=pc?pc.value:'20';
  var parts=[];
  parts.push(h('div',{class:'mrow'},h('span',{class:'mnum'},String(b)),h('span',{class:'mlab'},b===1?'punt per gastar':'punts per gastar')),
    h('p',{class:'tiny',style:'margin:4px 0 0'},'Gastar punts no et fa baixar al marcador: només compta el que has guanyat.'));
  // cupons de l'altre
  var theirs=S.offers.filter(function(x){return x.from_player===ot;}).sort(function(x,y){return x.cost-y.cost;});
  parts.push(h('span',{class:'lab'},'Cupons de '+nm(ot)));
  if(!theirs.length)parts.push(h('p',{class:'tiny',style:'margin:0'},nm(ot)+' encara no ha afegit cap cupó.'));
  theirs.forEach(function(x){
    parts.push(h('div',{class:'shr'},h('div',{class:'shl'},h('div',{class:'ltt'},x.title),h('div',{class:'tiny'},x.cost+' punts')),
      h('button',{class:'btn sm '+me,type:'button',disabled:b<x.cost,onclick:function(){
        if(bal(me)<x.cost){toast('No tens prou punts.');return;}
        if(!window.confirm('Canviar «'+x.title+'» per '+x.cost+' punts?'))return;
        lAct(function(){return api.redeem({offer_id:x.id,offerer:ot,buyer:me,title:x.title,cost:x.cost});},'Cupó canviat. '+nm(ot)+' rebrà un avís.');
      }},b<x.cost?'Et falten '+(x.cost-b):'Canviar')));
  });
  // per complir
  var todo=S.redeems.filter(function(x){return x.offerer===me&&x.status==='pending';});
  if(todo.length){
    parts.push(h('span',{class:'lab'},'Pendents de complir'));
    todo.forEach(function(x){
      parts.push(h('div',{class:'shr'},h('div',{class:'shl'},h('div',{class:'ltt'},x.title),h('div',{class:'tiny'},nm(x.buyer)+' l’ha canviat per '+x.cost+' punts')),
        h('button',{class:'btn sm '+me,type:'button',onclick:function(){lAct(function(){return api.doneRedeem(x.id);},'Marcat com a fet');}},'Fet')));
    });
  }
  // els meus canvis
  var mine=S.redeems.filter(function(x){return x.buyer===me;}).slice(0,10);
  if(mine.length){
    parts.push(h('span',{class:'lab'},'Els teus cupons'));
    mine.forEach(function(x){
      parts.push(h('div',{class:'shr'},h('div',{class:'shl'},h('div',{class:'ltt'},x.title),h('div',{class:'tiny'},x.status==='done'?'Complert per '+nm(x.offerer):'Esperant que '+nm(x.offerer)+' el compleixi')),
        h('span',{class:'tag '+(x.status==='done'?'ok':'')},x.status==='done'?'Fet':'Pendent')));
    });
  }
  // els meus cupons a la botiga
  var ofs=S.offers.filter(function(x){return x.from_player===me;}).sort(function(x,y){return x.cost-y.cost;});
  parts.push(h('span',{class:'lab'},'Els teus cupons a la botiga'));
  if(!ofs.length)parts.push(h('p',{class:'tiny',style:'margin:0 0 8px'},'Afegeix coses que vols oferir a '+nm(ot)+'. Ho podrà canviar amb els seus punts.'));
  ofs.forEach(function(x){
    parts.push(h('div',{class:'shr'},h('div',{class:'shl'},h('div',{class:'ltt'},x.title),h('div',{class:'tiny'},x.cost+' punts')),
      h('button',{class:'link',type:'button',onclick:function(){if(window.confirm('Treure «'+x.title+'» de la botiga?'))lAct(function(){return api.delOffer(x.id);});}},'Treure')));
  });
  var ti=h('input',{type:'text',id:'oft',maxlength:'80',placeholder:'Ex.: Un sopar cuinat per mi',value:keepT});
  var ci=h('input',{type:'number',id:'ofc',min:'1',max:'500',inputmode:'numeric',value:keepC||'20',style:'width:90px;flex:none'});
  parts.push(h('div',{class:'row',style:'margin-top:8px'},ti,ci,h('span',{class:'tiny',style:'flex:none'},'punts')),
    h('button',{class:'btn '+me,type:'button',onclick:function(){
      var title=ti.value.trim(),cost=parseInt(ci.value,10);
      if(title.length<2){toast('Escriu què ofereixes.');ti.focus();return;}
      if(!(cost>=1&&cost<=500)){toast('El preu ha de ser entre 1 i 500 punts.');return;}
      lAct(function(){return api.addOffer({from_player:me,title:title,cost:cost});},'Cupó afegit a la botiga').then(function(){ti.value='';});
    }},'Afegir a la botiga'),
    h('span',{class:'lab'},'Idees'),
    h('div',{class:'chips'},SUG.map(function(x){return h('button',{class:'chip',type:'button',onclick:function(){ti.value=x[0];ci.value=String(x[1]);}},x[0]);})));
  S.shsig=sig;
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Botiga de cupons'),parts));
}

/* ---------- quatre en ratlla ---------- */
var C4W=7,C4H=6;
function c4Drop(b,col,pl){
  for(var r=C4H-1;r>=0;r--){var i=r*C4W+col;if(b.charAt(i)==='.')return {board:b.slice(0,i)+pl+b.slice(i+1),idx:i};}
  return null;
}
function c4Line(b,pl){
  var dirs=[[0,1],[1,0],[1,1],[1,-1]],r,c,d,k,cells;
  for(r=0;r<C4H;r++)for(c=0;c<C4W;c++){
    for(d=0;d<dirs.length;d++){
      cells=[];
      for(k=0;k<4;k++){
        var rr=r+dirs[d][0]*k,cc=c+dirs[d][1]*k;
        if(rr<0||rr>=C4H||cc<0||cc>=C4W||b.charAt(rr*C4W+cc)!==pl)break;
        cells.push(rr*C4W+cc);
      }
      if(cells.length===4)return cells;
    }
  }
  return null;
}
function c4Move(g,col){
  var me=S.who,ot=other(me);
  if(!g||g.status!=='playing'||g.turn!==me)return;
  var r=c4Drop(g.board,col,me);if(!r){toast('Aquesta columna és plena.');return;}
  var win=c4Line(r.board,me),full=r.board.indexOf('.')<0;
  var patch={board:r.board,turn:ot,last_by:me,moves:g.moves+1,status:win?'won':(full?'draw':'playing'),winner:win?me:null};
  lAct(function(){return api.moveC4(g.id,me,patch);},win?'Has guanyat!':null);
}
function renderC4(){
  var z=$('c4');
  if(!ready()||!S.who){z.replaceChildren();return;}
  var me=S.who,ot=other(me),cur=S.c4[0],parts=[];
  var w={a:0,b:0,d:0};
  S.c4.forEach(function(g){if(g.status==='won'&&g.winner)w[g.winner]++;else if(g.status==='draw')w.d++;});
  parts.push(h('div',{class:'c4t'},
    h('span',{class:'nm2'},h('span',{class:'dot',style:'background:var(--'+me+')'}),nm(me)+' '+w[me]),
    h('span',{class:'tiny'},'empats '+w.d),
    h('span',{class:'nm2'},nm(ot)+' '+w[ot],h('span',{class:'dot',style:'background:var(--'+ot+')'}))));
  if(cur){
    var line=cur.status==='won'?c4Line(cur.board,cur.winner):null,mine=cur.status==='playing'&&cur.turn===me;
    var msg;
    if(cur.status==='playing')msg=mine?'Et toca moure, '+nm(me)+'!':'Esperant que '+nm(ot)+' mogui fitxa…';
    else if(cur.status==='won')msg=cur.winner===me?'Has guanyat! ♥':nm(cur.winner)+' ha guanyat.';
    else msg='Empat: el tauler és ple.';
    parts.push(h('p',{class:'c4m'+(mine?' me':'')},msg));
    var cols=[];
    for(var c=0;c<C4W;c++){
      var cells=[],full=cur.board.charAt(c)!=='.';
      for(var r=0;r<C4H;r++){
        var i=r*C4W+c,v=cur.board.charAt(i);
        cells.push(h('div',{class:'c4p '+(v==='.'?'e':v)+(line&&line.indexOf(i)>=0?' win':'')}));
      }
      (function(col){
        cols.push(h('button',{class:'c4c',type:'button','aria-label':'Tirar la fitxa a la columna '+(col+1),disabled:!mine||full,onclick:function(){c4Move(cur,col);}},cells));
      })(c);
    }
    parts.push(h('div',{class:'c4b'},cols));
  }else{
    parts.push(h('p',{class:'tiny',style:'margin:8px 0'},'Quatre en ratlla: aneu jugant quan pugueu. Cadascú mou quan li va bé i, si teniu els avisos activats, rebreu una notificació quan us toqui.'));
  }
  if(!cur||cur.status!=='playing'){
    var first=!cur?ot:(cur.status==='won'?other(cur.winner):other(cur.starter));
    parts.push(h('button',{class:'btn '+me,type:'button',onclick:function(){
      lAct(function(){return api.newC4({starter:first,turn:first,board:'.'.repeat(C4W*C4H),status:'playing',moves:0});},'Partida nova. Comença '+nm(first)+'.');
    }},cur?'Nova partida':'Començar una partida'),
    h('p',{class:'tiny',style:'margin:8px 0 0'},'Comença '+nm(first)+(cur&&cur.status==='won'?' (qui ha perdut).':'.')));
  }
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Quatre en ratlla'),parts));
}

/* ---------- notificacions push ---------- */
function urlB64(b){var p='='.repeat((4-b.length%4)%4),t=(b+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(t),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o;}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function isStandalone(){return window.navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);}
function pushSupported(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;}
var swReg=null;
function getReg(){
  if(swReg)return Promise.resolve(swReg);
  return navigator.serviceWorker.register('sw.js').then(function(){return navigator.serviceWorker.ready;}).then(function(r){swReg=r;return r;});
}
function keyMatches(sub){
  try{
    var k=sub&&sub.options&&sub.options.applicationServerKey;
    if(!k)return true;
    var a=new Uint8Array(k),b=urlB64(cfg.vapid);
    if(a.length!==b.length)return false;
    for(var i=0;i<a.length;i++){if(a[i]!==b[i])return false;}
    return true;
  }catch(e){return true;}
}
function pushRow(sub){return {endpoint:sub.endpoint,player:S.who,name:nm(S.who),sub:sub.toJSON()};}
function syncPush(){
  if(!cfg.vapid||!pushSupported()||!S.authed||!S.who||!ready())return;
  var key=S.who+'|'+nm(S.who);if(S.pushSynced===key||S.pushBusy)return;S.pushBusy=true;
  getReg().then(function(r){return r.pushManager.getSubscription();}).then(function(sub){
    var ok=!!sub&&keyMatches(sub);
    S.pushSub=ok;S.pushSynced=key;
    if(ok)return sb.from('pp_push').upsert(pushRow(sub)).then(chk);
  }).then(function(){S.pushBusy=false;renderPush();}).catch(function(){S.pushBusy=false;});
}
function enablePush(){
  return Notification.requestPermission().then(function(p){
    if(p!=='granted')throw new Error('denied');
    return getReg();
  }).then(function(r){
    return r.pushManager.getSubscription().then(function(s){
      var fresh=function(){return r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:urlB64(cfg.vapid)});};
      if(!s)return fresh();
      if(keyMatches(s))return s;
      return s.unsubscribe().then(fresh);
    });
  }).then(function(sub){
    return sb.from('pp_push').upsert(pushRow(sub)).then(chk).then(function(){S.pushSub=true;S.pushSynced=S.who+'|'+nm(S.who);});
  });
}
function disablePush(){
  return getReg().then(function(r){return r.pushManager.getSubscription();}).then(function(sub){
    if(!sub)return;
    return sb.from('pp_push').delete().eq('endpoint',sub.endpoint).then(function(){return sub.unsubscribe();});
  }).then(function(){S.pushSub=false;S.pushSynced='';});
}
function renderPush(){
  var z=$('pushzone');
  if(!ready()||!S.who||!S.pushOpen||!cfg.vapid){z.replaceChildren();return;}
  var body;
  if(!pushSupported()){
    body=isIOS()&&!isStandalone()
      ?h('div',null,h('p',{style:'margin:0 0 8px'},'A l\'iPhone les notificacions només funcionen si la web està a la pantalla d\'inici:'),
          h('ol',{style:'margin:0;padding-left:20px'},h('li',null,'Obre aquesta web a Safari.'),h('li',null,'Toca Compartir i després «Afegeix a la pantalla d\'inici».'),h('li',null,'Obre-la des de la icona nova i torna aquí a activar els avisos.')))
      :h('p',{style:'margin:0'},'Aquest navegador no admet notificacions.');
  }else if(typeof Notification!=='undefined'&&Notification.permission==='denied'){
    body=h('p',{style:'margin:0'},'Has bloquejat les notificacions d\'aquesta web. Activa-les a la configuració del navegador i torna a provar.');
  }else if(S.pushSub){
    var off=h('button',{class:'btn sm',type:'button'},'Desactivar en aquest dispositiu');
    off.addEventListener('click',function(){off.disabled=true;disablePush().then(function(){toast('Avisos desactivats');renderPush();}).catch(function(e){toast(saveErr(e));off.disabled=false;});});
    body=h('div',null,h('p',{class:'ok',style:'margin:0 0 12px'},'Avisos activats en aquest dispositiu.'),off);
  }else{
    var on=h('button',{class:'btn sm',type:'button'},'Activar avisos');
    on.addEventListener('click',function(){
      on.disabled=true;
      enablePush().then(function(){toast('Avisos activats');renderPush();}).catch(function(e){
        toast(String(e&&e.message)==='denied'?'No has donat permís per als avisos.':saveErr(e));on.disabled=false;
      });
    });
    body=h('div',null,h('p',{style:'margin:0 0 12px'},'T\'avisarem quan et sumin punts, quan l\'altra persona respongui els jocs, quan pugis de nivell o et preparin un premi, i a les 20:00 si tens alguna cosa pendent.'),on);
  }
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'Avisos al mòbil'),
    h('p',{class:'tiny',style:'margin:0 0 12px'},'Amb els avisos activats, rebràs una notificació quan l’altra persona afegeixi un pla.'),body));
}

/* ---------- colors ---------- */
var PAL=[['Taronja','#F26A1B'],['Verd blavós','#14A3A8'],['Rosa','#E8508A'],['Lila','#8B6CF0'],['Blau','#3C82F6'],['Verd','#2FA866'],['Groc','#E5B91A'],['Vermell','#E04848'],['Magenta','#C03BC4'],['Gris','#8A94A6']];
function rgb(hex){var m=/^#?([0-9a-f]{6})$/i.exec(String(hex).trim());if(!m)return null;var n=parseInt(m[1],16);return [n>>16&255,n>>8&255,n&255];}
function lum(hex){var c=rgb(hex);if(!c)return 0;var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]);}
function applyColors(){
  var root=document.documentElement;
  ['a','b'].forEach(function(p){
    var c=S.colors[p];
    if(c){root.style.setProperty('--'+p,c);root.style.setProperty('--on-'+p,lum(c)>.4?'#0A1122':'#FFFFFF');}
    else{root.style.removeProperty('--'+p);root.style.removeProperty('--on-'+p);}
  });
}
function effColor(p){return S.colors[p]||getComputedStyle(document.documentElement).getPropertyValue('--'+p).trim();}
function tooClose(c1,c2){var x=rgb(c1),y=rgb(c2);if(!x||!y)return false;return Math.sqrt(Math.pow(x[0]-y[0],2)+Math.pow(x[1]-y[1],2)+Math.pow(x[2]-y[2],2))<70;}
function pickColor(c){
  var o=other(S.who);
  if(tooClose(c,effColor(o))){toast('Massa semblant al color de '+nm(o)+'. Tria\'n un altre.');return;}
  api.savePref({player:S.who,color:c.toLowerCase()}).then(function(){toast('Color guardat');}).catch(function(e){toast(saveErr(e));});
}
function renderColors(){
  var z=$('colors');
  if(!ready()||!S.who||!S.colorsOpen){z.replaceChildren();return;}
  var cur=(S.colors[S.who]||'').toLowerCase();
  var picker=h('input',{type:'color',id:'cpick','aria-label':'Altre color',value:cur||'#f26a1b'});
  picker.addEventListener('change',function(){pickColor(picker.value);});
  z.replaceChildren(h('section',{class:'card'},h('h2',null,'El teu color'),
    h('p',{class:'tiny',style:'margin:-4px 0 12px'},'Només canvies el teu color, '+nm(S.who)+'. Es veu igual als dos mòbils.'),
    h('div',{class:'sw'},PAL.map(function(p){
      return h('button',{class:'swb',type:'button','aria-label':p[0],'aria-pressed':String(cur===p[1].toLowerCase()),style:'background:'+p[1],onclick:function(){pickColor(p[1]);}});
    }),h('label',{class:'swc'},'Altre',picker)),
    h('div',{style:'margin-top:12px'},h('button',{class:'link',type:'button',onclick:function(){api.delPref(S.who).then(function(){toast('Color per defecte');}).catch(function(e){toast(saveErr(e));});}},'Tornar al color per defecte'))));
}

/* ---------- renders ---------- */
function renderTop(){
  var box=h('div');
  if(S.setup){
    box.append(h('section',{class:'card'},h('h2',null,'Falta configurar'),
      h('p',{style:'margin:0 0 8px'},'Obre config.js i enganxa-hi la URL i la clau pública del teu projecte de Supabase.'),
      h('p',{class:'tiny',style:'margin:0'},'Diagnòstic: '+setupWhy())));
    put('top',box);return;
  }
  if(!S.authed){
    var em=h('input',{type:'text',id:'em',autocomplete:'username',inputmode:'email',placeholder:'correu@exemple.com'});
    var pw=h('input',{type:'password',id:'pw',autocomplete:'current-password',placeholder:'Contrasenya'});
    var go=h('button',{class:'btn',type:'button'},'Entrar');
    function submit(){
      if(!em.value.trim()||!pw.value){toast('Escriu el correu i la contrasenya.');return;}
      go.disabled=true;
      login(em.value.trim(),pw.value).catch(function(e){toast(loginMsg(e));}).then(function(){go.disabled=false;});
    }
    go.addEventListener('click',submit);
    pw.addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
    box.append(h('section',{class:'card'},h('h2',null,'Entrar'),
      h('label',{class:'lab',for:'em'},'Correu'),em,
      h('label',{class:'lab',for:'pw'},'Contrasenya'),pw,go));
    put('top',box);return;
  }
  if(!S.cfgLoaded){box.append(h('p',{class:'tiny'},'Carregant el marcador…'));put('top',box);return;}
  if(!ready()||S.editNames){
    var i1=h('input',{type:'text',id:'n1',placeholder:'Primer nom',maxlength:'24',value:(S.names&&S.names.a)||''});
    var i2=h('input',{type:'text',id:'n2',placeholder:'Segon nom',maxlength:'24',value:(S.names&&S.names.b)||''});
    var b=h('button',{class:'btn',type:'button',onclick:function(){
      var a=i1.value.trim(),c=i2.value.trim();
      if(!a||!c||a.toLowerCase()===c.toLowerCase()){toast('Escriu dos noms diferents.');return;}
      b.disabled=true;
      api.saveNames(a,c).then(function(){S.editNames=false;toast('Noms guardats');})
        .catch(function(e){toast(saveErr(e));})
        .then(function(){b.disabled=false;});
    }},'Guardar noms');
    box.append(h('section',{class:'card'},h('h2',null,'Qui juga?'),
      h('p',{class:'tiny',style:'margin:0 0 12px'},'Els noms es veuen al marcador. El primer serà taronja i el segon verd blavós.'),
      h('label',{class:'lab',for:'n1'},'Jugador taronja'),i1,
      h('label',{class:'lab',for:'n2'},'Jugador verd blavós'),i2,b));
    put('top',box);return;
  }
  if(!S.who){
    box.append(h('section',{class:'card'},h('h2',null,'Qui ets tu?'),
      h('p',{class:'tiny',style:'margin:0 0 12px'},'Així sabré a qui sumar-li els punts quan escriguis una frase. Ho recordo en aquest mòbil.'),
      h('div',{class:'chips'},['a','b'].map(function(p){
        return h('button',{class:'chip '+p,type:'button',onclick:function(){setWho(p);}},h('span',{class:'dot'}),nm(p));
      }))));
  }
  put('top',box);
}
function setWho(p){
  S.who=p;S.speaker=other(p);
  try{localStorage.setItem('who',p);}catch(e){}
  S.sig='';renderAll();
}

function renderBoard(){
  if(!ready()){put('board',null);return;}
  var A=score('a'),B=score('b');
  function side(p,pts){
    var lv=Math.floor(pts/STEP),into=pts%STEP,st=streak(p);
    return h('div',{class:'side '+p},
      h('div',{class:'nm'},h('span',{class:'dot'}),nm(p)),
      h('div',{class:'pts'},pts),
      h('div',{class:'meta'},'Nivell '+lv+' · '+(STEP-into)+' per al següent'),
      h('div',{class:'meta'},st>0?('Ratxa de '+st+(st===1?' dia':' dies')):'Sense ratxa'),
      h('div',{class:'bar'},h('i',{style:'width:'+(into/STEP*100)+'%'})));
  }
  var lead;
  if(A===B)lead=h('span',null,A===0?'Partit per començar':'Empat a '+A);
  else{var w=A>B?'a':'b';lead=h('span',null,h('b',null,nm(w)),' va guanyant per '+Math.abs(A-B)+(Math.abs(A-B)===1?' punt':' punts'));}
  put('board',h('section',{class:'board','aria-label':'Marcador'},side('a',A),h('div',{class:'mid'},'VS'),side('b',B),h('div',{class:'lead'},lead)));
}

function renderAdd(){
  if(!ready()||!S.who){put('addzone',null);return;}
  if(!S.speaker)S.speaker=other(S.who);
  var sp=S.speaker;
  if(S.cat==='repte'&&reptDone(sp))S.cat='maca';
  var prev=document.getElementById('phrase');var keep=prev?prev.value:'';var hadFocus=prev&&document.activeElement===prev;
  var ta=h('textarea',{id:'phrase',maxlength:'400',placeholder:'Escriu què s\'ha dit, amb les seves paraules'});
  ta.value=keep;
  setTimeout(function(){if(hadFocus){var f=document.getElementById('phrase');if(f)f.focus({preventScroll:true});}},0);
  var cp=catOf(S.cat).p;
  var submit=h('button',{class:'btn '+sp,type:'button',id:'send'},'Sumar '+cp+(cp===1?' punt':' punts')+' a '+nm(sp));
  submit.addEventListener('click',function(){
    var txt=ta.value.trim();
    if(txt.length<3){toast('Escriu la frase abans de sumar.');ta.focus();return;}
    if(S.saving)return;S.saving=true;submit.disabled=true;
    var c=catOf(S.cat),now=new Date();
    api.addMoment({speaker:S.speaker,cat:c.k,pts:c.p,text:txt,day:dayKey(now),wk:WEEK.key})
      .then(function(){ta.value='';toast('+'+c.p+' per a '+nm(S.speaker));})
      .catch(function(e){toast(saveErr(e));})
      .then(function(){S.saving=false;submit.disabled=false;});
  });
  var rd=reptDone(sp);
  var cats=CATS.concat([REPTE]).map(function(c){
    var isR=c.k==='repte';
    return h('button',{class:'cat',type:'button','aria-pressed':String(S.cat===c.k),disabled:isR&&rd,onclick:function(){S.cat=c.k;renderAdd();}},
      h('span',{class:'t'},c.n),h('span',{class:'p'},'+'+c.p),
      h('span',{class:'e'},isR?(rd?nm(sp)+' ja l\'ha fet aquesta setmana':CHALLENGE):c.e));
  });
  put('addzone',h('section',{class:'card'},
    h('h2',null,'Ha dit una cosa maca'),
    h('span',{class:'lab'},'Qui l\'ha dita?'),
    h('div',{class:'chips'},['a','b'].map(function(p){
      return h('button',{class:'chip '+p,type:'button','aria-pressed':String(sp===p),onclick:function(){S.speaker=p;renderAdd();}},h('span',{class:'dot'}),nm(p)+(p===S.who?' (jo)':''));
    })),
    h('span',{class:'lab'},'Com de maca ha estat?'),
    h('div',{class:'cats'},cats),
    h('label',{class:'lab',for:'phrase'},'La frase'),
    ta,submit,
    h('div',{style:'margin-top:12px'},h('button',{class:'link',type:'button',onclick:function(){S.who=null;S.speaker=null;try{localStorage.removeItem('who');}catch(e){}renderAll();}},'Jugo com a '+nm(S.who)+' · canviar'))
  ));
}

function renderChallenge(){
  if(!ready()){put('challenge',null);return;}
}

function renderRewards(){
  if(!ready()){put('rewards',null);return;}
  var la=level('a'),lb=level('b');
  var sig=JSON.stringify([la,lb,S.who,S.names,Object.keys(S.rewards).sort().map(function(k){return [k,S.rewards[k].text];})]);
  if(sig===S.sig&&$('rewards').firstChild)return;
  S.sig=sig;
  function col(p){
    var lv=level(p),pts=score(p),rows=[];
    for(var n=lv;n>=1;n--){(function(n){
      var r=S.rewards[p+'-'+n],o=other(p);
      var body;
      if(r&&r.text)body=h('div',{class:'tx'},r.text);
      else if(S.who===o){
        var inp=h('input',{type:'text',maxlength:'140',placeholder:'Què s\'ha guanyat '+nm(p)+'?','aria-label':'Premi del nivell '+n+' de '+nm(p)});
        var sv=h('button',{class:'btn sm',type:'button',onclick:function(){
          var t=inp.value.trim();if(t.length<2){toast('Escriu el premi.');return;}
          sv.disabled=true;
          api.saveReward({player:p,level:n,text:t})
            .catch(function(e){toast(saveErr(e));sv.disabled=false;});
        }},'Guardar');
        body=h('div',{class:'row'},inp,sv);
      } else body=h('div',{class:'pend'},'Pendent: '+nm(o)+' l\'ha d\'inventar');
      rows.push(h('div',{class:'prize'},h('div',{class:'lv'},'Nivell '+n+' · '+(n*STEP)+' punts'),body));
    })(n);}
    if(!rows.length)rows.push(h('div',{class:'prize pend'},'El primer premi es desbloqueja als '+STEP+' punts. En falten '+(STEP-pts)+'.'));
    return h('div',null,h('h3',null,h('span',{class:'dot',style:'background:var(--'+p+')'}),nm(p)),rows);
  }
  put('rewards',h('section',{class:'card'},h('h2',null,'Premis'),
    h('p',{class:'tiny',style:'margin:-4px 0 12px'},'Cada '+STEP+' punts es desbloqueja un premi. El premi l\'inventa l\'altra persona.'),
    h('div',{class:'two'},col('a'),col('b'))));
}

/* ---------- diari: totes les coses maques que us dieu, ordenades ---------- */
S.dview='all';S.dq='';S.dcat='';S.dlim=40;
function dayHead(ts){var t=new Date(ts).toLocaleDateString('ca',{weekday:'long',day:'numeric',month:'long'});return t.charAt(0).toUpperCase()+t.slice(1);}
function monthHead(ts){var t=new Date(ts).toLocaleDateString('ca',{month:'long',year:'numeric'}).replace(' de ',' ').replace(' del ',' ');return t.charAt(0).toUpperCase()+t.slice(1);}
function renderWall(){
  var z=$('diary');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  var prev=document.getElementById('dsearch'),had=prev&&document.activeElement===prev;
  var cnt={a:0,b:0};S.moments.forEach(function(m){if(cnt[m.speaker]!=null)cnt[m.speaker]++;});
  var first=S.moments.length?S.moments[S.moments.length-1].ts:null;
  var list=h('div',{id:'dlist'});
  function drawList(){
    var q=S.dq.trim().toLowerCase();
    var rows=S.moments.filter(function(m){
      return (S.dview==='all'||m.speaker===S.dview)&&(!S.dcat||m.cat===S.dcat)&&(!q||m.text.toLowerCase().indexOf(q)>=0);
    });
    var out=[],mk='',dk='';
    if(!S.moments.length)out.push(h('div',{class:'empty'},'El diari està buit. La primera cosa maca ja és una pàgina.'));
    else if(!rows.length)out.push(h('div',{class:'empty'},'No hi ha cap frase amb aquest filtre.'));
    rows.slice(0,S.dlim).forEach(function(m){
      var d=new Date(m.ts),c=catOf(m.cat),mm=monthHead(m.ts),dd=dayHead(m.ts),del;
      if(mm!==mk){mk=mm;dk='';out.push(h('h3',{class:'dg-month'},mm));}
      if(dd!==dk){dk=dd;out.push(h('div',{class:'dg-day'},dd));}
      if(S.confirmDel===m.id)del=h('span',null,
        h('button',{class:'link',type:'button',onclick:function(){S.confirmDel=null;api.deleteMoment(m.id).catch(function(e){toast(saveErr(e));});}},'Esborrar de debò'),' ',
        h('button',{class:'link',type:'button',onclick:function(){S.confirmDel=null;renderWall();}},'Cancel·lar'));
      else del=h('button',{class:'link',type:'button',onclick:function(){S.confirmDel=m.id;renderWall();}},'Esborrar');
      out.push(h('article',{class:'de '+m.speaker},
        h('div',{class:'dh'},h('span',{class:'dot',style:'background:var(--'+m.speaker+')'}),h('b',null,nm(m.speaker)),
          h('span',{class:'dm'},pad(d.getHours())+':'+pad(d.getMinutes())+' · '+c.n),h('span',{class:'dp'},'+'+m.pts)),
        h('blockquote',null,'“'+m.text+'”'),del));
    });
    if(rows.length>S.dlim)out.push(h('button',{class:'btn sm ghost',type:'button',onclick:function(){S.dlim+=40;drawList();}},'Mostra’n més ('+(rows.length-S.dlim)+')'));
    list.replaceChildren.apply(list,out);
  }
  var seg=h('div',{class:'dseg',role:'tablist'},[['all','Tot junt'],['a',nm('a')],['b',nm('b')]].map(function(v){
    return h('button',{type:'button',role:'tab','aria-selected':S.dview===v[0]?'true':'false',class:S.dview===v[0]?'on':'',onclick:function(){S.dview=v[0];S.dlim=40;renderWall();}},v[1]);
  }));
  var inp=h('input',{id:'dsearch',type:'search',placeholder:'Cerca una frase…',autocomplete:'off','aria-label':'Cerca al diari'});
  inp.value=S.dq;inp.addEventListener('input',function(){S.dq=inp.value;S.dlim=40;drawList();});
  var sel=h('select',{'aria-label':'Categoria'},h('option',{value:''},'Totes les categories'),CATS.concat([REPTE]).map(function(c){return h('option',{value:c.k},c.n);}));
  sel.value=S.dcat;sel.addEventListener('change',function(){S.dcat=sel.value;S.dlim=40;drawList();});
  drawList();
  z.replaceChildren(h('section',{class:'card diary'},
    h('h2',null,'El nostre diari'),
    h('p',{class:'tiny',style:'margin:-4px 0 12px'},'Totes les coses maques que us heu dit'+(first?', des del '+new Date(first).toLocaleDateString('ca',{day:'numeric',month:'long'}):'')+'.'),
    h('div',{class:'dsum'},['a','b'].map(function(p){return h('div',{class:'dst'},h('span',{class:'dot',style:'background:var(--'+p+')'}),h('b',null,String(cnt[p])),' '+(cnt[p]===1?'frase':'frases')+' de '+nm(p));})),
    seg,h('div',{class:'dflt'},inp,sel),list));
  if(had)setTimeout(function(){var f=document.getElementById('dsearch');if(f){f.focus({preventScroll:true});try{f.setSelectionRange(f.value.length,f.value.length);}catch(e){}}},0);
}

function agoTxt(ts){
  var d=Math.floor((Date.now()-ts)/864e5);
  if(d<14)return 'Fa '+d+' dies';
  if(d<60)return 'Fa '+Math.round(d/7)+' setmanes';
  return 'Fa '+Math.round(d/30)+' mesos';
}
function renderMemory(){
  var z=$('memory');if(!z)return;
  if(!ready()||!S.who){z.replaceChildren();return;}
  var old=S.moments.filter(function(m){return Date.now()-m.ts>=7*864e5;});
  if(!old.length){z.replaceChildren();return;}
  var me=S.who,m=old[(dayNum(gameDay())*7)%old.length];
  var who=m.speaker===me?'Vas dir a '+nm(other(me)):nm(m.speaker)+' et va dir';
  z.replaceChildren(h('section',{class:'card memo'},
    h('div',{class:'k'},agoTxt(m.ts)+' · '+new Date(m.ts).toLocaleDateString('ca',{day:'numeric',month:'long'})),
    h('p',{class:'qt'},'“'+m.text+'”'),
    h('p',{class:'tiny',style:'margin:0 0 10px'},who+' ♥'),
    h('button',{class:'btn sm ghost',type:'button',onclick:function(){setTab('diari');}},'Veure al diari')));
}

function renderChallengeCard(){
  var z=$('challenge');
  if(!z)return;
  if(!ready()){z.replaceChildren();return;}
  z.replaceChildren(h('section',{class:'rep'},
    h('div',{class:'k'},'Repte de la setmana · +'+REPTE.p),
    h('p',null,CHALLENGE),
    h('div',{class:'st'},['a','b'].map(function(p){
      return h('span',{class:reptDone(p)?'ok':'pend'},nm(p)+': '+(reptDone(p)?'fet':'pendent'));
    })),
    S.who?h('div',null,h('button',{class:'btn sm',type:'button',onclick:function(){
      S.speaker=S.who;if(reptDone(S.speaker))S.speaker=other(S.who);
      if(!reptDone(S.speaker))S.cat='repte';
      setTab('punts',true);renderAdd();var f=$('phrase');if(f){f.scrollIntoView({behavior:'smooth',block:'center'});f.focus({preventScroll:true});}
    }},'Apunta\'l')):null));
}

/* ---------- plans compartits ---------- */
var plansRows=null,plansError=false,plansRequest=0;
function renderPlans(){
  var z=$('plans');
  if(!S.authed||!ready()||!S.who){z.hidden=true;z.replaceChildren();return;}
  z.hidden=false;
  if(!z.firstChild){
    var title=h('input',{id:'plan-title',type:'text',required:true,maxlength:100,placeholder:'Ex.: Fer un pícnic'});
    var notes=h('textarea',{id:'plan-notes',rows:2,maxlength:500});
    var save=h('button',{id:'plan-save',class:'btn',type:'submit',disabled:true},'Afegeix el pla');
    var feedback=h('p',{class:'tiny',id:'plan-feedback',role:'status',hidden:true});
    var form=h('form',{onsubmit:function(e){
      e.preventDefault();
      if(save.disabled)return;
      var t=title.value.trim(),n=notes.value.trim();
      if(!t){title.setCustomValidity('Escriu el títol del pla.');title.reportValidity();return;}
      save.dataset.saving='true';save.disabled=true;save.textContent='Desant…';feedback.hidden=true;
      sb.from('pp_plans').insert({title:t,notes:n||null}).then(chk).then(function(){
        if(!form.isConnected)return;
        form.reset();feedback.textContent='Pla afegit.';feedback.hidden=false;loadPlans();
      }).catch(function(){
        if(!form.isConnected)return;
        feedback.textContent='No s’ha pogut desar el pla. Comprova la connexió i torna-ho a provar.';feedback.hidden=false;
      }).finally(function(){
        if(!form.isConnected)return;
        delete save.dataset.saving;save.textContent='Afegeix el pla';save.disabled=plansRows===null||plansError;
      });
    }},h('label',{class:'lab',for:'plan-title'},'Títol del pla'),title,
      h('label',{class:'lab',for:'plan-notes'},'Detalls (opcional)'),notes,save,feedback);
    title.addEventListener('input',function(){title.setCustomValidity('');});
    z.append(h('section',{class:'card plans-card','aria-labelledby':'plans-heading'},
      h('h2',{id:'plans-heading'},'Plans per fer'),
      h('p',{class:'tiny plans-intro'},'Idees per fer junts. Tots dos podeu afegir-hi plans.'),
      form,h('div',{id:'plan-list'})));
  }
  var saveButton=$('plan-save');
  saveButton.disabled=saveButton.dataset.saving==='true'||plansRows===null||plansError;
  var list=$('plan-list');
  if(plansError){
    list.replaceChildren(h('p',{class:'tiny',role:'status'},'No s’han pogut carregar els plans.'),
      h('button',{class:'link',type:'button',onclick:loadPlans},'Torna-ho a provar'));
  }else if(plansRows===null){
    list.replaceChildren(h('p',{class:'tiny',role:'status'},'Carregant els plans…'));
  }else if(!plansRows.length){
    list.replaceChildren(h('p',{class:'tiny'},'Encara no hi ha cap pla. Afegiu-hi la primera idea!'));
  }else{
    list.replaceChildren(h('ul',{class:'plans-list','aria-label':'Plans afegits'},plansRows.map(function(p){
      return h('li',null,h('strong',null,p.title),p.notes?h('p',null,p.notes):null);
    })));
  }
}
async function loadPlans(){
  if(!S.authed)return;
  var request=++plansRequest,rows=[],page=100;
  try{
    for(var offset=0;;offset+=page){
      var res=chk(await sb.from('pp_plans').select('id,title,notes').order('ts',{ascending:false}).order('id',{ascending:false}).range(offset,offset+page-1));
      if(request!==plansRequest||!S.authed)return;
      rows=rows.concat(res.data||[]);
      if(!res.data||res.data.length<page)break;
    }
    plansRows=rows;plansError=false;
  }catch(e){if(request!==plansRequest||!S.authed)return;plansError=true;}
  renderPlans();
}

function renderAll(){
  $('btn-names').hidden=!(S.authed&&S.cfgLoaded&&ready()&&!(cfg.names&&cfg.names[0]&&cfg.names[1]));
  $('btn-out').hidden=!S.authed;
  $('btn-colors').hidden=!(S.authed&&ready()&&S.who);
  $('btn-push').hidden=!(S.authed&&ready()&&S.who&&cfg.vapid);
  renderTabs();
  renderTop();renderBoard();renderColors();renderPush();syncPush();renderChallengeCard();renderMeet();renderWorld();renderChat();renderCal();renderGames();renderTrivia();renderC4();renderHugs();renderKisses();renderSurpriseCard();checkSurprise();renderAdvent();renderMemory();renderHcalc();renderShop();renderLetters();renderAdd();renderRewards();renderWall();renderPlans();
}

/* ---------- pestanyes (per tenir l'app ordenada) ---------- */
var TABS=[['inici','🏠','Inici'],['punts','🏀','Punts'],['jocs','🎮','Jocs'],['diari','📖','Diari'],['msg','💬','Missatges'],['mimos','💞','Mimos']];
try{S.tab=localStorage.getItem('pp_tab')||'inici';}catch(e){S.tab='inici';}
if(!TABS.some(function(t){return t[0]===S.tab;}))S.tab='inici';
function tabCounts(){
  var me=S.who,c={};
  if(!ready()||!me)return c;
  var ot=other(me),now=Date.now();
  c.msg=chatUnread()+S.letters.filter(function(x){return x.to_player===me&&x.arrive<=now&&!x.read;}).length;
  c.mimos=S.hugs.filter(function(x){return x.kind==='ask'&&x.status==='pending'&&x.from_player===ot;}).length+
    S.kisses.filter(function(x){return x.kind==='ask'&&x.status==='pending'&&x.from_player===ot;}).length;
  c.jocs=S.c4.filter(function(x){return x.status==='playing'&&x.turn===me;}).length;
  c.punts=S.redeems.filter(function(x){return x.offerer===me&&x.status==='pending';}).length;
  c.inici=(S.advent||[]).filter(function(x){return x.to_player===me&&!x.opened;}).length;
  return c;
}
function setTab(t,keepScroll){
  if(!TABS.some(function(x){return x[0]===t;}))t='inici';
  S.tab=t;try{localStorage.setItem('pp_tab',t);}catch(e){}
  Array.prototype.forEach.call(document.querySelectorAll('.pane'),function(p){p.hidden=p.getAttribute('data-pane')!==t;});
  renderTabs();
  if(!keepScroll)window.scrollTo(0,0);
  if(t==='msg'&&ready()&&S.who)renderChat();
  if(t==='inici'&&S.authed)loadPlans();
}
function renderTabs(){
  var nav=$('tabbar');if(!nav)return;
  var on=S.authed&&ready()&&S.who;
  nav.hidden=!on;document.body.classList.toggle('hastabs',!!on);
  Array.prototype.forEach.call(document.querySelectorAll('.pane'),function(p){p.hidden=p.getAttribute('data-pane')!==S.tab;});
  if(!on){nav.replaceChildren();return;}
  var c=tabCounts();
  nav.replaceChildren.apply(nav,TABS.map(function(t){
    var n=c[t[0]]||0,cur=S.tab===t[0];
    return h('button',{type:'button',class:'tab'+(cur?' on':''),'aria-current':cur?'page':'false','aria-label':t[2]+(n?', '+n+' pendent'+(n===1?'':'s'):''),onclick:function(){setTab(t[0]);}},
      h('span',{class:'ti','aria-hidden':'true'},t[1]),h('span',{class:'tl'},t[2]),n?h('span',{class:'tbd','aria-hidden':'true'},String(n)):null);
  }));
}

/* challenge slot lives above the form */
(function(){var z=document.createElement('div');z.id='challenge';$('board').after(z);})();

$('btn-letter').addEventListener('click',function(){setTab('msg',true);var z=$('letters');z.scrollIntoView({behavior:'smooth',block:'start'});var t=document.getElementById('ltext')||document.getElementById('cityq');if(t)setTimeout(function(){try{t.focus({preventScroll:true});}catch(e){}},400);});
$('btn-names').addEventListener('click',function(){S.editNames=!S.editNames;renderTop();});

/* ---------- Supabase ---------- */
var cfg=window.PUNTS_CONFIG||{};
function setupWhy(){
  if(!window.supabase)return 'no s\'ha carregat la llibreria de Supabase (comprova la connexió o que index.html la inclogui).';
  if(!window.PUNTS_CONFIG)return 'config.js no s\'ha carregat o té un error d\'escriptura (falta una coma, una cometa o una clau }).';
  if(!cfg.url||cfg.url.indexOf('http')!==0)return 'la URL de config.js no comença per https://.';
  if(!cfg.key)return 'falta la clau (key) a config.js.';
  if(/EL-TEU|LA-TEVA/.test(cfg.url+cfg.key))return 'config.js encara té els valors d\'exemple (o la pàgina mostra una còpia antiga: prova Ctrl+Shift+R).';
  return 'desconegut.';
}
var sb=null;
function chk(r){if(r&&r.error)throw r.error;return r;}
var api={
  saveNames:function(a,b){return sb.from('pp_config').upsert({id:1,name_a:a,name_b:b}).then(chk).then(loadAll);},
  addMoment:function(m){return sb.from('pp_moments').insert(m).then(chk).then(loadAll);},
  savePref:function(r){return sb.from('pp_prefs').upsert(r).then(chk).then(loadAll);},
  delPref:function(p){return sb.from('pp_prefs').delete().eq('player',p).then(chk).then(loadAll);},
  savePlace:function(r){return sb.from('pp_places').upsert(r).then(function(x){
    if(x.error&&/tz/i.test(x.error.message||'')){var r2=Object.assign({},r);delete r2.tz;return sb.from('pp_places').upsert(r2);}
    return x;}).then(chk).then(loadAll);},
  saveMeet:function(v){return sb.from('pp_extra').upsert({id:1,meet_date:v,ts:new Date().toISOString()}).then(chk).then(loadAll);},
  saveExtra:function(o){return sb.from('pp_extra').upsert(Object.assign({id:1,ts:new Date().toISOString()},o)).then(chk).then(loadAll);},
  saveDate:function(r){var q=r.id?sb.from('pp_dates').update(r).eq('id',r.id):sb.from('pp_dates').insert(r);return q.then(chk).then(loadAll);},
  delDate:function(id){return sb.from('pp_dates').delete().eq('id',id).then(chk).then(loadAll);},
  sendChat:function(r){return sb.from('pp_chat').insert(r).then(chk).then(loadAll);},
  readChat:function(p){return sb.from('pp_chat').update({read_at:new Date().toISOString()}).eq('from_player',p).is('read_at',null).then(chk).then(loadAll);},
  addOffer:function(r){return sb.from('pp_offers').insert(r).then(chk).then(loadAll);},
  delOffer:function(id){return sb.from('pp_offers').delete().eq('id',id).then(chk).then(loadAll);},
  redeem:function(r){return sb.from('pp_redeems').insert(r).then(chk).then(loadAll);},
  doneRedeem:function(id){return sb.from('pp_redeems').update({status:'done',done_at:new Date().toISOString()}).eq('id',id).eq('status','pending').then(chk).then(loadAll);},
  newC4:function(r){return sb.from('pp_c4').insert(r).then(chk).then(loadAll);},
  moveC4:function(id,me,patch){return sb.from('pp_c4').update(patch).eq('id',id).eq('status','playing').eq('turn',me).then(chk).then(loadAll);},
  sendLetter:function(r){return sb.from('pp_letters').insert(r).then(chk).then(loadAll);},
  readLetter:function(id){return sb.from('pp_letters').update({read_at:new Date().toISOString()}).eq('id',id).is('read_at',null).then(chk).then(loadAll);},
  sendSurprise:function(r){return sb.from('pp_surprises').insert(r).then(chk).then(loadAll);},
  saveTrivia:function(r){return sb.from('pp_trivia').insert(r).then(chk).then(loadAll);},
  addFact:function(r){return sb.from('pp_facts').insert(r).then(chk).then(loadAll);},
  delFact:function(id){return sb.from('pp_facts').delete().eq('id',id).then(chk).then(loadAll);},
  openAdvent:function(id){return sb.rpc('pp_advent_open',{p_id:id}).then(chk).then(loadAll);},
  seeSurprise:function(id){return sb.from('pp_surprises').update({seen_at:new Date().toISOString()}).eq('id',id).is('seen_at',null).then(chk).then(loadAll);},
  giveKiss:function(){var n=new Date();return sb.from('pp_kisses').insert({kind:'give',from_player:S.who,status:'done',day:dayKey(n)}).then(chk).then(loadAll);},
  askKiss:function(){var n=new Date();return sb.from('pp_kisses').insert({kind:'ask',from_player:S.who,status:'pending',day:dayKey(n)}).then(chk).then(loadAll);},
  returnKiss:function(id){var n=new Date();return sb.from('pp_kisses').update({status:'returned',ret_day:dayKey(n),ret_ts:n.toISOString()}).eq('id',id).eq('status','pending').then(chk).then(loadAll);},
  giveHug:function(){var n=new Date();return sb.from('pp_hugs').insert({kind:'give',from_player:S.who,status:'done',day:dayKey(n)}).then(chk).then(loadAll);},
  askHug:function(){var n=new Date();return sb.from('pp_hugs').insert({kind:'ask',from_player:S.who,status:'pending',day:dayKey(n)}).then(chk).then(loadAll);},
  returnHug:function(id){var n=new Date();return sb.from('pp_hugs').update({status:'returned',ret_day:dayKey(n),ret_ts:n.toISOString()}).eq('id',id).eq('status','pending').then(chk).then(loadAll);},
  saveAnswer:function(r){return sb.from('pp_answers').insert(r).then(chk).then(loadAll);},
  saveReward:function(r){return sb.from('pp_rewards').upsert(r).then(chk).then(loadAll);},
  deleteMoment:function(id){return sb.from('pp_moments').delete().eq('id',id).then(chk).then(loadAll);}
};
function saveErr(e){
  var m=String(e&&e.message||e||'');
  if(/last_seen/i.test(m))return 'Falta executar supabase_ultimavegada.sql a Supabase.';
  if(/petons al dia/i.test(m))return 'Ja has fet els '+KISSMAX+' petons d\'avui. Demà més!';
  if(/row-level security|permission|policy/i.test(m))return 'No tens permís: el teu correu no és a pp_allowed (o falta executar supabase.sql).';
  if(/pp_facts/i.test(m)&&/does not exist|schema cache|relation|Could not find/i.test(m))return 'Falta executar supabase_dades.sql a Supabase.';
  if(/duplicate key|unique/i.test(m)&&/show_day|pp_facts/i.test(m))return 'Aquell dia ja estava ocupat. Torna-ho a provar.';
  if(/does not exist|schema cache|relation|Could not find/i.test(m))return 'Falta una taula a Supabase: executa supabase.sql i supabase_jocs.sql.';
  if(/fetch|network|load failed/i.test(m))return 'No puc connectar amb Supabase.';
  return 'No s\'ha pogut guardar: '+m;
}
function loginMsg(e){
  var m=String(e&&e.message||e||'');
  if(/invalid login/i.test(m))return 'Correu o contrasenya incorrectes, o l\'usuari no existeix en aquest projecte.';
  if(/not confirmed/i.test(m))return 'Falta confirmar el correu: a Supabase, obre l\'usuari i confirma\'l.';
  if(/fetch|network|load failed/i.test(m))return 'No puc connectar amb Supabase. Revisa la URL de config.js.';
  if(/api key|apikey|jwt/i.test(m))return 'La clau de config.js no és vàlida per a aquest projecte.';
  return 'Error: '+m;
}
function login(email,pass){
  return sb.auth.signInWithPassword({email:email,password:pass}).then(function(r){
    if(r.error)throw r.error;S.authed=true;start();
  });
}
function loadAll(){
  return Promise.all([
    sb.from('pp_config').select('*').eq('id',1).maybeSingle(),
    sb.from('pp_moments').select('*').order('ts',{ascending:false}).limit(1000),
    sb.from('pp_rewards').select('*'),
    sb.from('pp_answers').select('*').order('day',{ascending:false}).limit(2000),
    sb.from('pp_prefs').select('*'),
    sb.from('pp_hugs').select('*').order('ts',{ascending:false}).limit(500),
    sb.from('pp_places').select('*'),
    sb.from('pp_letters').select('*').order('sent_at',{ascending:false}).limit(300),
    sb.from('pp_extra').select('*').eq('id',1).maybeSingle(),
    sb.from('pp_offers').select('*').order('ts',{ascending:false}).limit(300),
    sb.from('pp_redeems').select('*').order('ts',{ascending:false}).limit(500),
    sb.from('pp_c4').select('*').order('ts',{ascending:false}).limit(200),
    sb.from('pp_chat').select('*').order('ts',{ascending:false}).limit(200),
    sb.from('pp_dates').select('*'),
    sb.from('pp_kisses').select('*').order('ts',{ascending:false}).limit(500),
    sb.from('pp_surprises').select('*').order('ts',{ascending:false}).limit(100),
    sb.from('pp_advent').select('*').order('day',{ascending:true}),
    sb.from('pp_facts').select('*').order('show_day',{ascending:true}),
    sb.from('pp_trivia').select('*').order('ts',{ascending:true}).limit(5000)
  ]).then(function(rs){
    var c=rs[0].data;
    var fx=cfg.names;
    S.names=(fx&&fx.length===2&&fx[0]&&fx[1])?{a:String(fx[0]),b:String(fx[1])}:(c?{a:c.name_a,b:c.name_b}:null);S.cfgLoaded=true;
    if(S.who&&!S.speaker)S.speaker=other(S.who);
    S.moments=(rs[1].data||[]).map(function(x){return {id:x.id,speaker:x.speaker,cat:x.cat,pts:x.pts,text:x.text,ts:new Date(x.ts).getTime(),day:x.day,wk:x.wk};});
    var r={};(rs[2].data||[]).forEach(function(x){r[x.player+'-'+x.level]={player:x.player,level:x.level,text:x.text};});
    S.rewards=r;
    S.answers=(rs[3].data||[]).map(function(x){return {day:x.day,game:x.game,slot:x.slot,player:x.player,answer:x.answer,prompt:x.prompt};});
    S.colors={a:null,b:null};(rs[4].data||[]).forEach(function(x){if(x.player==='a'||x.player==='b')S.colors[x.player]=x.color;});applyColors();
    S.hugs=(rs[5].data||[]).map(function(x){return {id:x.id,kind:x.kind,from_player:x.from_player,status:x.status,day:x.day,ret_day:x.ret_day,ts:new Date(x.ts).getTime()};});
    S.places={a:null,b:null};(rs[6].data||[]).forEach(function(x){if(x.player==='a'||x.player==='b')S.places[x.player]={name:x.name,lat:x.lat,lon:x.lon,tz:x.tz||null};});
    S.meet=(rs[8]&&rs[8].data&&rs[8].data.meet_date)||null;S.lastSeen=(rs[8]&&rs[8].data&&rs[8].data.last_seen)||null;backfillTz();
    S.offers=(rs[9]&&rs[9].data||[]).map(function(x){return {id:x.id,from_player:x.from_player,title:x.title,cost:+x.cost};});
    S.redeems=(rs[10]&&rs[10].data||[]).map(function(x){return {id:x.id,offerer:x.offerer,buyer:x.buyer,title:x.title,cost:+x.cost,status:x.status,ts:new Date(x.ts).getTime()};});
    S.dates=(rs[13]&&rs[13].data||[]).map(function(x){var p=x.since?/^(\d{4})-(\d{2})-(\d{2})/.exec(x.since):null;return {id:x.id,title:x.title,repeat:x.repeat,month:x.month,day:+x.day,since:p?{y:+p[1],m:+p[2],d:+p[3]}:null};});
    S.kisses=(rs[14]&&rs[14].data||[]).map(function(x){return {id:x.id,kind:x.kind,from_player:x.from_player,status:x.status,day:x.day,ret_day:x.ret_day,ts:new Date(x.ts).getTime()};});
    S.surprises=(rs[15]&&rs[15].data||[]).map(function(x){return {id:x.id,from_player:x.from_player,to_player:x.to_player,message:x.message,ts:new Date(x.ts).getTime(),seen:!!x.seen_at};});
    S.trivia=(rs[18]&&rs[18].data||[]).map(function(x){return {player:x.player,qid:x.qid,choice:x.choice,ok:!!x.ok,daily:!!x.daily,day:x.day,ts:new Date(x.ts).getTime()};});
    S.facts=(rs[17]&&rs[17].data||[]).map(function(x){return {id:x.id,text:x.text,from_player:x.from_player,show_day:String(x.show_day).slice(0,10)};});
    S.advent=(rs[16]&&rs[16].data||[]).map(function(x){return {id:x.id,year:x.year,day:x.day,to_player:x.to_player,kind:x.kind,title:x.title,body:x.body,unlock:new Date(x.unlock_at).getTime(),opened:!!x.opened_at,by_user:x.by_user};});
    S.chat=(rs[12]&&rs[12].data||[]).map(function(x){return {id:x.id,from_player:x.from_player,body:x.body,ts:new Date(x.ts).getTime(),read:!!x.read_at};}).reverse();
    S.c4=(rs[11]&&rs[11].data||[]).map(function(x){return {id:x.id,starter:x.starter,board:x.board,turn:x.turn,status:x.status,winner:x.winner,last_by:x.last_by,moves:+x.moves,ts:new Date(x.ts).getTime()};});
    S.letters=(rs[7].data||[]).map(function(x){return {id:x.id,from_player:x.from_player,to_player:x.to_player,transport:x.transport,distance_km:x.distance_km,body:x.body,sent:new Date(x.sent_at).getTime(),arrive:new Date(x.arrive_at).getTime(),read:!!x.read_at};});
    S.ai={};S.answers.forEach(function(a){S.ai[a.day+'|'+a.game+'|'+a.slot+'|'+a.player]=a;});
    if(S.editNames||document.activeElement&&(document.activeElement.id==='phrase'||(document.activeElement.id==='qans'||document.activeElement.id==='dsearch'))){
      renderTabs();renderBoard();renderChallengeCard();renderRewards();renderWall();
      if(!S.editNames){renderMeet();renderWorld();renderChat();renderCal();renderC4();renderShop();renderGames();renderTrivia();renderHugs();renderKisses();renderSurpriseCard();checkSurprise();renderAdvent();renderMemory();renderHcalc();renderLetters();renderAdd();}
    }else renderAll();
  }).catch(function(){toast('No he pogut carregar el marcador.');});
}
var started=false;
function start(){
  if(started){loadAll();return;}
  started=true;
  sb.channel('punts').on('postgres_changes',{event:'*',schema:'public'},function(change){
    if(change&&change.table==='pp_plans'){if(S.tab==='inici')loadPlans();return;}
    loadAll();
  }).subscribe();
  if(S.tab==='inici')loadPlans();
  loadAll();
}
$('btn-colors').addEventListener('click',function(){S.colorsOpen=!S.colorsOpen;renderColors();});
$('btn-push').addEventListener('click',function(){S.pushOpen=!S.pushOpen;renderPush();});
$('btn-out').addEventListener('click',function(){
  sb.auth.signOut().then(function(){S.authed=false;S.colorsOpen=false;S.pushOpen=false;S.colors={a:null,b:null};applyColors();S.cfgLoaded=false;S.names=null;S.moments=[];S.rewards={};++plansRequest;plansRows=null;plansError=false;started=false;renderAll();});
});
if(!window.supabase||!cfg.url||cfg.url.indexOf('http')!==0||!cfg.key||/EL-TEU|LA-TEVA/.test(cfg.url+cfg.key)){S.setup=true;renderAll();}
else{
  sb=window.supabase.createClient(cfg.url,cfg.key);
  renderAll();
  sb.auth.getSession().then(function(r){
    if(r.data&&r.data.session){S.authed=true;renderAll();start();}else renderAll();
  });
}
})();
