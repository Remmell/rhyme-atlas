/* Polyrhyme — lyric pad and multilingual rhyme finder.
   Mount point: <div id="polyrhyme"></div>. Optional settings before this script:
   window.POLYRHYME = { data: 'https://.../', adClient: 'ca-pub-...', adSlots: {top:'', mid:'', bottom:''},
                        proUrl: 'https://...', proPrice: '$4.99', proCodes: ['sha256 of each code'] } */
(()=>{
const ROOT=document.getElementById('polyrhyme');if(!ROOT||ROOT.dataset.ready)return;ROOT.dataset.ready=1;
const SRC=document.currentScript?.src||'';
const CFG=Object.assign({name:'Rhyme Atlas',site:'',data:SRC?SRC.replace(/[^/]*$/,''):'',q:'',adClient:'',adSlots:{},proUrl:'',proPrice:'',proCodes:[],donateUrl:'',newsletterUrl:'',gear:[]},self.POLYRHYME||{},self.RHYMEATLAS||{});
const track=(e,p)=>{try{self.gtag?.('event',e,p||{})}catch{}};
if(!document.querySelector('link[href*="Cormorant+Garamond"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400..800&display=swap';document.head.appendChild(l)}
const $=i=>document.getElementById('pr-'+i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const LN={en:'English',es:'Spanish',fr:'French',pt:'Portuguese',it:'Italian',de:'German',ht:'Haitian Creole',jm:'Jamaican Patois',hi:'Hindi'},LS=Object.keys(LN),PN={n:'noun',v:'verb',a:'adjective',r:'adverb',o:'pronoun',p:'expression'};
const VOICE={en:'en-US',es:'es-MX',fr:'fr-FR',pt:'pt-BR',it:'it-IT',de:'de-DE',ht:'ht-HT',jm:'en-JM',hi:'hi-IN'};
const SKINS=[['onyx','Onyx and gold','#0d0c0a','#d6b06b',0],['sapphire','Midnight sapphire','#070b16','#b9c8ea',1],['emerald','Emerald','#06110c','#d7b46c',1],['bordeaux','Bordeaux','#120709','#dcb977',1]];
const SECS={rhymes:'Rhymes',syn:'Synonyms and opposites',rel:'Related words',desc:'Describing words',alike:'Sounds alike',cons:'Same consonants'};
const INS=[['k','Kick'],['s','Snare'],['c','Clap'],['h','Hat'],['o','Open hat'],['b','808']];
const PRESETS=[
{n:'Boom bap',bpm:90,sw:.18,key:2,k:'x......x..x.....',s:'....x.......x...',c:'................',h:'x.x.x.x.x.x.x.x.',o:'..............x.',b:'x......x..x.....'},
{n:'Trap',bpm:140,sw:0,key:5,k:'x.....x...x..x..',s:'........x.......',c:'........x.......',h:'x.x.x.xxx.x.xxx.',o:'......x.........',b:'x.....x...x..x..'},
{n:'Dembow',bpm:96,sw:0,key:9,k:'x...x...x...x...',s:'...x..x....x..x.',c:'................',h:'x.x.x.x.x.x.x.x.',o:'................',b:'x...x...x...x...'},
{n:'Drill',bpm:142,sw:.08,key:1,pro:1,k:'x......x.x......',s:'........x.......',c:'........x.......',h:'x..x..x.x..x..x.',o:'................',b:'x......x.x....x.'},
{n:'Afrobeats',bpm:104,sw:.12,key:7,pro:1,k:'x..x...x..x.....',s:'....x.......x...',c:'..x....x..x...x.',h:'x.xxx.xxx.xxx.xx',o:'................',b:'x..x...x..x.....'},
{n:'Lo-fi',bpm:78,sw:.3,key:0,pro:1,k:'x.......x.x.....',s:'....x.......x...',c:'................',h:'x.x.x.x.x.x.x.x.',o:'......x.......x.',b:'x.......x.x.....'}];
const KEYS='C C# D D# E F F# G G# A A# B'.split(' ');

ROOT.innerHTML=`<div class="pr-glow"></div>
<div class="pr-top" role="banner"><h1 class="pr-logo">${esc(CFG.name)}<span class="pr-wave" aria-hidden="true">${[...Array(7)].map((_,i)=>`<i style="--i:${i}"></i>`).join('')}</span></h1><p class="pr-tag">Rhymes in nine languages, a writing pad and a beat studio in one place.</p>
<div class="row"><a id="pr-donate" class="donate" hidden target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 3 5 6.6 5c2.1 0 3.7 1.2 5.4 3 1.7-1.8 3.3-3 5.4-3C21 5 23 8.6 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg><span class="lbl">Support</span></a><button id="pr-help" class="ghost" aria-label="Show the tour" title="Show the tour">?</button><button id="pr-pro" hidden>Go Pro</button><button id="pr-mode" class="ghost mode" aria-label="Switch light or dark"><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg></button><button id="pr-gear" class="ghost" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span class="lbl">Customize</span></button></div></div>
<div class="pr-ad" data-slot="top" hidden><span>Advertisement</span></div>
<div class="pr-daily" id="pr-daily"><div class="dw"><span class="small">Word of the day</span><button id="pr-wod" class="wod"></button><span id="pr-wodm" class="small"></span></div><div class="dc"><span class="small">Daily challenge</span><p id="pr-chal"></p><div class="row"><button id="pr-chalgo" class="go">Start the challenge</button><a id="pr-news" class="ghostlink" hidden target="_blank" rel="noopener">Get the word by email</a></div></div><div class="ds"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10 7 12 2 12 2zm0 20a7 7 0 0 0 7-7c0-1.2-.3-2.4-.8-3.4"/></svg><b id="pr-streak">0</b><span class="small" id="pr-streakt">day streak</span></div></div>
<div class="pr-stats" id="pr-stats" aria-label="Verse stats"></div>
<div class="pr-main" role="main">
<div class="card" id="pr-write" role="region" aria-label="Writing pad">
<div id="pr-doc"><input id="pr-title" aria-label="Title" placeholder="Untitled verse"><select id="pr-pick" aria-label="Open a verse"></select><button id="pr-new">New</button></div>
<div class="pr-pad"><div id="pr-mirror" aria-hidden="true"></div><textarea id="pr-text" aria-label="Lyrics" spellcheck="false" placeholder="Start writing. Press Enter and the last word gets rhymed."></textarea></div>
<div id="pr-quick" aria-label="Quick rhymes"></div>
<div class="row" id="pr-tools"><span class="small" id="pr-status" role="status">Numbers count syllables. Matching colours rhyme.</span><span class="row"><button id="pr-undo" class="ghost ic" aria-label="Undo" title="Undo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg></button><button id="pr-redo" class="ghost ic" aria-label="Redo" title="Redo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg></button><button id="pr-copy" class="ghost">Copy</button><button id="pr-ssbtn" class="go ssbtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>Share &amp; save</button><button id="pr-del" class="ghost">Delete</button></span></div>
<details id="pr-studio"><summary><b>Studio</b><span class="small" style="font-weight:500">beats, freestyle and flow</span></summary>
<div class="pr-trans"><button id="pr-play" class="go" aria-label="Play beat"></button><canvas id="pr-viz" aria-hidden="true"></canvas></div>
<div class="pr-knobs">
<label>Beat<select id="pr-pat"></select></label>
<label>Tempo <span id="pr-bpmv"></span><input type="range" id="pr-bpm" min="60" max="170" value="90"></label>
<label>Swing <span id="pr-swv"></span><input type="range" id="pr-sw" min="0" max="45" value="0"></label>
<label>Volume<input type="range" id="pr-vol" min="0" max="100" value="80"></label>
<label>808 key<select id="pr-key">${KEYS.map((k,i)=>`<option value="${i}">${k}</option>`).join('')}</select></label></div>
<div class="pr-seq" id="pr-seq"></div>
<p class="pr-pos" id="pr-pos">Bar 1 · beat 1</p>
<div class="pr-knobs" style="margin-top:12px">
<label>Word drop every<select id="pr-every"><option value="1">bar</option><option value="2" selected>2 bars</option><option value="4">4 bars</option></select></label>
<label>Round<select id="pr-round"><option value="8">8 bars</option><option value="16" selected>16 bars</option><option value="32">32 bars</option><option value="0">No end</option></select></label>
<label style="align-content:end"><button id="pr-free" aria-pressed="false">Freestyle</button></label>
<label style="align-content:end"><button id="pr-follow" aria-pressed="false">Follow my verse</button></label></div>
<div class="pr-fs" id="pr-fs" hidden><svg class="pr-ringc" viewBox="0 0 80 80"><circle class="bk" cx="40" cy="40" r="32"/><circle class="fg" id="pr-ring" cx="40" cy="40" r="32" stroke-dasharray="201" stroke-dashoffset="201" transform="rotate(-90 40 40)"/><text x="40" y="40" id="pr-ringt">1</text></svg><div><p id="pr-drop"></p><p class="small" id="pr-dropd" style="margin:4px 0 0"></p></div></div>
<div class="pr-rec"><button id="pr-rec" class="rec"><i></i><span>Record a take</span></button><span class="small" id="pr-rect">Records your voice over the beat.</span></div>
<div id="pr-takes"></div>
</details>
<div id="pr-gear-box" class="gearbox" hidden></div>
</div>
<div class="card" id="pr-find" role="region" aria-label="Rhyme finder">
<form id="pr-form"><div class="qwrap"><input id="pr-q" aria-label="Word or phrase" placeholder="Any word, any language" autocomplete="off" autocapitalize="off" role="combobox" aria-expanded="false" aria-controls="pr-sugg"><ul id="pr-sugg" role="listbox" hidden></ul></div><button class="go">Find</button></form>
<div class="pr-head"><h2 id="pr-hw">Loading the dictionary</h2><p id="pr-hd" class="small">Nine languages, matched by sound.</p><div id="pr-alt" class="row"></div></div>
<div id="pr-load"><i></i></div>
<svg id="pr-map" role="img" aria-label="Rhyme map: tap a word to add it to your verse" hidden></svg>
<div class="pr-bar"><div id="pr-langs" role="group" aria-label="Languages to show"></div><button id="pr-refine" aria-expanded="false">Refine</button></div>
<div id="pr-filters" hidden>
<select id="pr-close" aria-label="Closeness"><option value="72">All rhymes</option><option value="97">Perfect only</option><option value="near">Near only</option><option value="multi">Multis</option></select>
<select id="pr-syl" aria-label="Syllables"><option value="">Any syllables</option><option>1</option><option>2</option><option>3</option><option>4</option><option value="5">5 or more</option></select>
<select id="pr-pos" aria-label="Word type"><option value="">Any type</option><option value="n">Nouns</option><option value="v">Verbs</option><option value="a">Adjectives</option><option value="r">Adverbs</option><option value="p">Phrases</option></select>
<select id="pr-sort" aria-label="Order"><option value="mix">Mixed languages</option><option value="best">Closest first</option><option value="pop">Most common</option><option value="az">A to Z</option></select></div>
<div id="pr-results"></div>
</div></div>
<div class="pr-ad" data-slot="bottom" hidden><span>Advertisement</span></div>
<div class="pr-foot"><p><strong>Search tricks:</strong> <code>c?t</code> any one letter, <code>*tion</code> any ending, <code>//listen</code> anagrams, <code>=heart</code> translate from English.</p>
<p>Definitions are in English for every language. Word data: Princeton WordNet, Open Multilingual Wordnet (MCR, WOLF, OpenWN-PT, MultiWordNet, Wiktionary links), OdeNet, CMU Pronouncing Dictionary, wordfreq, eSpeak NG, Brown Corpus, MASC.</p></div>
<div class="pr-toast" id="pr-toast" role="status"></div>
<dialog id="pr-prefs" aria-labelledby="pr-ph"><form method="dialog">
<div class="row"><h2 id="pr-ph">Customize</h2><button class="ghost" value="x">Close</button></div>
<h3>Look</h3><div class="skins" id="pr-skins"></div><p class="small" id="pr-skinname" style="margin:6px 0 0"></p>
<h3>Text size</h3><input type="range" id="pr-fsz" min="15" max="24" step="1" style="width:100%" aria-label="Text size">
<h3>Writing font</h3><div class="seg" id="pr-pfont"><button type="button" data-v="serif">Serif</button><button type="button" data-v="sans">Sans</button><button type="button" data-v="mono">Typewriter</button></div>
<h3>Layout</h3><div class="seg" id="pr-lay"><button type="button" data-v="side">Side by side</button><button type="button" data-v="stack">One column</button></div>
<h3>Languages</h3><div class="grid2" id="pr-plangs"></div>
<h3>Result sections</h3><div class="grid2" id="pr-psecs"></div>
<h3>Results per section</h3><div class="seg" id="pr-per"><button type="button" data-v="8">8</button><button type="button" data-v="16">16</button><button type="button" data-v="30">30</button></div>
<h3>Pad and motion</h3>
<label><input type="checkbox" id="pr-o_marks"> Highlight rhymes in colour</label>
<label><input type="checkbox" id="pr-o_syl"> Show syllable counts</label>
<label><input type="checkbox" id="pr-o_follow"> Look up the word I tap</label>
<label><input type="checkbox" id="pr-o_quick"> Quick rhymes under the pad</label>
<label><input type="checkbox" id="pr-o_map"> Rhyme map</label>
<label><input type="checkbox" id="pr-o_studio"> Show the studio</label>
<label><input type="checkbox" id="pr-o_motion"> Animation and glow</label>
<h3>Your verses</h3>
<div class="seg"><button type="button" id="pr-export">Back up</button><button type="button" id="pr-import">Restore</button><button type="button" id="pr-txt">All as text</button></div>
<input type="file" id="pr-file" accept=".json,application/json" hidden>
<p class="small" id="pr-plan" style="margin:8px 0 0"></p>
<button type="button" id="pr-tourbtn" style="margin-top:20px;width:100%">Show the tour</button><button type="button" id="pr-reset" style="margin-top:8px;width:100%">Back to defaults</button>
</form></dialog>
<dialog id="pr-card" class="sheet" aria-labelledby="pr-cw"><form method="dialog"><div class="row"><span style="flex:1"></span><button class="ghost" value="x">Close</button></div>
<h2 id="pr-cw"></h2><p id="pr-cm" class="cmeta"></p><h3>Meanings</h3><ol id="pr-cs" class="cs"></ol>
<div class="row cact"><button type="button" class="go" id="pr-cadd">Add to verse</button><button type="button" id="pr-clook">Rhyme this word</button><button type="button" id="pr-chear">Hear it</button></div></form></dialog>
<dialog id="pr-ss" class="sheet ss" aria-labelledby="pr-ssh"><form method="dialog">
<div class="row"><h2 id="pr-ssh" style="flex:1">Share &amp; save</h2><button class="ghost" value="x">Close</button></div>
<div class="sspv" id="pr-sspv"></div>
<h3>Share to</h3><div class="ssgrid" id="pr-ssnet"></div>
<h3>Save as</h3><div class="ssgrid">
<button type="button" id="pr-save" class="sso"><b>PDF</b><span>Printable lyric sheet</span></button>
<button type="button" id="pr-share" class="sso"><b>Image</b><span>For Instagram, TikTok and stories</span></button>
<button type="button" id="pr-word" class="sso"><b>Word</b><span>Opens in Word or Google Docs</span></button>
<button type="button" id="pr-txtone" class="sso"><b>Text file</b><span>Plain .txt, works everywhere</span></button>
<button type="button" id="pr-copyall" class="sso"><b>Copy</b><span>Lyrics with title and credit</span></button>
<a id="pr-mailme" class="sso"><b>Email to myself</b><span>Opens your email app</span></a>
<button type="button" id="pr-print" class="sso"><b>Print</b><span>Straight to your printer</span></button>
</div>
<p class="small" style="margin:14px 0 0">No sign-in needed. Your verse stays on your device until you choose to share it.</p>
</form></dialog>
<dialog id="pr-tour" class="sheet tour" aria-labelledby="pr-tt"><form method="dialog"><div class="tsl" id="pr-tsl"></div><div class="row tnav"><span class="dots" id="pr-tdots"></span><span style="flex:1"></span><button type="button" class="ghost" id="pr-tskip">Skip</button><button type="button" class="go" id="pr-tnext">Next</button></div></form></dialog>
<dialog id="pr-prodlg" aria-labelledby="pr-proh"><form method="dialog">
<div class="row"><h2 id="pr-proh">Polyrhyme Pro</h2><button class="ghost" value="x">Close</button></div>
<ul class="perks"><li>No ads, anywhere in the app</li><li>Drill, Afrobeats and Lo-fi beats</li><li>Edit every step of the beat grid and change the 808 key</li><li>Sapphire, Emerald and Bordeaux looks</li><li>Support new languages and features</li></ul>
<a class="buy" id="pr-buy" target="_blank" rel="noopener">Get Pro</a>
<h3>Already bought it?</h3><div class="row"><input id="pr-code" placeholder="Unlock code" aria-label="Unlock code" style="flex:1" autocomplete="off"><button type="button" id="pr-unlock" class="go">Unlock</button></div>
<p class="small" id="pr-prost" role="status" style="margin:8px 0 0"></p></form></dialog>`;

// ---- settings and plan
const CK='polyrhyme.cfg.v2';
const DEF={mode:'dark',skin:'onyx',fs:18,pfont:'serif',layout:'side',per:16,langs:['en'],secs:{rhymes:1,syn:1,rel:1,desc:1,alike:1,cons:0},open:{rhymes:1,syn:1,rel:0,desc:0,alike:0,cons:0},marks:1,syl:1,follow:1,quick:1,map:1,studio:1,motion:1,studioOpen:0,beat:0,grid:null,key:null,vol:80};
let cfg={...DEF};try{const c=JSON.parse(localStorage.getItem(CK));if(c)cfg={...DEF,...c,secs:{...DEF.secs,...c.secs},open:{...DEF.open,...c.open}}}catch{}
if(!cfg.lv){cfg.lv=2;cfg.langs=['en']}cfg.langs=cfg.langs.filter(l=>LS.includes(l));if(!cfg.langs.length)cfg.langs=['en'];if(cfg.skin==='ivory'){cfg.skin='onyx';cfg.mode='light'}if(!cfg.big){cfg.big=1;if(cfg.fs<18)cfg.fs=18}
const keep=()=>{try{localStorage.setItem(CK,JSON.stringify(cfg))}catch{}};
const PK='polyrhyme.pro';let pro=false;try{pro=localStorage.getItem(PK)==='1'}catch{}
const gated=()=>!!CFG.proUrl&&!pro;
const toast=(m)=>{const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),1800)};

// ---- sound model
const VW='iɪeɛæaɑɔouʊʌəɚyøAYWOÖU',isV=c=>VW.includes(c);
const P={i:[0,0],'ɪ':[.6,.3],e:[1.2,0],'ɛ':[2,.1],'æ':[2.7,.3],a:[3,.9],'ɑ':[3,1.5],'ɔ':[2,2],o:[1.2,2],u:[0,2],'ʊ':[.6,1.7],'ʌ':[2.2,1.3],'ə':[1.6,1],'ɚ':[1.5,.9],y:[0,.7],'ø':[1.3,.7]};
const VX={'Ae':.95,'Oo':.95,'ɛe':.9,'ɔo':.88,'Aɛ':.6,'Oɔ':.72,'Ya':.5,'Wa':.5,'Yɑ':.45,'Wɑ':.5,'YW':.3,'Öo':.5,'Ue':.4,'ɑa':.93,'æa':.82,'ɑɔ':.8,'iɪ':.8,'uʊ':.8,'ʌə':.85,'əʌ':.85,'ʌa':.75,'øɚ':.85,'ɪə':.7,'AY':.35,'ÖY':.35,'ɪe':.65,'yi':.72,'yɪ':.75,'øe':.7};
const vm={},vs=(a,b)=>{if(a===b)return 1;const k=a+b;if(k in vm)return vm[k];let s=VX[k]??VX[b+a];if(s==null){const p=P[a],q=P[b];s=p&&q?Math.max(0,1-Math.hypot(p[0]-q[0],p[1]-q[1])/2.1)*.9:0}if(a==='ə'||b==='ə')s=Math.max(s,'iuyYWÖAOU'.includes(a==='ə'?b:a)?.4:.68);return vm[k]=s};
const CG=[['mnŋɲN',.75],['ptk',.62],['bdg',.62],['sʃθfz',.6],['zʒvðʃ',.6],['lrRʎ',.5],['XhR',.75],['pb td kg sz ʃʒ fv θð',.75],['rR',.9],['θs',.8],['ðd',.82],['ʎj',.82],['ʎl',.7],['ɲn',.85],['vb',.72],['nN',.88],['ʒʃ',.8]];
const cs=(a,b)=>{if(a===b)return 1;let m=0;for(const[g,s]of CG)for(const h of g.split(' '))if(s>m&&h.includes(a)&&h.includes(b))m=s;return m};
const dl={N:.35,j:.35,w:.35,r:.45,R:.45,h:.4},km=new Map,cl=(a,b)=>{if(a===b)return 1;const k=a+'|'+b;let r=km.get(k);if(r!=null)return r;const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[];for(let j=0;j<=n;j++)d[i][j]=!i&&!j?0:Math.min(i?d[i-1][j]+(dl[a[i-1]]||.62):9,j?d[i][j-1]+(dl[b[j-1]]||.62):9,i&&j?d[i-1][j-1]+1-cs(a[i-1],b[j-1]):9)}r=Math.max(0,1-d[m][n]/Math.max(1,(m+n)/2));km.set(k,r);return r};
const seg=(c,st)=>{const o=[];let b='',k=0;for(let i=c.length-1;i>=0;i--){if(isV(c[i])){if(c[i]==='ɚ'&&b[0]!=='r')b='r'+b;o.push(b,c[i]);b='';if(i>=st)k++}else b=c[i]+b}o.push(b);return{g:o,k:Math.max(1,k),n:(o.length-1)/2}};
const score=(q,x,ql,xl)=>{const n=Math.min(q.k,4);if(x.n<n)return 0;const a=q.g,b=x.g;let sv=vs(a[2*n-1],b[2*n-1]);if(sv<.5)return 0;let t=3*sv,w=3;const c=cl(a[0],b[0]);t+=(n>1?1.5:2.2)*c;w+=n>1?1.5:2.2;for(let i=1;i<n;i++){const v=vs(a[2*i-1],b[2*i-1]);if(v<.2)return 0;t+=1.7*v+1.1*cl(a[2*i],b[2*i]);w+=2.8}let s=t/w*100;if(x.k!==n)s-=ql==='fr'||xl==='fr'?9:8;return s};
const reach=(q,x)=>{let n=0;const m=Math.min(q.n,x.n);while(n<m&&vs(q.g[2*n+1],x.g[2*n+1])>=.78&&(!n||cl(q.g[2*n],x.g[2*n])>=.2))n++;return n};
const SP={i:'ee','ɪ':'ih',e:'eh','ɛ':'eh','æ':'a',a:'ah','ɑ':'ah','ɔ':'aw',o:'oh',u:'oo','ʊ':'uu','ʌ':'uh','ə':'uh','ɚ':'er',y:'ew','ø':'eu',A:'ay',Y:'eye',W:'ow',O:'oh','Ö':'oy',U:'eh-oo','ʃ':'sh','ʒ':'zh','θ':'th','ð':'th','ŋ':'ng','ɲ':'ny','ʎ':'ly',N:'n',R:'r',X:'kh',j:'y'};
const say=r=>{const c=r.c,v=[];for(let i=0;i<c.length;i++)if(isV(c[i]))v.push(i);const cut=[0];for(let i=1;i<v.length;i++){const g=v[i]-v[i-1]-1;cut.push(g<2?v[i]-g:v[i]-(('rlRwj'.includes(c[v[i]-1])||/tʃ|dʒ/.test(c.slice(v[i]-2,v[i])))?2:1))}let o='';cut.forEach((a,i)=>{const t=[...c.slice(a,cut[i+1]??c.length)].map(z=>SP[z]||z).join('').replace('tsh','ch').replace('dzh','j').replace(/err$/,'er');const s=v[i]===r.st;if(s)o+='<u>';o+=(i?'-':'')+esc(s?t.toUpperCase():t)});return o+'</u>'};

// ---- data: English loads first so search works in seconds; the other languages and meanings follow
let W=[],S=[],ADJ=new Map,IX=Object.fromEntries(LS.map(l=>[l,new Map])),BYS=null,ready=false,have=new Set,asked=new Set; const need=()=>{for(const l of on){if(l==='en'||asked.has(l))continue;asked.add(l);const f='words-'+l+'.json';$('load').hidden=false;get(f,prog(f)).then(w=>{addRows(w);have.add(l);refresh();drawDaily();if([...on].every(x=>have.has(x)))$('load').hidden=true}).catch(e=>{asked.delete(l);fail(e)})}};
const get=async(u,on)=>{const r=await fetch(CFG.data+u);if(!r.ok)throw Error(u+' '+r.status);const rd=r.body.getReader(),a=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;on(n)}return JSON.parse(await new Blob(a).text())};
const SIZES={'words-jm.json':9918,'words-hi.json':190706,'words-en.json':2913589,'words-es.json':1595337,'words-fr.json':1559654,'words-pt.json':1665709,'words-it.json':1707341,'words-de.json':1824170,'words-ht.json':35892,'senses.json':6388264,'adjectives.json':176221},TOT=Object.values(SIZES).reduce((a,b)=>a+b,0),got={};
const prog=f=>n=>{got[f]=n;const t=Object.values(got).reduce((a,b)=>a+b,0);$('load').firstChild.style.width=Math.min(100,t/Object.keys(got).reduce((a,k)=>a+(SIZES[k]||1),0)*100)+'%';if(!ready)$('hd').textContent=Math.min(99,Math.round((got['words-en.json']||0)/SIZES['words-en.json']*100))+'% · getting the English dictionary ready'};
const addRows=rows=>{for(const a of rows){const r=mk(a);W.push(r);if(!IX[r.l].has(r.w))IX[r.l].set(r.w,r);if(r.n&&!IX[r.l].has(r.n))IX[r.l].set(r.n,r);if(BYS)for(const i of r.s){const t=BYS.get(i);t?t.push(r):BYS.set(i,[r])}}BARE=null};
let rr;const refresh=()=>{clearTimeout(rr);rr=setTimeout(()=>{if(cur&&!cur.pat){const k=cur;setCur(k)}else if(cur)run();paint()},250)};
const find=(w,l)=>IX[l]?.get(w);
const bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
let BARE=null;
const rowsFor=w=>{const a=LS.map(l=>find(w,l)).filter(Boolean);if(a.length)return a;if(!BARE){BARE=new Map;for(const r of W)if(r.l!=='en'){const b=bare(r.w);if(b!==r.w){const t=BARE.get(b);t?t.push(r):BARE.set(b,[r])}}}return(BARE.get(bare(w))||[]).slice(0,4)};
const guess=(w,l='en')=>{const ps=w.split(/\s+/);if(ps.length>1){const r=ps.map(x=>find(x,l)||rowsFor(x)[0]||guess(x,l)).filter(Boolean);if(!r.length)return null;const c=r.map(x=>x.c).join(''),z=r[r.length-1];return mk([w,z.l,c,c.length-z.c.length+z.st,0,[],0])}
for(let i=1;i<=w.length-2;i++){const t=w.slice(i);let r=null;for(const x of W)if((x.l===l||l==='en'&&i>w.length-3)&&x.w.endsWith(t)&&!x.w.includes(' ')){r=x;break}if(r)return Object.assign(mk([w,r.l,r.c,r.st,0,[],0]),{guess:r.w})}return null};
const GM=new Map;const mk=a=>({w:a[0],l:a[1],c:a[2],st:a[3],z:a[4]/10,s:a[5],lem:a[6],d:a[7]||a[0],n:a[8]||'',get x(){return this._x||=seg(this.c,this.st)}});
const FN=new Set(("the a an and or but of to in on at for with i you he she it we they me my your his her its our is am are was were be been do does did have has had that this so if as by from not no just la el los las un una y o de en que se lo le les mi tu su es por para con no si me te yo le et un une des du je tu il elle on nous que qui ne pas ce se dans sur au est e um uma os as do da no na eu não com em il lo gli di che non è per io mio ma i'm it's don't "+
"der die das den dem des und ist ich du er sie es wir ihr nicht ein eine einen zu mit von auf für im mir mich dich mein dein mwen ou li nou yo nan ak pou se pa te ap ki sa yon m w l").split(' '));

// ---- search
let cur=null,on=new Set(cfg.langs);const RES={};
$('langs').innerHTML=LS.map(l=>`<button data-l="${l}" aria-pressed="${on.has(l)}" style="--lc:var(--${l})"><i></i>${LN[l]}</button>`).join('');
const trans=r=>{const s=S[r.s[0]];return r.l==='en'||!s?'':s[4].filter(x=>x.toLowerCase()!==r.w).slice(0,2).join(', ')};
const defn=r=>{if(!S.length&&r.s.length)return'<em>Loading the meaning…</em>';const s=S[r.s[0]];if(!s)return r.lem?`<em>form of ${esc(r.lem)}</em>`:'<em>No definition for this word yet</em>';const t=trans(r);return(t?`<strong>${esc(t)}</strong> · `:'')+`<em>${PN[s[0]]||''}</em> ${esc(s[1])}`+(r.lem?` <em>(form of ${esc(r.lem)})</em>`:'')};
const same=(a,b)=>a.w===b.w&&a.l===b.l;
const tag=l=>`<span class="tag" style="--lc:var(--${l})"><i></i>${LN[l]}</span>`;
const compute=m=>{const q=cur,x=q.pat?null:q.x;let o=[];if(!S.length&&!q.pat&&!['rhymes','alike','cons'].includes(m))return o;const add=(r,p,why)=>o.push({r,p,why});
if(q.pat)for(const r of q.pat)add(r,100);
else if(m==='rhymes'){const c=$('close').value;for(const r of W){if(!on.has(r.l)||r.w===q.w)continue;const s=score(x,r.x,q.l,r.l);if(s<72)continue;const mm=reach(x,r.x);if(c==='97'&&s<97||c==='near'&&s>=97||c==='multi'&&mm<Math.max(2,Math.min(x.k+1,x.n)))continue;o.push({r,p:s,m:mm})}}
else if(m==='alike'){for(const r of W){if(same(r,q)||r.x.n!==x.n||!on.has(r.l))continue;let t=0,w=0;for(let i=0;i<x.g.length;i++){const s=i%2?vs(x.g[i],r.x.g[i]):cl(x.g[i],r.x.g[i]);const k=i%2?1.4:1;t+=s*k;w+=k;if(t+(x.g.length-i)*1.4<w*.6)break}const s=t/w*100;if(s>=80)add(r,s)}}
else if(m==='cons'){const kk=s=>[...s].filter(c=>!isV(c)).join('').replace(/R/g,'r').replace(/N/g,'n').replace(/X/g,'h'),k=kk(q.c);if(k)for(const r of W)if(!same(r,q)&&on.has(r.l)&&kk(r.c)===k)add(r,100)}
else{const seen=new Map,put=(si,p,why)=>{for(const r of BYS.get(si)||[]){if(same(r,q)||r.lem&&r.w!==r.lem)continue;const pr=p-r.s.indexOf(si)*6;const k=r.l+r.w;if((seen.get(k)?.p||0)<pr)seen.set(k,{r,p:pr,why})}};
if(m==='syn')q.s.forEach((s,i)=>{put(s,100-i*10);for(const a of S[s][3])put(a,45-i*3,'opposite')});
if(m==='rel')q.s.forEach((s,i)=>{for(const a of S[s][2])put(a,90-i*10)});
if(m==='desc'){const es=S[q.s[0]]?.[4]||[],n=[q.l==='en'?(q.lem||q.w):0,...es].find(w=>w&&ADJ.has(w));if(n)ADJ.get(n).split(' ').forEach((a,i)=>{const r=find(a,'en');if(r){seen.set('en'+a,{r,p:100-i});const si=r.s.find(s=>S[s][0]==='a');if(si!=null)for(const t of BYS.get(si)||[])if(t.l!=='en'&&t.s[0]===si&&!t.lem&&!seen.has(t.l+t.w))seen.set(t.l+t.w,{r:t,p:99-i,why:a})}})}
o=[...seen.values()]}
const sy=$('syl').value,po=$('pos').value;
o=o.filter(({r})=>on.has(r.l)&&(!sy||(sy==='5'?r.x.n>=5:r.x.n==sy))&&(!po||(po==='p'?r.w.includes(' '):S[r.s[0]]?.[0]===po)));
const f=$('sort').value,rk=a=>(a._k??=a.p+a.r.z*2.6+(a.m>x?.k?Math.min(3,a.m-x.k)*4:0)+(a.r.l==='en'?0:a.p>=80?1:0)-(a.r.s.length?0:6)-(a.r.lem?2:0)-(a.r.w.includes(' ')?3:0)-(m==='rhymes'&&a.r.w.split(' ').pop()===q.w.split(' ').pop()?22:0)-(a.why==='opposite'?60:0)-(FN.has(a.r.w)?14:0));
if(f==='az')o.sort((a,b)=>a.r.d.localeCompare(b.r.d));else if(f==='pop')o.sort((a,b)=>b.r.z-a.r.z);else if(f==='best')o.sort((a,b)=>b.p-a.p||b.r.z-a.r.z);
else{o.sort((a,b)=>rk(b)-rk(a));const mm=[];for(const hi of[true,false]){const h=o.filter(a=>(a.p>=78)===hi),g=LS.map(l=>h.filter(a=>a.r.l===l));for(let i=0,n=0;n<h.length;i++)for(const a of g)if(a[i])mm.push(a[i]),n++}o=mm}
return o};
const list=k=>RES[k]||(RES[k]={o:compute(k),shown:cfg.per,open:null});
const breakdown=o=>{const c={};o.forEach(a=>c[a.r.l]=(c[a.r.l]||0)+1);return LS.filter(l=>c[l]).map(l=>c[l].toLocaleString()+' '+LN[l]).join(' · ')};
const secKeys=()=>cur?.pat?['match']:Object.keys(SECS).filter(k=>cfg.secs[k]);
const run=()=>{if(!ready||!cur)return;for(const k in RES)delete RES[k];
$('results').innerHTML=secKeys().map(k=>{const t=k==='match'?esc(cur.note):SECS[k],op=k==='match'||cfg.open[k];return`<details class="sec" data-k="${k}"${op?' open':''}><summary>${t}<span class="n"></span></summary><div class="body"></div></details>`}).join('');
for(const d of $('results').children)if(d.open)fill(d);quick();map();stats()};
const fill=d=>{const k=d.dataset.k,R=k==='match'?(RES.match||={o:compute('match'),shown:cfg.per*3,open:null}):list(k);
d.querySelector('.n').textContent=R.o.length?R.o.length.toLocaleString():'none';
const sub=k==='rhymes'&&R.o.length?`<p class="small" style="margin:0 0 6px">${breakdown(R.o)}</p>`:'';
const empty=!S.length&&!['rhymes','alike','cons','match'].includes(k)?'Loading meanings… this fills in by itself.':k==='desc'?'No describing words for this one. Try a common noun such as street or night.':k==='rhymes'?'Nothing matches. Loosen a filter or turn on more languages.':'Nothing here for this word.';
d.querySelector('.body').innerHTML=R.o.length?sub+`<div class="tiles">${R.o.slice(0,R.shown).map((a,i)=>tile(k,R,a,i)).join('')}</div>`+(R.o.length>R.shown?`<button class="mb" data-a="more">Show more</button>`:''):`<p class="small">${empty}</p>`};
const CODE={en:'EN',es:'ES',fr:'FR',pt:'PT',it:'IT',de:'DE',ht:'HT',jm:'JM',hi:'HI'};
const short=r=>{const s=S[r.s[0]];if(!s)return r.lem?'form of '+r.lem:'';if(r.l!=='en'){const t=trans(r);if(t)return t}else{const y=s[4].filter(x=>x.toLowerCase()!==r.w).slice(0,2).join(', ');if(y)return y}const g=s[1].split(/[;(]/)[0].trim();return g.length>58?g.slice(0,56).replace(/\s\S*$/,'')+'…':g};
const badge=(k,a)=>k==='rhymes'?(a.p>=97?'<b class="pf">Perfect</b>':`<b>${Math.round(a.p)}%</b>`):a.why?`<b>${esc(a.why)}</b>`:'';
const tile=(k,R,a,i)=>{const r=a.r;return`<div class="tile" data-i="${i}" style="--d:${Math.max(0,Math.min(i-(R.from||0),18))};--lc:var(--${r.l})"><button class="tw" data-a="open" aria-label="${esc(r.d)}, ${LN[r.l]}. Show details"><span class="tt${r.d.length>12?' xl':r.d.length>8?' l':''}" lang="${r.l}">${esc(r.d)}</span>${r.n?`<span class="tn" lang="${r.l}">${esc(r.n)}</span>`:''}<span class="tm"><i></i>${CODE[r.l]}${badge(k,a)}</span><span class="td">${esc(short(r))}</span></button><button class="tadd" data-a="add" aria-label="Add ${esc(r.d)} to the verse">+</button></div>`};
let sheet=null;
const openCard=(k,a)=>{const r=a.r;sheet=a;const b=badge(k,a);
$('cw').textContent=r.d+(r.n?' · '+r.n:'');$('cw').lang=r.l;$('cm').innerHTML=tag(r.l).replace('class="tag"','class="tag" style="margin:0"')+`<span class="say">${say(r)}</span>`+(b?`<span class="cb">${b}</span>`:'');
$('cs').innerHTML=r.s.length&&S.length?r.s.map(i=>`<li><em>${PN[S[i][0]]||''}</em>${r.l==='en'?'':' <strong>'+esc(S[i][4].slice(0,3).join(', '))+'</strong> ·'} ${esc(S[i][1])}</li>`).join(''):`<li>${r.lem?'A form of '+esc(r.lem)+'.':'No definition for this word yet.'}</li>`;
$('chear').hidden=!self.speechSynthesis;$('card').showModal()};
const uniq=o=>{const z=new Set;return o.filter(a=>!z.has(a.r.d.toLowerCase())&&z.add(a.r.d.toLowerCase()))};
const top=()=>{if(!cur||cur.pat||!cfg.secs.rhymes)return[];const o=list('rhymes').o.filter(a=>a.r.z>2.5&&a.r.d.length>2&&!FN.has(a.r.w)),g=o.filter(a=>a.p>=90);return g.length>=10?g.concat(o.filter(a=>a.p<90)):o};
const quick=()=>{const q=$('quick');if(!cfg.quick||!cur||cur.pat){q.hidden=true;return}const g=uniq(top()).slice(0,14);q.hidden=!g.length;q.innerHTML=g.length?`<span class="small">Rhymes for <strong>${esc(cur.d)}</strong></span>`+g.map((a,i)=>`<button data-w="${esc(a.r.d)}" style="--d:${i}" title="${LN[a.r.l]}">${esc(a.r.d)}</button>`).join(''):''};
// rhyme map: closest rhymes orbit the word, sized by how common they are, coloured by language
const MC=document.createElement('canvas').getContext('2d');
const map=()=>{const s=$('map');const w=s.clientWidth||500,n=Math.max(6,Math.min(14,Math.floor(w/52))),g=cfg.map?uniq(top()).slice(0,n):[];if(!g.length){s.setAttribute('hidden','');return}s.removeAttribute('hidden');
const h=w<520?340:310,cx=w/2,cy=h/2,PH=32,fs=w<520?16:17;MC.font=`600 ${fs}px 'Cormorant Garamond',Georgia,serif`;
const R=g.map((a,i)=>{const t=i/g.length*Math.PI*2-Math.PI/2,f=i%2?.72:1,wd=MC.measureText(a.r.d).width+38;return{a,wd,x:cx+Math.cos(t)*(w/2-wd/2-6)*f,y:cy+Math.sin(t)*(h/2-PH/2-4)*f}});
const C={x:cx,y:cy,r:44};
for(let it=0;it<200;it++){let moved=0;for(let i=0;i<R.length;i++){const p=R[i];
for(let j=i+1;j<R.length;j++){const q=R[j],ox=(p.wd+q.wd)/2+8-Math.abs(p.x-q.x),oy=PH+8-Math.abs(p.y-q.y);if(ox>0&&oy>0){moved=1;if(ox<oy*1.6){const d=(p.x<q.x?-1:1)*ox/2;p.x+=d;q.x-=d}else{const d=(p.y<q.y?-1:1)*oy/2;p.y+=d;q.y-=d}}}
const dx=p.x-C.x,dy=p.y-C.y,nx=Math.max(Math.abs(dx)-p.wd/2,0),ny=Math.max(Math.abs(dy)-PH/2,0),dd=Math.hypot(nx,ny);if(dd<C.r+10){moved=1;const L=Math.hypot(dx,dy)||1;p.x+=dx/L*6;p.y+=dy/L*6}
p.x=Math.min(w-p.wd/2-3,Math.max(p.wd/2+3,p.x));p.y=Math.min(h-PH/2-3,Math.max(PH/2+3,p.y))}if(!moved)break}
s.setAttribute('viewBox',`0 0 ${w} ${h}`);
s.innerHTML=R.map(p=>`<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" style="opacity:0"/>`).join('')+
R.map((p,i)=>`<g class="n" data-i="${i}" tabindex="0" role="button" aria-label="Add ${esc(p.a.r.d)}" style="transform:translate(${cx}px,${cy}px);opacity:0;transition-delay:${i*35}ms;--lc:var(--${p.a.r.l})"><rect x="${-p.wd/2}" y="${-PH/2}" width="${p.wd}" height="${PH}" rx="${PH/2}"/><circle cx="${-p.wd/2+15}" r="4.5"/><text x="${9}" style="font-size:${fs}px">${esc(p.a.r.d)}</text></g>`).join('')+
`<g transform="translate(${cx},${cy})"><g class="core"><circle r="${C.r}"/><text>${esc(cur.d.length>9?cur.d.slice(0,8)+'…':cur.d)}</text></g></g>`;
s._g=R.map(p=>p.a);const ns=[...s.querySelectorAll('g.n')],lk=[...s.querySelectorAll('line')];requestAnimationFrame(()=>requestAnimationFrame(()=>{ns.forEach((e,i)=>{e.style.transform=`translate(${R[i].x}px,${R[i].y}px)`;e.style.opacity=1});lk.forEach(l=>l.style.opacity=.55)}))};
$('map').onclick=e=>{const n=e.target.closest('g.n');if(n)insert($('map')._g[+n.dataset.i].r.d)};
$('map').onkeydown=e=>{const n=e.target.closest('g.n');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();insert($('map')._g[+n.dataset.i].r.d)}};
new ResizeObserver(()=>{if(!$('map').hasAttribute('hidden')&&cur)map()}).observe($('find'));
const setCur=r=>{cur=r;const hw=$('hw');hw.textContent=r.d||r.w;hw.classList.remove('pop');void hw.offsetWidth;hw.classList.add('pop');
$('hd').innerHTML=r.pat?esc(r.note):tag(r.l).replace('class="tag"','class="tag" style="margin:0"')+`<span class="say">${say(r)}</span><br>`+(r.guess?`Not in the dictionary, so the sound is guessed from “${esc(r.guess)}”.`:r.w.includes(' ')&&!r.s.length?'Matched on how the phrase ends.':defn(r));run()};
const look=(w,l)=>{w=w.trim().toLowerCase().replace(/’/g,"'");if(!w||!ready)return;$('q').value=w;$('alt').innerHTML='';
if(w[0]==='='){const t=w.slice(1).trim(),e=find(t,'en');const a=[],d=new Set;if(e)for(const s of e.s)for(const r of BYS.get(s)||[])if(r.l!=='en'&&!r.lem&&!d.has(r)){d.add(r);a.push(r)}return setCur({w:t,d:t,l:'en',c:'',st:0,s:[],pat:a,note:'Translations from English'})}
if(w.startsWith('//')){const k=[...bare(w.slice(2))].sort().join('');return setCur({w:w.slice(2),d:w.slice(2),l:'en',c:'',st:0,s:[],pat:W.filter(r=>r.w.length===w.length-2&&r.w!==w.slice(2)&&[...bare(r.w)].sort().join('')===k),note:'Anagrams'})}
if(/[?*]/.test(w)){const x=new RegExp('^'+bare(w).replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*+/g,'.*').replace(/\?/g,'.')+'$');return setCur({w,d:w,l:'en',c:'',st:0,s:[],pat:W.filter(r=>x.test(bare(r.w))),note:'Words that fit the pattern'})}
w=w.replace(/[^\p{L}\p{M}' ]/gu,'').replace(/\s+/g,' ').trim();if(!w)return;const a=rowsFor(w).length?rowsFor(w):rowsFor(w.replace(/'/g,'')),r=a.find(x=>x.l===l)||[...a].sort((p,q)=>q.z-p.z)[0]||guess(w,l);
if(!r){cur=null;$('hw').textContent=w;$('hd').textContent='No match for that spelling. Try another word.';$('results').innerHTML='';$('quick').hidden=true;$('map').setAttribute('hidden','');return}
if(a.length>1)$('alt').innerHTML='<span class="small">Also in</span>'+a.map((x,i)=>`<button data-k="${i}" aria-pressed="${x===r}">${LN[x.l]}${x.w!==w?' '+esc(x.d):''}</button>`).join('');
$('alt').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k==null)return;for(const b of $('alt').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.k===k);setCur(a[k])};setCur(r)};
$('form').onsubmit=e=>{e.preventDefault();look($('q').value)};
$('langs').onclick=e=>{const l=e.target.closest('button')?.dataset.l;if(!l)return;on.has(l)?on.delete(l):on.add(l);if(!on.size)on=new Set(['en']);cfg.langs=[...on];keep();syncLangs();need();if(cur?.pat)look($('q').value);else run()};
const syncLangs=()=>{for(const b of $('langs').children)b.setAttribute('aria-pressed',on.has(b.dataset.l));for(const c of $('plangs').querySelectorAll('input'))c.checked=on.has(c.value)};
$('refine').onclick=()=>{const h=!$('filters').hidden;$('filters').hidden=h;$('refine').setAttribute('aria-expanded',!h)};
for(const i of['close','syl','pos','sort'])$(i).onchange=run;
$('results').addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('details.sec'))return;if(d.dataset.k!=='match'){cfg.open[d.dataset.k]=d.open?1:0;keep()}if(d.open&&!d.querySelector('.list,p'))fill(d)},true);
$('results').onclick=e=>{const d=e.target.closest('details.sec');if(!d)return;const k=d.dataset.k,R=RES[k];if(!R)return;
const btn=e.target.closest('button');if(!btn)return;
if(btn.dataset.a==='more'){R.from=R.shown;R.shown+=cfg.per*2;fill(d);return}
const t=btn.closest('.tile');if(!t)return;const a=R.o[+t.dataset.i];
if(btn.dataset.a==='add'){insert(a.r.d);btn.classList.add('ok');btn.textContent='✓';setTimeout(()=>{btn.classList.remove('ok');btn.textContent='+'},1200)}
else openCard(k,a)};
const hear=r=>{const u=new SpeechSynthesisUtterance(r.w),vv=speechSynthesis.getVoices();let v=vv.find(v=>v.lang.replace('_','-').startsWith(r.l));if(!v&&r.l==='ht')v=vv.find(v=>v.lang.startsWith('fr'));if(!v&&r.l==='jm')v=vv.find(v=>/^en-(JM|GB)/.test(v.lang.replace('_','-')))||vv.find(v=>v.lang.startsWith('en'));u.lang=v?.lang||VOICE[r.l];u.voice=v||null;speechSynthesis.cancel();speechSynthesis.speak(u)};
$('cadd').onclick=()=>{insert(sheet.r.d);$('card').close()};
$('clook').onclick=()=>{$('card').close();look(sheet.r.w,sheet.r.l);$('find').scrollIntoView({block:'start',behavior:'smooth'})};
$('chear').onclick=()=>hear(sheet.r);
$('quick').onclick=e=>{const w=e.target.dataset.w;if(w)insert(w)};

// ---- pad
const T=$('text'),KEY='polyrhyme.v1',SAMPLE={id:'sample',title:'Sample verse',text:"They never paid attention, now they follow my direction\nCruzando la ciudad con el ritmo y la intención\nEvery word I mention is a brand new invention\nC'est la même chanson, la même passion\n\nMoney on my mind but the soul is the treasure\nMeu coração keeps time, steady as the weather\nIch hab' kein Schmerz, nur Feuer in der Nacht\nLanmou nan kè m, mwen chante jis maten",t:0};
let docs=[],cid=null,rmv=[],store=null,timer,ht,live=-1,LAST=null;
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){docs=d.docs||[];cid=d.cid;rmv=d.rmv||[]}}catch{}
if(!docs.length)docs=[{...SAMPLE}];
const doc=()=>docs.find(d=>d.id===cid)||docs[0];
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify({docs,cid,rmv}));return true}catch{return false}};
const menu=()=>{$('pick').innerHTML=docs.map(d=>`<option value="${esc(d.id)}"${d===doc()?' selected':''}>${esc(d.title||'Untitled')}</option>`).join('')};
const show=()=>{const d=doc();cid=d.id;$('title').value=d.title;T.value=d.text;menu();paint()};
const size=()=>{T.style.height='auto';T.style.height=Math.max(260,T.scrollHeight)+'px'};
let busy=false,again=false;
const push=async()=>{if(!store)return;if(busy){again=true;return}busy=true;try{for(const id of[...rmv]){await store.doc(id).delete();rmv=rmv.filter(x=>x!==id)}for(const d of docs.filter(d=>d.dirty)){const t=d.t;await store.doc(d.id).set({title:d.title,text:d.text,t});if(d.t===t)delete d.dirty}local();$('status').textContent='Saved to your account.'}catch{$('status').textContent='Saved on this device. Your account could not be reached.'}busy=false;if(again){again=false;push()}};
const touch=()=>{markDay();let d=doc();if(d.id==='sample'){d.id=cid='r'+Date.now().toString(36);if(d.title==='Sample verse')d.title='My verse',$('title').value=d.title;menu()}d.t=Date.now();d.dirty=1;d.text=T.value;d.title=$('title').value;clearTimeout(timer);const ok=local();timer=setTimeout(()=>{menu();if(store)push();else $('status').textContent=ok?'Saved on this device.':'Not saved: this browser blocks storage. Copy your verse before leaving.'},900)};
const lineLang=ws=>{let b='en',m=-1;for(const l of LS){let n=l==='en'?.1:0;for(const w of ws){const r=find(w,l);if(r)n+=.4+r.z/7}if(n>m)m=n,b=l}return b};
const WR=/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu;
const rowOf=(w,l)=>{w=w.toLowerCase().replace(/’/g,"'");return find(w,l)||find(w,'en')||rowsFor(w)[0]||find(w.replace(/'/g,''),l)||(/in'?$/.test(w)&&find(w.replace(/'$/,'')+'g','en'))||(w.includes("'")&&!/^'|'$/.test(w)?rowOf(w.slice(w.indexOf("'")+1).length>2?w.split("'")[1]:w.split("'")[0],l):GM.has(l+w)?GM.get(l+w):(GM.set(l+w,guess(w,l)),GM.get(l+w)))};
const paint=()=>{size();const lines=T.value.split('\n'),gs=[],toks=[];
const cnt=lines.map((L,li)=>{if(!ready)return'';const ms=[...L.matchAll(WR)],l=lineLang(ms.map(m=>m[0].toLowerCase()));let n=0;ms.forEach((m,i)=>{const r=rowOf(m[0],l);n+=r?r.x.n:1;if(r&&(i===ms.length-1||!FN.has(m[0].toLowerCase())))toks.push({li,a:m.index,b:m.index+m[0].length,r,w:m[0].toLowerCase(),end:i===ms.length-1})});return n||''});
if(cfg.marks)for(const t of toks){let best=null,bs=86;for(const g of gs){if(t.li-g.last>4)continue;for(const u of g.t.slice(-5)){if(u.w===t.w)continue;const s=Math.max(score(u.r.x,t.r.x,u.r.l,t.r.l),score(t.r.x,u.r.x,t.r.l,u.r.l))-(t.end&&u.end?0:3);if(s>bs)bs=s,best=g}}if(best){best.t.push(t);best.last=t.li}else gs.push({t:[t],last:t.li})}
let k=0;const by=lines.map(()=>[]);for(const g of gs)if(g.t.length>1){for(const t of g.t)by[t.li].push([t.a,t.b,k%8]);k++}LAST={lines,by,cnt,groups:k};stats();
$('mirror').innerHTML=lines.map((L,i)=>{let o='',p=0;for(const[a,b,c]of by[i].sort((x,y)=>x[0]-y[0])){o+=esc(L.slice(p,a))+`<mark style="--c:var(--h${c})">${esc(L.slice(a,b))}</mark>`;p=b}return`<div data-n="${cnt[i]}"${i===live?' class="live"':''}>${o+esc(L.slice(p))||'&#8203;'}</div>`}).join('')};
const later=()=>{clearTimeout(ht);ht=setTimeout(paint,90)};
const wordAt=p=>{const s=T.value.lastIndexOf('\n',p-1)+1,e=(T.value+'\n').indexOf('\n',p),L=T.value.slice(s,e),ms=[...L.matchAll(WR)],m=ms.find(m=>s+m.index<=p&&p<=s+m.index+m[0].length);return m&&[m[0],rowOf(m[0],lineLang(ms.map(x=>x[0].toLowerCase())))]};
T.oninput=e=>{size();touch();later();if(e.inputType==='insertLineBreak'&&cfg.follow){const p=T.selectionStart-1,L=T.value.slice(T.value.lastIndexOf('\n',p-1)+1,p),m=[...L.matchAll(WR)].pop();if(m){const w=wordAt(p-(L.length-m.index-m[0].length));if(w)look(w[1]?.w||w[0],w[1]?.l)}}};
T.onclick=()=>{if(!cfg.follow||T.selectionStart!==T.selectionEnd)return;const w=wordAt(T.selectionStart);if(w&&w[0].length>1)look(w[1]&&!w[1].guess?w[1].w:w[0],w[1]?.l)};
const insert=w=>{let p=T.selectionStart;if(p===T.selectionEnd&&/[\p{L}\p{M}]/u.test(T.value[p-1]||'')){while(/[\p{L}\p{M}'’]/u.test(T.value[p]||''))p++;T.setSelectionRange(p,p)}const b=T.value[p-1],a=T.value[T.selectionEnd],s=(b&&!/\s/.test(b)?' ':'')+w+(a&&!/[\s,.!?]/.test(a)?' ':'');T.focus({preventScroll:true});if(!document.execCommand('insertText',false,s)){T.setRangeText(s,p,T.selectionEnd,'end');touch();later()}const ln=T.value.slice(0,T.selectionStart).split('\n').length;toast(`Added “${w}” to line ${ln}`)};
$('title').oninput=touch;
$('pick').onchange=e=>{cid=e.target.value;local();show()};
$('new').onclick=()=>{const d={id:'r'+Date.now().toString(36),title:'',text:'',t:Date.now(),dirty:1};docs.unshift(d);cid=d.id;local();show();T.focus()};
let arm;$('del').onclick=()=>{if(!arm){$('del').textContent='Delete for good?';arm=setTimeout(()=>{arm=0;$('del').textContent='Delete'},4000);return}clearTimeout(arm);arm=0;$('del').textContent='Delete';const d=doc();docs=docs.filter(x=>x!==d);if(d.id!=='sample')rmv.push(d.id);if(!docs.length)docs=[{id:'r'+Date.now().toString(36),title:'',text:'',t:Date.now()}];cid=docs[0].id;local();show();push()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(T.value);toast('Copied')}catch{T.select();toast('Selected. Press copy on your keyboard.')}};
new ResizeObserver(size).observe($('mirror'));
// saving files: the Claude download capability inside Claude, a normal browser download everywhere else
let dlc=null;
const fileOut=async(name,data,type='text/plain')=>{try{if(dlc){await dlc.save({filename:name,data});return true}const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return true}catch{toast('The download was blocked or cancelled');return false}};
const fname=s=>(s.replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'verse');
const HX=['#d6b06b','#3fae86','#5b86d6','#c95a6e','#9a73d1','#3aa9b3','#cf8a45','#8fae4a'];
const lib=()=>self.jspdf?Promise.resolve(self.jspdf):new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';sc.onload=()=>ok(self.jspdf);sc.onerror=no;document.head.appendChild(sc)});
const tint=(h,a)=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255].map(c=>Math.round(255-(255-c)*a))};
const pdf=async()=>{$('save').querySelector('b').textContent='Making…';try{const{jsPDF}=await lib();paint();const D=new jsPDF({unit:'pt',format:'letter'}),PW=612,PH=792,M=64,title=$('title').value||'Untitled verse';
const head=()=>{D.setFillColor(13,12,10);D.rect(0,0,PW,8,'F');D.setFillColor(214,176,107);D.rect(0,8,PW,2,'F')};
const foot=n=>{D.setFont('helvetica','normal');D.setFontSize(8);D.setTextColor(140,130,115);D.text('Written with '+CFG.name,M,PH-32);D.text(String(n),PW-M,PH-32,{align:'right'})};
head();D.setFont('times','bolditalic');D.setFontSize(34);D.setTextColor(28,24,19);const tl=D.splitTextToSize(title,PW-2*M);D.text(tl,M,M+30);let y=M+30+tl.length*36;
D.setFont('helvetica','normal');D.setFontSize(9);D.setTextColor(140,130,115);const nl=LAST.lines.filter(l=>l.trim()).length;D.text(new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})+'  ·  '+nl+' lines',M,y);y+=10;D.setDrawColor(214,176,107);D.setLineWidth(.8);D.line(M,y,M+60,y);y+=34;
const FS=13,LH=24,X0=M+30,XM=PW-M;let pg=1;
const nl2=()=>{y+=LH;if(y>PH-70){foot(pg);D.addPage();pg++;head();y=M+20}};
LAST.lines.forEach((L,li)=>{if(!L.trim()){y+=LH*.6;return}D.setFont('helvetica','bold');D.setFontSize(8);D.setTextColor(170,160,140);D.text(String(LAST.cnt[li]||''),X0-12,y,{align:'right'});
const sp=LAST.by[li].sort((a,b)=>a[0]-b[0]),toks=[];let p=0;for(const[a,b,c]of sp){if(a>p)toks.push(...L.slice(p,a).split(/(\s+)/).filter(Boolean).map(t=>[t,-1]));toks.push([L.slice(a,b),c]);p=b}toks.push(...L.slice(p).split(/(\s+)/).filter(Boolean).map(t=>[t,-1]));
D.setFont('times','normal');D.setFontSize(FS);let x=X0;for(const[t,c]of toks){const w=D.getTextWidth(t);if(x+w>XM&&!/^\s+$/.test(t)&&x>X0){nl2();x=X0+14}if(/^\s+$/.test(t)&&x===X0+14)continue;if(c>=0){D.setFillColor(...tint(HX[c],.32));D.roundedRect(x-1.5,y-FS+2,w+3,FS+3,2.5,2.5,'F');D.setDrawColor(...tint(HX[c],1));D.setLineWidth(1.2);D.line(x-1,y+4,x+w+1,y+4)}D.setTextColor(28,24,19);D.text(t,x,y);x+=w}nl2()});
foot(pg);const blob=D.output('blob'),name=fname(title)+'.pdf';
if(dlc){try{await dlc.save({filename:name,data:blob})}catch{await dlc.save({filename:name,data:new Uint8Array(await blob.arrayBuffer())})}}else D.save(name);toast('PDF saved')}catch(e){console.error(e);toast('Could not make the PDF here')}$('save').querySelector('b').textContent='PDF'};
$('save').onclick=pdf;
$('export').onclick=()=>fileOut('polyrhyme-backup-'+new Date().toLocaleDateString('en-CA')+'.json',JSON.stringify({app:'polyrhyme',v:1,saved:Date.now(),docs:docs.map(({id,title,text,t})=>({id,title,text,t}))},null,1),'application/json').then(ok=>ok&&toast('Backup saved'));
$('txt').onclick=()=>fileOut('polyrhyme-verses.txt',docs.map(d=>(d.title||'Untitled')+'\n'+'-'.repeat(20)+'\n'+d.text).join('\n\n\n'));
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='polyrhyme'||!Array.isArray(j.docs))throw 0;let n=0;for(const v of j.docs){if(typeof v.text!=='string')continue;const m=docs.find(d=>d.id===v.id);if(!m){docs.push({id:String(v.id||'r'+Math.random().toString(36).slice(2)),title:String(v.title||''),text:v.text,t:+v.t||Date.now(),dirty:1});n++}else if((+v.t||0)>m.t){Object.assign(m,{title:String(v.title||''),text:v.text,t:+v.t,dirty:1});n++}}docs=docs.filter(d=>d.id!=='sample'||docs.length===1);local();show();push();toast(n?`Restored ${n} verse${n>1?'s':''}`:'Everything was already here')}catch{toast('That file is not a Polyrhyme backup')}};
(async()=>{try{const c=self.claude;if(!c?.use)return;c.use('downloads').then(d=>{if(d)dlc=d}).catch(()=>{});
const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const col=db.collection('data/users/'+id),sn=await col.get();const there=new Map(sn.docs.map(s=>[s.id,s.data()])),d0=doc().id,v0=T.value;
for(const[i,v]of there){if(rmv.includes(i))continue;const m=docs.find(d=>d.id===i);if(!m)docs.push({id:i,title:String(v.title||''),text:String(v.text||''),t:+v.t||0});else if((+v.t||0)>m.t)Object.assign(m,{title:String(v.title||''),text:String(v.text||''),t:+v.t}),delete m.dirty}
if(!sn.metadata?.fromCache)docs=docs.filter(d=>d.dirty||d.id==='sample'||there.has(d.id));
if(docs.length>1)docs=docs.filter(d=>d.id!=='sample'||d.id===d0&&document.activeElement===T);if(!docs.length)docs=[{...SAMPLE}];docs.sort((a,b)=>b.t-a.t);store=col;
if(doc().id!==d0||doc().text!==v0)show();else menu();local();if(rmv.length||docs.some(d=>d.dirty))push()}catch{}})();

// ---- dashboard stats: animated numbers and a syllable bar per line
const prevN={};
const count=(id,v,dec=0)=>{const e=document.getElementById(id);if(!e)return;const from=prevN[id]??0;prevN[id]=v;if(!cfg.motion||from===v){e.textContent=v.toFixed(dec);return}const t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/600),q=1-(1-p)**3;e.textContent=(from+(v-from)*q).toFixed(dec);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const ICON={lines:'<path d="M4 6h16M4 12h16M4 18h10"/>',syl:'<path d="M4 18V9M9 18V5M14 18v-7M19 18V8"/>',sets:'<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>',words:'<path d="M4 7h7M4 12h11M4 17h6M17 14l3 3-3 3"/>',rhy:'<path d="M12 3v12a3 3 0 1 1-2-2.8M12 3l6 2"/>'};
$('stats').innerHTML=[['lines','Lines'],['syl','Avg syllables'],['sets','Rhyme sets'],['words','Words'],['rhy','Rhymes found']].map(([k,n])=>`<div class="stat" data-k="${k}"><div class="sh"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${ICON[k]}</svg>${n}</div><div class="sv"><span id="pr-s_${k}">0</span><small id="pr-x_${k}"></small></div>${k==='syl'?'<div class="spark" id="pr-spark"></div>':''}</div>`).join('');
let stt;const stats=()=>{clearTimeout(stt);stt=setTimeout(()=>{if(!LAST)return;const ls=LAST.lines.map((l,i)=>[l,+LAST.cnt[i]||0]).filter(x=>x[0].trim()),n=ls.length,sy=ls.map(x=>x[1]),avg=n?sy.reduce((a,b)=>a+b,0)/n:0,wd=LAST.lines.join(' ').match(WR)?.length||0;
count('pr-s_lines',n);count('pr-s_syl',avg,1);count('pr-s_sets',LAST.groups);count('pr-s_words',wd);
const sd=n?Math.sqrt(sy.reduce((a,b)=>a+(b-avg)**2,0)/n):0;$('x_syl').textContent=n?(sd<1.5?' steady':sd<3?' close':' uneven'):'';
const mx=Math.max(1,...sy);$('spark').innerHTML=sy.slice(-24).map(v=>`<i style="height:${Math.max(8,v/mx*100)}%" class="${Math.abs(v-avg)>3?'off':''}" title="${v} syllables"></i>`).join('');
if(cur&&!cur.pat&&RES.rhymes){const o=RES.rhymes.o;count('pr-s_rhy',o.length);$('x_rhy').textContent=' '+o.filter(a=>a.p>=97).length+' perfect'}else if(cur?.pat){count('pr-s_rhy',RES.match?.o.length||0);$('x_rhy').textContent=''}},120)};
$('mode').onclick=()=>{setc('mode',cfg.mode==='light'?'dark':'light');if(iv)viz()};
// ---- studio
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',STOP='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
let grid=null,mute={},ac,master,an,iv,raf,st=0,nt=0,bars=0,noise,fsOn=false,flow=false,drops=0;
const loadPreset=(i,keepGrid)=>{const p=PRESETS[i];cfg.beat=i;grid=keepGrid&&cfg.grid?cfg.grid:Object.fromEntries(INS.map(([k])=>[k,[...p[k]].map(c=>c==='x')]));if(!keepGrid){cfg.grid=null;cfg.key=null}$('bpm').value=p.bpm;$('sw').value=Math.round(p.sw*100);$('key').value=cfg.key??p.key;knobs();drawSeq();keep()};
$('pat').innerHTML=PRESETS.map((p,i)=>`<option value="${i}">${p.n}${p.pro&&gated()?' · Pro':''}</option>`).join('');
const drawSeq=()=>{$('seq').classList.toggle('locked',gated());$('seq').innerHTML=INS.map(([k,n])=>`<button class="lab${mute[k]?' off':''}" data-m="${k}" title="Mute or unmute">${n}</button>`+grid[k].map((on,i)=>`<button class="st${on?' on':''}" data-k="${k}" data-i="${i}" aria-label="${n} step ${i+1}" aria-pressed="${on}"></button>`).join('')).join('')};
const knobs=()=>{$('bpmv').textContent=$('bpm').value+' bpm';$('swv').textContent=$('sw').value+'%'};
$('bpm').oninput=$('sw').oninput=knobs;
$('vol').value=cfg.vol;$('vol').oninput=()=>{cfg.vol=+$('vol').value;if(master)master.gain.value=cfg.vol/100*.9;keep()};
$('pat').onchange=()=>{const i=+$('pat').value;if(PRESETS[i].pro&&gated()){$('pat').value=cfg.beat;openPro();return}loadPreset(i)};
$('key').onchange=()=>{if(gated()){$('key').value=cfg.key??PRESETS[cfg.beat].key;openPro();return}cfg.key=+$('key').value;keep()};
$('seq').onclick=e=>{const b=e.target;if(b.dataset.m){mute[b.dataset.m]=!mute[b.dataset.m];b.classList.toggle('off');return}if(b.dataset.k==null)return;if(gated()){openPro();return}const v=grid[b.dataset.k][b.dataset.i]=!grid[b.dataset.k][b.dataset.i];b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);cfg.grid=grid;keep()};
const env=(t,g,d,to)=>{const n=ac.createGain();n.gain.setValueAtTime(g,t);n.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(to||master);return n};
const nz=(t,f,type,g,d,q)=>{const b=ac.createBufferSource(),fl=ac.createBiquadFilter();b.buffer=noise;fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;b.connect(fl);fl.connect(env(t,g,d));b.start(t);b.stop(t+d+.05)};
const hit=(k,t)=>{if(k==='k'){const o=ac.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);o.connect(env(t,1,.35));o.start(t);o.stop(t+.36);setTimeout(()=>{ROOT.classList.add('kick');setTimeout(()=>ROOT.classList.remove('kick'),110)},Math.max(0,(t-ac.currentTime)*1e3))}
else if(k==='s'){nz(t,1500,'highpass',.5,.18);const o=ac.createOscillator();o.type='triangle';o.frequency.setValueAtTime(220,t);o.connect(env(t,.3,.09));o.start(t);o.stop(t+.1)}
else if(k==='c'){for(const d of[0,.012,.024])nz(t+d,1200,'bandpass',.5,.12,1.2)}
else if(k==='h')nz(t,8000,'highpass',.16,.045);
else if(k==='o')nz(t,7000,'highpass',.14,.32);
else if(k==='b'){const f=55*2**(((cfg.key??PRESETS[cfg.beat].key)+3)%12/12),o=ac.createOscillator(),sh=ac.createWaveShaper(),c=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;c[i]=Math.tanh(2.2*x)}sh.curve=c;o.frequency.setValueAtTime(f*1.5,t);o.frequency.exponentialRampToValueAtTime(f,t+.06);const g=env(t,.75,.75);o.connect(sh);sh.connect(g);o.start(t);o.stop(t+.8)}};
const words=()=>top().slice(0,120).map(a=>a.r).filter(r=>r.z>2.8);
const dropW=()=>{const g=words(),r=g[Math.random()*g.length|0];if(!r){$('drop').textContent='Look up a word first';return}drops++;const d=$('drop');d.textContent=r.d;d.lang=r.l;d.classList.remove('in');void d.offsetWidth;d.classList.add('in');$('dropd').innerHTML=tag(r.l).replace('class="tag"','class="tag" style="margin:0 6px 0 0"')+defn(r)};
const flowLine=()=>{const ls=T.value.split('\n');let i=live;for(let n=0;n<ls.length;n++){i=(i+1)%ls.length;if(ls[i].trim())break}live=i;paint();const el=$('mirror').children[i];el?.scrollIntoView({block:'nearest',behavior:'smooth'})};
const tick=()=>{const dur=60/$('bpm').value/4,sw=$('sw').value/100;while(nt<ac.currentTime+.12){const i=st%16,t=nt+(i%2?sw*dur:0);for(const[k]of INS)if(grid[k][i]&&!mute[k])hit(k,t);
const bar=Math.floor(st/16);setTimeout(()=>{if(!iv)return;$('seq').querySelectorAll('.now').forEach(e=>e.classList.remove('now'));$('seq').querySelectorAll(`.st[data-i="${i}"]`).forEach(e=>e.classList.add('now'));$('pos').textContent=`Bar ${bar+1} · beat ${(i>>2)+1}`;
if(fsOn){const ev=+$('every').value,pos=(bar%ev*16+i)/(ev*16);$('ring').style.strokeDashoffset=201*(1-pos);$('ringt').textContent=ev-bar%ev;
if(!i){const rd=+$('round').value;if(rd&&bar>=rd){fsOn=false;$('free').setAttribute('aria-pressed',false);$('drop').textContent='Round complete';$('dropd').textContent=`${drops} words in ${rd} bars. Press Freestyle to go again.`;$('ring').style.strokeDashoffset=0}else if(bar%ev===0)dropW()}}
if(flow&&!i)flowLine()},Math.max(0,(t-ac.currentTime)*1e3));st++;nt+=dur}};
const viz=()=>{const c=$('viz'),x=c.getContext('2d'),w=c.width=c.clientWidth*devicePixelRatio,h=c.height=c.clientHeight*devicePixelRatio,d=new Uint8Array(an.frequencyBinCount);const col=getComputedStyle(ROOT).getPropertyValue('--go').trim()||'#d6b06b';
const f=()=>{if(!iv){x.clearRect(0,0,w,h);return}an.getByteFrequencyData(d);x.clearRect(0,0,w,h);const n=48,bw=w/n;x.fillStyle=col;for(let i=0;i<n;i++){const v=d[Math.floor(i*i/n*.9)+1]/255,bh=Math.max(2,v*h*.92);x.globalAlpha=.35+v*.65;x.fillRect(i*bw+1,(h-bh)/2,bw-2,bh)}raf=requestAnimationFrame(f)};f()};
const beat=go=>{if(go){try{if(!ac){ac=new AudioContext;master=ac.createGain();master.gain.value=cfg.vol/100*.9;an=ac.createAnalyser();an.fftSize=256;master.connect(an);an.connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}ac.resume();st=0;bars=0;nt=ac.currentTime+.06;iv=setInterval(tick,25);viz()}catch{toast('Sound is not available here')}}
else{clearInterval(iv);iv=0;cancelAnimationFrame(raf);$('seq').querySelectorAll('.now').forEach(e=>e.classList.remove('now'));if(live>=0){live=-1;paint()}}
$('play').innerHTML=iv?STOP:PLAY;$('play').setAttribute('aria-label',iv?'Stop beat':'Play beat');ROOT.classList.toggle('playing',!!iv)};
$('play').onclick=()=>beat(!iv);
$('free').onclick=()=>{fsOn=!fsOn;$('free').setAttribute('aria-pressed',fsOn);$('fs').hidden=!fsOn&&!$('drop').textContent;if(fsOn){$('fs').hidden=false;drops=0;dropW();if(iv)beat(false);beat(true)}};
$('follow').onclick=()=>{flow=!flow;$('follow').setAttribute('aria-pressed',flow);if(flow){live=-1;if(!iv)beat(true)}else{live=-1;paint()}};
$('studio').ontoggle=()=>{cfg.studioOpen=$('studio').open?1:0;keep()};
$('play').innerHTML=PLAY;$('pat').value=PRESETS[cfg.beat]?.pro&&gated()?0:cfg.beat;loadPreset(+$('pat').value,true);

// ---- money: ads and Pro
const adsOn=()=>CFG.adClient&&!pro;
const ads=()=>{const show=adsOn();for(const s of ROOT.querySelectorAll('.pr-ad')){const id=CFG.adSlots?.[s.dataset.slot];s.hidden=!(show&&id);if(s.hidden||s.querySelector('ins'))continue;s.insertAdjacentHTML('beforeend',`<ins class="adsbygoogle" data-ad-client="${esc(CFG.adClient)}" data-ad-slot="${esc(id)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`);try{(self.adsbygoogle=self.adsbygoogle||[]).push({})}catch{}}
if(show&&!document.querySelector('script[src*="adsbygoogle.js"]')){const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(CFG.adClient);document.head.appendChild(sc)}};
const openPro=()=>{if(!CFG.proUrl)return;$('buy').href=CFG.proUrl;$('buy').textContent='Get Pro'+(CFG.proPrice?' · '+CFG.proPrice:'');$('prost').textContent=pro?'Pro is unlocked on this device. Thank you!':'';$('prodlg').showModal()};
const planText=()=>{$('plan').textContent=!CFG.proUrl?'':pro?'Pro is unlocked on this device.':'Free plan. Pro removes ads and unlocks more beats and looks.';$('pro').hidden=!CFG.proUrl||pro};
$('pro').onclick=openPro;
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
$('unlock').onclick=async()=>{const c=$('code').value.trim().toUpperCase();if(!c)return;let ok=false;try{ok=(CFG.proCodes||[]).map(x=>String(x).toLowerCase()).includes(await sha(c))}catch{}
if(!ok){$('prost').textContent='That code did not work. Check it and try again.';return}pro=true;try{localStorage.setItem(PK,'1')}catch{}$('prost').textContent='Pro unlocked. Enjoy!';ads();ROOT.querySelectorAll('.pr-ad').forEach(s=>s.hidden=true);planText();apply();drawSeq();$('pat').innerHTML=PRESETS.map((p,i)=>`<option value="${i}">${p.n}</option>`).join('');$('pat').value=cfg.beat;toast('Pro unlocked')};

// ---- customize
const FONTS={serif:"'Cormorant Garamond',Georgia,serif",sans:"Manrope,system-ui,sans-serif",mono:"'Courier New',monospace"},PSZ={serif:27,sans:22,mono:21};
const drawSkins=()=>{$('skins').innerHTML=SKINS.map(([k,n,a,b,p])=>`<button type="button" data-v="${k}" aria-label="${n}" title="${n}" class="${p&&gated()?'lock':''}" style="--a:${a};--b:${b}"></button>`).join('')};drawSkins();
$('plangs').innerHTML=LS.map(l=>`<label><input type="checkbox" value="${l}"> ${LN[l]}</label>`).join('');
$('psecs').innerHTML=Object.entries(SECS).map(([k,v])=>`<label><input type="checkbox" value="${k}"> ${v}</label>`).join('');
const OPTS=['marks','syl','follow','quick','map','studio','motion'];
const apply=()=>{ROOT.dataset.mode=cfg.mode||'dark';if(SKINS.find(s=>s[0]===cfg.skin)?.[4]&&gated())cfg.skin='onyx';drawSkins();if(cfg.skin==='onyx')delete ROOT.dataset.skin;else ROOT.dataset.skin=cfg.skin;
ROOT.style.setProperty('--fs',cfg.fs+'px');ROOT.style.setProperty('--pad',FONTS[cfg.pfont]);ROOT.style.setProperty('--padsize',Math.round(PSZ[cfg.pfont]*cfg.fs/18)+'px');
ROOT.dataset.layout=cfg.layout;if(cfg.syl)delete ROOT.dataset.nosyl;else ROOT.dataset.nosyl='';if(cfg.motion)delete ROOT.dataset.still;else ROOT.dataset.still='';$('studio').hidden=!cfg.studio;
for(const b of $('skins').children)b.setAttribute('aria-pressed',b.dataset.v===cfg.skin);$('skinname').textContent=SKINS.find(s=>s[0]===cfg.skin)?.[1]||'';
for(const[id,key]of[['pfont','pfont'],['lay','layout'],['per','per']])for(const b of $(id).children)b.setAttribute('aria-pressed',String(cfg[key])===b.dataset.v);
$('fsz').value=cfg.fs;for(const o of OPTS)$('o_'+o).checked=!!cfg[o];for(const c of $('psecs').querySelectorAll('input'))c.checked=!!cfg.secs[c.value];syncLangs();planText()};
const setc=(k,v,again)=>{cfg[k]=v;keep();apply();if(again==='run')run();else if(again==='paint')paint();else if(again==='quick')quick();else if(again==='map')map();size()};
$('gear').onclick=()=>$('prefs').showModal();
for(const d of[$('prefs'),$('prodlg'),$('card'),$('ss')])d.onclick=e=>{if(e.target===d)d.close()};
$('skins').onclick=e=>{const v=e.target.dataset.v;if(!v)return;if(SKINS.find(s=>s[0]===v)[4]&&gated()){$('prefs').close();openPro();return}setc('skin',v);if(iv)viz()};
$('pfont').onclick=e=>{const v=e.target.dataset.v;if(v)setc('pfont',v,'paint')};
$('lay').onclick=e=>{const v=e.target.dataset.v;if(v)setc('layout',v,'map')};
$('per').onclick=e=>{const v=e.target.dataset.v;if(v)setc('per',+v,'run')};
$('fsz').oninput=()=>setc('fs',+$('fsz').value,'paint');
for(const o of OPTS)$('o_'+o).onchange=e=>setc(o,e.target.checked?1:0,o==='marks'?'paint':o==='quick'?'quick':o==='map'?'map':0);
$('plangs').onchange=e=>{const l=e.target.value;e.target.checked?on.add(l):on.delete(l);if(!on.size)on=new Set(['en']);cfg.langs=[...on];keep();syncLangs();need();run()};
$('psecs').onchange=e=>{cfg.secs[e.target.value]=e.target.checked?1:0;keep();run()};
$('reset').onclick=()=>{cfg=JSON.parse(JSON.stringify(DEF));on=new Set(LS);keep();apply();loadPreset(0);run();paint()};
apply();ads();$('studio').open=!!cfg.studioOpen;

// ---- word of the day, daily challenge and streak
const DAILY='love night fire heart dream soul light time money rain gold city story pain crown storm queen street shine river flame summer power ocean glory star game truth home hope road smoke ghost wave stone rose king sound wild faith moon peace beat flow vision motion legend echo mirror shadow thunder dance pressure treasure freedom hustle grind family promise silence midnight paradise danger victory corazón amor vida noche fuego sueño cielo alma lumière rêve chanson liberté coração saudade amanhã liebe herz nacht feuer lanmou lavi chante'.split(' ');
const today=()=>new Date().toLocaleDateString('en-CA');
const dayNo=()=>Math.floor((new Date(today()+'T12:00:00')-new Date('2026-01-01T12:00:00'))/864e5);
const DK='polyrhyme.days';let days=[];try{days=JSON.parse(localStorage.getItem(DK))||[]}catch{}
const streak=()=>{const set=new Set(days);let n=0,d=new Date(today()+'T12:00:00');if(!set.has(today()))d.setDate(d.getDate()-1);while(set.has(d.toLocaleDateString('en-CA'))){n++;d.setDate(d.getDate()-1)}return n};
const markDay=()=>{if(days.includes(today()))return;days=[...days.slice(-400),today()];try{localStorage.setItem(DK,JSON.stringify(days))}catch{}drawStreak();toast(`Day ${streak()} of your streak`)};
const drawStreak=()=>{const n=streak();$('streak').textContent=n;$('streakt').textContent=n===1?'day streak':'day streak';$('daily').classList.toggle('hot',n>=3)};
let wod=null;
const drawDaily=()=>{const w0=DAILY[dayNo()%DAILY.length],r0=rowsFor(w0)[0];if(!r0){$('wod').textContent=w0;$('chal').innerHTML=`Write bars that land different rhymes for <strong>${esc(w0)}</strong>.`;return}wod=r0;$('wod').textContent=wod.d;$('wod').lang=wod.l;$('wodm').innerHTML=tag(wod.l).replace('class="tag"','class="tag" style="margin:0"')+(S.length&&wod.s.length?' '+esc(short(wod)):'');
const n=[3,4,5][dayNo()%3],b=[4,8,4][dayNo()%3];$('chal').innerHTML=`Write ${b} bars that land ${n} different rhymes for <strong>${esc(wod.d)}</strong>. Mix in one rhyme from another language.`};
$('wod').onclick=()=>{if(wod){look(wod.w,wod.l);track('word_of_day')}};
$('chalgo').onclick=()=>{if(!wod)return;const d={id:'r'+Date.now().toString(36),title:'Challenge: '+wod.d+' · '+today(),text:'',t:Date.now(),dirty:1};docs.unshift(d);cid=d.id;local();show();look(wod.w,wod.l);T.focus();toast('New page ready. Rhymes for '+wod.d+' are on the right.');track('challenge_start')};
if(CFG.newsletterUrl){$('news').href=CFG.newsletterUrl;$('news').hidden=false}
if(CFG.donateUrl){$('donate').href=CFG.donateUrl;$('donate').hidden=false;$('donate').onclick=()=>track('donate_click')}

// ---- search suggestions while typing
let sugg=[],si=-1,stq;
const showSugg=()=>{const u=$('sugg');if(!sugg.length){u.hidden=true;$('q').setAttribute('aria-expanded','false');return}u.innerHTML=sugg.map((r,i)=>`<li role="option" id="pr-sg${i}" data-i="${i}" aria-selected="${i===si}" style="--lc:var(--${r.l})"><b lang="${r.l}">${esc(r.d)}</b><span class="tm"><i></i>${CODE[r.l]}</span><span class="small">${esc(short(r))}</span></li>`).join('');u.hidden=false;$('q').setAttribute('aria-expanded','true');$('q').setAttribute('aria-activedescendant',si>=0?'pr-sg'+si:'')};
$('q').addEventListener('input',()=>{clearTimeout(stq);stq=setTimeout(()=>{const w=$('q').value.trim().toLowerCase();si=-1;if(w.length<2||/[?*=\/]/.test(w)||!ready){sugg=[];showSugg();return}const b=bare(w),c=[];for(const r of W){if(r.lem&&r.lem!==r.w)continue;if(r.w.startsWith(w)||bare(r.w).startsWith(b)){c.push(r);if(c.length>400)break}}const z=new Set;sugg=c.sort((p,q)=>q.z-p.z+(p.w===w?-9:0)-(q.w===w?-9:0)).filter(r=>!z.has(r.l+r.w)&&z.add(r.l+r.w)).slice(0,8);showSugg()},70)});
$('q').addEventListener('keydown',e=>{if($('sugg').hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();si=(si+(e.key==='ArrowDown'?1:-1)+sugg.length+1)%(sugg.length+1)-0;if(si>=sugg.length)si=-1;showSugg()}else if(e.key==='Enter'&&si>=0){e.preventDefault();const r=sugg[si];sugg=[];showSugg();look(r.w,r.l)}else if(e.key==='Escape'){sugg=[];showSugg()}});
$('sugg').addEventListener('pointerdown',e=>{const li=e.target.closest('li');if(!li)return;e.preventDefault();const r=sugg[+li.dataset.i];sugg=[];showSugg();look(r.w,r.l)});
$('q').addEventListener('blur',()=>setTimeout(()=>{sugg=[];showSugg()},150));
$('form').addEventListener('submit',()=>{sugg=[];showSugg();track('search',{word:$('q').value})});

// ---- undo and redo
$('undo').onclick=()=>{T.focus();document.execCommand('undo');later()};
$('redo').onclick=()=>{T.focus();document.execCommand('redo');later()};

// ---- share the verse as an image
const shareImg=async()=>{paint();if(!LAST||!LAST.lines.some(l=>l.trim())){toast('Write a few lines first');return}$('share').querySelector('b').textContent='Making…';
try{await document.fonts?.load("italic 600 60px 'Cormorant Garamond'");await document.fonts?.load("500 40px 'Cormorant Garamond'")}catch{}
const W2=1080,H2=1350,c=document.createElement('canvas');c.width=W2;c.height=H2;const x=c.getContext('2d'),cs=getComputedStyle(ROOT),v=n=>cs.getPropertyValue(n).trim();
const bg=v('--bg')||'#0d0c0a',ink=v('--ink')||'#f3ede1',go=v('--go')||'#d6b06b',dim=v('--dim')||'#a39a88';
x.fillStyle=bg;x.fillRect(0,0,W2,H2);const gl=x.createRadialGradient(200,180,0,200,180,900);gl.addColorStop(0,go+'38');gl.addColorStop(1,'transparent');x.fillStyle=gl;x.fillRect(0,0,W2,H2);
x.fillStyle=go;x.fillRect(80,96,80,4);const title=$('title').value||'Untitled verse';x.fillStyle=ink;x.font="italic 600 76px 'Cormorant Garamond',Georgia,serif";x.fillText(title.length>26?title.slice(0,25)+'…':title,80,200);
const lines=LAST.lines.map((L,i)=>[L,LAST.by[i]]).filter(l=>l[0].trim());let fs=46;const fit=()=>{x.font=`500 ${fs}px 'Cormorant Garamond',Georgia,serif`;let n=0;for(const[L]of lines)n+=Math.max(1,Math.ceil(x.measureText(L).width/(W2-200)));return n*fs*1.5};while(fit()>H2-420&&fs>24)fs-=2;
let y=300;const HX2=[...Array(8)].map((_,i)=>v('--h'+i));
for(const[L,sp]of lines){if(y>H2-170)break;const toks=[];let p=0;for(const[a,b,c2]of[...sp].sort((m,n)=>m[0]-n[0])){if(a>p)toks.push(...L.slice(p,a).split(/(\s+)/).filter(Boolean).map(t=>[t,-1]));toks.push([L.slice(a,b),c2]);p=b}toks.push(...L.slice(p).split(/(\s+)/).filter(Boolean).map(t=>[t,-1]));
let xx=100;for(const[t,c2]of toks){const w=x.measureText(t).width;if(xx+w>W2-100&&t.trim()){y+=fs*1.5;xx=124}if(!t.trim()&&xx===124)continue;if(c2>=0){x.fillStyle=HX2[c2]+'55';x.beginPath();x.roundRect?.(xx-4,y-fs*.82,w+8,fs*1.05,8);x.fill();x.fillStyle=HX2[c2];x.fillRect(xx-2,y+fs*.2,w+4,3)}x.fillStyle=ink;x.fillText(t,xx,y);xx+=w}y+=fs*1.5}
x.fillStyle=go;x.font="italic 600 40px 'Cormorant Garamond',Georgia,serif";x.fillText(CFG.name,80,H2-80);x.fillStyle=dim;x.font='600 24px Manrope,system-ui,sans-serif';x.textAlign='right';x.fillText(CFG.site||location.host.replace(/^www\./,''),W2-80,H2-86);
const blob=await new Promise(r=>c.toBlob(r,'image/png')),name=fname(title)+'.png';
try{const f=new File([blob],name,{type:'image/png'});if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],title})}else await saveBlob(name,blob)}catch(e){if(e?.name!=='AbortError')await saveBlob(name,blob)}
track('share_image');$('share').querySelector('b').textContent='Image'};
const saveBlob=async(name,blob)=>{if(dlc){try{await dlc.save({filename:name,data:blob})}catch{await dlc.save({filename:name,data:new Uint8Array(await blob.arrayBuffer())})}}else{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}toast('Image saved')};
$('share').onclick=()=>shareImg().catch(()=>{toast('Could not make the image here')});
// ---- share and save sheet: social links need no sign-in, they open each network's own share page
const NETS=[['x','X',u=>`https://twitter.com/intent/tweet?text=${u.t2}&url=${u.u}`,'#000'],['fb','Facebook',u=>`https://www.facebook.com/sharer/sharer.php?u=${u.u}`,'#1877f2'],['wa','WhatsApp',u=>`https://wa.me/?text=${u.t}%0A${u.u}`,'#25d366'],['tg','Telegram',u=>`https://t.me/share/url?url=${u.u}&text=${u.t}`,'#29a9eb'],['th','Threads',u=>`https://www.threads.net/intent/post?text=${u.t2}%20${u.u}`,'#101010'],['rd','Reddit',u=>`https://www.reddit.com/submit?url=${u.u}&title=${u.ti}`,'#ff4500'],['pi','Pinterest',u=>`https://pinterest.com/pin/create/button/?url=${u.u}&description=${u.t}`,'#e60023'],['li','LinkedIn',u=>`https://www.linkedin.com/sharing/share-offsite/?url=${u.u}`,'#0a66c2'],['ml','Email',u=>`mailto:?subject=${u.ti}&body=${u.t}%0A%0A${u.u}`,'#7a7f8a'],['sm','Text message',u=>`sms:?&body=${u.t}%20${u.u}`,'#34c759']];
const verse=()=>{const title=$('title').value||'Untitled verse',lines=T.value.split('\n').filter(l=>l.trim());return{title,lines,full:title+'\n\n'+T.value.trim()+'\n\n— Written with '+CFG.name}};
const pageUrl=()=>CFG.shareUrl||location.href.split('#')[0];
const openSS=()=>{const v=verse();if(!v.lines.length){toast('Write a few lines first');return}const e=encodeURIComponent,short=v.lines.slice(0,4).join('\n'),t=`“${v.title}”\n${short}\n\nWritten with ${CFG.name}`;let t2=`“${v.title}”\n${v.lines.slice(0,2).join('\n')}\n#${CFG.name.replace(/\s/g,'')}`;if(t2.length>230)t2=t2.slice(0,227)+'…';
const u={u:e(pageUrl()),t:e(t),t2:e(t2),ti:e(v.title+' · '+CFG.name)};
$('ssnet').innerHTML=(navigator.share?'<button type="button" class="net" data-n="native" style="--nc:var(--go)"><i>⋯</i>Share sheet</button>':'')+'<button type="button" class="net" data-n="insta" style="--nc:#d62976"><i>IG</i>Instagram / TikTok</button>'+NETS.map(([k,n,f,c])=>`<a class="net" href="${esc(f(u))}" target="_blank" rel="noopener" data-n="${k}" style="--nc:${c}"><i>${{x:'X',fb:'f',wa:'WA',tg:'TG',th:'TH',rd:'R',pi:'P',li:'in',ml:'@',sm:'SMS'}[k]}</i>${n}</a>`).join('')+'<button type="button" class="net" data-n="link" style="--nc:var(--dim)"><i>URL</i>Copy link</button>';
$('sspv').innerHTML=`<b>${esc(v.title)}</b><span>${esc(v.lines.slice(0,3).join(' / '))}${v.lines.length>3?' …':''}</span>`;
$('mailme').href=`mailto:?subject=${e(v.title)}&body=${e(v.full.slice(0,1800))}`;$('ss').showModal();track('share_open')};
$('ssbtn').onclick=openSS;
$('ssnet').onclick=async e=>{const n=e.target.closest('.net');if(!n)return;const k=n.dataset.n;track('share',{network:k});
if(k==='native'){e.preventDefault();const v=verse();try{await navigator.share({title:v.title,text:v.lines.slice(0,4).join('\n')+'\n\nWritten with '+CFG.name,url:pageUrl()})}catch{}}
else if(k==='insta'){e.preventDefault();toast('Making your image…');await shareImg().catch(()=>toast('Could not make the image here'));toast('Image ready: post it from the Instagram or TikTok app')}
else if(k==='link'){e.preventDefault();try{await navigator.clipboard.writeText(pageUrl());toast('Link copied')}catch{toast(pageUrl())}}};
const lyricHTML=v=>{paint();const rows=LAST.lines.map((L,i)=>{if(!L.trim())return'<p>&nbsp;</p>';let o='',p=0;for(const[a,b,c]of[...LAST.by[i]].sort((m,n)=>m[0]-n[0])){o+=esc(L.slice(p,a))+`<span style="background:${HX[c]}55;border-bottom:2px solid ${HX[c]}">${esc(L.slice(a,b))}</span>`;p=b}return`<p style="margin:0 0 6pt;font:13pt Georgia,serif"><span style="color:#999;font:8pt Arial;display:inline-block;width:24pt">${LAST.cnt[i]||''}</span>${o+esc(L.slice(p))}</p>`}).join('');return`<h1 style="font:italic bold 26pt Georgia,serif;margin:0 0 4pt">${esc(v.title)}</h1><p style="color:#8a6a2f;font:9pt Arial;margin:0 0 18pt">${new Date().toLocaleDateString()} · Written with ${esc(CFG.name)}</p>${rows}`};
$('word').onclick=()=>{const v=verse();const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(v.title)}</title></head><body>${lyricHTML(v)}</body></html>`;saveBlob(fname(v.title)+'.doc',new Blob(['\ufeff',h],{type:'application/msword'}));track('save_word')};
$('txtone').onclick=()=>{const v=verse();fileOut(fname(v.title)+'.txt',v.full).then(ok=>ok&&toast('Text file saved'));track('save_txt')};
$('copyall').onclick=async()=>{try{await navigator.clipboard.writeText(verse().full);toast('Lyrics copied')}catch{toast('Copy was blocked here')}track('copy_all')};
$('mailme').onclick=()=>track('email_self');
$('print').onclick=()=>{const v=verse();let d=document.getElementById('pr-printsheet');if(!d){d=document.createElement('div');d.id='pr-printsheet';document.body.appendChild(d);const st=document.createElement('style');st.textContent='#pr-printsheet{display:none}@media print{body *{visibility:hidden!important}#pr-printsheet,#pr-printsheet *{visibility:visible!important}#pr-printsheet{display:block;position:absolute;left:0;top:0;width:100%;padding:24pt;color:#000;background:#fff}}';document.head.appendChild(st)}d.innerHTML=lyricHTML(v);$('ss').close();setTimeout(()=>{try{print()}catch{toast('Printing is blocked here. Use PDF instead.')}},200);track('print')};

// ---- record a take over the beat
let rec=null,recT=0,takes=[];
$('rec').onclick=async()=>{if(rec){rec.stop();return}
let mic;try{mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch{$('rect').textContent='Microphone not available here. Recording works on your website, in Chrome, Edge or Safari.';return}
if(!iv)beat(true);const dest=ac.createMediaStreamDestination();master.connect(dest);const src=ac.createMediaStreamSource(mic),mg=ac.createGain();mg.gain.value=1.3;src.connect(mg);mg.connect(dest);
const chunks=[];rec=new MediaRecorder(dest.stream);rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
rec.onstop=()=>{mic.getTracks().forEach(t=>t.stop());try{master.disconnect(dest)}catch{}clearInterval(recT);const blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});rec=null;$('rec').classList.remove('on');$('rec').querySelector('span').textContent='Record a take';$('rect').textContent='Saved below. Play it back or keep it.';takes.unshift({blob,url:URL.createObjectURL(blob),at:new Date()});takes=takes.slice(0,4);drawTakes();track('record_take')};
rec.start();const t0=Date.now();$('rec').classList.add('on');$('rec').querySelector('span').textContent='Stop recording';recT=setInterval(()=>{const s2=Math.floor((Date.now()-t0)/1000);$('rect').textContent=`Recording ${Math.floor(s2/60)}:${String(s2%60).padStart(2,'0')}`},250)};
const drawTakes=()=>{$('takes').innerHTML=takes.map((k,i)=>`<div class="take"><span class="small">Take ${takes.length-i} · ${k.at.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}</span><audio controls src="${k.url}"></audio><button class="ghost" data-t="${i}">Save</button></div>`).join('')};
$('takes').onclick=e=>{const i=e.target.dataset.t;if(i!=null){const k=takes[i];saveBlob(fname($('title').value||'take')+(k.blob.type.includes('mp4')?'.m4a':'.webm'),k.blob)}};

// ---- recommended gear (affiliate links you add in the settings)
if(Array.isArray(CFG.gear)&&CFG.gear.length){$('gear-box').hidden=false;$('gear-box').innerHTML='<p class="small"><strong>Recommended gear</strong> · affiliate links: buying through them supports this site</p><div class="gears">'+CFG.gear.filter(g=>/^https:\/\//.test(g.url)).map(g=>`<a href="${esc(g.url)}" target="_blank" rel="sponsored noopener"><b>${esc(g.name)}</b><span class="small">${esc(g.note||'')}</span></a>`).join('')+'</div>'}

// ---- first-visit tour
const TOUR=[['Write on the left','Type your verse. Numbers count syllables and matching colours show what rhymes. Tap any word to find rhymes for it.','<path d="M6 8h20M6 14h20M6 20h12"/><path d="M24 22l4-4 3 3-4 4h-3z"/>'],
['Rhyme on the right','Search any word in nine languages. Tap a word on the rhyme map or the + on a card to drop it into your verse. Tap a card for its full meaning.','<circle cx="18" cy="16" r="5"/><circle cx="6" cy="8" r="2.5"/><circle cx="30" cy="8" r="2.5"/><circle cx="6" cy="26" r="2.5"/><circle cx="30" cy="26" r="2.5"/><path d="M8 9l6 4M28 9l-6 4M8 25l6-5M28 25l-6-5"/>'],
['Practise in the Studio','Open the Studio for beats, freestyle word drops and recording a take. Save your verse as a PDF or share it as an image. Come back daily for the word of the day.','<rect x="5" y="10" width="26" height="16" rx="3"/><path d="M10 15v6M15 13v10M20 16v4M25 14v8"/>']];
let ts=0;const drawTour=()=>{const[t,b,ic]=TOUR[ts];$('tsl').innerHTML=`<svg class="tic" viewBox="0 0 36 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg><p class="small">Step ${ts+1} of ${TOUR.length}</p><h2 id="pr-tt">${t}</h2><p>${b}</p>`;$('tdots').innerHTML=TOUR.map((_,i)=>`<i class="${i===ts?'on':''}"></i>`).join('');$('tnext').textContent=ts===TOUR.length-1?'Start writing':'Next'};
const tour=()=>{ts=0;drawTour();$('tour').showModal()};
$('tnext').onclick=()=>{if(ts<TOUR.length-1){ts++;drawTour()}else{$('tour').close()}};$('tskip').onclick=()=>$('tour').close();
$('tour').addEventListener('close',()=>{cfg.toured=1;keep()});
$('help').onclick=tour;$('tourbtn').onclick=()=>{$('prefs').close();tour()};

// ---- small API used by the post generator and for testing
self.RhymeAtlasAPI={ready:()=>new Promise(r=>{const t=setInterval(()=>{if(ready&&S.length&&[...on].every(l=>have.has(l))){clearInterval(t);r(true)}},200)}),
rhymes:(w,l)=>{look(w,l);const o=list('rhymes').o;return{word:cur.d,lang:cur.l,n:cur.x.n,say:say(cur).replace(/<[^>]+>/g,''),def:short(cur),gloss:S[cur.s[0]]?.[1]||'',list:o.slice(0,400).map(a=>({w:a.r.d,l:a.r.l,p:Math.round(a.p),z:a.r.z,n:a.r.x.n,m:short(a.r),pos:S[a.r.s[0]]?.[0]||''}))}}};

// ---- start
show();drawStreak();document.fonts?.ready.then(()=>{size();paint()});
const hot=self.claude?.hot;let back=hot?.data||{};hot?.ready?.(d=>{back=d||{};if(ready&&back.q)look(back.q,back.l)});hot?.snapshot?.(()=>({q:$('q').value,l:cur?.l}));
const fail=e=>{console.error(e);if(!ready){$('hw').textContent='The dictionary did not load';$('hd').textContent='Check your connection and reload the page. Your verse is safe.'}};
const first=get('words-en.json',prog('words-en.json')).then(w=>{addRows(w);have.add('en');ready=true;$('hd').textContent='';look($('q').value||back.q||ROOT.dataset.q||CFG.q||'mention',back.l||ROOT.dataset.lang||'en');drawDaily();paint();if(!cfg.toured)setTimeout(tour,700)});
const meanings=Promise.all([get('senses.json',prog('senses.json')),get('adjectives.json',prog('adjectives.json'))]);
first.then(()=>meanings).then(([s2,a2])=>{S=s2;ADJ=new Map(a2);BYS=new Map;for(const r of W)for(const i of r.s){const t=BYS.get(i);t?t.push(r):BYS.set(i,[r])}drawDaily();refresh()}).catch(fail);
first.then(()=>{if(cfg.langs.every(l=>l==='en'))$('load').hidden=true;need()}).catch(fail);
first.catch(fail);
})();
