(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Cd="orbital_breach_v1",qt=5.4,di=4.35,sa=95,bp=14.8,Rn={rifle:{id:"rifle",name:"Rifle de Pulso",short:"Pulso",damage:5.2,rate:3.1,speed:78,spread:0,count:1,pierce:1,aoe:0,color:"#38bdf8",core:"#e0f2fe",sfx:"pulse"},shotgun:{id:"shotgun",name:"Escopeta Plasma",short:"Escopeta",damage:4.1,rate:2.35,speed:74,spread:.24,count:3,pierce:1,aoe:0,color:"#fb923c",core:"#fef3c7",sfx:"shotgun"},gatling:{id:"gatling",name:"Vulcan Rotativa",short:"Vulcan",damage:2.85,rate:8.6,speed:86,spread:.04,count:1,pierce:1,aoe:0,color:"#fbbf24",core:"#fef9c3",sfx:"vulcan"},railgun:{id:"railgun",name:"Canhão Railgun",short:"Railgun",damage:15.5,rate:1.55,speed:108,spread:0,count:1,pierce:4,aoe:0,color:"#2dd4bf",core:"#f0fdfa",sfx:"railgun"},rockets:{id:"rockets",name:"Lançador Nova",short:"Nova",damage:12.2,rate:2.1,speed:68,spread:.14,count:2,pierce:1,aoe:2.35,color:"#f59e0b",core:"#fffbeb",sfx:"rocket"}},Sp={swarmer:{name:"Drone Caçador",hp:34,speed:14.2,radius:.44,contactDmg:2,fireInterval:0,shotDmg:0,shotSpeed:0,score:14,credits:1,color:"#f97316",accent:"#fb7185"},trooper:{name:"Droid Assalto",hp:105,speed:9.8,radius:.54,contactDmg:2,fireInterval:2.55,shotDmg:1,shotSpeed:22,score:30,credits:2,color:"#dc2626",accent:"#fca5a5"},mech:{name:"Mech Aegis",hp:420,speed:6.5,radius:.88,contactDmg:5,fireInterval:2.85,shotDmg:2,shotSpeed:20,score:95,credits:6,color:"#b91c1c",accent:"#fbbf24"},bomber:{name:"Mina Orbital",hp:135,speed:16.2,radius:.58,contactDmg:4,fireInterval:0,shotDmg:0,shotSpeed:0,score:45,credits:3,color:"#e11d48",accent:"#fde047"}},Ep=[{key:"squad",name:"Esquadrão Inicial",max:8,baseCost:45,costMult:1.55,formatBonus:i=>`+${i} soldado${i===1?"":"s"}`},{key:"damage",name:"Poder de Fogo",max:8,baseCost:50,costMult:1.55,formatBonus:i=>`+${i*12}% dano`},{key:"firerate",name:"Propulsores",max:8,baseCost:50,costMult:1.55,formatBonus:i=>`+${i*10}% cadência`}],Iu={sentinel:{hull:"#991b1b",wing:"#1e293b",trim:"#f59e0b",core:"#fb7185",thruster:"#38bdf8"},forge:{hull:"#9a3412",wing:"#292524",trim:"#fbbf24",core:"#fb923c",thruster:"#f59e0b"},rail:{hull:"#1e3a5f",wing:"#0f172a",trim:"#2dd4bf",core:"#38bdf8",thruster:"#2dd4bf"},hydra:{hull:"#881337",wing:"#1e293b",trim:"#34d399",core:"#fb7185",thruster:"#10b981"},titan:{hull:"#7f1d1d",wing:"#18181b",trim:"#f59e0b",core:"#fde047",thruster:"#f97316"},emperor:{hull:"#450a0a",wing:"#0f172a",trim:"#fde047",core:"#ef4444",thruster:"#38bdf8"}};function Lu(){return{credits:0,unlockedSector:1,stars:{},upgrades:{squad:0,damage:0,firerate:0},endlessBest:{distance:0,score:0},muted:!1}}function wp(){var i,e,t,n,s;try{const r=localStorage.getItem(Cd);if(!r)return Lu();const a=JSON.parse(r);return{credits:Math.max(0,Number(a.credits)||0),unlockedSector:Math.min(6,Math.max(1,Number(a.unlockedSector)||1)),stars:a.stars&&typeof a.stars=="object"?a.stars:{},upgrades:{squad:Math.min(8,Math.max(0,Number((i=a.upgrades)==null?void 0:i.squad)||0)),damage:Math.min(8,Math.max(0,Number((e=a.upgrades)==null?void 0:e.damage)||0)),firerate:Math.min(8,Math.max(0,Number((t=a.upgrades)==null?void 0:t.firerate)||0))},endlessBest:{distance:Math.max(0,Number((n=a.endlessBest)==null?void 0:n.distance)||0),score:Math.max(0,Number((s=a.endlessBest)==null?void 0:s.score)||0)},muted:!!a.muted}}catch{return Lu()}}const Qe=wp();function ra(){try{localStorage.setItem(Cd,JSON.stringify(Qe))}catch{}}function Tp(i,e){return Math.round(i.baseCost*Math.pow(i.costMult,e))}const Ae={ctx:null,lastSfx:{},init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const i=window.AudioContext||window.webkitAudioContext;if(i)try{this.ctx=new i}catch{this.ctx=null}},canPlay(i,e){if(Qe.muted||!this.ctx||this.ctx.state!=="running")return!1;const t=performance.now();return this.lastSfx[i]&&t-this.lastSfx[i]<e?!1:(this.lastSfx[i]=t,!0)},tone(i,e,t,n,s,r=0){if(!this.ctx)return;const a=this.ctx.currentTime+r,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(i,a),e&&e!==i&&o.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+t),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(s,a+.008),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+t+.02)},playShoot(i){i==="pulse"&&this.canPlay("shoot",70)?this.tone(760,280,.06,"triangle",.045):i==="shotgun"&&this.canPlay("shoot",110)?this.tone(240,75,.11,"sawtooth",.065):i==="vulcan"&&this.canPlay("shoot",48)?this.tone(520,210,.04,"square",.032):i==="railgun"&&this.canPlay("shoot",140)?this.tone(1280,180,.14,"sawtooth",.07):i==="rocket"&&this.canPlay("shoot",120)&&this.tone(310,90,.13,"triangle",.065)},playChargeTick(i){if(!this.canPlay("charge",45))return;const e=420+Math.min(28,Math.max(-10,i))*18;this.tone(e,e*1.15,.045,"sine",.04)},playGateFlip(){this.canPlay("flip",100)&&(this.tone(523,784,.12,"triangle",.08,0),this.tone(784,1046,.16,"sine",.09,.07))},playGateGood(){this.canPlay("gate",90)&&(this.tone(440,660,.09,"sine",.075,0),this.tone(660,880,.13,"triangle",.075,.05))},playGateBad(){this.canPlay("gate",90)&&this.tone(210,110,.16,"sawtooth",.075)},playPodBreak(){this.canPlay("pod",100)&&(this.tone(523,659,.09,"triangle",.08,0),this.tone(659,1046,.16,"triangle",.09,.06))},playEnemyPop(){this.canPlay("pop",55)&&this.tone(280,120,.06,"triangle",.045)},playBossAlert(){this.canPlay("bossAlert",500)&&(this.tone(190,290,.22,"sawtooth",.08,0),this.tone(190,290,.22,"sawtooth",.08,.26))},playVictory(){this.canPlay("end",400)&&[523,659,784,1046].forEach((i,e)=>{this.tone(i,i*1.02,.18,"triangle",.085,e*.09)})},playDefeat(){this.canPlay("end",400)&&[320,240,170].forEach((i,e)=>{this.tone(i,i*.85,.2,"sawtooth",.07,e*.12)})},playPickaxe(){this.canPlay("pickaxe",75)&&this.tone(620,240,.045,"triangle",.04)},playCash(){this.canPlay("cash",90)&&(this.tone(784,1046,.07,"sine",.055,0),this.tone(1046,1318,.09,"triangle",.05,.05))},playUpgrade(){this.canPlay("mineUpg",80)&&(this.tone(440,660,.08,"triangle",.07,0),this.tone(660,880,.11,"sine",.065,.045))},playElevatorDing(){this.canPlay("elevDing",600)&&this.tone(880,890,.14,"sine",.045)},playManagerPower(){this.canPlay("mgrPower",250)&&(this.tone(392,587,.1,"triangle",.075,0),this.tone(587,987,.16,"triangle",.08,.08))},playShaftClear(){this.canPlay("shaftClear",300)&&(this.tone(523.25,587.33,.1,"triangle",.075,0),this.tone(659.25,783.99,.12,"triangle",.08,.08),this.tone(1046.5,1174.66,.18,"sine",.085,.17))}},Rd="deep_core_tycoon_v2",Ap="deep_core_tycoon_v1",Bt=5.2,dn=-2.4,Ui=-.35,Hr=2.75,Cp=8.45,Du=[.95,2.75,4.55,6.35,8.05],Ya=5.65,ss=-.65,Rr=3.55;function Pd(i){const e=Math.max(0,Math.min(1,Number(i)||0));return Hr+e*(Cp-Hr)}const Yt=[{id:1,name:"Encosta Carbonífera",subtitle:"Cinturão Superficial · 4 Veios Finitos",starterCash:40,rewardCrystals:2,logisticsScale:1,caps:{shaftLvl:10,elevLvl:10,whLvl:10,partTier:2},elevBaseCost:20,whBaseCost:24,partCostScale:1,managerCosts:{shaft:220,elevator:580,warehouse:1400},theme:{bgHex:792100,fogHex:726306,skyHex:1452356,horizonHex:2965342,earthHex:4143408,grassHex:3101494,leftWallHex:1973532,beamStyle:"industrial"},shafts:[{id:1,depthM:15,name:"Veio de Carvão",oreName:"Carvão",unlockCost:0,reserveKg:160,baseKgSec:3.6,unitValue:2.5,baseCost:15,clearBonus:90,rockHex:3881013,wallHex:2499619,oreHex:4674921,emissiveHex:16096779,beamStyle:"industrial"},{id:2,depthM:30,name:"Galeria de Cobre",oreName:"Cobre",unlockCost:160,reserveKg:230,baseKgSec:4.6,unitValue:6,baseCost:55,clearBonus:260,rockHex:4930356,wallHex:2958368,oreHex:14711357,emissiveHex:16347926,beamStyle:"industrial"},{id:3,depthM:50,name:"Veeiro de Ferro",oreName:"Ferro",unlockCost:620,reserveKg:310,baseKgSec:5.8,unitValue:15,baseCost:190,clearBonus:850,rockHex:3620683,wallHex:2172978,oreHex:9741240,emissiveHex:6333946,beamStyle:"industrial"},{id:4,depthM:75,name:"Câmara de Prata",oreName:"Prata",unlockCost:2100,reserveKg:400,baseKgSec:7.2,unitValue:32,baseCost:620,clearBonus:1800,rockHex:3884115,wallHex:2107187,oreHex:14870768,emissiveHex:9684477,beamStyle:"industrial"}]},{id:2,name:"Cordilheira Dourada",subtitle:"Veios Nobres de Alta Pressão",starterCash:250,rewardCrystals:3,logisticsScale:1.8,caps:{shaftLvl:12,elevLvl:12,whLvl:12,partTier:3},elevBaseCost:110,whBaseCost:130,partCostScale:3.5,managerCosts:{shaft:1200,elevator:3500,warehouse:9e3},theme:{bgHex:1774100,fogHex:1708306,skyHex:3875614,horizonHex:8144173,earthHex:5059877,grassHex:7029795,leftWallHex:2497044,beamStyle:"industrial"},shafts:[{id:1,depthM:90,name:"Filão de Cobre Rico",oreName:"Cobre Rico",unlockCost:0,reserveKg:360,baseKgSec:6.2,unitValue:12,baseCost:90,clearBonus:650,rockHex:5388590,wallHex:3088409,oreHex:15357964,emissiveHex:16347926,beamStyle:"industrial"},{id:2,depthM:115,name:"Poço de Prata Fina",oreName:"Prata Fina",unlockCost:1400,reserveKg:480,baseKgSec:7.6,unitValue:26,baseCost:340,clearBonus:1800,rockHex:4278615,wallHex:2435892,oreHex:15857145,emissiveHex:9684477,beamStyle:"industrial"},{id:3,depthM:145,name:"Fenda Dourada",oreName:"Ouro",unlockCost:5200,reserveKg:620,baseKgSec:9.2,unitValue:65,baseCost:1200,clearBonus:6200,rockHex:4865833,wallHex:2827030,oreHex:16498468,emissiveHex:16096779,beamStyle:"industrial"},{id:4,depthM:180,name:"Galeria de Platina",oreName:"Platina",unlockCost:18e3,reserveKg:780,baseKgSec:11.2,unitValue:125,baseCost:4200,clearBonus:14e3,rockHex:3359061,wallHex:1778738,oreHex:13358561,emissiveHex:3718648,beamStyle:"industrial"}]},{id:3,name:"Gruta das Gemas",subtitle:"Subsolo Cristalino Pressurizado",starterCash:1500,rewardCrystals:4,logisticsScale:3,caps:{shaftLvl:14,elevLvl:14,whLvl:14,partTier:4},elevBaseCost:650,whBaseCost:780,partCostScale:16,managerCosts:{shaft:8e3,elevator:24e3,warehouse:62e3},theme:{bgHex:465442,fogHex:464928,skyHex:797752,horizonHex:1396056,earthHex:1977904,grassHex:1786686,leftWallHex:1056292,beamStyle:"hitech"},shafts:[{id:1,depthM:210,name:"Veio de Quartzo",oreName:"Quartzo",unlockCost:0,reserveKg:640,baseKgSec:9.5,unitValue:48,baseCost:520,clearBonus:4200,rockHex:2636870,wallHex:1385001,oreHex:14870768,emissiveHex:6809849,beamStyle:"hitech"},{id:2,depthM:250,name:"Caverna Esmeralda",oreName:"Esmeralda",unlockCost:9500,reserveKg:840,baseKgSec:11.8,unitValue:105,baseCost:2100,clearBonus:12e3,rockHex:1916725,wallHex:1058593,oreHex:1096065,emissiveHex:3462041,beamStyle:"hitech"},{id:3,depthM:295,name:"Abismo de Safira",oreName:"Safira",unlockCost:34e3,reserveKg:1060,baseKgSec:14.5,unitValue:245,baseCost:7600,clearBonus:36e3,rockHex:1847630,wallHex:990256,oreHex:3718648,emissiveHex:3718648,beamStyle:"hitech"},{id:4,depthM:345,name:"Câmara de Ametista",oreName:"Ametista",unlockCost:115e3,reserveKg:1300,baseKgSec:17.5,unitValue:490,baseCost:26e3,clearBonus:95e3,rockHex:3023175,wallHex:1642793,oreHex:12616956,emissiveHex:11032055,beamStyle:"hitech"}]},{id:4,name:"Fissura Vulcânica",subtitle:"Câmaras Termais do Manto",starterCash:8e3,rewardCrystals:5,logisticsScale:4.8,caps:{shaftLvl:16,elevLvl:16,whLvl:16,partTier:5},elevBaseCost:3800,whBaseCost:4500,partCostScale:75,managerCosts:{shaft:45e3,elevator:14e4,warehouse:38e4},theme:{bgHex:1837838,fogHex:1640973,skyHex:2953750,horizonHex:6037278,earthHex:2890522,grassHex:3808282,leftWallHex:1904914,beamStyle:"hitech"},shafts:[{id:1,depthM:400,name:"Borda de Obsidiana",oreName:"Obsidiana",unlockCost:0,reserveKg:1050,baseKgSec:14,unitValue:185,baseCost:3e3,clearBonus:26e3,rockHex:2825510,wallHex:1445396,oreHex:11032055,emissiveHex:16007006,beamStyle:"hitech"},{id:2,depthM:460,name:"Fissura de Magma",oreName:"Rubi Magma",unlockCost:58e3,reserveKg:1380,baseKgSec:17.2,unitValue:410,baseCost:12500,clearBonus:78e3,rockHex:4660509,wallHex:2494224,oreHex:16007006,emissiveHex:16478597,beamStyle:"hitech"},{id:3,depthM:530,name:"Duto de Cobalto",oreName:"Cobalto",unlockCost:21e4,reserveKg:1740,baseKgSec:21,unitValue:880,baseCost:45e3,clearBonus:24e4,rockHex:1977412,wallHex:1054760,oreHex:6333946,emissiveHex:3900150,beamStyle:"hitech"},{id:4,depthM:610,name:"Setor de Titânio",oreName:"Titânio",unlockCost:69e4,reserveKg:2100,baseKgSec:25.5,unitValue:1850,baseCost:155e3,clearBonus:58e4,rockHex:2372679,wallHex:1252651,oreHex:6809849,emissiveHex:2282478,beamStyle:"hitech"}]},{id:5,name:"Núcleo Quântico",subtitle:"Singularidade Mineral Profunda",starterCash:42e3,rewardCrystals:8,logisticsScale:7.5,caps:{shaftLvl:20,elevLvl:20,whLvl:20,partTier:5},elevBaseCost:2e4,whBaseCost:24e3,partCostScale:320,managerCosts:{shaft:26e4,elevator:82e4,warehouse:21e5},theme:{bgHex:397342,fogHex:397341,skyHex:662582,horizonHex:1456220,earthHex:1582392,grassHex:1981023,leftWallHex:792100,beamStyle:"hitech"},shafts:[{id:1,depthM:700,name:"Anel de Irídio",oreName:"Irídio",unlockCost:0,reserveKg:1700,baseKgSec:21,unitValue:680,baseCost:16e3,clearBonus:15e4,rockHex:2043200,wallHex:989222,oreHex:9684477,emissiveHex:3718648,beamStyle:"hitech"},{id:2,depthM:800,name:"Câmara de Paládio",oreName:"Paládio",unlockCost:32e4,reserveKg:2200,baseKgSec:26,unitValue:1500,baseCost:68e3,clearBonus:46e4,rockHex:1586240,wallHex:793894,oreHex:6220500,emissiveHex:1357990,beamStyle:"hitech"},{id:3,depthM:920,name:"Veio Estelar",oreName:"Cristal Estelar",unlockCost:115e4,reserveKg:2750,baseKgSec:32,unitValue:3200,baseCost:24e4,clearBonus:125e4,rockHex:2826312,wallHex:1314345,oreHex:15235577,emissiveHex:14239471,beamStyle:"hitech"},{id:4,depthM:1050,name:"Coração Quântico",oreName:"Quântium",unlockCost:38e5,reserveKg:3200,baseKgSec:40,unitValue:6800,baseCost:82e4,clearBonus:34e5,rockHex:1583930,wallHex:726560,oreHex:16436245,emissiveHex:3718648,beamStyle:"hitech"}]}],Rp=["Ferro","Aço","Cromo","Titânio","Quântico"],ja=[9741240,3718648,16498468,3462041,16347926],Id=[{key:"drill",name:"Broca Helicoidal",icon:"🔩",baseCost:95,costMult:3.2,maxTier:5,formatBonus:i=>`×${Math.pow(1.45,i).toFixed(2)} escavação`},{key:"motor",name:"Motor de Içamento",icon:"⚙️",baseCost:125,costMult:3.3,maxTier:5,formatBonus:i=>`+${i*36}% veloc. elevador`},{key:"cable",name:"Cabo Reforçado",icon:"🔗",baseCost:150,costMult:3.35,maxTier:5,formatBonus:i=>`×${Math.pow(1.5,i).toFixed(2)} carga elevador`},{key:"cart",name:"Vagonete & Caçamba",icon:"🚃",baseCost:175,costMult:3.4,maxTier:5,formatBonus:i=>`×${Math.pow(1.48,i).toFixed(2)} transporte`},{key:"furnace",name:"Fornalha Refinaria",icon:"🔥",baseCost:260,costMult:3.5,maxTier:5,formatBonus:i=>`×${Math.pow(1.38,i).toFixed(2)} valor minério`}],Wc=[{key:"shaft",name:"Capataz da Broca",role:"Poços",icon:"👷",duration:20,cooldown:50,desc:"Escavação 2.6× mais rápida em todos os poços por 20s"},{key:"elevator",name:"Engenheiro de Cabo",role:"Elevador",icon:"🎛️",duration:20,cooldown:50,desc:"Elevador 2.6× mais rápido e 2× carga por 20s"},{key:"warehouse",name:"Diretor da Refinaria",role:"Refinaria",icon:"🏭",duration:20,cooldown:55,desc:"Venda 2.2× mais valiosa e vagonetes turbo por 20s"}];function mt(i=0){const e=Math.max(0,Math.min(Yt.length-1,Math.floor(Number(i)||0)));return Yt[e]}function Pp(i=0,e=0){const t=mt(i),n=Math.max(0,Math.min(t.shafts.length-1,Math.floor(Number(e)||0)));return t.shafts[n]}function aa(i=0){return mt(i).shafts.reduce((t,n)=>t+n.reserveKg,0)}function oa(i){return 1+Math.max(0,Number(i)||0)*.2}function Ld(i,e,t=0){const n=mt(t);return Math.round(i.baseCost*n.partCostScale*Math.pow(i.costMult,e))}function Dd(i,e=0){return mt(e).managerCosts[i.key]||500}function os(i,e,t=!1){var d;const n=mt(i.currentMineIdx),s=n.shafts[e]||n.shafts[0],r=Math.min(n.caps.shaftLvl,Math.max(1,i.shafts[e]||1)),a=Math.pow(1.45,((d=i.parts)==null?void 0:d.drill)||0),o=Math.pow(1.135,r-1)*(1+Math.floor(r/5)*.22),l=r>=7?3:r>=4?2:1,c=t?2.6:1,u=s.baseKgSec*o*a*c,h=s.unitValue*oa(i.crystals||0);return{lvl:r,maxLvl:n.caps.shaftLvl,workerCount:l,kgPerSec:u,unitVal:h,valPerSec:u*h}}function la(i,e=!1){var c,u;const t=mt(i.currentMineIdx),n=Math.min(t.caps.elevLvl,Math.max(1,i.elevatorLevel||1)),s=1+(((c=i.parts)==null?void 0:c.motor)||0)*.36,r=Math.pow(1.5,((u=i.parts)==null?void 0:u.cable)||0),a=(5.4+Math.min(9.5,n*.42))*s*(e?2.6:1),o=38*t.logisticsScale*Math.pow(1.16,n-1)*r*(e?2:1),l=o*1.55;return{lvl:n,maxLvl:t.caps.elevLvl,speed:a,capacityKg:o,loadRateKgSec:l}}function yo(i,e=!1){var u,h,d;const t=mt(i.currentMineIdx),n=Math.min(t.caps.whLvl,Math.max(1,i.warehouseLevel||1)),s=Math.pow(1.48,((u=i.parts)==null?void 0:u.cart)||0),r=Math.pow(1.38,((h=i.parts)==null?void 0:h.furnace)||0),a=n>=8?3:n>=4?2:1,o=(2.8+Math.min(4.2,n*.24))*(1+(((d=i.parts)==null?void 0:d.cart)||0)*.2)*(e?2:1),l=28*t.logisticsScale*Math.pow(1.16,n-1)*s,c=r*(e?2.2:1);return{lvl:n,maxLvl:t.caps.whLvl,cartCount:a,cartSpeed:o,cartCapKg:l,saleMult:c}}function qs(i,e,t,n,s,r){const a=Math.max(1,Math.floor(Number(n)||1)),o=Math.min(a,Math.max(1,Math.floor(Number(t)||1))),l=Math.max(0,a-o);if(l<=0)return{count:0,totalCost:0,atCap:!0};const u=Math.min(l,s===1?1:s===5?5:l);let h=0,d=0;for(let f=0;f<u;f++){const g=Math.round(i*Math.pow(e,o-1+f));if(s==="max"&&d>0&&h+g>r||(h+=g,d++,s===1))break}return{count:d,totalCost:h,atCap:!1}}function Ht(i){if(!Number.isFinite(i)||i<=0)return"$0";if(i<1e3)return`$${Math.floor(i)}`;const e=["","K","M","B","T","Qa"],t=Math.min(e.length-1,Math.floor(Math.log10(i)/3)),n=i/Math.pow(10,t*3);return`$${n>=100?n.toFixed(0):n.toFixed(n>=10?1:2)}${e[t]}`}function It(i){if(!Number.isFinite(i)||i<=0)return"0 kg";if(i<1e3)return`${i<10?i.toFixed(1):Math.round(i)} kg`;const e=i/1e3;return e<1e3?`${e>=100?e.toFixed(0):e.toFixed(1)} t`:`${(e/1e3).toFixed(1)} kt`}function Ip(i){const e=Math.max(0,Math.floor(Number(i)||0)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}let Ul=null;function Lp(i){Ul=typeof i=="function"?i:null}function Nd(i){if(!Array.isArray(i))return[];const e=new Set;for(const t of i){const n=Math.floor(Number(t));Number.isFinite(n)&&n>=0&&n<Yt.length&&e.add(n)}return Array.from(e).sort((t,n)=>t-n)}function Pr(i=0,e={}){const t=Math.max(0,Math.min(Yt.length-1,Math.floor(Number(i)||0))),n=mt(t),s=Math.max(0,Math.floor(Number(e.crystals)||0)),r=Math.max(t,Math.min(Yt.length-1,Math.floor(Number(e.unlockedMineIdx)||0))),a=Nd(e.completedMines),o=Math.round(n.starterCash*Math.min(.8,s*.08)),l=n.starterCash+o,c=Math.max(l,Number(e.lifetimeCash)||l);return{currentMineIdx:t,unlockedMineIdx:r,completedMines:a,crystals:s,cash:l,mineEarnedCash:l,lifetimeCash:c,shafts:[1],shaftRemainingKg:[n.shafts[0].reserveKg],shaftStoredKg:[0],shaftCleared:[!1],surfaceOreKg:0,surfaceOreValue:0,deliveredKg:0,mineCompletedNow:!1,mineRewardClaimed:!1,mineElapsedSec:0,elevatorLevel:1,warehouseLevel:1,parts:{drill:0,motor:0,cable:0,cart:0,furnace:0},managers:{shaft:!1,elevator:!1,warehouse:!1},lastSavedAt:Date.now()}}function Dp(){var i,e,t,n,s,r,a,o;try{const l=localStorage.getItem(Rd);if(!l){const O=localStorage.getItem(Ap);if(O)try{const U=JSON.parse(O),H=Math.min(50,Math.max(0,Math.floor(Number(U==null?void 0:U.crystals)||0)));return Pr(0,{crystals:H})}catch{return Pr(0)}return Pr(0)}const c=JSON.parse(l),u=Math.max(0,Math.min(Yt.length-1,Math.floor(Number(c.currentMineIdx)||0))),h=mt(u),d=Nd(c.completedMines),f=d.length>0?Math.min(Yt.length-1,d[d.length-1]+1):0,g=Math.max(u,f,Math.min(Yt.length-1,Math.floor(Number(c.unlockedMineIdx)||0))),x=Math.max(0,Math.floor(Number(c.crystals)||0)),p=(Array.isArray(c.shafts)&&c.shafts.length>0?c.shafts.slice(0,h.shafts.length):[1]).map(O=>Math.min(h.caps.shaftLvl,Math.max(1,Math.floor(Number(O)||1)))),y=p.map((O,U)=>{var $;const H=h.shafts[U].reserveKg,G=($=c.shaftRemainingKg)==null?void 0:$[U];return Number.isFinite(Number(G))?Math.max(0,Math.min(H,Number(G))):H}),M=p.map((O,U)=>{var G;const H=Number((G=c.shaftStoredKg)==null?void 0:G[U]);return Number.isFinite(H)&&H>0?H:0}),_=p.map((O,U)=>{var H;return!!((H=c.shaftCleared)!=null&&H[U])||y[U]<=0}),C=Math.max(0,Number(c.surfaceOreKg)||0),R=C>0?Math.max(0,Number(c.surfaceOreValue)||0):0,T=aa(u),E=Math.max(0,Math.min(T,Number(c.deliveredKg)||0)),v=Math.max(0,Number(c.cash)||0),b=Math.max(v,Number(c.mineEarnedCash)||v),I=Math.max(b,Number(c.lifetimeCash)||b);return{currentMineIdx:u,unlockedMineIdx:g,completedMines:d,crystals:x,cash:v,mineEarnedCash:b,lifetimeCash:I,shafts:p,shaftRemainingKg:y,shaftStoredKg:M,shaftCleared:_,surfaceOreKg:C,surfaceOreValue:R,deliveredKg:E,mineCompletedNow:!!c.mineCompletedNow,mineRewardClaimed:!!c.mineRewardClaimed||d.includes(u),mineElapsedSec:Math.max(0,Number(c.mineElapsedSec)||0),elevatorLevel:Math.min(h.caps.elevLvl,Math.max(1,Math.floor(Number(c.elevatorLevel)||1))),warehouseLevel:Math.min(h.caps.whLvl,Math.max(1,Math.floor(Number(c.warehouseLevel)||1))),parts:{drill:Math.min(h.caps.partTier,Math.max(0,Math.floor(Number((i=c.parts)==null?void 0:i.drill)||0))),motor:Math.min(h.caps.partTier,Math.max(0,Math.floor(Number((e=c.parts)==null?void 0:e.motor)||0))),cable:Math.min(h.caps.partTier,Math.max(0,Math.floor(Number((t=c.parts)==null?void 0:t.cable)||0))),cart:Math.min(h.caps.partTier,Math.max(0,Math.floor(Number((n=c.parts)==null?void 0:n.cart)||0))),furnace:Math.min(h.caps.partTier,Math.max(0,Math.floor(Number((s=c.parts)==null?void 0:s.furnace)||0)))},managers:{shaft:!!((r=c.managers)!=null&&r.shaft),elevator:!!((a=c.managers)!=null&&a.elevator),warehouse:!!((o=c.managers)!=null&&o.warehouse)},lastSavedAt:Number(c.lastSavedAt)||Date.now()}}catch{return Pr(0)}}const D=Dp();function Zt(i={}){!(i!=null&&i.skipFlush)&&Ul&&Ul(),D.lastSavedAt=Date.now();try{localStorage.setItem(Rd,JSON.stringify(D))}catch{}}function Np(i){const e=Math.max(0,Math.min(D.unlockedMineIdx,Math.floor(Number(i)||0))),t=Pr(e,{unlockedMineIdx:D.unlockedMineIdx,completedMines:D.completedMines,crystals:D.crystals,lifetimeCash:D.lifetimeCash});return Object.assign(D,t),Zt({skipFlush:!0}),D.currentMineIdx}function Up(){if(D.mineCompletedNow)return null;const i=Math.max(0,(Date.now()-(D.lastSavedAt||Date.now()))/1e3);if(i<30)return null;const e=Math.min(i,8*3600),t=mt(D.currentMineIdx),n=la(D,!1),s=yo(D,!1);let r=0;for(let p=0;p<D.shafts.length;p++)(D.shaftRemainingKg[p]||0)>.05&&(r+=os(D,p,!1).kgPerSec);if(r<=0)return null;const a=Math.max(1,D.shafts.length)*5.2,o=Math.max(2,a*2/n.speed+1),l=n.capacityKg/o,u=.42*Math.max(.35,Math.min(1,l/Math.max(.1,r))),h=new Array(D.shafts.length).fill(0);let d=0,f=0,g=0;const x=oa(D.crystals);for(let p=0;p<D.shafts.length;p++){const y=D.shaftRemainingKg[p]||0;if(y<=.05)continue;const M=t.shafts[p],_=os(D,p,!1);let C=Math.min(y,_.kgPerSec*u*e);y-C<=.05&&(C=y,g++,f+=Math.round(M.clearBonus*x)),h[p]=C,d+=C,f+=C*_.unitVal*s.saleMult}const m=Math.round(f);return d<.2||m<5?null:{cash:m,kg:d,clearedCount:g,perShaftExtracted:h}}function Op(i){var t;if(!i||i.cash<=0)return!1;const e=aa(D.currentMineIdx);for(let n=0;n<D.shafts.length;n++){const s=D.shaftRemainingKg[n]||0,r=Math.min(s,((t=i.perShaftExtracted)==null?void 0:t[n])||0);r<=0||(D.shaftRemainingKg[n]=Math.max(0,s-r),D.shaftRemainingKg[n]<=.05&&(D.shaftRemainingKg[n]=0,D.shaftCleared[n]=!0))}return D.deliveredKg=Math.min(e,D.deliveredKg+(i.kg||0)),D.cash+=i.cash,D.mineEarnedCash+=i.cash,D.lifetimeCash+=i.cash,Zt({skipFlush:!0}),!0}function Fp(){const i=mt(D.currentMineIdx);return{currentMineNum:i.id,totalMines:Yt.length,completedCount:D.completedMines.length,unlockedShafts:D.shafts.length,totalShafts:i.shafts.length,cashText:Ht(D.cash),crystals:D.crystals}}const Ud=()=>document.getElementById("hubOverlay");function Od(){var i;Fd(),(i=Ud())==null||i.classList.remove("hidden")}function Bp(){var i;(i=Ud())==null||i.classList.add("hidden")}function Fd(){const i=document.getElementById("hubOrbitalStats");if(i){const t=Object.values(Qe.stars||{}).reduce((n,s)=>n+(Number(s)||0),0);i.innerHTML=`
      <span class="hub-stat-chip">Setor ${Qe.unlockedSector}/6</span>
      <span class="hub-stat-chip">★ ${t}/18</span>
      <span class="hub-stat-chip">⚡ ${Qe.credits.toLocaleString("pt-BR")} Cr</span>
    `}const e=document.getElementById("hubMineStats");if(e){const t=Fp();e.innerHTML=`
      <span class="hub-stat-chip">Mina ${t.currentMineNum}/${t.totalMines}</span>
      <span class="hub-stat-chip">Concluídas ${t.completedCount}/${t.totalMines}</span>
      <span class="hub-stat-chip">💎 ${t.crystals}</span>
    `}}function kp({onSelectOrbital:i,onSelectMine:e}){var t,n;Fd(),(t=document.getElementById("btnPlayOrbital"))==null||t.addEventListener("click",()=>{Ae.init(),i()}),(n=document.getElementById("btnPlayMine"))==null||n.addEventListener("click",()=>{Ae.init(),e()})}let Vr="hub";const zp=new Set;function Nu(){return Vr}function lo(i){Vr!==i&&(Vr=i,zp.forEach(e=>e(i)))}function zs(){return Vr==="orbital"}function rs(){return Vr==="mine"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xc="174",Hp=0,Uu=1,Vp=2,Bd=1,kd=2,hi=3,xi=0,jt=1,zt=2,Pi=0,Hs=1,Dt=2,Ou=3,Fu=4,Gp=5,ns=100,Wp=101,Xp=102,Kp=103,$p=104,qp=200,Yp=201,jp=202,Zp=203,Ol=204,Fl=205,Jp=206,Qp=207,em=208,tm=209,nm=210,im=211,sm=212,rm=213,am=214,Bl=0,kl=1,zl=2,Ys=3,Hl=4,Vl=5,Gl=6,Wl=7,zd=0,om=1,lm=2,Ii=0,cm=1,um=2,hm=3,Hd=4,dm=5,fm=6,pm=7,Bu="attached",mm="detached",Vd=300,js=301,Zs=302,Xl=303,Kl=304,Mo=306,Js=1e3,$n=1001,co=1002,tn=1003,Gd=1004,Ir=1005,mn=1006,Za=1007,pi=1008,_i=1009,Wd=1010,Xd=1011,Gr=1012,Kc=1013,ls=1014,zn=1015,ca=1016,$c=1017,qc=1018,Qs=1020,Kd=35902,$d=1021,qd=1022,wn=1023,Yd=1024,jd=1025,Vs=1026,er=1027,Yc=1028,jc=1029,Zd=1030,Zc=1031,Jc=1033,Ja=33776,Qa=33777,eo=33778,to=33779,$l=35840,ql=35841,Yl=35842,jl=35843,Zl=36196,Jl=37492,Ql=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,uc=37818,hc=37819,dc=37820,fc=37821,no=36492,pc=36494,mc=36495,Jd=36283,gc=36284,xc=36285,_c=36286,gm=2200,xm=2201,_m=2202,Wr=2300,Xr=2301,Oo=2302,Us=2400,Os=2401,uo=2402,Qc=2500,vm=2501,ym=0,Qd=1,vc=2,Mm=3200,bm=3201,ef=0,Sm=1,Ti="",Tt="srgb",nn="srgb-linear",ho="linear",dt="srgb",ps=7680,ku=519,Em=512,wm=513,Tm=514,tf=515,Am=516,Cm=517,Rm=518,Pm=519,yc=35044,zu=35048,Hu="300 es",mi=2e3,fo=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vu=1234567;const Nr=Math.PI/180,tr=180/Math.PI;function An(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function Im(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ur(i,e,t){return(1-t)*i+t*e}function Dm(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))}function Nm(i,e=1){return e-Math.abs(eu(i,e*2)-e)}function Um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bm(i,e){return i+Math.random()*(e-i)}function km(i){return i*(.5-Math.random())}function zm(i){i!==void 0&&(Vu=i);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hm(i){return i*Nr}function Vm(i){return i*tr}function Gm(i){return(i&i-1)===0&&i!==0}function Wm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Km(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $m={DEG2RAD:Nr,RAD2DEG:tr,generateUUID:An,clamp:Ke,euclideanModulo:eu,mapLinear:Im,inverseLerp:Lm,lerp:Ur,damp:Dm,pingpong:Nm,smoothstep:Um,smootherstep:Om,randInt:Fm,randFloat:Bm,randFloatSpread:km,seededRandom:zm,degToRad:Hm,radToDeg:Vm,isPowerOfTwo:Gm,ceilPowerOfTwo:Wm,floorPowerOfTwo:Xm,setQuaternionFromProperEuler:Km,normalize:ut,denormalize:Fn};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,s,r,a,o,l,c){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],C=s[2],R=s[5],T=s[8];return r[0]=a*x+o*y+l*C,r[3]=a*m+o*M+l*R,r[6]=a*p+o*_+l*T,r[1]=c*x+u*y+h*C,r[4]=c*m+u*M+h*R,r[7]=c*p+u*_+h*T,r[2]=d*x+f*y+g*C,r[5]=d*m+f*M+g*R,r[8]=d*p+f*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new Ve;function nf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){const i=Kr("canvas");return i.style.display="block",i}const Gu={};function Qi(i){i in Gu||(Gu[i]=!0,console.warn(i))}function Ym(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function jm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zm(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Wu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){const i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:ho,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}const Je=Jm();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class Qm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=Kr("canvas")),ms.width=e.width,ms.height=e.height;const n=ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ms}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e0=0;class tu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let t0=0;class Nt extends ds{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=$n,s=$n,r=mn,a=pi,o=wn,l=_i,c=Nt.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=An(),this.name="",this.source=new tu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Vd;Nt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,s=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(f+1)/2,C=(p+1)/2,R=(u+d)/4,T=(h+x)/4,E=(g+m)/4;return M>_&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=T/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n0 extends ds{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Nt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends n0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sf extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i0 extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),R=Math.atan2(C,p*y);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}const _=o*y;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new L,Ku=new Cn;class gn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pa.subVectors(this.max,fr),gs.subVectors(e.a,fr),xs.subVectors(e.b,fr),_s.subVectors(e.c,fr),vi.subVectors(xs,gs),yi.subVectors(_s,xs),Gi.subVectors(gs,_s);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Gi.z,Gi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Gi.z,0,-Gi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Gi.y,Gi.x,0];return!zo(t,gs,xs,_s,pa)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,gs,xs,_s,pa))?!1:(ma.crossVectors(vi,yi),t=[ma.x,ma.y,ma.z],zo(t,gs,xs,_s,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const si=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,fa=new gn,gs=new L,xs=new L,_s=new L,vi=new L,yi=new L,Gi=new L,fr=new L,pa=new L,ma=new L,Wi=new L;function zo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const s0=new gn,pr=new L,Ho=new L;class Jn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):s0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ho)),this.expandByPoint(pr.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new L,Vo=new L,ga=new L,Mi=new L,Go=new L,xa=new L,Wo=new L;class bo{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vo.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Vo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=Mi.dot(this.direction),l=-Mi.dot(ga),c=Mi.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vo).addScaledVector(ga,d),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Go.subVectors(t,e),xa.subVectors(n,e),Wo.crossVectors(Go,xa);let a=this.direction.dot(Wo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,e);const l=o*this.direction.dot(xa.crossVectors(Mi,xa));if(l<0)return null;const c=o*this.direction.dot(Go.cross(Mi));if(c<0||l+c>a)return null;const u=-o*Mi.dot(Wo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,a0)}lookAt(e,t,n){const s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),bi.crossVectors(n,un),bi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),bi.crossVectors(n,un)),bi.normalize(),_a.crossVectors(un,bi),s[0]=bi.x,s[4]=_a.x,s[8]=un.x,s[1]=bi.y,s[5]=_a.y,s[9]=un.y,s[2]=bi.z,s[6]=_a.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],C=n[15],R=s[0],T=s[4],E=s[8],v=s[12],b=s[1],I=s[5],O=s[9],U=s[13],H=s[2],G=s[6],$=s[10],ee=s[14],K=s[3],re=s[7],pe=s[11],Se=s[15];return r[0]=a*R+o*b+l*H+c*K,r[4]=a*T+o*I+l*G+c*re,r[8]=a*E+o*O+l*$+c*pe,r[12]=a*v+o*U+l*ee+c*Se,r[1]=u*R+h*b+d*H+f*K,r[5]=u*T+h*I+d*G+f*re,r[9]=u*E+h*O+d*$+f*pe,r[13]=u*v+h*U+d*ee+f*Se,r[2]=g*R+x*b+m*H+p*K,r[6]=g*T+x*I+m*G+p*re,r[10]=g*E+x*O+m*$+p*pe,r[14]=g*v+x*U+m*ee+p*Se,r[3]=y*R+M*b+_*H+C*K,r[7]=y*T+M*I+_*G+C*re,r[11]=y*E+M*O+_*$+C*pe,r[15]=y*v+M*U+_*ee+C*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-t*l*h+t*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,M=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,_=u*x*c-g*h*c+g*o*f-a*x*f-u*o*p+a*h*p,C=g*h*l-u*x*l-g*o*d+a*x*d+u*o*m-a*h*m,R=t*y+n*M+s*_+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/R;return e[0]=y*T,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*T,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*T,e[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*T,e[4]=M*T,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*T,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*T,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*f+t*l*f)*T,e[8]=_*T,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*T,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*T,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*f-t*o*f)*T,e[12]=C*T,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*T,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*T,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*d+t*o*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,m=a*h,p=o*h,y=l*c,M=l*u,_=l*h,C=n.x,R=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+_)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(d+p))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+M)*T,s[9]=(m-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);const c=1/r,u=1/a,h=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=mi){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(o===mi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(a-r),d=(t+e)*c,f=(n+s)*u;let g,x;if(o===mi)g=(a+r)*h,x=-2*h;else if(o===fo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vs=new L,Dn=new Be,r0=new L(0,0,0),a0=new L(1,1,1),bi=new L,_a=new L,un=new L,$u=new Be,qu=new Cn;class Gn{constructor(e=0,t=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let o0=0;const Yu=new L,ys=new Cn,ai=new Be,va=new L,mr=new L,l0=new L,c0=new Cn,ju=new L(1,0,0),Zu=new L(0,1,0),Ju=new L(0,0,1),Qu={type:"added"},u0={type:"removed"},Ms={type:"childadded",child:null},Xo={type:"childremoved",child:null};class _t extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new L,t=new Gn,n=new Cn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ve}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(mr,va,this.up):ai.lookAt(va,mr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ai),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u0),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,l0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}_t.DEFAULT_UP=new L(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new L,oi=new L,Ko=new L,li=new L,bs=new L,Ss=new L,eh=new L,$o=new L,qo=new L,Yo=new L,jo=new st,Zo=new st,Jo=new st;class En{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),oi.subVectors(n,t),Ko.subVectors(e,t);const a=Nn.dot(Nn),o=Nn.dot(oi),l=Nn.dot(Ko),c=oi.dot(oi),u=oi.dot(Ko),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return jo.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),jo.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),Jo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Jo,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),oi.subVectors(e,t),Nn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Nn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return En.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;bs.subVectors(s,n),Ss.subVectors(r,n),$o.subVectors(e,n);const l=bs.dot($o),c=Ss.dot($o);if(l<=0&&c<=0)return t.copy(n);qo.subVectors(e,s);const u=bs.dot(qo),h=Ss.dot(qo);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(bs,a);Yo.subVectors(e,r);const f=bs.dot(Yo),g=Ss.dot(Yo);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ss,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return eh.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(eh,o);const p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=eu(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qo(a,r,e+1/3),this.g=Qo(a,r,e),this.b=Qo(a,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Je.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Ke(Kt.r*255,0,255))*65536+Math.round(Ke(Kt.g*255,0,255))*256+Math.round(Ke(Kt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Kt.copy(this),t);const n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Tt){Je.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,s=Kt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(ya);const n=Ur(Si.h,ya.h,t),s=Ur(Si.s,ya.s,t),r=Ur(Si.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Ie;Ie.NAMES=af;let h0=0;class Vn extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Hs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Fl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ht extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new L,Ma=new ae;let d0=0;class Vt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yc&&(e.usage=this.usage),e}}class of extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lf extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mt extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let f0=0;const Mn=new Be,el=new _t,Es=new L,hn=new gn,gr=new gn,Ft=new L;class Gt extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nf(e)?lf:of)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(hn.min,gr.min),hn.expandByPoint(Ft),Ft.addVectors(hn.max,gr.max),hn.expandByPoint(Ft)):(hn.expandByPoint(gr.min),hn.expandByPoint(gr.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ft.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),Ft.add(Es)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new L,l[E]=new L;const c=new L,u=new L,h=new L,d=new ae,f=new ae,g=new ae,x=new L,m=new L;function p(E,v,b){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),o[E].add(x),o[v].add(x),o[b].add(x),l[E].add(m),l[v].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,v=y.length;E<v;++E){const b=y[E],I=b.start,O=b.count;for(let U=I,H=I+O;U<H;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new L,_=new L,C=new L,R=new L;function T(E){C.fromBufferAttribute(s,E),R.copy(C);const v=o[E];M.copy(v),M.sub(C.multiplyScalar(C.dot(v))).normalize(),_.crossVectors(R,v);const I=_.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,I)}for(let E=0,v=y.length;E<v;++E){const b=y[E],I=b.start,O=b.count;for(let U=I,H=I+O;U<H;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const th=new Be,Xi=new bo,ba=new Jn,nh=new L,Sa=new L,Ea=new L,wa=new L,tl=new L,Ta=new L,ih=new L,Aa=new L;class xe extends _t{constructor(e=new Gt,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(tl.fromBufferAttribute(h,e),a?Ta.addScaledVector(tl,u):Ta.addScaledVector(tl.sub(t),u))}t.add(Ta)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(ba.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ba,nh)===null||Xi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=M;_<C;_+=3){const R=o.getX(_),T=o.getX(_+1),E=o.getX(_+2);s=Ca(this,p,e,n,c,u,h,R,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Ca(this,a,e,n,c,u,h,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=M;_<C;_+=3){const R=_,T=_+1,E=_+2;s=Ca(this,p,e,n,c,u,h,R,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,M=m+1,_=m+2;s=Ca(this,a,e,n,c,u,h,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function p0(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xi,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ca(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sa),i.getVertexPosition(l,Ea),i.getVertexPosition(c,wa);const u=p0(i,e,t,n,Sa,Ea,wa,ih);if(u){const h=new L;En.getBarycoord(ih,Sa,Ea,wa,h),s&&(u.uv=En.getInterpolatedAttribute(s,o,l,c,h,new ae)),r&&(u.uv1=En.getInterpolatedAttribute(r,o,l,c,h,new ae)),a&&(u.normal=En.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};En.getNormal(Sa,Ea,wa,d.normal),u.face=d,u.barycoord=h}return u}class yt extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function g(x,m,p,y,M,_,C,R,T,E,v){const b=_/T,I=C/E,O=_/2,U=C/2,H=R/2,G=T+1,$=E+1;let ee=0,K=0;const re=new L;for(let pe=0;pe<$;pe++){const Se=pe*I-U;for(let Pe=0;Pe<G;Pe++){const ke=Pe*b-O;re[x]=ke*y,re[m]=Se*M,re[p]=H,c.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=R>0?1:-1,u.push(re.x,re.y,re.z),h.push(Pe/T),h.push(1-pe/E),ee+=1}}for(let pe=0;pe<E;pe++)for(let Se=0;Se<T;Se++){const Pe=d+Se+G*pe,ke=d+Se+G*(pe+1),Y=d+(Se+1)+G*(pe+1),se=d+(Se+1)+G*pe;l.push(Pe,ke,se),l.push(ke,Y,se),K+=6}o.addGroup(f,K,v),f+=K,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function nr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){const e={};for(let t=0;t<i.length;t++){const n=nr(i[t]);for(const s in n)e[s]=n[s]}return e}function m0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const g0={clone:nr,merge:en};var x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=m0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class uf extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new L,sh=new ae,rh=new ae;class $t extends uf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,Ts=1;class v0 extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $t(ws,Ts,e,t);s.layers=this.layers,this.add(s);const r=new $t(ws,Ts,e,t);r.layers=this.layers,this.add(r);const a=new $t(ws,Ts,e,t);a.layers=this.layers,this.add(a);const o=new $t(ws,Ts,e,t);o.layers=this.layers,this.add(o);const l=new $t(ws,Ts,e,t);l.layers=this.layers,this.add(l);const c=new $t(ws,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hf extends Nt{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class y0 extends cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yt(5,5,5),r=new Oi({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Pi});r.uniforms.tEquirect.value=t;const a=new xe(s,r),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=mn),new v0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class lt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const M0={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class So{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new So(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nu extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class df{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new L;class $r{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jn extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const xr=new L,Cs=new L,Rs=new L,Ps=new ae,_r=new ae,ff=new Be,Ra=new L,vr=new L,Pa=new L,ah=new ae,il=new ae,oh=new ae;class Fi extends _t{constructor(e=new jn){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new df(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new $r(n,3,0,!1)),As.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ia(Ra.set(-.5,-.5,0),Rs,a,Cs,s,r),Ia(vr.set(.5,-.5,0),Rs,a,Cs,s,r),Ia(Pa.set(.5,.5,0),Rs,a,Cs,s,r),ah.set(0,0),il.set(1,0),oh.set(1,1);let o=e.ray.intersectTriangle(Ra,vr,Pa,!1,xr);if(o===null&&(Ia(vr.set(-.5,.5,0),Rs,a,Cs,s,r),il.set(0,1),o=e.ray.intersectTriangle(Ra,Pa,vr,!1,xr),o===null))return;const l=e.ray.origin.distanceTo(xr);l<e.near||l>e.far||t.push({distance:l,point:xr.clone(),uv:En.getInterpolation(xr,Ra,vr,Pa,ah,il,oh,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ia(i,e,t,n,s,r){Ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Ps.x-s*Ps.y,_r.y=s*Ps.x+r*Ps.y):_r.copy(Ps),i.copy(e),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(ff)}const lh=new L,ch=new st,uh=new st,b0=new L,hh=new Be,La=new L,sl=new Jn,dh=new Be,rl=new bo;class S0 extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bu,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(s),e.ray.intersectsSphere(sl)!==!1&&(dh.copy(s).invert(),rl.copy(e.ray).applyMatrix4(dh),!(this.boundingBox!==null&&rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;ch.fromBufferAttribute(s.attributes.skinIndex,e),uh.fromBufferAttribute(s.attributes.skinWeight,e),lh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=uh.getComponent(r);if(a!==0){const o=ch.getComponent(r);hh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(b0.copy(lh).applyMatrix4(hh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class pf extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class mf extends Nt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tn,u=tn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fh=new Be,E0=new Be;class iu{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:E0;fh.multiplyMatrices(o,t[r]),fh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new iu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new mf(t,e,e,wn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new pf),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Mc extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new Be,ph=new Be,Da=[],mh=new gn,w0=new Be,yr=new xe,Mr=new Jn;class bc extends xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),mh.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(mh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Mr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),ph.multiplyMatrices(n,Is),yr.matrixWorld=ph,yr.raycast(e,Da);for(let a=0,o=Da.length;a<o;a++){const l=Da[a];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mf(new Float32Array(s*this.count),s,this.count,Yc,zn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const al=new L,T0=new L,A0=new Ve;class es{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=al.subVectors(n,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||A0.getNormalMatrix(e),s=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new Jn,Na=new L;class su{constructor(e=new es,t=new es,n=new es,s=new es,r=new es,a=new es){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+u,m+g,_+y).normalize(),n[3].setComponents(l-a,d-u,m-g,_-y).normalize(),n[4].setComponents(l-o,d-h,m-x,_-M).normalize(),t===mi)n[5].setComponents(l+o,d+h,m+x,_+M).normalize();else if(t===fo)n[5].setComponents(o,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gf extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const po=new L,mo=new L,gh=new Be,br=new bo,Ua=new Jn,ol=new L,xh=new L;class ru extends _t{constructor(e=new Gt,t=new gf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)po.fromBufferAttribute(t,s-1),mo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=po.distanceTo(mo);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;gh.copy(s).invert(),br.copy(e.ray).applyMatrix4(gh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=u.getX(x),y=u.getX(x+1),M=Oa(this,e,br,l,p,y,x);M&&t.push(M)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),p=Oa(this,e,br,l,x,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=Oa(this,e,br,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Oa(this,e,br,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(po.fromBufferAttribute(o,s),mo.fromBufferAttribute(o,r),t.distanceSqToSegment(po,mo,ol,xh)>n)return;ol.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ol);if(!(c<e.near||c>e.far))return{distance:c,point:xh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const _h=new L,vh=new L;class C0 extends ru{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_h.fromBufferAttribute(t,s),vh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_h.distanceTo(vh);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class R0 extends ru{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class au extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yh=new Be,Sc=new bo,Fa=new Jn,Ba=new L;class xf extends _t{constructor(e=new Gt,t=new au){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;yh.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Ba.fromBufferAttribute(h,m),Mh(Ba,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Ba.fromBufferAttribute(h,g),Mh(Ba,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Mh(i,e,t,n,s,r,a){const o=Sc.distanceSqToPoint(i);if(o<t){const l=new L;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class P0 extends Nt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _f extends Nt{constructor(e,t,n,s,r,a,o,l,c,u=Vs){if(u!==Vs&&u!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vs&&(n=ls),n===void 0&&u===er&&(n=Qs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,s=[],r=[],a=[],o=new L,l=new Be;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ke(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ou extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class I0 extends ou{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function lu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ka=new L,ll=new lu,cl=new lu,ul=new lu;class L0 extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),c=ka);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ka),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ll.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),cl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),ul.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(ll.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),cl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ul.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ll.calc(l),cl.calc(l),ul.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function D0(i,e){const t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function U0(i,e){return i*i*e}function Or(i,e,t,n){return D0(i,e)+N0(i,t)+U0(i,n)}function O0(i,e){const t=1-i;return t*t*t*e}function F0(i,e){const t=1-i;return 3*t*t*i*e}function B0(i,e){return 3*(1-i)*i*i*e}function k0(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return O0(i,e)+F0(i,t)+B0(i,n)+k0(i,s)}class vf extends Qn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class z0 extends Qn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yf extends Qn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class H0 extends Qn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mf extends Qn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,s.x,r.x,a.x),Or(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class V0 extends Qn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,s.x,r.x,a.x),Or(e,s.y,r.y,a.y),Or(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bf extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(bh(o,l.x,c.x,u.x,h.x),bh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ae().fromArray(s))}return this}}var Sh=Object.freeze({__proto__:null,ArcCurve:I0,CatmullRomCurve3:L0,CubicBezierCurve:vf,CubicBezierCurve3:z0,EllipseCurve:ou,LineCurve:yf,LineCurve3:H0,QuadraticBezierCurve:Mf,QuadraticBezierCurve3:V0,SplineCurve:bf});class G0 extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Sh[s.type]().fromJSON(s))}return this}}class Ec extends G0{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yf(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Mf(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new vf(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new ou(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cu extends Gt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new L,d=new ae,f=new L,g=new L,x=new L;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){const M=n+y*u*s,_=Math.sin(M),C=Math.cos(M);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*_,h.y=e[R].y,h.z=e[R].x*C,a.push(h.x,h.y,h.z),d.x=y/t,d.y=R/(e.length-1),o.push(d.x,d.y);const T=l[3*R+0]*_,E=l[3*R+1],v=l[3*R+0]*C;c.push(T,E,v)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){const _=M+y*e.length,C=_,R=_+e.length,T=_+e.length+1,E=_+1;r.push(C,R,E),r.push(T,E,R)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.points,e.segments,e.phiStart,e.phiLength)}}class uu extends cu{constructor(e=1,t=1,n=4,s=8){const r=new Ec;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new uu(e.radius,e.length,e.capSegments,e.radialSegments)}}class Yn extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function y(){const _=new L,C=new L;let R=0;const T=(t-e)/n;for(let E=0;E<=r;E++){const v=[],b=E/r,I=b*(t-e)+e;for(let O=0;O<=s;O++){const U=O/s,H=U*l+o,G=Math.sin(H),$=Math.cos(H);C.x=I*G,C.y=-b*n+m,C.z=I*$,h.push(C.x,C.y,C.z),_.set(G,T,$).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-b),v.push(g++)}x.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){const b=x[v][E],I=x[v+1][E],O=x[v+1][E+1],U=x[v][E+1];(e>0||v!==0)&&(u.push(b,I,U),R+=3),(t>0||v!==r-1)&&(u.push(I,O,U),R+=3)}c.addGroup(p,R,0),p+=R}function M(_){const C=g,R=new ae,T=new L;let E=0;const v=_===!0?e:t,b=_===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const I=g;for(let O=0;O<=s;O++){const H=O/s*l+o,G=Math.cos(H),$=Math.sin(H);T.x=v*$,T.y=m*b,T.z=v*G,h.push(T.x,T.y,T.z),d.push(0,b,0),R.x=G*.5+.5,R.y=$*.5*b+.5,f.push(R.x,R.y),g++}for(let O=0;O<s;O++){const U=C+O,H=I+O;_===!0?u.push(H,H+1,U):u.push(H+1,H,U),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hu extends Gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new L,_=new L,C=new L;for(let R=0;R<t.length;R+=3)f(t[R+0],M),f(t[R+1],_),f(t[R+2],C),l(M,_,C,y)}function l(y,M,_,C){const R=C+1,T=[];for(let E=0;E<=R;E++){T[E]=[];const v=y.clone().lerp(_,E/R),b=M.clone().lerp(_,E/R),I=R-E;for(let O=0;O<=I;O++)O===0&&E===R?T[E][O]=v:T[E][O]=v.clone().lerp(b,O/I)}for(let E=0;E<R;E++)for(let v=0;v<2*(R-E)-1;v++){const b=Math.floor(v/2);v%2===0?(d(T[E][b+1]),d(T[E+1][b]),d(T[E][b])):(d(T[E][b+1]),d(T[E+1][b+1]),d(T[E+1][b]))}}function c(y){const M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){const y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const _=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;a.push(_,1-C)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const M=a[y+0],_=a[y+2],C=a[y+4],R=Math.max(M,_,C),T=Math.min(M,_,C);R>.9&&T<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const y=new L,M=new L,_=new L,C=new L,R=new ae,T=new ae,E=new ae;for(let v=0,b=0;v<r.length;v+=9,b+=6){y.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),R.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),C.copy(y).add(M).add(_).divideScalar(3);const I=m(C);x(R,b+0,y,I),x(T,b+2,M,I),x(E,b+4,_,I)}}function x(y,M,_,C){C<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.vertices,e.indices,e.radius,e.details)}}class du extends hu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new du(e.radius,e.detail)}}class Sf extends Ec{constructor(e){super(e),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ec().fromJSON(s))}return this}}class W0{static triangulate(e,t,n=2){const s=t&&t.length,r=s?t[0]*n:e.length;let a=Ef(e,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,u,h,d,f,g;if(s&&(a=Y0(e,t,a,n)),e.length>80*n){l=u=e[0],c=h=e[1];for(let x=n;x<r;x+=n)d=e[x],f=e[x+1],d<l&&(l=d),f<c&&(c=f),d>u&&(u=d),f>h&&(h=f);g=Math.max(u-l,h-c),g=g!==0?32767/g:0}return qr(a,o,n,l,c,g,0),o}}function Ef(i,e,t,n,s){let r,a;if(s===ag(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Eh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Eh(r,i[r],i[r+1],a);return a&&Eo(a,a.next)&&(jr(a),a=a.next),a}function us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Eo(t,t.next)||St(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&eg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?K0(i,n,s,r):X0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$0(us(i),e,t),qr(i,e,t,n,s,r,2)):a===2&&q0(i,e,t,n,s,r):qr(us(i),e,t,n,s,r,1);break}}}function X0(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Fs(s,o,r,l,a,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,x=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=wc(f,g,e,t,n),y=wc(x,m,e,t,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Fs(o,u,l,h,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Fs(o,u,l,h,c,d,_.x,_.y)&&St(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Fs(o,u,l,h,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Fs(o,u,l,h,c,d,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $0(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Eo(s,r)&&wf(s,n,n.next,r)&&Yr(s,r)&&Yr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),jr(n),jr(n.next),n=i=r),n=n.next}while(n!==i);return us(n)}function q0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ig(a,o)){let l=Tf(a,o);a=us(a,a.next),l=us(l,l.next),qr(a,e,t,n,s,r,0),qr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Y0(i,e,t,n){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ef(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ng(c));for(s.sort(j0),r=0;r<s.length;r++)t=Z0(s[r],t);return t}function j0(i,e){return i.x-e.x}function Z0(i,e){const t=J0(i,e);if(!t)return e;const n=Tf(t,i);return us(n,n.next),us(t,t.next)}function J0(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Fs(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Yr(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Q0(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function Q0(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function eg(i,e,t,n){let s=i;do s.z===0&&(s.z=wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ng(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fs(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ig(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sg(i,e)&&(Yr(i,e)&&Yr(e,i)&&rg(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Eo(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Eo(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){const s=Ha(St(i,e,t)),r=Ha(St(i,e,n)),a=Ha(St(t,n,i)),o=Ha(St(t,n,e));return!!(s!==r&&a!==o||s===0&&za(i,t,e)||r===0&&za(i,n,e)||a===0&&za(t,i,n)||o===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ha(i){return i>0?1:i<0?-1:0}function sg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function rg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tf(i,e){const t=new Tc(i.i,i.x,i.y),n=new Tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eh(i,e,t,n){const s=new Tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ag(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Br{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Br.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];wh(e),Th(n,e);let a=e.length;t.forEach(wh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Th(n,t[l]);const o=W0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function wh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class xn extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const y=p*d-a;for(let M=0;M<c;M++){const _=M*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,_=y+c*(p+1),C=y+1+c*(p+1),R=y+1+c*p;f.push(M,_,R),f.push(_,C,R)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class fu extends Gt{constructor(e=new Sf([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(u){const h=s.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;Br.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Br.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Br.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],M=y[0]+h,_=y[1]+h,C=y[2]+h;n.push(M,_,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return og(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new fu(n,e.curveSegments)}}function og(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class wo extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const R=C/t;h.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-M),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const M=u[p][y+1],_=u[p][y],C=u[p+1][y],R=u[p+1][y+1];(p!==0||a>0)&&f.push(M,_,R),(p!==n-1||l<Math.PI)&&f.push(_,C,R)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ft extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ei extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lg extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cg extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Va(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ah(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Af(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ua{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class dg extends ua{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Us,endingEnd:Us}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=e,o=2*t-n;break;case uo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Os:a=e,l=2*n-t;break;case uo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let C=0;C!==o;++C)r[C]=p*a[u+C]+y*a[c+C]+M*a[l+C]+_*a[h+C];return r}}class Cf extends ua{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class fg extends ua{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ti{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case Xr:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ug(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Xr;class or extends ti{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Wr;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class Rf extends ti{}Rf.prototype.ValueTypeName="color";class ir extends ti{}ir.prototype.ValueTypeName="number";class pg extends ua{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class sr extends ti{InterpolantFactoryMethodLinear(e){return new pg(this.times,this.values,this.getValueSize(),e)}}sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;class lr extends ti{constructor(e,t,n){super(e,t,n)}}lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Wr;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends ti{}rr.prototype.ValueTypeName="vector";class Ac{constructor(e="",t=-1,n=[],s=Qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(gg(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=hg(l);l=Ah(l,1,u),c=Ah(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ir(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,x){if(f.length!==0){const m=[],p=[];Af(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const M=d[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new ir(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{const f=".bones["+t[h].name+"]";n(rr,f+".position",d,"pos",s),n(sr,f+".quaternion",d,"rot",s),n(rr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function mg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return Rf;case"quaternion":return sr;case"bool":case"boolean":return or;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=mg(i.type);if(i.times===void 0){const t=[],n=[];Af(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class xg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const _g=new xg;class cr{constructor(e){this.manager=e!==void 0?e:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class vg extends Error{constructor(e,t){super(e),this.response=t}}class Pf extends cr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ci.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:s});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ci[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const m=new ReadableStream({start(p){y();function y(){h.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let R=0,T=u.length;R<T;R++){const E=u[R];E.onProgress&&E.onProgress(C)}p.enqueue(_),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new vg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ci.add(e,c);const u=ci[e];delete ci[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=ci[e];if(u===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class yg extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ci.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Kr("img");function l(){u(),Ci.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class pu extends cr{constructor(e){super(e)}load(e,t,n,s){const r=new Nt,a=new yg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class To extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class If extends To{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const hl=new Be,Ch=new L,Rh=new L;class mu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new su,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Mg extends mu{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class bg extends To{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ph=new Be,Sr=new L,dl=new L;class Sg extends mu{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),dl.copy(n.position),dl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dl),n.updateMatrixWorld(),s.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}}class hs extends To{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gu extends uf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Eg extends mu{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ws extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Eg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class wg extends cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ci.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ci.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(e,l),r.manager.itemStart(e)}}class Tg extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Ag{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Cn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;Cn.multiplyQuaternionsFlat(e,a,e,t,e,n),Cn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const xu="\\[\\]\\.:\\/",Cg=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",Rg="[^"+xu.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",_u),Ig=/(WCOD+)?/.source.replace("WCOD",Rg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Ng=new RegExp("^"+Pg+Ig+Lg+Dg+"$"),Ug=["material","materials","bones","map"];class Og{constructor(e,t,n){const s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(e){const t=Ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Og;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fg{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Us,endingEnd:Us};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=xm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case vm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Qc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===_m;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===gm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Os,s.endingEnd=Os):(e?s.endingStart=this.zeroSlopeAtStart?Os:Us:s.endingStart=uo,t?s.endingEnd=this.zeroSlopeAtEnd?Os:Us:s.endingEnd=uo)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Bg=new Float32Array(1);class Ao extends ds{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const x=t&&t._propertyBindings[h].binding.parsedPath;g=new Ag(ot.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Cf(new Float32Array(2),new Float32Array(2),1,Bg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Ac.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Qc),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new Fg(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Ac.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Ih(i,e,t,n){const s=kg(n);switch(t){case $d:return i*e;case Yd:return i*e;case jd:return i*e*2;case Yc:return i*e/s.components*s.byteLength;case jc:return i*e/s.components*s.byteLength;case Zd:return i*e*2/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case qd:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Jc:return i*e*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:case jl:return Math.max(i,16)*Math.max(e,8)/4;case $l:case Yl:return Math.max(i,8)*Math.max(e,8)/2;case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case no:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jd:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(i){switch(i){case _i:case Wd:return{byteLength:1,components:1};case Gr:case Xd:case ca:return{byteLength:2,components:1};case $c:case qc:return{byteLength:2,components:4};case ls:case Kc:case zn:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zg(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ex=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ux=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,w_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,N_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Y_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_v=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:Hg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:Kg,aomap_fragment:$g,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:jg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:Qg,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ax,color_pars_fragment:ox,color_pars_vertex:lx,color_vertex:cx,common:ux,cube_uv_reflection_fragment:hx,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:_x,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:Mx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Dx,envmap_vertex:Sx,fog_vertex:Ex,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Ox,lights_phong_pars_fragment:Fx,lights_physical_fragment:Bx,lights_physical_pars_fragment:kx,lights_fragment_begin:zx,lights_fragment_maps:Hx,lights_fragment_end:Vx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:Kx,map_fragment:$x,map_pars_fragment:qx,map_particle_fragment:Yx,map_particle_pars_fragment:jx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Qx,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:a_,normal_pars_vertex:o_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:f_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:__,dithering_pars_fragment:v_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:S_,shadowmap_vertex:E_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:C_,skinnormal_vertex:R_,specularmap_fragment:P_,specularmap_pars_fragment:I_,tonemapping_fragment:L_,tonemapping_pars_fragment:D_,transmission_fragment:N_,transmission_pars_fragment:U_,uv_pars_fragment:O_,uv_pars_vertex:F_,uv_vertex:B_,worldpos_vertex:k_,background_vert:z_,background_frag:H_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:X_,depth_vert:K_,depth_frag:$_,distanceRGBA_vert:q_,distanceRGBA_frag:Y_,equirect_vert:j_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:Q_,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:uv,meshphysical_frag:hv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:_v,sprite_frag:vv},oe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Kn={basic:{uniforms:en([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:en([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:en([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:en([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:en([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:en([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:en([oe.points,oe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:en([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:en([oe.common,oe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:en([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:en([oe.sprite,oe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:en([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:en([oe.lights,oe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Kn.physical={uniforms:en([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ga={r:0,b:0,g:0},$i=new Gn,yv=new Be;function Mv(i,e,t,n,s,r,a){const o=new Ie(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1;const C=g(M);C===null?p(o,l):C&&C.isColor&&(p(C,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===Mo)?(u===void 0&&(u=new xe(new yt(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:nr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$i.copy(_.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler($i)),u.material.toneMapped=Je.getTransfer(C.colorSpace)!==dt,(h!==C||d!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new xe(new xn(2,2),new Oi({name:"BackgroundMaterial",uniforms:nr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(C.colorSpace)!==dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Ga,cf(i)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,_,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:m,dispose:y}}function bv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(b,I,O,U,H){let G=!1;const $=h(U,O,I);r!==$&&(r=$,c(r.object)),G=f(b,U,O,H),G&&g(b,U,O,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(b,I,O,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,I,O){const U=O.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let G=H[I.id];G===void 0&&(G={},H[I.id]=G);let $=G[U];return $===void 0&&($=d(l()),G[U]=$),$}function d(b){const I=[],O=[],U=[];for(let H=0;H<t;H++)I[H]=0,O[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,I,O,U){const H=r.attributes,G=I.attributes;let $=0;const ee=O.getAttributes();for(const K in ee)if(ee[K].location>=0){const pe=H[K];let Se=G[K];if(Se===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),pe===void 0||pe.attribute!==Se||Se&&pe.data!==Se.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function g(b,I,O,U){const H={},G=I.attributes;let $=0;const ee=O.getAttributes();for(const K in ee)if(ee[K].location>=0){let pe=G[K];pe===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(pe=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(pe=b.instanceColor));const Se={};Se.attribute=pe,pe&&pe.data&&(Se.data=pe.data),H[K]=Se,$++}r.attributes=H,r.attributesNum=$,r.index=U}function x(){const b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){const O=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;O[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),H[b]!==I&&(i.vertexAttribDivisor(b,I),H[b]=I)}function y(){const b=r.newAttributes,I=r.enabledAttributes;for(let O=0,U=I.length;O<U;O++)I[O]!==b[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function M(b,I,O,U,H,G,$){$===!0?i.vertexAttribIPointer(b,I,O,H,G):i.vertexAttribPointer(b,I,O,U,H,G)}function _(b,I,O,U){x();const H=U.attributes,G=O.getAttributes(),$=I.defaultAttributeValues;for(const ee in G){const K=G[ee];if(K.location>=0){let re=H[ee];if(re===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){const pe=re.normalized,Se=re.itemSize,Pe=e.get(re);if(Pe===void 0)continue;const ke=Pe.buffer,Y=Pe.type,se=Pe.bytesPerElement,Me=Y===i.INT||Y===i.UNSIGNED_INT||re.gpuType===Kc;if(re.isInterleavedBufferAttribute){const ue=re.data,Le=ue.stride,it=re.offset;if(ue.isInstancedInterleavedBuffer){for(let Ne=0;Ne<K.locationSize;Ne++)p(K.location+Ne,ue.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ne=0;Ne<K.locationSize;Ne++)m(K.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let Ne=0;Ne<K.locationSize;Ne++)M(K.location+Ne,Se/K.locationSize,Y,pe,Le*se,(it+Se/K.locationSize*Ne)*se,Me)}else{if(re.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)p(K.location+ue,re.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<K.locationSize;ue++)m(K.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ue=0;ue<K.locationSize;ue++)M(K.location+ue,Se/K.locationSize,Y,pe,Se*se,Se/K.locationSize*ue*se,Me)}}else if($!==void 0){const pe=$[ee];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(K.location,pe);break;case 3:i.vertexAttrib3fv(K.location,pe);break;case 4:i.vertexAttrib4fv(K.location,pe);break;default:i.vertexAttrib1fv(K.location,pe)}}}}y()}function C(){E();for(const b in n){const I=n[b];for(const O in I){const U=I[O];for(const H in U)u(U[H].object),delete U[H];delete I[O]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const O in I){const U=I[O];for(const H in U)u(U[H].object),delete U[H];delete I[O]}delete n[b.id]}function T(b){for(const I in n){const O=n[I];if(O[b.id]===void 0)continue;const U=O[b.id];for(const H in U)u(U[H].object),delete U[H];delete O[b.id]}}function E(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Sv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ev(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const E=T===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==_i&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function wv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new es,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,M=y*4;let _=p.clippingState||null;l.value=_,_=u(g,d,M,f);for(let C=0;C!==M;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Tv(i){let e=new WeakMap;function t(a,o){return o===Xl?a.mapping=js:o===Kl&&(a.mapping=Zs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xl||o===Kl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new y0(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Bs=4,Lh=[.125,.215,.35,.446,.526,.582],is=20,fl=new gu,Dh=new Ie;let pl=null,ml=0,gl=0,xl=!1;const ts=(1+Math.sqrt(5))/2,Ls=1/ts,Nh=[new L(-ts,Ls,0),new L(ts,Ls,0),new L(-Ls,0,ts),new L(Ls,0,ts),new L(0,ts,-Ls),new L(0,ts,Ls),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Av=new L;class Cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Av}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=xl,e.scissorTest=!1,Wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ca,format:wn,colorSpace:nn,depthBuffer:!1},s=Uh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cv(r)),this._blurMaterial=Rv(r,e,t)}return s}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,fl)}_sceneToCubeUV(e,t,n,s,r){const l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Dh),h.toneMapping=Ii,h.autoClear=!1;const g=new ht({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),x=new xe(new yt,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Dh),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const _=this._cubeSize;Wa(s,M*_,y>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(x,l),h.render(e,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===js||e.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,fl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nh[(s-r-1)%Nh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);const p=[];let y=0;for(let T=0;T<is;++T){const E=T/x,v=Math.exp(-E*E/2);p.push(v),T===0?y+=v:T<m&&(y+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],C=3*_*(s>M-Bs?s-M+Bs:0),R=4*(this._cubeSize-_);Wa(t,C,R,3*_,2*_),l.setRenderTarget(t),l.render(h,fl)}}function Cv(i){const e=[],t=[],n=[];let s=i;const r=i-Bs+1+Lh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Bs?l=Lh[a-i+Bs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){const T=R%3*2/3-1,E=R>2?0:-1,v=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(v,x*g*R),M.set(d,m*g*R);const b=[R,R,R,R,R,R];_.set(b,p*g*R)}const C=new Gt;C.setAttribute("position",new Vt(y,x)),C.setAttribute("uv",new Vt(M,m)),C.setAttribute("faceIndex",new Vt(_,p)),e.push(C),s>Bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uh(i,e,t){const n=new cs(i,e,t);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Rv(i,e,t){const n=new Float32Array(is),s=new L(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Oh(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Fh(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function vu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Xl||l===Kl,u=l===js||l===Zs;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Cc(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Cc(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Iv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lv(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){const C=y[M+0],R=y[M+1],T=y[M+2];d.push(C,R,R,T,T,C)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const C=M+0,R=M+1,T=M+2;d.push(C,R,R,T,T,C)}}else return;const m=new(nf(d)?lf:of)(d,1);m.version=x;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Dv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Nv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uv(i,e,t){const n=new WeakMap,s=new st;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const T=new Float32Array(C*R*4*h),E=new sf(T,C,R,h);E.type=zn,E.needsUpdate=!0;const v=_*4;for(let I=0;I<h;I++){const O=p[I],U=y[I],H=M[I],G=C*R*4*I;for(let $=0;$<O.count;$++){const ee=$*v;g===!0&&(s.fromBufferAttribute(O,$),T[G+ee+0]=s.x,T[G+ee+1]=s.y,T[G+ee+2]=s.z,T[G+ee+3]=0),x===!0&&(s.fromBufferAttribute(U,$),T[G+ee+4]=s.x,T[G+ee+5]=s.y,T[G+ee+6]=s.z,T[G+ee+7]=0),m===!0&&(s.fromBufferAttribute(H,$),T[G+ee+8]=s.x,T[G+ee+9]=s.y,T[G+ee+10]=s.z,T[G+ee+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new ae(C,R)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ov(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Df=new Nt,Bh=new _f(1,1),Nf=new sf,Uf=new i0,Of=new hf,kh=[],zh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Gh=new Float32Array(4);function ur(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Co(i,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Hv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Gh.set(n),i.uniformMatrix2fv(this.addr,!1,Gh),Ot(t,n)}}function Vv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Ot(t,n)}}function Gv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Ot(t,n)}}function Wv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function Kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function $v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function qv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function jv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function Zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function Jv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bh.compareFunction=tf,r=Bh):r=Df,t.setTexture2D(e||r,s)}function Qv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uf,s)}function ey(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Of,s)}function ty(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nf,s)}function ny(i){switch(i){case 5126:return Fv;case 35664:return Bv;case 35665:return kv;case 35666:return zv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return Kv;case 35669:case 35673:return $v;case 5125:return qv;case 36294:return Yv;case 36295:return jv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}function iy(i,e){i.uniform1fv(this.addr,e)}function sy(i,e){const t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function ry(i,e){const t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function ay(i,e){const t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function oy(i,e){const t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ly(i,e){const t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cy(i,e){const t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uy(i,e){i.uniform1iv(this.addr,e)}function hy(i,e){i.uniform2iv(this.addr,e)}function dy(i,e){i.uniform3iv(this.addr,e)}function fy(i,e){i.uniform4iv(this.addr,e)}function py(i,e){i.uniform1uiv(this.addr,e)}function my(i,e){i.uniform2uiv(this.addr,e)}function gy(i,e){i.uniform3uiv(this.addr,e)}function xy(i,e){i.uniform4uiv(this.addr,e)}function _y(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Df,r[a])}function vy(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uf,r[a])}function yy(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Of,r[a])}function My(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nf,r[a])}function by(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return uy;case 35667:case 35671:return hy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return My}}class Sy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ny(t.type)}}class Ey{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=by(t.type)}}class wy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Wh(i,e){i.seq.push(e),i.map[e.id]=e}function Ty(i,e,t){const n=i.name,s=n.length;for(_l.lastIndex=0;;){const r=_l.exec(n),a=_l.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wh(t,c===void 0?new Sy(o,i,e):new Ey(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new wy(o),Wh(t,h)),t=h}}}class io{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ty(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Xh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ay=37297;let Cy=0;function Ry(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Kh=new Ve;function Py(i){Je._getMatrix(Kh,Je.workingColorSpace,i);const e=`mat3( ${Kh.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case ho:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $h(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ry(i.getShaderSource(e),a)}else return s}function Iy(i,e){const t=Py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ly(i,e){let t;switch(e){case cm:t="Linear";break;case um:t="Reinhard";break;case hm:t="Cineon";break;case Hd:t="ACESFilmic";break;case fm:t="AgX";break;case pm:t="Neutral";break;case dm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xa=new L;function Dy(){Je.getLuminanceCoefficients(Xa);const i=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Uy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lr(i){return i!==""}function qh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(Fy,ky)}const By=new Map;function ky(i,e){let t=We[e];if(t===void 0){const n=By.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rc(t)}const zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(zy,Hy)}function Hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Vy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===kd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Zs:e="ENVMAP_TYPE_CUBE";break;case Mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Xy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zd:e="ENVMAP_BLENDING_MULTIPLY";break;case om:e="ENVMAP_BLENDING_MIX";break;case lm:e="ENVMAP_BLENDING_ADD";break}return e}function Ky(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $y(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Vy(t),c=Gy(t),u=Wy(t),h=Xy(t),d=Ky(t),f=Ny(t),g=Uy(r),x=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),p=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?We.tonemapping_pars_fragment:"",t.toneMapping!==Ii?Ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Rc(a),a=qh(a,t),a=Yh(a,t),o=Rc(o),o=qh(o,t),o=Yh(o,t),a=jh(a),o=jh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+a,_=y+p+o,C=Xh(s,s.VERTEX_SHADER,M),R=Xh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(R).trim();let G=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,R);else{const ee=$h(s,C,"vertex"),K=$h(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ee+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||H==="")&&($=!1);$&&(I.diagnostics={runnable:G,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(C),s.deleteShader(R),E=new io(s,x),v=Oy(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Ay)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}let qy=0;class Yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new jy(e),t.set(e,n)),n}}class jy{constructor(e){this.id=qy++,this.code=e,this.usedTimes=0}}function Zy(i,e,t,n,s,r,a){const o=new rf,l=new Yy,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,I,O,U){const H=O.fog,G=U.geometry,$=v.isMeshStandardMaterial?O.environment:null,ee=(v.isMeshStandardMaterial?t:e).get(v.envMap||$),K=ee&&ee.mapping===Mo?ee.image.height:null,re=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=pe!==void 0?pe.length:0;let Pe=0;G.morphAttributes.position!==void 0&&(Pe=1),G.morphAttributes.normal!==void 0&&(Pe=2),G.morphAttributes.color!==void 0&&(Pe=3);let ke,Y,se,Me;if(re){const ct=Kn[re];ke=ct.vertexShader,Y=ct.fragmentShader}else ke=v.vertexShader,Y=v.fragmentShader,l.update(v),se=l.getVertexShaderID(v),Me=l.getFragmentShaderID(v);const ue=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),it=U.isInstancedMesh===!0,Ne=U.isBatchedMesh===!0,Ct=!!v.map,bt=!!v.matcap,qe=!!ee,N=!!v.aoMap,_n=!!v.lightMap,Ye=!!v.bumpMap,je=!!v.normalMap,we=!!v.displacementMap,xt=!!v.emissiveMap,Ee=!!v.metalnessMap,P=!!v.roughnessMap,S=v.anisotropy>0,V=v.clearcoat>0,Z=v.dispersion>0,te=v.iridescence>0,j=v.sheen>0,be=v.transmission>0,he=S&&!!v.anisotropyMap,ge=V&&!!v.clearcoatMap,et=V&&!!v.clearcoatNormalMap,ie=V&&!!v.clearcoatRoughnessMap,_e=te&&!!v.iridescenceMap,De=te&&!!v.iridescenceThicknessMap,Ue=j&&!!v.sheenColorMap,ve=j&&!!v.sheenRoughnessMap,Ze=!!v.specularMap,Ge=!!v.specularColorMap,gt=!!v.specularIntensityMap,F=be&&!!v.transmissionMap,le=be&&!!v.thicknessMap,q=!!v.gradientMap,J=!!v.alphaMap,fe=v.alphaTest>0,de=!!v.alphaHash,He=!!v.extensions;let Et=Ii;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Et=i.toneMapping);const Wt={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:Y,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:Me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&U._colorsTexture!==null,instancing:it,instancingColor:it&&U.instanceColor!==null,instancingMorph:it&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:nn,alphaToCoverage:!!v.alphaToCoverage,map:Ct,matcap:bt,envMap:qe,envMapMode:qe&&ee.mapping,envMapCubeUVHeight:K,aoMap:N,lightMap:_n,bumpMap:Ye,normalMap:je,displacementMap:d&&we,emissiveMap:xt,normalMapObjectSpace:je&&v.normalMapType===Sm,normalMapTangentSpace:je&&v.normalMapType===ef,metalnessMap:Ee,roughnessMap:P,anisotropy:S,anisotropyMap:he,clearcoat:V,clearcoatMap:ge,clearcoatNormalMap:et,clearcoatRoughnessMap:ie,dispersion:Z,iridescence:te,iridescenceMap:_e,iridescenceThicknessMap:De,sheen:j,sheenColorMap:Ue,sheenRoughnessMap:ve,specularMap:Ze,specularColorMap:Ge,specularIntensityMap:gt,transmission:be,transmissionMap:F,thicknessMap:le,gradientMap:q,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:fe,alphaHash:de,combine:v.combine,mapUv:Ct&&x(v.map.channel),aoMapUv:N&&x(v.aoMap.channel),lightMapUv:_n&&x(v.lightMap.channel),bumpMapUv:Ye&&x(v.bumpMap.channel),normalMapUv:je&&x(v.normalMap.channel),displacementMapUv:we&&x(v.displacementMap.channel),emissiveMapUv:xt&&x(v.emissiveMap.channel),metalnessMapUv:Ee&&x(v.metalnessMap.channel),roughnessMapUv:P&&x(v.roughnessMap.channel),anisotropyMapUv:he&&x(v.anisotropyMap.channel),clearcoatMapUv:ge&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:et&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(v.sheenRoughnessMap.channel),specularMapUv:Ze&&x(v.specularMap.channel),specularColorMapUv:Ge&&x(v.specularColorMap.channel),specularIntensityMapUv:gt&&x(v.specularIntensityMap.channel),transmissionMapUv:F&&x(v.transmissionMap.channel),thicknessMapUv:le&&x(v.thicknessMap.channel),alphaMapUv:J&&x(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(je||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Ct||J),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Le,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Ct&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zt,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function p(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(y(b,v),M(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function y(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function _(v){const b=g[v.type];let I;if(b){const O=Kn[b];I=g0.clone(O.uniforms)}else I=v.uniforms;return I}function C(v,b){let I;for(let O=0,U=u.length;O<U;O++){const H=u[O];if(H.cacheKey===b){I=H,++I.usedTimes;break}}return I===void 0&&(I=new $y(i,b,v,r),u.push(I)),I}function R(v){if(--v.usedTimes===0){const b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function T(v){l.remove(v)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:T,programs:u,dispose:E}}function Jy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){const p=a(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){const p=a(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Qy),n.length>1&&n.sort(d||Jh),s.length>1&&s.sort(d||Jh)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function eM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Qh,i.set(n,[a])):s>=r.length?(a=new Qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function nM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let iM=0;function sM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rM(i){const e=new tM,t=nM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Be,a=new Be;function o(c){let u=0,h=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,M=0,_=0,C=0,R=0,T=0;c.sort(sM);for(let v=0,b=c.length;v<b;v++){const I=c[v],O=I.color,U=I.intensity,H=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=O.r*U,h+=O.g*U,d+=O.b*U;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],U);T++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,K=t.get(I);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=$,f++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(O).multiplyScalar(U),$.distance=H,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[x]=$;const ee=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,ee.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=ee.matrix,I.castShadow){const K=t.get(I);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=G,_++}x++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(O).multiplyScalar(U),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const ee=I.shadow,K=t.get(I);K.shadowIntensity=ee.intensity,K.shadowBias=ee.bias,K.shadowNormalBias=ee.normalBias,K.shadowRadius=ee.radius,K.shadowMapSize=ee.mapSize,K.shadowCameraNear=ee.camera.near,K.shadowCameraFar=ee.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(U),$.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==C||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=C,E.numLightProbes=T,n.version=iM++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function ed(i){const e=new rM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function aM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cM(i,e,t){let n=new su;const s=new ae,r=new ae,a=new st,o=new lg({depthPacking:bm}),l=new cg,c={},u=t.maxTextureSize,h={[xi]:jt,[jt]:xi,[zt]:zt},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:oM,fragmentShader:lM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Gt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bd;let p=this.type;this.render=function(R,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const v=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Pi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=p!==hi&&this.type===hi,H=p===hi&&this.type!==hi;for(let G=0,$=R.length;G<$;G++){const ee=R[G],K=ee.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const re=K.getFrameExtents();if(s.multiply(re),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,K.mapSize.y=r.y)),K.map===null||U===!0||H===!0){const Se=this.type!==hi?{minFilter:tn,magFilter:tn}:{};K.map!==null&&K.map.dispose(),K.map=new cs(s.x,s.y,Se),K.map.texture.name=ee.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const pe=K.getViewportCount();for(let Se=0;Se<pe;Se++){const Pe=K.getViewport(Se);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),O.viewport(a),K.updateMatrices(ee,Se),n=K.getFrustum(),_(T,E,K.camera,ee,this.type)}K.isPointLightShadow!==!0&&this.type===hi&&y(K,E),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,b,I)};function y(R,T){const E=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new cs(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,E,f,x,null)}function M(R,T,E,v){let b=null;const I=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)b=I;else if(b=E.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=b.uuid,U=T.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let G=H[U];G===void 0&&(G=b.clone(),H[U]=G,T.addEventListener("dispose",C)),b=G}if(b.visible=T.visible,b.wireframe=T.wireframe,v===hi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=E}return b}function _(R,T,E,v,b){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===hi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const U=e.update(R),H=R.material;if(Array.isArray(H)){const G=U.groups;for(let $=0,ee=G.length;$<ee;$++){const K=G[$],re=H[K.materialIndex];if(re&&re.visible){const pe=M(R,re,v,b);R.onBeforeShadow(i,R,T,E,U,pe,K),i.renderBufferDirect(E,null,U,pe,R,K),R.onAfterShadow(i,R,T,E,U,pe,K)}}}else if(H.visible){const G=M(R,H,v,b);R.onBeforeShadow(i,R,T,E,U,G,null),i.renderBufferDirect(E,null,U,G,R,null),R.onAfterShadow(i,R,T,E,U,G,null)}}const O=R.children;for(let U=0,H=O.length;U<H;U++)_(O[U],T,E,v,b)}function C(R){R.target.removeEventListener("dispose",C);for(const E in c){const v=c[E],b=R.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}const uM={[Bl]:kl,[zl]:Gl,[Hl]:Wl,[Ys]:Vl,[kl]:Bl,[Gl]:zl,[Wl]:Hl,[Vl]:Ys};function hM(i,e){function t(){let F=!1;const le=new st;let q=null;const J=new st(0,0,0,0);return{setMask:function(fe){q!==fe&&!F&&(i.colorMask(fe,fe,fe,fe),q=fe)},setLocked:function(fe){F=fe},setClear:function(fe,de,He,Et,Wt){Wt===!0&&(fe*=Et,de*=Et,He*=Et),le.set(fe,de,He,Et),J.equals(le)===!1&&(i.clearColor(fe,de,He,Et),J.copy(le))},reset:function(){F=!1,q=null,J.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,q=null,J=null,fe=null;return{setReversed:function(de){if(le!==de){const He=e.get("EXT_clip_control");le?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const Et=fe;fe=null,this.setClear(Et)}le=de},getReversed:function(){return le},setTest:function(de){de?ue(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(de){q!==de&&!F&&(i.depthMask(de),q=de)},setFunc:function(de){if(le&&(de=uM[de]),J!==de){switch(de){case Bl:i.depthFunc(i.NEVER);break;case kl:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=de}},setLocked:function(de){F=de},setClear:function(de){fe!==de&&(le&&(de=1-de),i.clearDepth(de),fe=de)},reset:function(){F=!1,q=null,J=null,fe=null,le=!1}}}function s(){let F=!1,le=null,q=null,J=null,fe=null,de=null,He=null,Et=null,Wt=null;return{setTest:function(ct){F||(ct?ue(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ct){le!==ct&&!F&&(i.stencilMask(ct),le=ct)},setFunc:function(ct,Pn,ii){(q!==ct||J!==Pn||fe!==ii)&&(i.stencilFunc(ct,Pn,ii),q=ct,J=Pn,fe=ii)},setOp:function(ct,Pn,ii){(de!==ct||He!==Pn||Et!==ii)&&(i.stencilOp(ct,Pn,ii),de=ct,He=Pn,Et=ii)},setLocked:function(ct){F=ct},setClear:function(ct){Wt!==ct&&(i.clearStencil(ct),Wt=ct)},reset:function(){F=!1,le=null,q=null,J=null,fe=null,de=null,He=null,Et=null,Wt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,C=null,R=null,T=new Ie(0,0,0),E=0,v=!1,b=null,I=null,O=null,U=null,H=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ee=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=ee>=2);let re=null,pe={};const Se=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),ke=new st().fromArray(Se),Y=new st().fromArray(Pe);function se(F,le,q,J){const fe=new Uint8Array(4),de=i.createTexture();i.bindTexture(F,de),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<q;He++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(le+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return de}const Me={};Me[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Ys),Ye(!1),je(Uu),ue(i.CULL_FACE),N(Pi);function ue(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Le(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function it(F,le){return h[F]!==le?(i.bindFramebuffer(F,le),h[F]=le,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=le),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Ne(F,le){let q=f,J=!1;if(F){q=d.get(le),q===void 0&&(q=[],d.set(le,q));const fe=F.textures;if(q.length!==fe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let de=0,He=fe.length;de<He;de++)q[de]=i.COLOR_ATTACHMENT0+de;q.length=fe.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function Ct(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const bt={[ns]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};bt[Kp]=i.MIN,bt[$p]=i.MAX;const qe={[qp]:i.ZERO,[Yp]:i.ONE,[jp]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[Zp]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[am]:i.ONE_MINUS_CONSTANT_ALPHA};function N(F,le,q,J,fe,de,He,Et,Wt,ct){if(F===Pi){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),F!==Gp){if(F!==m||ct!==v){if((p!==ns||_!==ns)&&(i.blendEquation(i.FUNC_ADD),p=ns,_=ns),ct)switch(F){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dt:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,M=null,C=null,R=null,T.set(0,0,0),E=0,m=F,v=ct}return}fe=fe||le,de=de||q,He=He||J,(le!==p||fe!==_)&&(i.blendEquationSeparate(bt[le],bt[fe]),p=le,_=fe),(q!==y||J!==M||de!==C||He!==R)&&(i.blendFuncSeparate(qe[q],qe[J],qe[de],qe[He]),y=q,M=J,C=de,R=He),(Et.equals(T)===!1||Wt!==E)&&(i.blendColor(Et.r,Et.g,Et.b,Wt),T.copy(Et),E=Wt),m=F,v=!1}function _n(F,le){F.side===zt?Le(i.CULL_FACE):ue(i.CULL_FACE);let q=F.side===jt;le&&(q=!q),Ye(q),F.blending===Hs&&F.transparent===!1?N(Pi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const J=F.stencilWrite;o.setTest(J),J&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function je(F){F!==Hp?(ue(i.CULL_FACE),F!==I&&(F===Uu?i.cullFace(i.BACK):F===Vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),I=F}function we(F){F!==O&&($&&i.lineWidth(F),O=F)}function xt(F,le,q){F?(ue(i.POLYGON_OFFSET_FILL),(U!==le||H!==q)&&(i.polygonOffset(le,q),U=le,H=q)):Le(i.POLYGON_OFFSET_FILL)}function Ee(F){F?ue(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+G-1),re!==F&&(i.activeTexture(F),re=F)}function S(F,le,q){q===void 0&&(re===null?q=i.TEXTURE0+G-1:q=re);let J=pe[q];J===void 0&&(J={type:void 0,texture:void 0},pe[q]=J),(J.type!==F||J.texture!==le)&&(re!==q&&(i.activeTexture(q),re=q),i.bindTexture(F,le||Me[F]),J.type=F,J.texture=le)}function V(){const F=pe[re];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(F){ke.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ke.copy(F))}function ve(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Ze(F,le){let q=c.get(le);q===void 0&&(q=new WeakMap,c.set(le,q));let J=q.get(F);J===void 0&&(J=i.getUniformBlockIndex(le,F.name),q.set(F,J))}function Ge(F,le){const J=c.get(le).get(F);l.get(le)!==J&&(i.uniformBlockBinding(le,J,F.__bindingPointIndex),l.set(le,J))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},re=null,pe={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,C=null,R=null,T=new Ie(0,0,0),E=0,v=!1,b=null,I=null,O=null,U=null,H=null,ke.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Le,bindFramebuffer:it,drawBuffers:Ne,useProgram:Ct,setBlending:N,setMaterial:_n,setFlipSided:Ye,setCullFace:je,setLineWidth:we,setPolygonOffset:xt,setScissorTest:Ee,activeTexture:P,bindTexture:S,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:te,texImage2D:_e,texImage3D:De,updateUBOMapping:Ze,uniformBlockBinding:Ge,texStorage2D:et,texStorage3D:ie,texSubImage2D:j,texSubImage3D:be,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Ue,viewport:ve,reset:gt}}function dM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):Kr("canvas")}function x(P,S,V){let Z=1;const te=Ee(P);if((te.width>V||te.height>V)&&(Z=V/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Z*te.width),be=Math.floor(Z*te.height);h===void 0&&(h=g(j,be));const he=S?g(j,be):h;return he.width=j,he.height=be,he.getContext("2d").drawImage(P,0,0,j,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+be+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,V,Z,te=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=S;if(S===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),S===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),S===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){const be=te?ho:Je.getTransfer(Z);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=be===dt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,S){let V;return P?S===null||S===ls||S===Qs?V=i.DEPTH24_STENCIL8:S===zn?V=i.DEPTH32F_STENCIL8:S===Gr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ls||S===Qs?V=i.DEPTH_COMPONENT24:S===zn?V=i.DEPTH_COMPONENT32F:S===Gr&&(V=i.DEPTH_COMPONENT16),V}function C(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){const S=P.target;S.removeEventListener("dispose",R),E(S),S.isVideoTexture&&u.delete(S)}function T(P){const S=P.target;S.removeEventListener("dispose",T),b(S)}function E(P){const S=n.get(P);if(S.__webglInit===void 0)return;const V=P.source,Z=d.get(V);if(Z){const te=Z[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&v(P),Object.keys(Z).length===0&&d.delete(V)}n.remove(P)}function v(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const V=P.source,Z=d.get(V);delete Z[S.__cacheKey],a.memory.textures--}function b(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let te=0;te<S.__webglFramebuffer[Z].length;te++)i.deleteFramebuffer(S.__webglFramebuffer[Z][te]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=P.textures;for(let Z=0,te=V.length;Z<te;Z++){const j=n.get(V[Z]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(P)}let I=0;function O(){I=0}function U(){const P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function H(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function G(P,S){const V=n.get(P);if(P.isVideoTexture&&we(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,P,S);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function $(P,S){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function ee(P,S){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function K(P,S){const V=n.get(P);if(P.version>0&&V.__version!==P.version){se(V,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}const re={[Js]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},pe={[tn]:i.NEAREST,[Gd]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Se={[Em]:i.NEVER,[Pm]:i.ALWAYS,[wm]:i.LESS,[tf]:i.LEQUAL,[Tm]:i.EQUAL,[Rm]:i.GEQUAL,[Am]:i.GREATER,[Cm]:i.NOTEQUAL};function Pe(P,S){if(S.type===zn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===Za||S.magFilter===Ir||S.magFilter===pi||S.minFilter===mn||S.minFilter===Za||S.minFilter===Ir||S.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,re[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pe[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===tn||S.minFilter!==Ir&&S.minFilter!==pi||S.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ke(P,S){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R));const Z=S.source;let te=d.get(Z);te===void 0&&(te={},d.set(Z,te));const j=H(S);if(j!==P.__cacheKey){te[j]===void 0&&(te[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[j].usedTimes++;const be=te[P.__cacheKey];be!==void 0&&(te[P.__cacheKey].usedTimes--,be.usedTimes===0&&v(S)),P.__cacheKey=j,P.__webglTexture=te[j].texture}return V}function Y(P,S,V){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);const te=ke(P,S),j=S.source;t.bindTexture(Z,P.__webglTexture,i.TEXTURE0+V);const be=n.get(j);if(j.version!==be.__version||te===!0){t.activeTexture(i.TEXTURE0+V);const he=Je.getPrimaries(Je.workingColorSpace),ge=S.colorSpace===Ti?null:Je.getPrimaries(S.colorSpace),et=S.colorSpace===Ti||he===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ie=x(S.image,!1,s.maxTextureSize);ie=xt(S,ie);const _e=r.convert(S.format,S.colorSpace),De=r.convert(S.type);let Ue=M(S.internalFormat,_e,De,S.colorSpace,S.isVideoTexture);Pe(Z,S);let ve;const Ze=S.mipmaps,Ge=S.isVideoTexture!==!0,gt=be.__version===void 0||te===!0,F=j.dataReady,le=C(S,ie);if(S.isDepthTexture)Ue=_(S.format===er,S.type),gt&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ue,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ie.width,ie.height,0,_e,De,null));else if(S.isDataTexture)if(Ze.length>0){Ge&&gt&&t.texStorage2D(i.TEXTURE_2D,le,Ue,Ze[0].width,Ze[0].height);for(let q=0,J=Ze.length;q<J;q++)ve=Ze[q],Ge?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ve.width,ve.height,_e,De,ve.data):t.texImage2D(i.TEXTURE_2D,q,Ue,ve.width,ve.height,0,_e,De,ve.data);S.generateMipmaps=!1}else Ge?(gt&&t.texStorage2D(i.TEXTURE_2D,le,Ue,ie.width,ie.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,_e,De,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ie.width,ie.height,0,_e,De,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ue,Ze[0].width,Ze[0].height,ie.depth);for(let q=0,J=Ze.length;q<J;q++)if(ve=Ze[q],S.format!==wn)if(_e!==null)if(Ge){if(F)if(S.layerUpdates.size>0){const fe=Ih(ve.width,ve.height,S.format,S.type);for(const de of S.layerUpdates){const He=ve.data.subarray(de*fe/ve.data.BYTES_PER_ELEMENT,(de+1)*fe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,de,ve.width,ve.height,1,_e,He)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ve.width,ve.height,ie.depth,_e,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ue,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ve.width,ve.height,ie.depth,_e,De,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ue,ve.width,ve.height,ie.depth,0,_e,De,ve.data)}else{Ge&&gt&&t.texStorage2D(i.TEXTURE_2D,le,Ue,Ze[0].width,Ze[0].height);for(let q=0,J=Ze.length;q<J;q++)ve=Ze[q],S.format!==wn?_e!==null?Ge?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ve.width,ve.height,_e,De,ve.data):t.texImage2D(i.TEXTURE_2D,q,Ue,ve.width,ve.height,0,_e,De,ve.data)}else if(S.isDataArrayTexture)if(Ge){if(gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ue,ie.width,ie.height,ie.depth),F)if(S.layerUpdates.size>0){const q=Ih(ie.width,ie.height,S.format,S.type);for(const J of S.layerUpdates){const fe=ie.data.subarray(J*q/ie.data.BYTES_PER_ELEMENT,(J+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,_e,De,fe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ie.width,ie.height,ie.depth,0,_e,De,ie.data);else if(S.isData3DTexture)Ge?(gt&&t.texStorage3D(i.TEXTURE_3D,le,Ue,ie.width,ie.height,ie.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ie.width,ie.height,ie.depth,0,_e,De,ie.data);else if(S.isFramebufferTexture){if(gt)if(Ge)t.texStorage2D(i.TEXTURE_2D,le,Ue,ie.width,ie.height);else{let q=ie.width,J=ie.height;for(let fe=0;fe<le;fe++)t.texImage2D(i.TEXTURE_2D,fe,Ue,q,J,0,_e,De,null),q>>=1,J>>=1}}else if(Ze.length>0){if(Ge&&gt){const q=Ee(Ze[0]);t.texStorage2D(i.TEXTURE_2D,le,Ue,q.width,q.height)}for(let q=0,J=Ze.length;q<J;q++)ve=Ze[q],Ge?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,_e,De,ve):t.texImage2D(i.TEXTURE_2D,q,Ue,_e,De,ve);S.generateMipmaps=!1}else if(Ge){if(gt){const q=Ee(ie);t.texStorage2D(i.TEXTURE_2D,le,Ue,q.width,q.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ue,_e,De,ie);m(S)&&p(Z),be.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function se(P,S,V){if(S.image.length!==6)return;const Z=ke(P,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const j=n.get(te);if(te.version!==j.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);const be=Je.getPrimaries(Je.workingColorSpace),he=S.colorSpace===Ti?null:Je.getPrimaries(S.colorSpace),ge=S.colorSpace===Ti||be===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const et=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!et&&!ie?_e[J]=x(S.image[J],!0,s.maxCubemapSize):_e[J]=ie?S.image[J].image:S.image[J],_e[J]=xt(S,_e[J]);const De=_e[0],Ue=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),Ze=M(S.internalFormat,Ue,ve,S.colorSpace),Ge=S.isVideoTexture!==!0,gt=j.__version===void 0||Z===!0,F=te.dataReady;let le=C(S,De);Pe(i.TEXTURE_CUBE_MAP,S);let q;if(et){Ge&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ze,De.width,De.height);for(let J=0;J<6;J++){q=_e[J].mipmaps;for(let fe=0;fe<q.length;fe++){const de=q[fe];S.format!==wn?Ue!==null?Ge?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,de.width,de.height,Ue,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,Ze,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,de.width,de.height,Ue,ve,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,Ze,de.width,de.height,0,Ue,ve,de.data)}}}else{if(q=S.mipmaps,Ge&&gt){q.length>0&&le++;const J=Ee(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ze,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Ge?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,Ue,ve,_e[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,_e[J].width,_e[J].height,0,Ue,ve,_e[J].data);for(let fe=0;fe<q.length;fe++){const He=q[fe].image[J].image;Ge?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,He.width,He.height,Ue,ve,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,Ze,He.width,He.height,0,Ue,ve,He.data)}}else{Ge?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,ve,_e[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,Ue,ve,_e[J]);for(let fe=0;fe<q.length;fe++){const de=q[fe];Ge?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Ue,ve,de.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,Ze,Ue,ve,de.image[J])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=te.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Me(P,S,V,Z,te,j){const be=r.convert(V.format,V.colorSpace),he=r.convert(V.type),ge=M(V.internalFormat,be,he,V.colorSpace),et=n.get(S),ie=n.get(V);if(ie.__renderTarget=S,!et.__hasExternalTextures){const _e=Math.max(1,S.width>>j),De=Math.max(1,S.height>>j);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,j,ge,_e,De,S.depth,0,be,he,null):t.texImage2D(te,j,ge,_e,De,0,be,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),je(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,te,ie.__webglTexture,0,Ye(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,te,ie.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const Z=S.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,j=_(S.stencilBuffer,te),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Ye(S);je(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,j,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,P)}else{const Z=S.textures;for(let te=0;te<Z.length;te++){const j=Z[te],be=r.convert(j.format,j.colorSpace),he=r.convert(j.type),ge=M(j.internalFormat,be,he,j.colorSpace),et=Ye(S);V&&je(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,ge,S.width,S.height):je(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);const te=Z.__webglTexture,j=Ye(S);if(S.depthTexture.format===Vs)je(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(S.depthTexture.format===er)je(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function it(P){const S=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=Z}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Le(S.__webglFramebuffer,P)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),ue(S.__webglDepthbuffer[Z],P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ue(S.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(P,S,V){const Z=n.get(P);S!==void 0&&Me(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&it(P)}function Ct(P){const S=P.texture,V=n.get(P),Z=n.get(S);P.addEventListener("dispose",T);const te=P.textures,j=P.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let ge=0;ge<S.mipmaps.length;ge++)V.__webglFramebuffer[he][ge]=i.createFramebuffer()}else V.__webglFramebuffer[he]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)V.__webglFramebuffer[he]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(be)for(let he=0,ge=te.length;he<ge;he++){const et=n.get(te[he]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&je(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<te.length;he++){const ge=te[he];V.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const et=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),_e=M(ge.internalFormat,et,ie,ge.colorSpace,P.isXRRenderTarget===!0),De=Ye(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,_e,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,V.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)Me(V.__webglFramebuffer[he][ge],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else Me(V.__webglFramebuffer[he],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let he=0,ge=te.length;he<ge;he++){const et=te[he],ie=n.get(et);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Pe(i.TEXTURE_2D,et),Me(V.__webglFramebuffer,P,et,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(et)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),Pe(he,S),S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)Me(V.__webglFramebuffer[ge],P,S,i.COLOR_ATTACHMENT0,he,ge);else Me(V.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,he,0);m(S)&&p(he),t.unbindTexture()}P.depthBuffer&&it(P)}function bt(P){const S=P.textures;for(let V=0,Z=S.length;V<Z;V++){const te=S[V];if(m(te)){const j=y(P),be=n.get(te).__webglTexture;t.bindTexture(j,be),p(j),t.unbindTexture()}}}const qe=[],N=[];function _n(P){if(P.samples>0){if(je(P)===!1){const S=P.textures,V=P.width,Z=P.height;let te=i.COLOR_BUFFER_BIT;const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(P),he=S.length>1;if(he)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);const et=n.get(S[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,te,i.NEAREST),l===!0&&(qe.length=0,N.length=0,qe.push(i.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.resolveDepthBuffer===!1&&(qe.push(j),N.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);const et=n.get(S[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ye(P){return Math.min(s.maxSamples,P.samples)}function je(P){const S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function we(P){const S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function xt(P,S){const V=P.colorSpace,Z=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==nn&&V!==Ti&&(Je.getTransfer(V)===dt?(Z!==wn||te!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=K,this.rebindTextures=Ne,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=_n,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=je}function fM(i,e){function t(n,s=Ti){let r;const a=Je.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ca)return i.HALF_FLOAT;if(n===$d)return i.ALPHA;if(n===qd)return i.RGB;if(n===wn)return i.RGBA;if(n===Yd)return i.LUMINANCE;if(n===jd)return i.LUMINANCE_ALPHA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===Zd)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===Ja||n===Qa||n===eo||n===to)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===ql||n===Yl||n===jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Jl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jd||n===gc||n===xc||n===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class gM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Nt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Oi({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xM extends ds{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const x=new gM,m=t.getContextAttributes();let p=null,y=null;const M=[],_=[],C=new ae;let R=null;const T=new $t;T.viewport=new st;const E=new $t;E.viewport=new st;const v=[T,E],b=new Tg;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=M[Y];return se===void 0&&(se=new nl,M[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=M[Y];return se===void 0&&(se=new nl,M[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=M[Y];return se===void 0&&(se=new nl,M[Y]=se),se.getHandSpace()};function U(Y){const se=_.indexOf(Y.inputSource);if(se===-1)return;const Me=M[se];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<M.length;Y++){const se=_[Y];se!==null&&(_[Y]=null,M[Y].disconnect(se))}I=null,O=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ue=null,Le=null;m.depth&&(Le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?er:Vs,ue=m.stencil?Qs:ls);const it={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(it),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new cs(d.textureWidth,d.textureHeight,{format:wn,type:_i,depthTexture:new _f(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cs(f.framebufferWidth,f.framebufferHeight,{format:wn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Y){for(let se=0;se<Y.removed.length;se++){const Me=Y.removed[se],ue=_.indexOf(Me);ue>=0&&(_[ue]=null,M[ue].disconnect(Me))}for(let se=0;se<Y.added.length;se++){const Me=Y.added[se];let ue=_.indexOf(Me);if(ue===-1){for(let it=0;it<M.length;it++)if(it>=_.length){_.push(Me),ue=it;break}else if(_[it]===null){_[it]=Me,ue=it;break}if(ue===-1)break}const Le=M[ue];Le&&Le.connect(Me)}}const $=new L,ee=new L;function K(Y,se,Me){$.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(Me.matrixWorld);const ue=$.distanceTo(ee),Le=se.projectionMatrix.elements,it=Me.projectionMatrix.elements,Ne=Le[14]/(Le[10]-1),Ct=Le[14]/(Le[10]+1),bt=(Le[9]+1)/Le[5],qe=(Le[9]-1)/Le[5],N=(Le[8]-1)/Le[0],_n=(it[8]+1)/it[0],Ye=Ne*N,je=Ne*_n,we=ue/(-N+_n),xt=we*-N;if(se.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ee=Ne+we,P=Ct+we,S=Ye-xt,V=je+(ue-xt),Z=bt*Ct/P*Ee,te=qe*Ct/P*Ee;Y.projectionMatrix.makePerspective(S,V,Z,te,Ee,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function re(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,Me=Y.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),b.near=E.near=T.near=se,b.far=E.far=T.far=Me,(I!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,O=b.far),T.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;const ue=Y.parent,Le=b.cameras;re(b,ue);for(let it=0;it<Le.length;it++)re(Le[it],ue);Le.length===2?K(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),pe(Y,b,ue)};function pe(Y,se,Me){Me===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Se=null;function Pe(Y,se){if(u=se.getViewerPose(c||a),g=se,u!==null){const Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;Me.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let Ne=0;Ne<Me.length;Ne++){const Ct=Me[Ne];let bt=null;if(f!==null)bt=f.getViewport(Ct);else{const N=h.getViewSubImage(d,Ct);bt=N.viewport,Ne===0&&(e.setRenderTargetTextures(y,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(y))}let qe=v[Ne];qe===void 0&&(qe=new $t,qe.layers.enable(Ne),qe.viewport=new st,v[Ne]=qe),qe.matrix.fromArray(Ct.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ct.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(bt.x,bt.y,bt.width,bt.height),Ne===0&&(b.matrix.copy(qe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(qe)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const Ne=h.getDepthInformation(Me[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,s.renderState)}}for(let Me=0;Me<M.length;Me++){const ue=_[Me],Le=M[Me];ue!==null&&Le!==void 0&&Le.update(ue,se,c||a)}Se&&Se(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const ke=new Lf;ke.setAnimationLoop(Pe),this.setAnimationLoop=function(Y){Se=Y},this.dispose=function(){}}}const qi=new Gn,_M=new Be;function vM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,qi.copy(_),qi.x*=-1,qi.y*=-1,qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(qi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yM(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(y,C);const R=e.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function u(y){const M=h();y.__bindingPointIndex=M;const _=i.createBuffer(),C=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],_=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,T=_.length;R<T;R++){const E=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,b=E.length;v<b;v++){const I=E[v];if(f(I,R,v,C)===!0){const O=I.__offset,U=Array.isArray(I.value)?I.value:[I.value];let H=0;for(let G=0;G<U.length;G++){const $=U[G],ee=x($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,O+H,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,H),H+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,C){const R=y.value,T=M+"_"+_;if(C[T]===void 0)return typeof R=="number"||typeof R=="boolean"?C[T]=R:C[T]=R.clone(),!0;{const E=C[T];if(typeof R=="number"||typeof R=="boolean"){if(E!==R)return C[T]=R,!0}else if(E.equals(R)===!1)return E.copy(R),!0}return!1}function g(y){const M=y.uniforms;let _=0;const C=16;for(let T=0,E=M.length;T<E;T++){const v=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,I=v.length;b<I;b++){const O=v[b],U=Array.isArray(O.value)?O.value:[O.value];for(let H=0,G=U.length;H<G;H++){const $=U[H],ee=x($),K=_%C,re=K%ee.boundary,pe=K+re;_+=re,pe!==0&&C-pe<ee.storage&&(_+=C-pe),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=ee.storage}}}const R=_%C;return R>0&&(_+=C-R),y.__size=_,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class MM{constructor(e={}){const{canvas:t=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Ii,this.toneMappingExposure=1;const _=this;let C=!1,R=0,T=0,E=null,v=-1,b=null;const I=new st,O=new st;let U=null;const H=new Ie(0);let G=0,$=t.width,ee=t.height,K=1,re=null,pe=null;const Se=new st(0,0,$,ee),Pe=new st(0,0,$,ee);let ke=!1;const Y=new su;let se=!1,Me=!1;this.transmissionResolutionScale=1;const ue=new Be,Le=new Be,it=new L,Ne=new st,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function qe(){return E===null?K:1}let N=n;function _n(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xc}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),N===null){const B="webgl2";if(N=_n(B,w),N===null)throw _n(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ye,je,we,xt,Ee,P,S,V,Z,te,j,be,he,ge,et,ie,_e,De,Ue,ve,Ze,Ge,gt,F;function le(){Ye=new Iv(N),Ye.init(),Ge=new fM(N,Ye),je=new Ev(N,Ye,e,Ge),we=new hM(N,Ye),je.reverseDepthBuffer&&d&&we.buffers.depth.setReversed(!0),xt=new Nv(N),Ee=new Jy,P=new dM(N,Ye,we,Ee,je,Ge,xt),S=new Tv(_),V=new Pv(_),Z=new zg(N),gt=new bv(N,Z),te=new Lv(N,Z,xt,gt),j=new Ov(N,te,Z,xt),Ue=new Uv(N,je,P),ie=new wv(Ee),be=new Zy(_,S,V,Ye,je,gt,ie),he=new vM(_,Ee),ge=new eM,et=new aM(Ye),De=new Mv(_,S,V,we,j,f,l),_e=new cM(_,j,je),F=new yM(N,xt,je,we),ve=new Sv(N,Ye,xt),Ze=new Dv(N,Ye,xt),xt.programs=be.programs,_.capabilities=je,_.extensions=Ye,_.properties=Ee,_.renderLists=ge,_.shadowMap=_e,_.state=we,_.info=xt}le();const q=new xM(_,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=Ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize($,ee,!1))},this.getSize=function(w){return w.set($,ee)},this.setSize=function(w,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,ee=B,t.width=Math.floor(w*K),t.height=Math.floor(B*K),W===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set($*K,ee*K).floor()},this.setDrawingBufferSize=function(w,B,W){$=w,ee=B,K=W,t.width=Math.floor(w*W),t.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,B,W,X){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,B,W,X),we.viewport(I.copy(Se).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,B,W,X){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,B,W,X),we.scissor(O.copy(Pe).multiplyScalar(K).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(w){we.setScissorTest(ke=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,W=!0){let X=0;if(w){let k=!1;if(E!==null){const ne=E.texture.format;k=ne===Jc||ne===Zc||ne===jc}if(k){const ne=E.texture.type,ce=ne===_i||ne===ls||ne===Gr||ne===Qs||ne===$c||ne===qc,me=De.getClearColor(),ye=De.getClearAlpha(),Oe=me.r,Fe=me.g,Ce=me.b;ce?(g[0]=Oe,g[1]=Fe,g[2]=Ce,g[3]=ye,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Oe,x[1]=Fe,x[2]=Ce,x[3]=ye,N.clearBufferiv(N.COLOR,0,x))}else X|=N.COLOR_BUFFER_BIT}B&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),De.dispose(),ge.dispose(),et.dispose(),Ee.dispose(),S.dispose(),V.dispose(),j.dispose(),gt.dispose(),F.dispose(),be.dispose(),q.dispose(),q.removeEventListener("sessionstart",Eu),q.removeEventListener("sessionend",wu),Hi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=xt.autoReset,B=_e.enabled,W=_e.autoUpdate,X=_e.needsUpdate,k=_e.type;le(),xt.autoReset=w,_e.enabled=B,_e.autoUpdate=W,_e.needsUpdate=X,_e.type=k}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){const B=w.target;B.removeEventListener("dispose",He),Et(B)}function Et(w){Wt(w),Ee.remove(w)}function Wt(w){const B=Ee.get(w).programs;B!==void 0&&(B.forEach(function(W){be.releaseProgram(W)}),w.isShaderMaterial&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,X,k,ne){B===null&&(B=Ct);const ce=k.isMesh&&k.matrixWorld.determinant()<0,me=gp(w,B,W,X,k);we.setMaterial(X,ce);let ye=W.index,Oe=1;if(X.wireframe===!0){if(ye=te.getWireframeAttribute(W),ye===void 0)return;Oe=2}const Fe=W.drawRange,Ce=W.attributes.position;let tt=Fe.start*Oe,rt=(Fe.start+Fe.count)*Oe;ne!==null&&(tt=Math.max(tt,ne.start*Oe),rt=Math.min(rt,(ne.start+ne.count)*Oe)),ye!==null?(tt=Math.max(tt,0),rt=Math.min(rt,ye.count)):Ce!=null&&(tt=Math.max(tt,0),rt=Math.min(rt,Ce.count));const Rt=rt-tt;if(Rt<0||Rt===1/0)return;gt.setup(k,X,me,W,ye);let wt,nt=ve;if(ye!==null&&(wt=Z.get(ye),nt=Ze,nt.setIndex(wt)),k.isMesh)X.wireframe===!0?(we.setLineWidth(X.wireframeLinewidth*qe()),nt.setMode(N.LINES)):nt.setMode(N.TRIANGLES);else if(k.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),we.setLineWidth(Re*qe()),k.isLineSegments?nt.setMode(N.LINES):k.isLineLoop?nt.setMode(N.LINE_LOOP):nt.setMode(N.LINE_STRIP)}else k.isPoints?nt.setMode(N.POINTS):k.isSprite&&nt.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))nt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Re=k._multiDrawStarts,kt=k._multiDrawCounts,at=k._multiDrawCount,In=ye?Z.get(ye).bytesPerElement:1,fs=Ee.get(X).currentProgram.getUniforms();for(let cn=0;cn<at;cn++)fs.setValue(N,"_gl_DrawID",cn),nt.render(Re[cn]/In,kt[cn])}else if(k.isInstancedMesh)nt.renderInstances(tt,Rt,k.count);else if(W.isInstancedBufferGeometry){const Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,kt=Math.min(W.instanceCount,Re);nt.renderInstances(tt,Rt,kt)}else nt.render(tt,Rt)};function ct(w,B,W){w.transparent===!0&&w.side===zt&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,da(w,B,W),w.side=xi,w.needsUpdate=!0,da(w,B,W),w.side=zt):da(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),p=et.get(W),p.init(B),M.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==W&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ne=k.material;if(ne)if(Array.isArray(ne))for(let ce=0;ce<ne.length;ce++){const me=ne[ce];ct(me,W,k),X.add(me)}else ct(ne,W,k),X.add(ne)}),p=M.pop(),X},this.compileAsync=function(w,B,W=null){const X=this.compile(w,B,W);return new Promise(k=>{function ne(){if(X.forEach(function(ce){Ee.get(ce).currentProgram.isReady()&&X.delete(ce)}),X.size===0){k(w);return}setTimeout(ne,10)}Ye.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Pn=null;function ii(w){Pn&&Pn(w)}function Eu(){Hi.stop()}function wu(){Hi.start()}const Hi=new Lf;Hi.setAnimationLoop(ii),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){Pn=w,q.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},q.addEventListener("sessionstart",Eu),q.addEventListener("sessionend",wu),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,B,E),p=et.get(w,M.length),p.init(B),M.push(p),Le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Le),Me=this.localClippingEnabled,se=ie.init(this.clippingPlanes,Me),m=ge.get(w,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const ne=_.xr.getDepthSensingMesh();ne!==null&&No(ne,B,-1/0,_.sortObjects)}No(w,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(re,pe),bt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,bt&&De.addToRenderList(m,w),this.info.render.frame++,se===!0&&ie.beginShadows();const W=p.state.shadowsArray;_e.render(W,w,B),se===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ne=B.cameras;if(k.length>0)for(let ce=0,me=ne.length;ce<me;ce++){const ye=ne[ce];Au(X,k,w,ye)}bt&&De.render(w);for(let ce=0,me=ne.length;ce<me;ce++){const ye=ne[ce];Tu(m,w,ye,ye.viewport)}}else k.length>0&&Au(X,k,w,B),bt&&De.render(w),Tu(m,w,B);E!==null&&T===0&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(_,w,B),gt.resetDefaultState(),v=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&ie.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function No(w,B,W,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Le);const ce=j.update(w),me=w.material;me.visible&&m.push(w,ce,me,W,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const ce=j.update(w),me=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ne.copy(ce.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Le)),Array.isArray(me)){const ye=ce.groups;for(let Oe=0,Fe=ye.length;Oe<Fe;Oe++){const Ce=ye[Oe],tt=me[Ce.materialIndex];tt&&tt.visible&&m.push(w,ce,tt,W,Ne.z,Ce)}}else me.visible&&m.push(w,ce,me,W,Ne.z,null)}}const ne=w.children;for(let ce=0,me=ne.length;ce<me;ce++)No(ne[ce],B,W,X)}function Tu(w,B,W,X){const k=w.opaque,ne=w.transmissive,ce=w.transparent;p.setupLightsView(W),se===!0&&ie.setGlobalState(_.clippingPlanes,W),X&&we.viewport(I.copy(X)),k.length>0&&ha(k,B,W),ne.length>0&&ha(ne,B,W),ce.length>0&&ha(ce,B,W),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Au(w,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new cs(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?ca:_i,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ne=p.state.transmissionRenderTarget[X.id],ce=X.viewport||I;ne.setSize(ce.z*_.transmissionResolutionScale,ce.w*_.transmissionResolutionScale);const me=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(H),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),bt&&De.render(W);const ye=_.toneMapping;_.toneMapping=Ii;const Oe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),se===!0&&ie.setGlobalState(_.clippingPlanes,X),ha(w,W,X),P.updateMultisampleRenderTarget(ne),P.updateRenderTargetMipmap(ne),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ce=0,tt=B.length;Ce<tt;Ce++){const rt=B[Ce],Rt=rt.object,wt=rt.geometry,nt=rt.material,Re=rt.group;if(nt.side===zt&&Rt.layers.test(X.layers)){const kt=nt.side;nt.side=jt,nt.needsUpdate=!0,Cu(Rt,W,X,wt,nt,Re),nt.side=kt,nt.needsUpdate=!0,Fe=!0}}Fe===!0&&(P.updateMultisampleRenderTarget(ne),P.updateRenderTargetMipmap(ne))}_.setRenderTarget(me),_.setClearColor(H,G),Oe!==void 0&&(X.viewport=Oe),_.toneMapping=ye}function ha(w,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ne=w.length;k<ne;k++){const ce=w[k],me=ce.object,ye=ce.geometry,Oe=X===null?ce.material:X,Fe=ce.group;me.layers.test(W.layers)&&Cu(me,B,W,ye,Oe,Fe)}}function Cu(w,B,W,X,k,ne){w.onBeforeRender(_,B,W,X,k,ne),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(_,B,W,X,w,ne),k.transparent===!0&&k.side===zt&&k.forceSinglePass===!1?(k.side=jt,k.needsUpdate=!0,_.renderBufferDirect(W,B,X,k,w,ne),k.side=xi,k.needsUpdate=!0,_.renderBufferDirect(W,B,X,k,w,ne),k.side=zt):_.renderBufferDirect(W,B,X,k,w,ne),w.onAfterRender(_,B,W,X,k,ne)}function da(w,B,W){B.isScene!==!0&&(B=Ct);const X=Ee.get(w),k=p.state.lights,ne=p.state.shadowsArray,ce=k.state.version,me=be.getParameters(w,k.state,ne,B,W),ye=be.getProgramCacheKey(me);let Oe=X.programs;X.environment=w.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(w.isMeshStandardMaterial?V:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",He),Oe=new Map,X.programs=Oe);let Fe=Oe.get(ye);if(Fe!==void 0){if(X.currentProgram===Fe&&X.lightsStateVersion===ce)return Pu(w,me),Fe}else me.uniforms=be.getUniforms(w),w.onBeforeCompile(me,_),Fe=be.acquireProgram(me,ye),Oe.set(ye,Fe),X.uniforms=me.uniforms;const Ce=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),Pu(w,me),X.needsLights=_p(w),X.lightsStateVersion=ce,X.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.lightProbe.value=k.state.probe,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.directionalShadowMap.value=k.state.directionalShadowMap,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotShadowMap.value=k.state.spotShadowMap,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMap.value=k.state.pointShadowMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Fe,X.uniformsList=null,Fe}function Ru(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=io.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Pu(w,B){const W=Ee.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function gp(w,B,W,X,k){B.isScene!==!0&&(B=Ct),P.resetTextureUnits();const ne=B.fog,ce=X.isMeshStandardMaterial?B.environment:null,me=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:nn,ye=(X.isMeshStandardMaterial?V:S).get(X.envMap||ce),Oe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Fe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,tt=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color;let Rt=Ii;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Rt=_.toneMapping);const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=wt!==void 0?wt.length:0,Re=Ee.get(X),kt=p.state.lights;if(se===!0&&(Me===!0||w!==b)){const Jt=w===b&&X.id===v;ie.setState(X,w,Jt)}let at=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==kt.state.version||Re.outputColorSpace!==me||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==ye||X.fog===!0&&Re.fog!==ne||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==Oe||Re.vertexTangents!==Fe||Re.morphTargets!==Ce||Re.morphNormals!==tt||Re.morphColors!==rt||Re.toneMapping!==Rt||Re.morphTargetsCount!==nt)&&(at=!0):(at=!0,Re.__version=X.version);let In=Re.currentProgram;at===!0&&(In=da(X,B,k));let fs=!1,cn=!1,dr=!1;const vt=In.getUniforms(),vn=Re.uniforms;if(we.useProgram(In.program)&&(fs=!0,cn=!0,dr=!0),X.id!==v&&(v=X.id,cn=!0),fs||b!==w){we.buffers.depth.getReversed()?(ue.copy(w.projectionMatrix),jm(ue),Zm(ue),vt.setValue(N,"projectionMatrix",ue)):vt.setValue(N,"projectionMatrix",w.projectionMatrix),vt.setValue(N,"viewMatrix",w.matrixWorldInverse);const sn=vt.map.cameraPosition;sn!==void 0&&sn.setValue(N,it.setFromMatrixPosition(w.matrixWorld)),je.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,cn=!0,dr=!0)}if(k.isSkinnedMesh){vt.setOptional(N,k,"bindMatrix"),vt.setOptional(N,k,"bindMatrixInverse");const Jt=k.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),vt.setValue(N,"boneTexture",Jt.boneTexture,P))}k.isBatchedMesh&&(vt.setOptional(N,k,"batchingTexture"),vt.setValue(N,"batchingTexture",k._matricesTexture,P),vt.setOptional(N,k,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",k._indirectTexture,P),vt.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",k._colorsTexture,P));const yn=W.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Ue.update(k,W,In),(cn||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,vt.setValue(N,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=ye,vn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),cn&&(vt.setValue(N,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&xp(vn,dr),ne&&X.fog===!0&&he.refreshFogUniforms(vn,ne),he.refreshMaterialUniforms(vn,X,K,ee,p.state.transmissionRenderTarget[w.id]),io.upload(N,Ru(Re),vn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(io.upload(N,Ru(Re),vn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(N,"center",k.center),vt.setValue(N,"modelViewMatrix",k.modelViewMatrix),vt.setValue(N,"normalMatrix",k.normalMatrix),vt.setValue(N,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Jt=X.uniformsGroups;for(let sn=0,Uo=Jt.length;sn<Uo;sn++){const Vi=Jt[sn];F.update(Vi,In),F.bind(Vi,In)}}return In}function xp(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function _p(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,B,W){Ee.get(w.texture).__webglTexture=B,Ee.get(w.depthTexture).__webglTexture=W;const X=Ee.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const W=Ee.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const vp=N.createFramebuffer();this.setRenderTarget=function(w,B=0,W=0){E=w,R=B,T=W;let X=!0,k=null,ne=!1,ce=!1;if(w){const ye=Ee.get(w);if(ye.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(ye.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(ye.__hasExternalTextures)P.rebindTextures(w,Ee.get(w.texture).__webglTexture,Ee.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ce=w.depthTexture;if(ye.__boundDepthTexture!==Ce){if(Ce!==null&&Ee.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ce=!0);const Fe=Ee.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[B])?k=Fe[B][W]:k=Fe[B],ne=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?k=Ee.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?k=Fe[W]:k=Fe,I.copy(w.viewport),O.copy(w.scissor),U=w.scissorTest}else I.copy(Se).multiplyScalar(K).floor(),O.copy(Pe).multiplyScalar(K).floor(),U=ke;if(W!==0&&(k=vp),we.bindFramebuffer(N.FRAMEBUFFER,k)&&X&&we.drawBuffers(w,k),we.viewport(I),we.scissor(O),we.setScissorTest(U),ne){const ye=Ee.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,W)}else if(ce){const ye=Ee.get(w.texture),Oe=B;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.__webglTexture,W,Oe)}else if(w!==null&&W!==0){const ye=Ee.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ye.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(w,B,W,X,k,ne,ce){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){we.bindFramebuffer(N.FRAMEBUFFER,me);try{const ye=w.texture,Oe=ye.format,Fe=ye.type;if(!je.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&W>=0&&W<=w.height-k&&N.readPixels(B,W,X,k,Ge.convert(Oe),Ge.convert(Fe),ne)}finally{const ye=E!==null?Ee.get(E).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(w,B,W,X,k,ne,ce){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){const ye=w.texture,Oe=ye.format,Fe=ye.type;if(!je.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-X&&W>=0&&W<=w.height-k){we.bindFramebuffer(N.FRAMEBUFFER,me);const Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),N.readPixels(B,W,X,k,Ge.convert(Oe),Ge.convert(Fe),0);const tt=E!==null?Ee.get(E).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,tt);const rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ym(N,rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(Ce),N.deleteSync(rt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,W=0){w.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(w.image.width*X),ne=Math.floor(w.image.height*X),ce=B!==null?B.x:0,me=B!==null?B.y:0;P.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,ce,me,k,ne),we.unbindTexture()};const yp=N.createFramebuffer(),Mp=N.createFramebuffer();this.copyTextureToTexture=function(w,B,W=null,X=null,k=0,ne=null){w.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],B=arguments[2],ne=arguments[3]||0,W=null),ne===null&&(k!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=k,k=0):ne=0);let ce,me,ye,Oe,Fe,Ce,tt,rt,Rt;const wt=w.isCompressedTexture?w.mipmaps[ne]:w.image;if(W!==null)ce=W.max.x-W.min.x,me=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,Fe=W.min.y,Ce=W.isBox3?W.min.z:0;else{const yn=Math.pow(2,-k);ce=Math.floor(wt.width*yn),me=Math.floor(wt.height*yn),w.isDataArrayTexture?ye=wt.depth:w.isData3DTexture?ye=Math.floor(wt.depth*yn):ye=1,Oe=0,Fe=0,Ce=0}X!==null?(tt=X.x,rt=X.y,Rt=X.z):(tt=0,rt=0,Rt=0);const nt=Ge.convert(B.format),Re=Ge.convert(B.type);let kt;B.isData3DTexture?(P.setTexture3D(B,0),kt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),kt=N.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const at=N.getParameter(N.UNPACK_ROW_LENGTH),In=N.getParameter(N.UNPACK_IMAGE_HEIGHT),fs=N.getParameter(N.UNPACK_SKIP_PIXELS),cn=N.getParameter(N.UNPACK_SKIP_ROWS),dr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ce);const vt=w.isDataArrayTexture||w.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const yn=Ee.get(w),Jt=Ee.get(B),sn=Ee.get(yn.__renderTarget),Uo=Ee.get(Jt.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,sn.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let Vi=0;Vi<ye;Vi++)vt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(w).__webglTexture,k,Ce+Vi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,ne,Rt+Vi)),N.blitFramebuffer(Oe,Fe,ce,me,tt,rt,ce,me,N.DEPTH_BUFFER_BIT,N.NEAREST);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Ee.has(w)){const yn=Ee.get(w),Jt=Ee.get(B);we.bindFramebuffer(N.READ_FRAMEBUFFER,yp),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mp);for(let sn=0;sn<ye;sn++)vt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,k,Ce+sn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,k),vn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,ne,Rt+sn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,ne),k!==0?N.blitFramebuffer(Oe,Fe,ce,me,tt,rt,ce,me,N.COLOR_BUFFER_BIT,N.NEAREST):vn?N.copyTexSubImage3D(kt,ne,tt,rt,Rt+sn,Oe,Fe,ce,me):N.copyTexSubImage2D(kt,ne,tt,rt,Oe,Fe,ce,me);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(kt,ne,tt,rt,Rt,ce,me,ye,nt,Re,wt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(kt,ne,tt,rt,Rt,ce,me,ye,nt,wt.data):N.texSubImage3D(kt,ne,tt,rt,Rt,ce,me,ye,nt,Re,wt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ne,tt,rt,ce,me,nt,Re,wt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ne,tt,rt,wt.width,wt.height,nt,wt.data):N.texSubImage2D(N.TEXTURE_2D,ne,tt,rt,ce,me,nt,Re,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,at),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,In),N.pixelStorei(N.UNPACK_SKIP_PIXELS,fs),N.pixelStorei(N.UNPACK_SKIP_ROWS,cn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,dr),ne===0&&B.generateMipmaps&&N.generateMipmap(kt),we.unbindTexture()},this.copyTextureToTexture3D=function(w,B,W=null,X=null,k=0){return w.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],B=arguments[3],k=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,W,X,k)},this.initRenderTarget=function(w){Ee.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){R=0,T=0,E=null,we.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}class bM extends nu{constructor(){super();const e=new yt;e.deleteAttribute("uv");const t=new ft({side:jt}),n=new ft,s=new hs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new xe(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new xe(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new xe(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new xe(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new xe(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new xe(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new xe(e,Ds(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new xe(e,Ds(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new xe(e,Ds(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new xe(e,Ds(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new xe(e,Ds(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new xe(e,Ds(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ds(i){const e=new ht;return e.color.setScalar(i),e}let rn=null,Ka=null;function Ro(){if(rn)return rn;rn=new MM({canvas:Lt,antialias:!0,powerPreference:"high-performance",alpha:!1}),rn.outputColorSpace=Tt,rn.toneMapping=Hd,rn.toneMappingExposure=1.25,rn.shadowMap.enabled=!0,rn.shadowMap.type=kd;const i=Lt.getBoundingClientRect(),e=Math.max(320,i.width||window.innerWidth),t=Math.max(400,i.height||window.innerHeight);return rn.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),rn.setSize(e,t,!1),rn}function Ff(){if(Ka)return Ka;const i=Ro(),e=new Cc(i);return Ka=e.fromScene(new bM,.04).texture,e.dispose(),Ka}function SM(i,e,t){rn&&(rn.setPixelRatio(t),rn.setSize(i,e,!1))}function Bf(i=331032){const e=Ro();e.setClearColor(i,1),e.clear()}const Lt=document.getElementById("gameCanvas"),Zr=document.getElementById("overlayCanvas"),Q=Zr.getContext("2d"),Te={w:800,h:600,dpr:1},ze={x:0,y:6.7,z:10.4,shake:0,shakeX:0,shakeY:0},Bn=new $t(48,16/9,.25,220),Yi=new L,td=new L,Pc=new Set;function EM(i,e,t){return i<e?e:i>t?t:i}function wM(){Po()}function TM(i){return Pc.add(i),()=>Pc.delete(i)}function kf(){Q.setTransform(1,0,0,1,0,0),Q.clearRect(0,0,Zr.width,Zr.height)}function Po(){const i=Lt.getBoundingClientRect();Te.w=Math.max(320,i.width||window.innerWidth),Te.h=Math.max(400,i.height||window.innerHeight),Te.dpr=Math.min(window.devicePixelRatio||1,2),Zr.width=Math.round(Te.w*Te.dpr),Zr.height=Math.round(Te.h*Te.dpr);const e=Te.w/Te.h;Bn.aspect=e,e<.85?(Bn.fov=EM(58/Math.pow(e,.27),66,73),ze.y=10.6,ze.z=16.8):e<1.1?(Bn.fov=56,ze.y=9.2,ze.z=14.8):(Bn.fov=52,ze.y=8.4,ze.z=13.8),Bn.updateProjectionMatrix(),SM(Te.w,Te.h,Te.dpr),Pc.forEach(t=>t(Te))}function AM(){Bn.position.set(ze.x+ze.shakeX,ze.y+ze.shakeY,ze.z),td.set(ze.x*.45,1,-22),Bn.lookAt(td),Bn.updateMatrixWorld()}function Li(i,e,t){Yi.set(i,e,-t);const n=Yi.distanceTo(Bn.position);Yi.project(Bn);const s=Yi.z>-1&&Yi.z<1;return{x:(Yi.x*.5+.5)*Te.w,y:(-Yi.y*.5+.5)*Te.h,visible:s,dist:n}}function vl(){const i=Li(-qt,0,0),e=Li(qt,0,0);return!i.visible||!e.visible?Math.max(180,Te.w*.6):Math.max(140,Math.abs(e.x-i.x))}const as=[{id:1,name:"Ponte Orbital Alfa",short:"Setor 1",length:620,boss:{name:"Sentinela Mk-I",themeKey:"sentinel",hp:16500,pattern:"single",warnTime:1.42,interval:3.25,summon:"swarmer"},rewardCredits:85},{id:2,name:"Corredor de Reatores",short:"Setor 2",length:760,boss:{name:"Colosso de Forja",themeKey:"forge",hp:36e3,pattern:"alternate",warnTime:1.3,interval:2.9,summon:"trooper"},rewardCredits:125},{id:3,name:"Viaduto do Sacrifício",short:"Setor 3",length:880,boss:{name:"Arconte Rail",themeKey:"rail",hp:64e3,pattern:"fast",warnTime:1.18,interval:2.6,summon:"trooper"},rewardCredits:175},{id:4,name:"Espiral de Energia",short:"Setor 4",length:980,boss:{name:"Hidra Cibernética",themeKey:"hydra",hp:105e3,pattern:"split",warnTime:1.12,interval:2.4,summon:"bomber"},rewardCredits:240},{id:5,name:"Bloqueio de Titã",short:"Setor 5",length:1120,boss:{name:"Dreadnought Ômega",themeKey:"titan",hp:16e4,pattern:"split",warnTime:1.05,interval:2.2,summon:"mech"},rewardCredits:320},{id:6,name:"Núcleo Estelar",short:"Setor 6",length:1250,boss:{name:"Imperador da Fenda",themeKey:"emperor",hp:245e3,pattern:"emperor",warnTime:.98,interval:2,summon:"mech"},rewardCredits:450}];function CM(i,e){const t=[],n=(s,r)=>t.push({d:s,fn:r});return i===1?(n(16,()=>e.spawnGatePair({left:{op:"add",val:6},right:{op:"mul",val:2}})),n(56,()=>{e.spawnEnemyLine("swarmer",10,0,2.3,1.05),e.spawnEnemyAt(-1.6,4,"trooper",.95),e.spawnEnemyAt(1.6,4,"trooper",.95)}),n(108,()=>e.spawnGatePair({left:{op:"add",val:-4,shootable:!0,maxVal:14,step:2,dmgPerStep:30},right:{op:"add",val:4}})),n(158,()=>{e.spawnPod(-1.75,0,"weapon","shotgun",145),e.spawnSingleGate("right",{op:"add",val:6})}),n(198,()=>e.spawnEnemyGrid("swarmer",16,2,1.08)),n(246,()=>{const s=e.nextPairId(),r=e.nextPairId();e.spawnGatePair({pairId:s,left:{op:"add",val:10},right:{op:"mul",val:2}},0),e.spawnGatePair({pairId:r,left:{op:"mul",val:2},right:{op:"add",val:10}},24)}),n(325,()=>{e.spawnEnemyGrid("trooper",8,2,1.15),e.spawnEnemyGrid("swarmer",10,2,1.1,6)}),n(388,()=>e.spawnGatePair({left:{op:"firerate",val:25},right:{op:"shield",val:10}})),n(436,()=>{e.spawnPod(-1.75,0,"drone",null,230),e.spawnSingleGate("right",{op:"add",val:10})}),n(490,()=>e.spawnGatePair({left:{op:"add",val:-10,shootable:!0,maxVal:18,step:2,dmgPerStep:38},right:{op:"mul",val:2}})),n(542,()=>{e.spawnEnemyAt(-1.8,0,"mech",.95),e.spawnEnemyAt(0,0,"mech",.95,2.2),e.spawnEnemyAt(1.8,0,"mech",.95),e.spawnEnemyLine("swarmer",10,0,2.5,1.15,5)})):i===2?(n(16,()=>e.spawnGatePair({left:{op:"add",val:8},right:{op:"add",val:-4,shootable:!0,maxVal:16,step:2,dmgPerStep:34}})),n(64,()=>{e.spawnEnemyGrid("trooper",10,2,1.25),e.spawnEnemyLine("swarmer",8,0,2.4,1.15,5)}),n(118,()=>{e.spawnPod(-1.75,0,"weapon","gatling",210),e.spawnSingleGate("right",{op:"mul",val:2})}),n(162,()=>e.spawnGatePair({left:{op:"add",val:-14,shootable:!0,maxVal:26,step:2,dmgPerStep:34},right:{op:"add",val:-12,shootable:!0,maxVal:22,step:2,dmgPerStep:34}})),n(215,()=>{e.spawnEnemyAt(-1.7,0,"mech",1.15),e.spawnEnemyAt(1.7,0,"mech",1.15),e.spawnEnemyGrid("swarmer",14,2,1.2,5)}),n(278,()=>{const s=e.nextPairId(),r=e.nextPairId();e.spawnGatePair({pairId:s,left:{op:"add",val:14},right:{op:"mul",val:2}},0),e.spawnGatePair({pairId:r,left:{op:"div",val:2},right:{op:"add",val:14}},22)}),n(346,()=>{e.spawnEnemyGrid("bomber",8,2,1.22),e.spawnEnemyGrid("trooper",6,1,1.2,5)}),n(396,()=>{e.spawnPod(1.75,0,"weapon","shotgun",250),e.spawnSingleGate("left",{op:"damage",val:25})}),n(452,()=>e.spawnGatePair({left:{op:"add",val:12},right:{op:"mul",val:2}})),n(508,()=>{e.spawnPod(-1.75,0,"overdrive",null,250),e.spawnSingleGate("right",{op:"shield",val:12})}),n(555,()=>{e.spawnEnemyGrid("trooper",12,2,1.32),e.spawnEnemyAt(-1.4,0,"mech",1.28,5),e.spawnEnemyAt(1.4,0,"mech",1.28,5)}),n(625,()=>e.spawnGatePair({left:{op:"firerate",val:30},right:{op:"add",val:-8,shootable:!0,maxVal:22,step:2,dmgPerStep:38}})),n(682,()=>{e.spawnEnemyAt(-1.9,0,"mech",1.35),e.spawnEnemyAt(0,0,"mech",1.35,3),e.spawnEnemyAt(1.9,0,"mech",1.35),e.spawnEnemyGrid("bomber",6,1,1.25,6)})):i===3?(n(16,()=>e.spawnGatePair({left:{op:"add",val:7},right:{op:"mul",val:2}})),n(62,()=>{e.spawnEnemyGrid("trooper",12,2,1.42),e.spawnEnemyLine("swarmer",10,0,2.4,1.35,5)}),n(118,()=>{e.spawnGatePair({left:{op:"add",val:-6},right:{op:"add",val:8}},0),e.spawnSingleGate("left",{op:"mul",val:3},23),e.spawnSingleGate("right",{op:"shield",val:8},23)}),n(192,()=>{e.spawnPod(-1.75,0,"weapon","railgun",310),e.spawnSingleGate("right",{op:"damage",val:25})}),n(242,()=>{for(let s=0;s<4;s++)e.spawnEnemyAt(-1.65,0,"mech",1.4,s*4),e.spawnEnemyAt(1.65,0,"mech",1.4,s*4+2);e.spawnEnemyGrid("swarmer",12,2,1.35,6)}),n(315,()=>{e.spawnBarrier("left",390,0),e.spawnSingleGate("left",{op:"mul",val:2},15),e.spawnSingleGate("right",{op:"add",val:10},15)}),n(385,()=>{e.spawnEnemyGrid("bomber",11,2,1.4),e.spawnEnemyGrid("trooper",8,2,1.38,6)}),n(442,()=>{e.spawnPod(1.75,0,"drone",null,360),e.spawnSingleGate("left",{op:"add",val:-12,shootable:!0,maxVal:24,step:2,dmgPerStep:46})}),n(502,()=>{const s=e.nextPairId(),r=e.nextPairId();e.spawnGatePair({pairId:s,left:{op:"add",val:16},right:{op:"mul",val:2}},0),e.spawnGatePair({pairId:r,left:{op:"mul",val:2},right:{op:"add",val:16}},24)}),n(582,()=>{e.spawnEnemyGrid("swarmer",20,3,1.45),e.spawnEnemyGrid("trooper",10,2,1.45,7)}),n(648,()=>{e.spawnPod(-1.75,0,"weapon","gatling",390),e.spawnPod(1.75,0,"overdrive",null,390)}),n(715,()=>e.spawnGatePair({left:{op:"damage",val:35},right:{op:"firerate",val:35}})),n(780,()=>{e.spawnEnemyAt(-1.8,0,"mech",1.55),e.spawnEnemyAt(0,0,"mech",1.55,2.5),e.spawnEnemyAt(1.8,0,"mech",1.55),e.spawnEnemyGrid("trooper",12,2,1.48,5)})):i===4?(n(16,()=>e.spawnGatePair({left:{op:"add",val:10},right:{op:"mul",val:2}})),n(64,()=>{e.spawnEnemyGrid("trooper",12,2,1.58),e.spawnEnemyGrid("swarmer",12,2,1.5,5)}),n(122,()=>e.spawnLinkedGatePair({op:"add",val:-4,shootable:!0,maxVal:26,step:2,dmgPerStep:42},{op:"add",val:16,shootable:!0,maxVal:26,step:2,dmgPerStep:42})),n(184,()=>{e.spawnPod(-1.75,0,"weapon","rockets",430),e.spawnSingleGate("right",{op:"add",val:12})}),n(236,()=>{e.spawnEnemyGrid("swarmer",22,3,1.6),e.spawnEnemyGrid("bomber",7,1,1.52,6)}),n(300,()=>e.spawnLinkedGatePair({op:"firerate",val:15,shootable:!0,maxVal:55,step:5,dmgPerStep:46},{op:"damage",val:15,shootable:!0,maxVal:55,step:5,dmgPerStep:46})),n(368,()=>{e.spawnEnemyAt(-1.9,0,"mech",1.65),e.spawnEnemyAt(0,0,"mech",1.65,3),e.spawnEnemyAt(1.9,0,"mech",1.65),e.spawnEnemyGrid("trooper",8,2,1.55,6)}),n(436,()=>{e.spawnBarrier("right",520,0),e.spawnSingleGate("left",{op:"add",val:-10}),e.spawnSingleGate("left",{op:"mul",val:3},22),e.spawnSingleGate("right",{op:"mul",val:2},22)}),n(512,()=>{e.spawnPod(0,0,"drone",null,460),e.spawnEnemyGrid("trooper",12,2,1.65,6)}),n(582,()=>e.spawnGatePair({left:{op:"add",val:-16,shootable:!0,maxVal:28,step:2,dmgPerStep:46},right:{op:"shield",val:18}})),n(648,()=>{e.spawnPod(-1.75,0,"weapon","railgun",500),e.spawnPod(1.75,0,"overdrive",null,500)}),n(720,()=>{for(let s=0;s<6;s++)e.spawnEnemyAt(-1.8+s%2*3.6,0,"mech",1.7,s*3.2);e.spawnEnemyGrid("bomber",9,2,1.6,6)}),n(805,()=>e.spawnGatePair({left:{op:"mul",val:2},right:{op:"damage",val:40}})),n(875,()=>{e.spawnEnemyGrid("trooper",14,2,1.72),e.spawnEnemyAt(0,0,"mech",1.75,5)})):i===5?(n(16,()=>e.spawnGatePair({left:{op:"add",val:12},right:{op:"mul",val:2}})),n(62,()=>{e.spawnEnemyGrid("trooper",14,2,1.78),e.spawnEnemyGrid("swarmer",14,2,1.75,5)}),n(120,()=>{const s=e.nextPairId(),r=e.nextPairId(),a=e.nextPairId();e.spawnGatePair({pairId:s,left:{op:"add",val:14},right:{op:"mul",val:2}},0),e.spawnGatePair({pairId:r,left:{op:"mul",val:2},right:{op:"add",val:14}},22),e.spawnGatePair({pairId:a,left:{op:"div",val:2},right:{op:"firerate",val:35}},44)}),n(218,()=>{e.spawnPod(-1.75,0,"weapon","gatling",540),e.spawnPod(1.75,0,"weapon","rockets",540)}),n(275,()=>e.spawnLinkedGatePair({op:"add",val:-12,shootable:!0,maxVal:32,step:2,dmgPerStep:50},{op:"add",val:18,shootable:!0,maxVal:32,step:2,dmgPerStep:50})),n(342,()=>{e.spawnEnemyGrid("swarmer",24,3,1.85),e.spawnEnemyAt(-1.4,0,"mech",1.9,5),e.spawnEnemyAt(1.4,0,"mech",1.9,5)}),n(412,()=>{e.spawnBarrier("left",700,0),e.spawnBarrier("right",700,0),e.spawnSingleGate("left",{op:"mul",val:3},14),e.spawnSingleGate("right",{op:"damage",val:45},14)}),n(490,()=>{e.spawnPod(-1.75,0,"drone",null,620),e.spawnSingleGate("right",{op:"shield",val:22})}),n(560,()=>{e.spawnEnemyGrid("bomber",12,2,1.82),e.spawnEnemyGrid("trooper",10,2,1.82,5)}),n(625,()=>{e.spawnPod(-1.75,0,"overdrive",null,620),e.spawnSingleGate("right",{op:"add",val:-18,shootable:!0,maxVal:30,step:2,dmgPerStep:52})}),n(695,()=>{for(let s=0;s<7;s++)e.spawnEnemyAt(s%2===0?-1.85:1.85,0,"mech",1.92,s*3)}),n(780,()=>e.spawnLinkedGatePair({op:"damage",val:10,shootable:!0,maxVal:60,step:5,dmgPerStep:58},{op:"firerate",val:25,shootable:!0,maxVal:60,step:5,dmgPerStep:58})),n(860,()=>{e.spawnPod(0,0,"weapon","railgun",700),e.spawnEnemyGrid("trooper",14,2,1.92,6)}),n(950,()=>e.spawnGatePair({left:{op:"mul",val:2},right:{op:"add",val:28}})),n(1015,()=>{e.spawnEnemyAt(-1.85,0,"mech",2.05),e.spawnEnemyAt(0,0,"mech",2.05,2.5),e.spawnEnemyAt(1.85,0,"mech",2.05),e.spawnEnemyGrid("bomber",10,2,1.9,5)})):(n(16,()=>e.spawnGatePair({left:{op:"add",val:14},right:{op:"mul",val:2}})),n(64,()=>{e.spawnEnemyGrid("trooper",16,2,2),e.spawnEnemyGrid("swarmer",16,2,1.95,5)}),n(126,()=>e.spawnLinkedGatePair({op:"add",val:-10,shootable:!0,maxVal:34,step:2,dmgPerStep:52},{op:"add",val:20,shootable:!0,maxVal:34,step:2,dmgPerStep:52})),n(190,()=>{e.spawnPod(-1.75,0,"weapon","gatling",660),e.spawnPod(1.75,0,"weapon","shotgun",660)}),n(246,()=>{const s=e.nextPairId(),r=e.nextPairId(),a=e.nextPairId();e.spawnGatePair({pairId:s,left:{op:"add",val:18},right:{op:"mul",val:2}},0),e.spawnGatePair({pairId:r,left:{op:"mul",val:2},right:{op:"add",val:18}},22),e.spawnGatePair({pairId:a,left:{op:"shield",val:24},right:{op:"div",val:2}},44)}),n(346,()=>{e.spawnEnemyGrid("swarmer",28,3,2.05),e.spawnEnemyAt(-1.7,0,"mech",2.15,5),e.spawnEnemyAt(1.7,0,"mech",2.15,5)}),n(426,()=>{e.spawnPod(-1.75,0,"weapon","railgun",800),e.spawnSingleGate("right",{op:"damage",val:40})}),n(490,()=>{for(let s=0;s<8;s++)e.spawnEnemyAt(s%2===0?-1.8:1.8,0,"mech",2.18,s*2.8)}),n(575,()=>{e.spawnBarrier("left",860,0),e.spawnSingleGate("left",{op:"mul",val:3},15),e.spawnSingleGate("right",{op:"add",val:-12},0),e.spawnSingleGate("right",{op:"firerate",val:50},15)}),n(660,()=>{e.spawnPod(0,0,"drone",null,800),e.spawnEnemyGrid("bomber",12,2,2.05,6)}),n(740,()=>{e.spawnPod(-1.75,0,"weapon","rockets",880),e.spawnPod(1.75,0,"overdrive",null,880)}),n(815,()=>e.spawnLinkedGatePair({op:"add",val:-20,shootable:!0,maxVal:40,step:2,dmgPerStep:58},{op:"firerate",val:20,shootable:!0,maxVal:65,step:5,dmgPerStep:58})),n(896,()=>{e.spawnEnemyGrid("trooper",16,2,2.2),e.spawnEnemyGrid("swarmer",22,3,2.15,6)}),n(985,()=>e.spawnGatePair({left:{op:"mul",val:2},right:{op:"damage",val:50}})),n(1055,()=>{e.spawnBarrier("right",1040,0),e.spawnSingleGate("left",{op:"add",val:32},12),e.spawnSingleGate("right",{op:"mul",val:2},12)}),n(1135,()=>{e.spawnEnemyAt(-1.95,0,"mech",2.35),e.spawnEnemyAt(-.65,0,"mech",2.35,2.5),e.spawnEnemyAt(.65,0,"mech",2.35,2.5),e.spawnEnemyAt(1.95,0,"mech",2.35),e.spawnEnemyGrid("bomber",10,2,2.2,6)})),t}let zf="menu";function Di(){return zf}function RM(i){zf=i}function pt(i,e,t){return i<e?e:i>t?t:i}function Ni(i,e,t,n,s,r){const a=Math.min(r,n*.5,s*.5);i.beginPath(),i.moveTo(e+a,t),i.lineTo(e+n-a,t),i.quadraticCurveTo(e+n,t,e+n,t+a),i.lineTo(e+n,t+s-a),i.quadraticCurveTo(e+n,t+s,e+n-a,t+s),i.lineTo(e+a,t+s),i.quadraticCurveTo(e,t+s,e,t+s-a),i.lineTo(e,t+a),i.quadraticCurveTo(e,t,e+a,t),i.closePath()}function Io(i){const e=qt-.22,t=.14;return i==="left"?{xMin:-e,xMax:-t,xCenter:-5.32*.5}:i==="right"?{xMin:t,xMax:e,xCenter:(e+t)*.5}:{xMin:-2.55,xMax:2.55,xCenter:0}}const A={mode:"sector",sectorIdx:1,sectorCfg:as[0],phase:"run",distance:0,scrollOffset:0,elapsed:0,score:0,kills:0,creditsEarned:0,nextEndlessDist:22,nextEndlessBossDist:820,endlessWaveTier:1,timeline:[],timelinePtr:0,vignetteRed:0,vignetteCyan:0,player:{x:0,targetX:0,squadCount:3,shield:0,weapon:"rifle",drones:0,fireRateMult:1,damageMult:1,overdriveTimer:0,fireCooldown:0,droneCooldown:0,hitFlash:0,recoil:0,stride:0},gates:[],pods:[],barriers:[],enemies:[],bullets:[],enemyBullets:[],particles:[],shockwaves:[],muzzleFlashes:[],popups:[],boss:null};function PM(i,e,t,n){const s=i==="endless";A.mode=s?"endless":"sector",A.sectorIdx=n,A.sectorCfg=as[n-1],A.phase="run",A.distance=0,A.scrollOffset=0,A.elapsed=0,A.score=0,A.kills=0,A.creditsEarned=0,A.nextEndlessDist=18,A.nextEndlessBossDist=780,A.endlessWaveTier=1,A.timeline=t,A.timelinePtr=0,A.vignetteRed=0,A.vignetteCyan=0,A.player={x:0,targetX:0,squadCount:3+e.upgrades.squad,shield:0,weapon:"rifle",drones:0,fireRateMult:1+e.upgrades.firerate*.1,damageMult:1+e.upgrades.damage*.12,overdriveTimer:0,fireCooldown:0,droneCooldown:0,hitFlash:0,recoil:0,stride:0},A.gates=[],A.pods=[],A.barriers=[],A.enemies=[],A.bullets=[],A.enemyBullets=[],A.particles=[],A.shockwaves=[],A.muzzleFlashes=[],A.popups=[],A.boss=null}function IM(){const i=A.player,e=Rn[i.weapon],t=i.overdriveTimer>0?1.7:1,n=i.squadCount*e.damage*e.count*e.rate*i.damageMult*i.fireRateMult*t,s=i.drones*34*i.damageMult*i.fireRateMult;return Math.round(n+s)}function LM(){return A.phase==="boss"?5.2:bp}const ks={};let Er=null,wr=0;function DM({onPause:i,onResume:e,onStart:t}){window.addEventListener("keydown",s=>{if(!zs())return;ks[s.code]=!0;const r=Di();r==="playing"&&(s.code==="Escape"||s.code==="KeyP")?(s.preventDefault(),i()):r==="paused"&&(s.code==="Escape"||s.code==="KeyP")?(s.preventDefault(),e()):r==="menu"&&(s.code==="Space"||s.code==="Enter")&&(s.preventDefault(),t())}),window.addEventListener("keyup",s=>{ks[s.code]=!1}),Lt.addEventListener("contextmenu",s=>s.preventDefault()),Lt.addEventListener("pointerdown",s=>{if(Ae.init(),!(!zs()||Di()!=="playing")){Er=s.pointerId,wr=s.clientX;try{Lt.setPointerCapture(s.pointerId)}catch{}}}),Lt.addEventListener("pointermove",s=>{if(!(!zs()||Di()!=="playing")){if(s.pointerType==="mouse"){if(Er===s.pointerId){const r=s.clientX-wr;wr=s.clientX;const a=vl();A.player.targetX=pt(A.player.targetX+r/a*(qt*2)*1.25,-di,di)}else if(Math.abs(s.movementX)>0||s.buttons===0){const r=Lt.getBoundingClientRect(),a=s.clientX-r.left-Te.w*.5,o=vl(),l=a/(o*.5)*di;A.player.targetX=pt(l,-di,di)}}else if(Er===s.pointerId){const r=s.clientX-wr;wr=s.clientX;const a=vl(),o=r/a*(qt*2)*1.42;A.player.targetX=pt(A.player.targetX+o,-di,di)}}});function n(s){if(Er===s.pointerId){Er=null;try{Lt.releasePointerCapture(s.pointerId)}catch{}}}Lt.addEventListener("pointerup",n),Lt.addEventListener("pointercancel",n)}function NM(){const i=document.getElementById("btnInstallPwa"),e=document.getElementById("pwaUpdateToast"),t=document.getElementById("btnPwaReload");let n=null,s=!1,r=null;const a=()=>{var l;return((l=window.matchMedia)==null?void 0:l.call(window,"(display-mode: standalone)").matches)||window.navigator.standalone===!0};function o(l){!l||!e||(r=l,e.classList.remove("hidden"))}window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),!a()&&(n=l,i==null||i.classList.remove("hidden"))}),i==null||i.addEventListener("click",async()=>{if(n){i.disabled=!0;try{await n.prompt();const l=await n.userChoice;(l==null?void 0:l.outcome)==="accepted"&&i.classList.add("hidden")}catch{}finally{n=null,i.disabled=!1}}}),window.addEventListener("appinstalled",()=>{n=null,i==null||i.classList.add("hidden")}),t==null||t.addEventListener("click",()=>{r?r.postMessage("SKIP_WAITING"):window.location.reload()}),"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{s||(s=!0,window.location.reload())}),window.addEventListener("load",async()=>{try{const l=await navigator.serviceWorker.register("./sw.js",{scope:"./"});l.waiting&&navigator.serviceWorker.controller&&o(l.waiting),l.addEventListener("updatefound",()=>{const c=l.installing;c&&c.addEventListener("statechange",()=>{c.state==="installed"&&navigator.serviceWorker.controller&&o(c)})})}catch(l){console.warn("Falha ao registrar Service Worker:",l)}}))}let UM=1,OM=1;function yu(i){return i*1.52}function Jr(){return UM++}function FM(){return OM++}function Qr(i,e,t=0,n=0,s=0){const r=Io(i);return{kind:"gate",lane:i,xMin:r.xMin,xMax:r.xMax,xCenter:r.xCenter,z:sa+t,pairId:n,linkId:s,op:e.op,val:e.val,shootable:!!e.shootable,maxVal:e.maxVal!==void 0?e.maxVal:999,minVal:e.minVal!==void 0?e.minVal:-50,step:e.step||2,dmgPerStep:e.dmgPerStep||25,chargePool:0,pulse:0,triggered:!1,dissolved:!1,dissolveAlpha:1}}function so(i,e,t=0,n=0){A.gates.push(Qr(i,e,t,n,0))}function Ic(i,e=0){const t=i.pairId||Jr();A.gates.push(Qr("left",i.left,e,t,0)),A.gates.push(Qr("right",i.right,e,t,0))}function Hf(i,e,t=0){const n=Jr(),s=FM();A.gates.push(Qr("left",i,t,n,s)),A.gates.push(Qr("right",e,t,n,s))}function Mu(i,e,t,n,s){A.pods.push({kind:"pod",x:pt(yu(i),-4.300000000000001,qt-1.1),z:sa+e,radius:.85,hp:s,maxHp:s,rewardType:t,rewardArg:n,hitFlash:0,rot:Math.random()*Math.PI*2})}function Vf(i,e,t=0){const n=Io(i);A.barriers.push({kind:"barrier",lane:i,xMin:n.xMin+.14,xMax:n.xMax-.14,xCenter:n.xCenter,z:sa+t,hp:e,maxHp:e,hitFlash:0})}function bu(i,e,t,n=1,s=0){const r=Sp[t],a=Math.round(r.hp*n);A.enemies.push({kind:"enemy",type:t,x:i,z:sa+e+s,hp:a,maxHp:a,speed:r.speed,radius:r.radius,contactDmg:r.contactDmg,fireInterval:r.fireInterval||0,fireTimer:r.fireInterval?.75+Math.random()*r.fireInterval*.65:0,shotDmg:r.shotDmg||1,shotSpeed:r.shotSpeed||22,score:r.score,credits:r.credits,color:r.color,accent:r.accent,hitFlash:0,phase:Math.random()*Math.PI*2})}function ea(i,e,t,n=1,s=0){const r=pt(yu(i),-4.680000000000001,qt-.72);bu(r,e,t,n,s)}function go(i,e,t,n,s=1,r=0){const a=yu(t),o=n*1.55;for(let l=0;l<e;l++){const c=e===1?0:l/(e-1)*2-1,u=pt(a+c*o,-4.680000000000001,qt-.72);bu(u,r+l%2*1.1,i,s)}}function Lc(i,e,t,n=1,s=0){const r=Math.ceil(e/t),a=qt-1.05;let o=0;for(let l=0;l<t;l++)for(let c=0;c<r&&o<e;c++){const h=(r===1?0:c/(r-1)*2-1)*a+(l%2===1?.35:-.35);bu(pt(h,-4.6000000000000005,qt-.8),s+l*2.6,i,n),o++}}function ro(i,e,t,n,s,r,a="#ef4444",o=.24){A.enemyBullets.length>=96||A.enemyBullets.push({x:i,y:e,z:t,vx:n,vz:s,dmg:r,color:a,radius:o})}function nd(i,e=1){A.phase="boss";const t=Math.round(i.hp*e);A.boss={name:i.name,themeKey:i.themeKey||"sentinel",hp:t,maxHp:t,pattern:i.pattern,warnTime:i.warnTime,interval:i.interval,summon:i.summon,x:0,z:60,targetZ:25,hitW:3.15,hitFlash:0,attackTimer:1.4,barrageTimer:2.1,attackState:"idle",hazardLanes:["left"],stateTimer:0,summonTimer:3.4,podTimer:10.5,beamDamagedTick:!1},Ae.playBossAlert(),ni(0,3.2,24,`⚠ CHEFÃO: ${i.name}`,"#fbbf24",1.25)}function BM(){const i=A.endlessWaveTier,e=1+(i-1)*.36+(i-1)*(i-1)*.04,t=Math.random();if(t<.2){const n=8+Math.floor(i*2),s=Jr(),r=Jr(),a=Math.random()<.5;Ic({pairId:s,left:a?{op:"add",val:n}:{op:"mul",val:2},right:a?{op:"mul",val:2}:{op:"add",val:n}},0),Ic({pairId:r,left:a?{op:"mul",val:2}:{op:"add",val:n},right:a?{op:"add",val:n}:{op:"mul",val:2}},22),A.nextEndlessDist+=70}else if(t<.38){const n=22+Math.floor(i*4);Hf({op:"add",val:-8-Math.floor(i),shootable:!0,maxVal:n,step:2,dmgPerStep:36+Math.round(i*6)},{op:"add",val:12+Math.floor(i*2),shootable:!0,maxVal:n,step:2,dmgPerStep:36+Math.round(i*6)}),A.nextEndlessDist+=56}else if(t<.58){const n=["shotgun","gatling","railgun","rockets"],s=n[Math.floor(Math.random()*n.length)],r=Math.random()<.68?"weapon":Math.random()<.5?"drone":"overdrive",a=Math.round(210*e),o=Math.random()<.5;Mu(o?-1.75:1.75,0,r,r==="weapon"?s:null,a),so(o?"right":"left",{op:"add",val:10+Math.floor(i*2)}),go("swarmer",8+Math.floor(i*2),0,2.2,e,8),A.nextEndlessDist+=56}else if(t<.82)Lc("swarmer",14+Math.floor(i*3),2,e),Lc(i>=2.5?"bomber":"trooper",6+Math.floor(i*1.5),1,e,4),i>=1.6&&(ea(-1.7,0,"mech",e,6),ea(1.7,0,"mech",e,6)),A.nextEndlessDist+=56;else{const n=Math.random()<.5;Vf(n?"left":"right",Math.round(340*e),0),so(n?"left":"right",{op:"mul",val:2},15),so(n?"right":"left",{op:"damage",val:25},15),A.nextEndlessDist+=58}A.endlessWaveTier+=.25}function ln(i,e,t,n,s){for(let r=0;r<s&&!(A.particles.length>260);r++){const a=Math.random()*Math.PI*2,o=2.2+Math.random()*6.5;A.particles.push({x:i,y:e,z:t,vx:Math.cos(a)*o,vy:1.5+Math.random()*5.2,vz:(Math.random()*2-1)*o,life:.35+Math.random()*.28,maxLife:.63,size:.14+Math.random()*.16,color:n})}}function Bi(i,e,t,n,s=2.4){A.shockwaves.length>24&&A.shockwaves.shift(),A.shockwaves.push({x:i,y:e,z:t,color:n,maxRadius:s,life:.36,maxLife:.36})}function xo(i,e,t,n){A.muzzleFlashes.length>18&&A.muzzleFlashes.shift(),A.muzzleFlashes.push({x:i,y:e,z:t,color:n,life:.08,maxLife:.08})}function ni(i,e,t,n,s,r=1){A.popups.length>18&&A.popups.shift(),A.popups.push({x:i,y:e,z:t,text:n,color:s,scale:r,life:1.15,maxLife:1.15})}const kM={nextPairId:Jr,spawnSingleGate:so,spawnGatePair:Ic,spawnLinkedGatePair:Hf,spawnPod:Mu,spawnBarrier:Vf,spawnEnemyAt:ea,spawnEnemyLine:go,spawnEnemyGrid:Lc};let Dc=null;function zM(i){Dc=i}function Gf(i,e,t,n,s,r,a,o,l,c,u){A.bullets.length>210||A.bullets.push({x:i,y:e,z:t,prevZ:t,vx:n,vz:s,dmg:r,pierce:a,aoe:o,color:l,core:c,heavy:u,hitIds:new Set})}function HM(i){const e=A.player,t=e.weapon==="gatling"?7:e.weapon==="shotgun"?5:9,n=Math.min(e.squadCount,t),s=e.squadCount/n,r=i.damage*e.damageMult*s,a=Math.min(2.35,.28*(n-1));e.recoil=1;for(let o=0;o<n;o++){const l=n===1?0:o/(n-1)*2-1,c=e.x+l*(a*.5);(o%2===0||n<=4)&&xo(c,.88,.65,i.color);for(let u=0;u<i.count;u++){let h=0;i.count>1?h=(u/(i.count-1)*2-1)*i.spread*i.speed:i.spread>0&&(h=(Math.random()*2-1)*i.spread*i.speed),Gf(c,.88,.65,h,i.speed,r,i.pierce,i.aoe,i.color,i.core,s>2.2)}}Ae.playShoot(i.sfx)}function hr(i){const e=A.player;if(i<0&&e.shield>0){const t=Math.abs(i),n=Math.min(e.shield,t);e.shield-=n;const s=t-n;e.squadCount=Math.max(0,e.squadCount-s)}else e.squadCount=Math.max(0,e.squadCount+i);i<0&&(A.vignetteRed=Math.max(A.vignetteRed,.65))}function VM(i){const e=A.player;let t="",n="#38bdf8";if(i.op==="add")i.val>=0?(e.squadCount+=i.val,t=`+${i.val} SOLDADOS`,n="#38bdf8",A.vignetteCyan=.5,Ae.playGateGood()):(hr(i.val),t=`${i.val} SOLDADOS`,n="#fb7185",ze.shake=Math.max(ze.shake,.55),Ae.playGateBad());else if(i.op==="mul"){const s=Math.max(1,Math.round(e.squadCount*i.val)),r=s-e.squadCount;e.squadCount=s,t=`×${i.val} (+${r})`,n="#38bdf8",A.vignetteCyan=.6,Ae.playGateGood()}else if(i.op==="div"){const s=Math.max(1,Math.floor(e.squadCount/i.val));e.squadCount=s,t=`÷${i.val} ESQUADRÃO`,n="#fb7185",A.vignetteRed=.7,ze.shake=Math.max(ze.shake,.55),Ae.playGateBad()}else i.op==="firerate"?(e.fireRateMult+=i.val/100,t=`CADÊNCIA +${i.val}%`,n="#34d399",A.vignetteCyan=.45,Ae.playGateGood()):i.op==="damage"?(e.damageMult+=i.val/100,t=`DANO +${i.val}%`,n="#fbbf24",A.vignetteCyan=.45,Ae.playGateGood()):i.op==="shield"&&(e.shield+=i.val,t=`+${i.val} ESCUDO`,n="#34d399",A.vignetteCyan=.45,Ae.playGateGood());A.score+=30,ni(e.x,2.5,.5,t,n,1.15),ln(e.x,1.1,.5,n,14),Bi(e.x,.12,.5,n,2)}function Wf(i){const e=A.player;Ae.playPodBreak();let t="",n="#fbbf24";i.rewardType==="weapon"?(e.weapon=i.rewardArg,t=`ARMA: ${Rn[i.rewardArg].name.toUpperCase()}!`,n=Rn[i.rewardArg].color):i.rewardType==="drone"?(e.drones=Math.min(4,e.drones+1),t="DRONE ORBITAL ATIVADO!",n="#34d399"):i.rewardType==="overdrive"?(e.overdriveTimer=7,t="⚡ OVERDRIVE +70%",n="#38bdf8"):(e.squadCount+=6,t="+6 SOLDADOS",n="#38bdf8"),A.score+=75,A.creditsEarned+=5,A.vignetteCyan=.55,ln(i.x,1,i.z,n,20),Bi(i.x,.14,i.z,n,2.3),ni(i.x,2.2,i.z,t,n,1.15)}function Xf(i,e){return i.hp-=e,i.hitFlash=1,i.hp<=0?(A.kills++,A.score+=i.score,A.creditsEarned+=i.credits,Ae.playEnemyPop(),ln(i.x,.75,i.z,i.color,11),(i.type==="mech"||i.type==="bomber")&&Bi(i.x,.12,i.z,i.accent,i.type==="mech"?2.4:1.7),!0):!1}function Kf(i){const e=A.boss;e&&(e.hp-=i,e.hitFlash=1,e.hp<=0&&(e.hp=0,ln(e.x,2.5,e.z,"#fbbf24",42),ln(e.x,2,e.z,"#38bdf8",32),Bi(e.x,.2,e.z,"#fbbf24",5.5),ze.shake=1.4,A.score+=1e3*A.sectorIdx,A.mode==="endless"?(A.creditsEarned+=75,ni(0,3.6,20,"CHEFÃO DESTRUÍDO! +75 Cr","#fbbf24",1.3),A.boss=null,A.phase="run",Ae.playGateFlip()):Dc&&Dc()))}function yl(i,e,t,n){ln(i,.85,e,"#f59e0b",16),Bi(i,.14,e,"#f59e0b",t);for(let s=A.enemies.length-1;s>=0;s--){const r=A.enemies[s];Math.hypot(r.x-i,r.z-e)<=t+r.radius&&Xf(r,n*.75)&&A.enemies.splice(s,1)}for(let s=A.pods.length-1;s>=0;s--){const r=A.pods[s];Math.hypot(r.x-i,r.z-e)<=t+r.radius&&(r.hp-=n*.75,r.hitFlash=1,r.hp<=0&&(Wf(r),A.pods.splice(s,1)))}A.boss&&A.phase==="boss"&&Math.hypot(A.boss.x-i,A.boss.z-e)<=t+2.8&&Kf(n*.65)}function GM(i){for(let e=A.bullets.length-1;e>=0;e--){const t=A.bullets[e];if(t.prevZ=t.z,t.x+=t.vx*i,t.z+=t.vz*i,t.z>sa+3||Math.abs(t.x)>qt+1.2){A.bullets.splice(e,1);continue}let n=!1;const s=Math.min(t.prevZ,t.z)-.6,r=Math.max(t.prevZ,t.z)+.6;for(const a of A.gates)if(!(a.triggered||a.dissolved||!a.shootable)&&a.z>=s&&a.z<=r&&t.x>=a.xMin&&t.x<=a.xMax){a.pulse=1,a.chargePool+=t.dmg;const o=Math.floor(a.chargePool/a.dmgPerStep);if(o>0){a.chargePool-=o*a.dmgPerStep;const l=a.val;if(a.val=Math.min(a.maxVal,a.val+o*a.step),l<0&&a.val>=0?(Ae.playGateFlip(),ln(a.xCenter,1.5,a.z,"#38bdf8",14),Bi(a.xCenter,.14,a.z,"#38bdf8",2.1),ni(a.xCenter,2.7,a.z,"PORTÃO POSITIVO!","#38bdf8",1)):Ae.playChargeTick(a.val),a.linkId)for(const c of A.gates)c!==a&&c.linkId===a.linkId&&!c.dissolved&&(c.val=Math.max(c.minVal,c.val-o*a.step),c.pulse=.6)}ln(t.x,1,a.z,a.val>=0?"#38bdf8":"#fb7185",3),n=!0;break}if(n){A.bullets.splice(e,1);continue}for(let a=A.pods.length-1;a>=0;a--){const o=A.pods[a];if(o.z>=s-.5&&o.z<=r+.5&&Math.abs(t.x-o.x)<=o.radius+.28&&(o.hp-=t.dmg,o.hitFlash=1,t.aoe>0&&yl(t.x,o.z,t.aoe,t.dmg),o.hp<=0&&(Wf(o),A.pods.splice(a,1)),t.pierce--,t.pierce<=0)){n=!0;break}}if(n){A.bullets.splice(e,1);continue}for(let a=A.barriers.length-1;a>=0;a--){const o=A.barriers[a];if(o.z>=s-.4&&o.z<=r+.4&&t.x>=o.xMin&&t.x<=o.xMax){o.hp-=t.dmg,o.hitFlash=1,o.hp<=0&&(ln(o.xCenter,.8,o.z,"#fb7185",16),Bi(o.xCenter,.14,o.z,"#fb7185",2.2),A.score+=60,A.barriers.splice(a,1)),n=!0;break}}if(n){A.bullets.splice(e,1);continue}for(let a=A.enemies.length-1;a>=0;a--){const o=A.enemies[a];if(!t.hitIds.has(o)&&o.z>=s-o.radius&&o.z<=r+o.radius&&Math.abs(t.x-o.x)<=o.radius+.25&&(t.hitIds.add(o),t.aoe>0&&yl(o.x,o.z,t.aoe,t.dmg),Xf(o,t.dmg)&&A.enemies.splice(a,1),t.pierce--,t.pierce<=0)){n=!0;break}}if(n){A.bullets.splice(e,1);continue}if(A.boss&&A.phase==="boss"){const a=A.boss;!t.hitIds.has(a)&&t.z>=a.z-2.2&&Math.abs(t.x-a.x)<=a.hitW&&(t.hitIds.add(a),t.aoe>0&&yl(t.x,a.z,t.aoe,t.dmg),Kf(t.dmg),ln(t.x,1.8,a.z-1.2,t.color,3),A.bullets.splice(e,1))}}}function WM(i){const e=A.player,t=pt(.62+Math.sqrt(Math.max(1,e.squadCount))*.09,.72,1.55);for(let n=A.enemyBullets.length-1;n>=0;n--){const s=A.enemyBullets[n];if(s.x+=s.vx*i,s.z-=s.vz*i,s.z<-3||Math.abs(s.x)>qt+1.5){A.enemyBullets.splice(n,1);continue}s.z<=.95&&s.z>=-1.2&&Math.abs(s.x-e.x)<=t+s.radius&&(hr(-s.dmg),e.hitFlash=1,ze.shake=Math.max(ze.shake,.45),Ae.playGateBad(),ln(s.x,.9,.2,s.color,10),ni(s.x,2,.3,`-${s.dmg}`,"#fb7185",.95),A.enemyBullets.splice(n,1))}}const Un={onModeChange:null,onTouchHint:null,onUpdateHud:null,onVictory:null,onDefeat:null};function XM(i){Object.assign(Un,i),zM(()=>{Un.onVictory&&Un.onVictory()})}function id(i){Ae.init();const e=i==="endless",t=e?Math.min(6,Qe.unlockedSector):i,n=e?[]:CM(t,kM);PM(i,Qe,n,t),ze.shake=0,Un.onModeChange&&Un.onModeChange("playing"),Un.onTouchHint&&Un.onTouchHint(),Un.onUpdateHud&&Un.onUpdateHud()}function KM(i,e){const t=A.player.x;for(let n=A.gates.length-1;n>=0;n--){const s=A.gates[n];if(s.z-=e*i,s.pulse>0&&(s.pulse=Math.max(0,s.pulse-i*5)),s.dissolved){s.dissolveAlpha-=i*5.5,(s.dissolveAlpha<=0||s.z<-4)&&A.gates.splice(n,1);continue}if(!s.triggered&&s.z<=.65&&s.z>=-.9&&t>=s.xMin-.15&&t<=s.xMax+.15&&(s.triggered=!0,s.dissolved=!0,VM(s),s.pairId))for(const r of A.gates)r!==s&&r.pairId===s.pairId&&!r.triggered&&(r.dissolved=!0);s.z<-3.5&&A.gates.splice(n,1)}}function $M(i,e){const t=A.player;for(let n=A.pods.length-1;n>=0;n--){const s=A.pods[n];if(s.z-=e*i,s.rot+=i*2.2,s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-i*6)),s.z<=.7&&s.z>=-.8&&Math.abs(t.x-s.x)<=s.radius+.65){hr(-2),t.hitFlash=1,ze.shake=Math.max(ze.shake,.7),Ae.playGateBad(),ln(s.x,.9,s.z,"#ef4444",16),ni(s.x,2,.4,"-2 (COLISÃO)","#fb7185",1.05),A.pods.splice(n,1);continue}s.z<-3.5&&A.pods.splice(n,1)}}function qM(i,e){const t=A.player;for(let n=A.barriers.length-1;n>=0;n--){const s=A.barriers[n];if(s.z-=e*i,s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-i*6)),s.z<=.7&&s.z>=-.7&&t.x>=s.xMin-.35&&t.x<=s.xMax+.35){hr(-4),t.hitFlash=1,ze.shake=Math.max(ze.shake,.8),Ae.playGateBad(),ln(t.x,.9,.4,"#ef4444",18),ni(t.x,2.1,.4,"-4 BARREIRA!","#fb7185",1.1),A.barriers.splice(n,1);continue}s.z<-3.5&&A.barriers.splice(n,1)}}function YM(i,e){const t=A.player,n=pt(.75+Math.sqrt(Math.max(1,t.squadCount))*.06,.8,1.35);for(let s=A.enemies.length-1;s>=0;s--){const r=A.enemies[s];if(r.z-=(e*.45+r.speed)*i,r.z<18&&r.z>.5){const a=t.x-r.x,o=r.type==="swarmer"||r.type==="bomber"?2.15:1.4;r.x+=Math.sign(a)*Math.min(Math.abs(a),i*o)}if(r.phase+=i*7,r.hitFlash>0&&(r.hitFlash=Math.max(0,r.hitFlash-i*7)),r.fireInterval>0&&r.z>13&&r.z<64&&(r.fireTimer-=i,r.fireTimer<=0))if(r.fireTimer=r.fireInterval*(.85+Math.random()*.3),r.type==="trooper"){const a=pt((t.x-r.x)*.35,-2.2,2.2);ro(r.x,1.05,r.z-.6,a,r.shotSpeed,r.shotDmg,"#ef4444",.24),xo(r.x,1.05,r.z-.5,"#ef4444")}else r.type==="mech"&&(ro(r.x-.5,1.55,r.z-.7,-2.6,r.shotSpeed,r.shotDmg,"#f97316",.34),ro(r.x+.5,1.55,r.z-.7,2.6,r.shotSpeed,r.shotDmg,"#f97316",.34),xo(r.x,1.55,r.z-.7,"#f97316"));if(r.z<=.75&&r.z>=-.9&&Math.abs(r.x-t.x)<=r.radius+n){if(hr(-r.contactDmg),t.hitFlash=1,ze.shake=Math.max(ze.shake,.65),Ae.playGateBad(),ln(r.x,.8,r.z,"#ef4444",12),Bi(r.x,.14,r.z,"#ef4444",1.8),ni(r.x,1.9,.5,`-${r.contactDmg}`,"#fb7185",1),navigator.vibrate)try{navigator.vibrate(25)}catch{}A.enemies.splice(s,1);continue}r.z<-3.5&&A.enemies.splice(s,1)}}function jM(i){if(i==="single"||i==="alternate")return[Math.random()<.5?"left":"right"];if(i==="fast"){const t=[["left"],["right"],["center"]];return t[Math.floor(Math.random()*t.length)]}if(i==="split")return Math.random()<.55?["left","right"]:["center"];const e=Math.random();return e<.35?["left","right"]:e<.68?["left","center"]:["right","center"]}function ZM(i){const e=A.boss;if(!(!e||A.phase!=="boss")){if(e.z+=(e.targetZ-e.z)*Math.min(1,i*2.8),e.x=Math.sin(A.elapsed*.9)*1.45,e.hitFlash>0&&(e.hitFlash=Math.max(0,e.hitFlash-i*6)),e.summonTimer-=i,e.summonTimer<=0){e.summonTimer=e.pattern==="emperor"?3.9:4.8;const t=1+(A.sectorIdx-1)*.28;e.summon==="mech"?(ea(-1.7,-30,"mech",t*.9),ea(1.7,-30,"mech",t*.9),go("swarmer",7,0,2.3,t,-32)):go(e.summon,7,0,2.4,t,-32)}if(e.barrageTimer-=i,e.barrageTimer<=0&&e.z<36){e.barrageTimer=A.sectorIdx>=4?1.7:2.1;const t=A.sectorIdx>=4?5:3;for(let n=0;n<t;n++){const s=t===1?0:n/(t-1)*2-1;ro(e.x+s*.9,2.3,e.z-1.2,s*4.8,24,2,"#fb7185",.32)}xo(e.x,2.5,e.z-1,"#fb7185")}if(e.podTimer-=i,e.podTimer<=0){e.podTimer=11.5;const t=[{type:"overdrive",arg:null},{type:"squad",arg:null},{type:"weapon",arg:A.sectorIdx>=4?"rockets":"gatling"}],n=t[Math.floor(Math.random()*t.length)];Mu(Math.random()<.5?-1.75:1.75,-34,n.type,n.arg,Math.round(140*(1+A.sectorIdx*.25)))}if(e.attackState==="idle")e.attackTimer-=i,e.attackTimer<=0&&(e.attackState="warning",e.stateTimer=e.warnTime,e.hazardLanes=jM(e.pattern));else if(e.attackState==="warning")e.stateTimer-=i,e.stateTimer<=0&&(e.attackState="firing",e.stateTimer=.55,e.beamDamagedTick=!1,ze.shake=Math.max(ze.shake,.65));else if(e.attackState==="firing"){if(e.stateTimer-=i,!e.beamDamagedTick){const t=A.player.x;let n=!1;for(const s of e.hazardLanes){const r=Io(s);t>=r.xMin&&t<=r.xMax&&(n=!0)}if(n){e.beamDamagedTick=!0;const s=Math.max(5,Math.round(A.player.squadCount*.3)+A.sectorIdx*2);hr(-s),A.player.hitFlash=1,ze.shake=Math.max(ze.shake,1),Ae.playGateBad(),ni(t,2.4,.5,`-${s} FEIXE DO CHEFÃO!`,"#fb7185",1.15)}}e.stateTimer<=0&&(e.attackState="idle",e.attackTimer=e.interval)}}}function JM(i){for(let e=A.particles.length-1;e>=0;e--){const t=A.particles[e];if(t.life-=i,t.life<=0){A.particles.splice(e,1);continue}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.vy-=14*i,t.y<.05&&(t.y=.05,t.vy*=-.35)}for(let e=A.shockwaves.length-1;e>=0;e--)A.shockwaves[e].life-=i,A.shockwaves[e].life<=0&&A.shockwaves.splice(e,1);for(let e=A.muzzleFlashes.length-1;e>=0;e--)A.muzzleFlashes[e].life-=i,A.muzzleFlashes[e].life<=0&&A.muzzleFlashes.splice(e,1);for(let e=A.popups.length-1;e>=0;e--){const t=A.popups[e];t.life-=i,t.y+=i*1.45,t.life<=0&&A.popups.splice(e,1)}}function QM(i){const e=A.player;A.elapsed+=i;const t=LM();A.scrollOffset=(A.scrollOffset+t*i)%16;let n=0;if((ks.ArrowLeft||ks.KeyA)&&(n-=1),(ks.ArrowRight||ks.KeyD)&&(n+=1),n!==0&&(e.targetX=pt(e.targetX+n*8.6*i,-di,di)),e.x+=(e.targetX-e.x)*Math.min(1,i*18),e.stride+=i*(A.phase==="boss"?6.5:11),e.overdriveTimer>0&&(e.overdriveTimer=Math.max(0,e.overdriveTimer-i)),e.hitFlash>0&&(e.hitFlash=Math.max(0,e.hitFlash-i*4)),e.recoil>0&&(e.recoil=Math.max(0,e.recoil-i*10)),A.vignetteRed>0&&(A.vignetteRed=Math.max(0,A.vignetteRed-i*2.5)),A.vignetteCyan>0&&(A.vignetteCyan=Math.max(0,A.vignetteCyan-i*2.5)),ze.x+=(e.x*.25-ze.x)*Math.min(1,i*8),ze.shake>0?(ze.shake=Math.max(0,ze.shake-i*2.8),ze.shakeX=(Math.random()*2-1)*ze.shake*.26,ze.shakeY=(Math.random()*2-1)*ze.shake*.22):(ze.shakeX=0,ze.shakeY=0),A.phase==="run")if(A.distance+=t*i,A.mode==="sector"){for(;A.timelinePtr<A.timeline.length&&A.distance>=A.timeline[A.timelinePtr].d;)A.timeline[A.timelinePtr].fn(),A.timelinePtr++;A.distance>=A.sectorCfg.length&&nd(A.sectorCfg.boss,1)}else if(A.distance>=A.nextEndlessBossDist){const o=Math.floor(A.nextEndlessBossDist/780),l=as[(o-1)%as.length].boss;nd(l,1+(o-1)*.75),A.nextEndlessBossDist+=840}else A.distance>=A.nextEndlessDist&&BM();const s=Rn[e.weapon],r=e.overdriveTimer>0?1.7:1,a=s.rate*e.fireRateMult*r;if(e.fireCooldown-=i,e.fireCooldown<=0&&(e.fireCooldown+=1/a,HM(s)),e.drones>0&&(e.droneCooldown-=i,e.droneCooldown<=0)){e.droneCooldown=.24/e.fireRateMult;for(let o=0;o<e.drones;o++){const l=A.elapsed*2.4+o/e.drones*Math.PI*2,c=e.x+Math.cos(l)*1.15;Gf(c,1.55,.4,0,88,8.2*e.damageMult,1,0,"#34d399","#ecfdf5",!0)}}KM(i,t),$M(i,t),qM(i,t),YM(i,t),ZM(i),GM(i),WM(i),JM(i),e.squadCount<=0&&Un.onDefeat&&Un.onDefeat()}function sd(i,e){if(e===ym)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vc||e===Qd){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===vc)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class $f extends cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sb(t)}),this.register(function(t){return new rb(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new _b(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=kr.extractUrlBase(e);a=kr.resolveURL(c,this.path)}else a=kr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Pf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qf){try{a[$e.KHR_BINARY_GLTF]=new vb(e)}catch(h){s&&s(h);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Lb(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case $e.KHR_MATERIALS_UNLIT:a[h]=new nb;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[h]=new yb(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[h]=new Mb;break;case $e.KHR_MESH_QUANTIZATION:a[h]=new bb;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function eb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tb{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],nn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ws(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hs(u),c.distance=h;break;case"spot":c=new bg(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class nb{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){const s=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}}class ib{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class sb{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(o,o)}return Promise.all(r)}}class rb{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ab{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class ob{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Tt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class lb{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class cb{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}}class ub{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class hb{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Tt)),Promise.all(r)}}class db{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class fb{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class pb{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class mb{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class gb{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xb{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class _b{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const g of h){const x=new Be,m=new L,p=new Cn,y=new L(1,1,1),M=new bc(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(m,p,y));for(const _ in l)if(_==="_COLOR_0"){const C=l[_];M.instanceColor=new Mc(C.array,C.itemSize,C.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);_t.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const qf="glTF",Tr=12,rd={JSON:1313821514,BIN:5130562};class vb{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Tr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Tr,r=new DataView(e,Tr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===rd.JSON){const c=new Uint8Array(e,Tr+a,o);this.content=n.decode(c)}else if(l===rd.BIN){const c=Tr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Nc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Nc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Xs[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,nn,d)})})}}class Mb{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class bb{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class Yf extends ua{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,M=p-d+h;for(let _=0;_!==o;_++){const C=a[x+_+o],R=a[x+_+l]*u,T=a[g+_+o],E=a[g+_]*u;r[_]=y*C+M*R+m*T+p*E}return r}}const Sb=new Cn;class Eb extends Yf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Sb.fromArray(r).normalize().toArray(r),r}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ad={9728:tn,9729:mn,9984:Gd,9985:Za,9986:Ir,9987:pi},od={33071:$n,33648:co,10497:Js},Ml={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wb={CUBICSPLINE:void 0,LINEAR:Xr,STEP:Wr},bl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),i.DefaultMaterial}function ji(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ab(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Cb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rb(i){let e;const t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sl(t.attributes):e=i.indices+":"+Sl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Sl(i.targets[n]);return e}function Sl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Pb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ib=new Be;class Lb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new pu(this.options.manager):this.textureLoader=new wg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ji(r,o,s),fi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(kr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Ml[s.type],o=Xs[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Vt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ml[s.type],c=Xs[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,m;if(f&&f!==h){const p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(y);M||(x=new c(o,p*f,s.count*f/u),M=new df(x,f/u),t.cache.add(y,M)),m=new $r(M,l,d%f/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),m=new Vt(x,l,g);if(s.sparse!==void 0){const p=Ml.SCALAR,y=Xs[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,C=new y(a[1],M,s.sparse.count*p),R=new c(a[2],_,s.sparse.count*l);o!==null&&(m=new Vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=C.length;T<E;T++){const v=C[T];if(m.setX(v,R[T*l]),l>=2&&m.setY(v,R[T*l+1]),l>=3&&m.setZ(v,R[T*l+2]),l>=4&&m.setW(v,R[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=ad[d.magFilter]||mn,u.minFilter=ad[d.minFilter]||pi,u.wrapS=od[d.wrapS]||Js,u.wrapT=od[d.wrapT]||Js,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==mn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){const m=new Nt(x);m.needsUpdate=!0,d(m)}),t.load(kr.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),fi(h,a),h.userData.mimeType=a.mimeType||Pb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new au,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new gf,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ft}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){const h=s[$e.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],nn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Tt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zt);const u=r.alphaMode||bl.OPAQUE;if(u===bl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===bl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ht&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ht&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ht){const h=r.emissiveFactor;o.emissive=new Ie().setRGB(h[0],h[1],h[2],nn)}return r.emissiveTexture!==void 0&&a!==ht&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&ji(s,h,r),h})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ld(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Rb(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ld(new Gt,c,t),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?Tb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const x=u[f],m=a[f];let p;const y=c[f];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new S0(x,y):new xe(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Sn.TRIANGLE_STRIP?p.geometry=sd(p.geometry,Qd):m.mode===Sn.TRIANGLE_FAN&&(p.geometry=sd(p.geometry,vc));else if(m.mode===Sn.LINES)p=new C0(x,y);else if(m.mode===Sn.LINE_STRIP)p=new ru(x,y);else if(m.mode===Sn.LINE_LOOP)p=new R0(x,y);else if(m.mode===Sn.POINTS)p=new xf(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),fi(p,r),m.extensions&&ji(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ji(s,h[0],r),h[0];const d=new lt;r.extensions&&ji(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t($m.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new iu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,M=d.length;y<M;y++){const _=d[y],C=f[y],R=g[y],T=x[y],E=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const v=n._createAnimationTracks(_,C,R,T,E);if(v)for(let b=0;b<v.length;b++)p.push(v[b])}return new Ac(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ib)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new pf:c.length>1?u=new lt:c.length===1?u=c[0]:u=new _t,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),fi(u,r),r.extensions&&ji(n,u,r),r.matrix!==void 0){const h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new lt;n.name&&(r.name=s.createUniqueName(n.name)),fi(r,n),n.extensions&&ji(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof Vn||d instanceof Nt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];wi[r.path]===wi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(wi[r.path]){case wi.weights:c=ir;break;case wi.rotation:c=sr;break;case wi.position:case wi.scale:c=rr;break;default:switch(n.itemSize){case 1:c=ir;break;case 2:case 3:default:c=rr;break}break}const u=s.interpolation!==void 0?wb[s.interpolation]:Xr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+wi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Uc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof sr?Eb:Yf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Db(i,e,t){const n=e.attributes,s=new gn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const u=Uc(Xs[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,l=new L;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=Uc(Xs[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ld(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Nc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Je.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),fi(i,e),Db(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ab(i,e.targets,t):i})}function jf(i){const e=new Map,t=new Map,n=i.clone();return Zf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zf(i.children[n],e.children[n],t)}const cd="./",ud={mine_headframe:{file:"sculta_mine_headframe.glb",preserveScale:!0,preserveMaterials:!0},mine_elevator:{file:"sculta_mine_elevator.glb",preserveScale:!0,preserveMaterials:!0},mine_drill:{file:"sculta_mine_drill.glb",preserveScale:!0,preserveMaterials:!0},mine_cart:{file:"sculta_mine_cart.glb",preserveScale:!0,preserveMaterials:!0},mine_refinery:{file:"sculta_mine_refinery.glb",preserveScale:!0,preserveMaterials:!0},mine_pickaxe:{file:"sculta_mine_pickaxe.glb",preserveScale:!0,preserveMaterials:!0},mine_tunnel_rib:{file:"sculta_mine_tunnel_rib.glb",preserveScale:!0,preserveMaterials:!0},mine_worker:{file:"mine_worker.glb",fitHeight:1.52,facingY:Math.PI*.5,anchor:"bottom"},mine_rock_1:{file:"mine_rock_1.glb",fitHeight:1.15,facingY:0,anchor:"bottom"},mine_rock_2:{file:"mine_rock_2.glb",fitHeight:1.32,facingY:0,anchor:"bottom"},mine_crystal_1:{file:"mine_crystal_1.glb",fitHeight:.92,facingY:0,anchor:"bottom"},mine_crystal_2:{file:"mine_crystal_2.glb",fitHeight:1.05,facingY:0,anchor:"bottom"},mine_ingots:{file:"mine_ingots.glb",fitHeight:.52,facingY:0,anchor:"bottom"},mine_chest:{file:"mine_chest.glb",fitHeight:.88,facingY:.35,anchor:"bottom"},mine_torch:{file:"mine_torch.glb",fitHeight:.84,facingY:0,anchor:"bottom"}},Xn={models:{},vfx:{},loaded:!1};function Nb(i,e){const t=[];i.traverse(n=>{if(n.isLight){t.push(n);return}if(n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.isSkinnedMesh&&(n.frustumCulled=!1),!e.preserveMaterials&&n.material)){const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r.metalness!==void 0&&(r.metalness=Math.min(.75,r.metalness)),r.roughness!==void 0&&(r.roughness=Math.min(.88,Math.max(.28,r.roughness)))}}),t.forEach(n=>{var s;return(s=n.parent)==null?void 0:s.remove(n)})}function Ub(i,e){const t=i.scene;if(Nb(t,e),e.preserveScale)return t.updateMatrixWorld(!0),{scene:t};t.rotation.y=e.facingY||0,t.updateMatrixWorld(!0);const n=new gn().setFromObject(t),s=new L,r=new L;n.getSize(s),n.getCenter(r);const a=e.fitHeight/Math.max(.05,s.y),o=new lt;return t.position.x-=r.x,t.position.z-=r.z,t.position.y-=e.anchor==="center"?r.y:n.min.y,o.add(t),o.scale.setScalar(a),{scene:o}}function Jf(i){return new Promise(e=>setTimeout(e,i))}async function Ob(i,e){const t=[250,600];for(let n=0;n<=t.length;n++){const s=await fetch(e);if(s.ok){const r=await s.arrayBuffer();return await i.parseAsync(r,"")}if(console.warn(`Falha HTTP ${s.status} ao baixar ${e} (tentativa ${n+1})`),n===t.length)throw new Error(`HTTP ${s.status} em ${e}`);await Jf(t[n])}}async function Fb(i){if(Xn.loaded)return;const e=new $f,t=new pu,n=Object.keys(ud),s=["spark","flare","smoke"],r=n.length+s.length;let a=n.filter(l=>!!Xn.models[l]).length+s.filter(l=>!!Xn.vfx[l]).length;const o=l=>{a++,i&&i(a,r,l)};for(let l=0;l<n.length;l+=2){const c=n.slice(l,l+2).filter(u=>!Xn.models[u]);c.length>0&&(await Promise.all(c.map(async u=>{const h=ud[u],d=await Ob(e,`${cd}assets/models/${h.file}`);Xn.models[u]=Ub(d,h),o(`Mina 3D: ${u}`)})),await Jf(35))}for(const l of s)if(!Xn.vfx[l]){const c=await t.loadAsync(`${cd}assets/vfx/${l}.webp`);c.colorSpace=Tt,Xn.vfx[l]=c,o(`Efeito: ${l}`)}Xn.loaded=!0}function on(i){const e=Xn.models[i];return e?jf(e.scene):null}function Ks(i){i.traverse(e=>{e.isMesh&&e.material&&(e.material=Array.isArray(e.material)?e.material.map(t=>t.clone()):e.material.clone())})}function bn(i,e){const t=[e,e.replace(".",""),e.replace(".","_")];for(const n of t){const s=i.getObjectByName(n);if(s)return s}return null}function ao(i){const e=i.parent;if(!e)return i;i.updateWorldMatrix(!0,!0);const t=new gn().setFromObject(i),n=new L;t.getCenter(n);const s=e.worldToLocal(n.clone()),r=new lt;return r.name=`${i.name}_pivot`,r.position.copy(s),e.add(r),i.getWorldPosition(new L),r.attach(i),r}const kn=new $t(52,16/9,.3,120),Xe={x:2.55,y:-.3,z:17.2,targetY:-.3,velY:0,minY:-12,maxY:1.6};function Bb(){const i=Ro(),e=new nu;e.background=new Ie(792100),e.fog=new So(726306,.0085),e.environment=Ff(),e.environmentIntensity=.62;const t=new If(12248829,2696484,1.15);e.add(t);const n=new Ws(16774368,2);n.position.set(-8,14,18),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=2,n.shadow.camera.far=56,n.shadow.camera.left=-14,n.shadow.camera.right=16,n.shadow.camera.top=18,n.shadow.camera.bottom=-22,n.shadow.bias=-7e-4,e.add(n),e.add(n.target);const s=new Ws(3718648,.72);s.position.set(14,6,14),e.add(s);const r=new hs(16707722,2.6,13,1.5);r.position.set(-2.4,1.2,2.2),e.add(r);const a=new hs(16347926,3,14,1.4);a.position.set(5.4,2.2,2.5),e.add(a);const o=new xe(new xn(76,28),new ht({color:1452356,fog:!1}));o.position.set(2.5,12.5,-16),e.add(o);const l=new xe(new xn(76,10),new ht({color:2965342,transparent:!0,opacity:.75,fog:!1}));return l.position.set(2.5,4.5,-15.5),e.add(l),TM(zb),Po(),{renderer:i,scene:e,skyPanel:o,horizonGlow:l,lights:{keyLight:n,fillLight:s,elevLight:r,refineryLight:a}}}function kb(i,e){var n,s,r,a,o,l,c,u,h;if(!i||!(e!=null&&e.theme))return;const t=e.theme;(n=i.scene.background)!=null&&n.setHex&&i.scene.background.setHex(t.bgHex),(r=(s=i.scene.fog)==null?void 0:s.color)!=null&&r.setHex&&i.scene.fog.color.setHex(t.fogHex),(l=(o=(a=i.skyPanel)==null?void 0:a.material)==null?void 0:o.color)!=null&&l.setHex&&i.skyPanel.material.color.setHex(t.skyHex),(h=(u=(c=i.horizonGlow)==null?void 0:c.material)==null?void 0:u.color)!=null&&h.setHex&&i.horizonGlow.material.color.setHex(t.horizonHex)}function zb(i){const e=Math.max(.35,i.w/Math.max(1,i.h));kn.aspect=e,e<.78?(kn.fov=56,Xe.x=2.45,Xe.z=25.4):e<1.1?(kn.fov=52,Xe.x=2.5,Xe.z=20.8):(kn.fov=48,Xe.x=2.55,Xe.z=17.2),kn.updateProjectionMatrix()}function ta(){const i=mt(D.currentMineIdx),e=Math.min(i.shafts.length,D.shafts.length);Xe.maxY=1.6,Xe.minY=Math.min(-3,-(e+1)*Bt+.5),Xe.targetY>Xe.maxY&&(Xe.targetY=Xe.maxY),Xe.targetY<Xe.minY&&(Xe.targetY=Xe.minY)}function hd(i){ta(),Xe.targetY+=i,ta()}function Ai(i){ta(),Xe.velY=0,Xe.targetY=Math.max(Xe.minY,Math.min(Xe.maxY,i))}function Hb(i,e){var t;if(ta(),Math.abs(Xe.velY)>.05?(Xe.targetY+=Xe.velY*i,Xe.velY*=Math.pow(.06,i),ta()):Xe.velY=0,Xe.y+=(Xe.targetY-Xe.y)*Math.min(1,i*11),kn.position.set(Xe.x,Xe.y+1,Xe.z),kn.lookAt(Xe.x,Xe.y-.1,0),kn.updateMatrixWorld(),(t=e==null?void 0:e.lights)!=null&&t.keyLight){const n=e.lights.keyLight;n.position.set(-7,Xe.y+13,18),n.target.position.set(2.5,Xe.y-1,0),n.target.updateMatrixWorld()}}const z={elapsed:0,shafts:[],elevator:{y:0,prevY:0,state:"idle_top",targetShaft:-1,loadKg:0,loadValue:0,batchRemainingKg:0,timer:0,gearAngle:0,direction:0},surfaceOreKg:0,surfaceOreValue:0,carts:[],managers:{shaft:{active:0,cooldown:0},elevator:{active:0,cooldown:0},warehouse:{active:0,cooldown:0}},events:[],popups:[],cashPerSec:0,recentCashBucket:0,recentCashTimer:0,pendingCompletionModal:!1};Lp(()=>{if(!(z.shafts.length===0||z.shafts.length!==D.shafts.length)){for(let i=0;i<z.shafts.length;i++){const e=z.shafts[i];D.shaftRemainingKg[i]=Math.max(0,e.remainingKg),D.shaftStoredKg[i]=Math.max(0,e.storedKg),D.shaftCleared[i]=!!e.cleared}D.surfaceOreKg=Math.max(0,z.surfaceOreKg),D.surfaceOreValue=D.surfaceOreKg>0?Math.max(0,z.surfaceOreValue):0}});function Vb(i,e=Hr){const t=i%2===0?1:-1,n=Math.max(Ui+.75,e-.9);return{x:Math.min(n,Ui+.75+i*.45),phase:t>0?"to_face":"mining",timer:i*.4,carryKg:0,stride:i*1.4}}function Gb(i){return{x:ss+i*.9,phase:"loading",timer:i*.35,loadKg:0,loadValue:0,wheelAngle:0}}function zi(i=!1){const e=mt(D.currentMineIdx);i?(z.shafts=[],z.surfaceOreKg=Math.max(0,D.surfaceOreKg||0),z.surfaceOreValue=z.surfaceOreKg>0?Math.max(0,D.surfaceOreValue||0):0):z.shafts.length===0&&D.surfaceOreKg>0&&(z.surfaceOreKg=Math.max(0,D.surfaceOreKg||0),z.surfaceOreValue=Math.max(0,D.surfaceOreValue||0));for(let n=0;n<D.shafts.length;n++){const s=e.shafts[n];if(!s)break;const r=os(D,n,z.managers.shaft.active>0);if(!z.shafts[n]){const o=s.reserveKg,l=D.shaftRemainingKg[n],c=Number.isFinite(l)?Math.max(0,Math.min(o,l)):o,u=Math.max(0,Number(D.shaftStoredKg[n])||0),h=Math.max(0,Math.min(1,1-c/o)),d=Pd(h),f=c<=.001;z.shafts[n]={idx:n,y:-(n+1)*Bt,remainingKg:f?0:c,maxReserveKg:o,progress:h,faceX:d,visualFaceX:d,storedKg:u,storedValue:u*r.unitVal,cleared:!!D.shaftCleared[n]||f,depleted:f,drillSpin:n*.9,drillSpeedFactor:f?0:1,wallShake:0,tapBoostTimer:0,workers:[]}}const a=z.shafts[n];for(;a.workers.length<r.workerCount;)a.workers.push(Vb(a.workers.length,a.faceX)),a.depleted&&(a.workers[a.workers.length-1].phase="rest")}z.shafts.length>D.shafts.length&&(z.shafts.length=D.shafts.length);const t=yo(D,z.managers.warehouse.active>0);for(;z.carts.length<t.cartCount;)z.carts.push(Gb(z.carts.length));z.carts.length>t.cartCount&&(z.carts.length=t.cartCount)}function na(i,e,t,n,s="#fbbf24"){z.popups.length>26&&z.popups.shift(),z.popups.push({wx:i,wy:e,wz:t,text:n,color:s,life:1.05,maxLife:1.05})}function Lo(i,e,t,n,s){z.events.length>36||z.events.push({type:i,x:e,y:t,z:n,color:s})}function Wb(i){for(const e of Object.keys(z.managers)){const t=z.managers[e];t.active>0&&(t.active=Math.max(0,t.active-i)),t.cooldown>0&&(t.cooldown=Math.max(0,t.cooldown-i))}}function Oc(i,e,t,n){if(!i||i.depleted||i.remainingKg<=0)return 0;let s=Math.min(i.remainingKg,Math.max(0,n));if(i.remainingKg=Math.max(0,i.remainingKg-s),i.remainingKg<=.05&&(s+=i.remainingKg,i.remainingKg=0),i.progress=Math.max(0,Math.min(1,1-i.remainingKg/i.maxReserveKg)),i.faceX=Pd(i.progress),D.shaftRemainingKg[i.idx]=i.remainingKg,i.remainingKg===0&&!i.cleared){i.depleted=!0,i.cleared=!0,D.shaftCleared[i.idx]=!0;const r=Math.round(e.clearBonus*oa(D.crystals));D.cash+=r,D.mineEarnedCash+=r,D.lifetimeCash+=r,Ae.playShaftClear(),Lo("gold",i.faceX-.3,i.y+1.1,.25,3462041),na(i.faceX-.8,i.y+2.35,.45,`✓ VEIO ESGOTADO! +${Ht(r)}`,"#34d399"),Zt()}return s}function Xb(i){const e=mt(D.currentMineIdx),t=z.managers.shaft.active>0;for(let n=0;n<z.shafts.length;n++){const s=z.shafts[n],r=e.shafts[n];if(!r)continue;const a=os(D,n,t);s.visualFaceX+=(s.faceX-s.visualFaceX)*Math.min(1,i*8.5),s.wallShake>0&&(s.wallShake=Math.max(0,s.wallShake-i*4.5)),s.tapBoostTimer>0&&(s.tapBoostTimer=Math.max(0,s.tapBoostTimer-i));const o=s.tapBoostTimer>0?2.2:1,l=Ui+.55,c=Math.max(Ui+.95,s.faceX-1.15),u=(2.2+Math.min(1.6,a.lvl*.04))*o;if(s.depleted){s.drillSpeedFactor=Math.max(0,s.drillSpeedFactor-i*1.8),s.drillSpin+=i*(4.5+Math.min(8,a.lvl*.15))*s.drillSpeedFactor;for(let h=0;h<s.workers.length;h++){const d=s.workers[h];if(d.carryKg>0&&d.phase!=="to_chute"&&(d.phase="to_chute"),d.phase==="to_chute"){if(d.x-=u*.95*i,d.stride+=u*i*4.2,d.x<=l){d.x=l;const f=d.carryKg*a.unitVal;s.storedKg+=d.carryKg,s.storedValue+=f,d.carryKg=0,d.phase="rest"}}else d.phase="rest",d.stride+=i*2.2}}else{s.drillSpeedFactor+=(1-s.drillSpeedFactor)*Math.min(1,i*6),s.drillSpin+=i*(4.5+Math.min(8,a.lvl*.15))*(t?1.8:1)*o*s.drillSpeedFactor;const h=Oc(s,r,a,a.kgPerSec*.42*o*i);h>0&&(s.storedKg+=h,s.storedValue+=h*a.unitVal);for(let d=0;d<s.workers.length;d++){const f=s.workers[d],g=Math.max(l+.25,c-d*.42);if(f.phase==="rest"&&(f.phase="to_face"),f.phase==="to_face")f.x+=u*i,f.stride+=u*i*4.5,f.x>=g&&(f.x=g,f.phase="mining",f.timer=0);else if(f.phase==="mining"){if(f.x+=(g-f.x)*Math.min(1,i*6),f.timer+=i*(t?1.7:1)*o,f.stride+=i*11*o,Math.random()<i*2.4*o&&Lo("spark",s.faceX-.18,s.y+.95,.15,r.emissiveHex),f.timer>=1.35){const x=a.kgPerSec*.58*2.6/s.workers.length,m=Oc(s,r,a,x);m>0?(f.carryKg=m,f.phase="to_chute"):(f.carryKg=0,f.phase="rest")}}else if(f.x-=u*.95*i,f.stride+=u*i*4.2,f.x<=l){f.x=l;const x=f.carryKg*a.unitVal;s.storedKg+=f.carryKg,s.storedValue+=x,f.carryKg=0,f.phase=s.depleted?"rest":"to_face"}}}D.shaftStoredKg[n]=s.storedKg}}function Kb(i=-1){let e=-1,t=0;for(let n=z.shafts.length-1;n>=0;n--){if(n<=i)continue;const s=z.shafts[n],r=s.depleted?.01:.5;if(s.storedKg>=r){const a=s.storedValue+(n===z.shafts.length-1?5:0)+(s.depleted?10:0);a>t&&(t=a,e=n)}}if(e!==-1)return e;for(let n=z.shafts.length-1;n>=0;n--){const s=z.shafts[n];if(s.storedKg>=(s.depleted?.01:.5))return n}return-1}function dd(i,e){const t=z.shafts[i.targetShaft];i.batchRemainingKg=t?Math.min(t.storedKg,Math.max(0,e.capacityKg-i.loadKg)):0,i.state="loading",i.timer=0}function $b(i){var s,r;const e=z.elevator,t=la(D,z.managers.elevator.active>0);if(e.prevY=e.y,e.state==="idle_top"){e.direction=0;const a=Kb(-1);a!==-1&&(e.targetShaft=a,e.state="moving_down")}else if(e.state==="moving_down"){const a=((s=z.shafts[e.targetShaft])==null?void 0:s.y)??-Bt;e.direction=-1,e.y-=t.speed*i,e.y<=a&&(e.y=a,dd(e,t))}else if(e.state==="loading"){e.direction=0;const a=z.shafts[e.targetShaft];if(a&&e.batchRemainingKg>.005&&a.storedKg>.005&&e.loadKg<t.capacityKg-.01){const o=Math.min(e.batchRemainingKg,a.storedKg,t.capacityKg-e.loadKg,t.loadRateKgSec*i),l=a.storedKg>0?o/a.storedKg:0,c=a.storedValue*l;a.storedKg-=o,a.storedValue-=c,a.storedKg<=.02&&(a.depleted&&a.storedKg>0&&(e.loadKg+=a.storedKg,e.loadValue+=a.storedValue),a.storedKg=0,a.storedValue=0),e.batchRemainingKg=Math.max(0,e.batchRemainingKg-o),e.loadKg+=o,e.loadValue+=c}else{if(e.loadKg<t.capacityKg*.95){let o=-1;for(let l=e.targetShaft-1;l>=0;l--){const c=z.shafts[l];if(c.storedKg>=(c.depleted?.01:.6)){o=l;break}}if(o!==-1){e.targetShaft=o,e.state="moving_up_stop";return}}e.batchRemainingKg=0,e.state="moving_up"}}else if(e.state==="moving_up_stop"){const a=((r=z.shafts[e.targetShaft])==null?void 0:r.y)??-Bt;e.direction=1,e.y+=t.speed*i,e.y>=a&&(e.y=a,dd(e,t))}else if(e.state==="moving_up")e.direction=1,e.y+=t.speed*i,e.y>=0&&(e.y=0,e.state="unloading",e.timer=0,Ae.playElevatorDing());else if(e.state==="unloading")if(e.direction=0,e.loadKg>.05){const a=Math.min(e.loadKg,t.loadRateKgSec*1.45*i),o=e.loadKg>0?a/e.loadKg:1,l=e.loadValue*o;e.loadKg-=a,e.loadValue-=l,z.surfaceOreKg+=a,z.surfaceOreValue+=l}else e.loadKg>0&&(z.surfaceOreKg+=e.loadKg,z.surfaceOreValue+=e.loadValue),e.loadKg=0,e.loadValue=0,e.batchRemainingKg=0,e.timer+=i,e.timer>=.08&&(e.state="idle_top");const n=e.y-e.prevY;e.gearAngle+=n*1.35}function qb(i){const e=yo(D,z.managers.warehouse.active>0),t=aa(D.currentMineIdx);for(let n=0;n<z.carts.length;n++){const s=z.carts[n];if(s.phase==="loading")if(z.surfaceOreKg>.005){const r=Math.min(z.surfaceOreKg,e.cartCapKg-s.loadKg,e.cartCapKg*1.75*i),a=z.surfaceOreKg>0?r/z.surfaceOreKg:0,o=z.surfaceOreValue*a;z.surfaceOreKg-=r,z.surfaceOreValue-=o,z.surfaceOreKg<=.01&&(s.loadKg+=z.surfaceOreKg,s.loadValue+=z.surfaceOreValue,z.surfaceOreKg=0,z.surfaceOreValue=0),s.loadKg+=r,s.loadValue+=o,(s.loadKg>=e.cartCapKg*.96||z.surfaceOreKg<=.02)&&(s.phase="to_refinery")}else s.loadKg>.005&&(s.phase="to_refinery");else if(s.phase==="to_refinery"){if(s.x+=e.cartSpeed*i,s.wheelAngle-=e.cartSpeed*i*2.5,s.x>=Rr){s.x=Rr;const r=Math.max(1,Math.round(s.loadValue*e.saleMult));D.cash+=r,D.mineEarnedCash+=r,D.lifetimeCash+=r,D.deliveredKg=Math.min(t,D.deliveredKg+s.loadKg),z.recentCashBucket+=r,s.loadKg=0,s.loadValue=0,s.phase="to_chute",Ae.playCash(),na(Rr+.6,2.35,.4,`+${Ht(r)}`,"#34d399"),Lo("gold",Rr+.8,1.9,.2,16498468)}}else s.x-=e.cartSpeed*1.15*i,s.wheelAngle+=e.cartSpeed*1.15*i*2.5,s.x<=ss&&(s.x=ss,s.phase="loading")}}function Zn(){const i=D.currentMineIdx,e=mt(i),t=Yt.length,n=e.shafts.length,s=D.shafts.length,r=aa(i);let a=0,o=0,l=0;for(let _=0;_<n;_++){const C=e.shafts[_];if(_<s){const R=z.shafts[_],T=R?R.remainingKg:Math.max(0,Number(D.shaftRemainingKg[_]??C.reserveKg)),E=R?R.storedKg:Math.max(0,Number(D.shaftStoredKg[_]||0)),v=R?R.workers.reduce((b,I)=>b+(I.carryKg||0),0):0;(T<=.001||R&&R.depleted||D.shaftCleared[_])&&a++,o+=T,l+=E+v}else o+=C.reserveKg}const c=z.carts.reduce((_,C)=>_+(C.loadKg||0),0),u=Math.max(0,z.surfaceOreKg+z.elevator.loadKg+l+c),h=Math.max(0,r-o),d=D.mineCompletedNow?r:Math.max(0,Math.min(r,h-u)),f=r>0?Math.min(100,Math.max(0,d/r*100)):0,g=s<n?e.shafts[s]:null,x=!!(g&&a===s&&u<=.15&&D.cash<g.unlockCost),m=g?x?0:g.unlockCost:0,p=!!(D.mineCompletedNow||s===n&&a===n&&u<=.15),y=i+1<t;let M="";return p?M=y?`Mina 100% concluída! Avance para a Mina ${i+2}.`:"Campanha 100% concluída! Todas as minas foram esgotadas.":x?M=`Veios esgotados! Libere o Poço ${g.id} gratuitamente.`:g&&D.cash>=g.unlockCost?M=`Escave o Poço ${g.id} (${g.oreName}) por ${Ht(g.unlockCost)}!`:a<s?M=`Esgote os poços ativos (${a}/${s} concluídos).`:u>.15?M="Aguardando entrega final do minério à refinaria...":M=`Colete lucro para liberar o Poço ${(g==null?void 0:g.id)||n}.`,{mine:e,mineIdx:i,totalMines:t,unlockedCount:s,totalShafts:n,depletedCount:a,totalReserveKg:r,extractedKg:h,deliveredKg:d,inTransitKg:u,progressPct:f,isFreeUnlockAvailable:x,nextShaft:g,effectiveUnlockCost:m,isComplete:p,hasNextMine:y,nextActionText:M}}function Yb(i){zi(),z.elapsed+=i,D.mineCompletedNow||(D.mineElapsedSec+=i),Wb(i),Xb(i),$b(i),qb(i);for(let e=z.popups.length-1;e>=0;e--){const t=z.popups[e];t.life-=i,t.wy+=i*1.45,t.life<=0&&z.popups.splice(e,1)}if(z.recentCashTimer+=i,z.recentCashTimer>=1.5){const e=z.recentCashBucket/z.recentCashTimer;z.cashPerSec=z.cashPerSec*.55+e*.45,z.recentCashBucket=0,z.recentCashTimer=0}if(!D.mineCompletedNow){const e=Zn();if(e.unlockedCount===e.totalShafts&&e.depletedCount===e.totalShafts&&e.inTransitKg<=.15){const t=e.mine;z.surfaceOreKg=0,z.surfaceOreValue=0,z.elevator.loadKg=0,z.elevator.loadValue=0,z.elevator.batchRemainingKg=0;for(const n of z.shafts)n.storedKg=0,n.storedValue=0;for(const n of z.carts)n.loadKg=0,n.loadValue=0;D.deliveredKg=e.totalReserveKg,D.mineCompletedNow=!0,D.mineRewardClaimed||(D.crystals+=t.rewardCrystals,D.completedMines.includes(D.currentMineIdx)||(D.completedMines.push(D.currentMineIdx),D.completedMines.sort((n,s)=>n-s)),D.currentMineIdx+1<Yt.length&&D.unlockedMineIdx<D.currentMineIdx+1&&(D.unlockedMineIdx=D.currentMineIdx+1),D.mineRewardClaimed=!0),z.pendingCompletionModal=!0,Ae.playVictory(),Zt()}}}function jb(i){const e=z.shafts[i],n=mt(D.currentMineIdx).shafts[i];if(!e||!n)return!1;if(e.depleted||e.remainingKg<=0)return na(e.faceX-.8,e.y+2.1,.4,"✓ Veio já esgotado!","#34d399"),!1;const s=os(D,i,z.managers.shaft.active>0),r=Math.max(1.2,s.kgPerSec*.85),a=Oc(e,n,s,r);return a<=0?!1:(e.storedKg+=a,e.storedValue+=a*s.unitVal,e.tapBoostTimer=3,e.wallShake=1,Ae.playPickaxe(),Lo("spark",e.faceX-.2,e.y+1,.25,n.emissiveHex),na(e.faceX-1.1,e.y+2.2,.4,`⛏ +${Ht(a*s.unitVal)}`,"#fbbf24"),!0)}function Zb(i,e=1){var r;const t=mt(D.currentMineIdx),n=t.shafts[i];if(!n||i>=D.shafts.length||(r=z.shafts[i])!=null&&r.depleted)return!1;const s=qs(n.baseCost,1.15,D.shafts[i],t.caps.shaftLvl,e,D.cash);return s.atCap||s.count<=0||D.cash<s.totalCost?!1:(D.cash-=s.totalCost,D.shafts[i]+=s.count,Zt(),zi(),Ae.playUpgrade(),!0)}function Qf(){const i=Zn(),e=D.shafts.length,t=i.nextShaft;if(!t)return!1;const n=i.effectiveUnlockCost;if(D.cash<n)return!1;D.cash-=n,D.shafts.push(1),D.shaftRemainingKg.push(t.reserveKg),D.shaftStoredKg.push(0),D.shaftCleared.push(!1),Zt(),zi(),Ae.playManagerPower();const s=n===0?`🎁 ${t.name} Liberado!`:`🔓 ${t.name}!`;return na(2,-(e+1)*Bt+2.4,.5,s,"#38bdf8"),!0}function Jb(i=1){const e=mt(D.currentMineIdx),t=qs(e.elevBaseCost,1.16,D.elevatorLevel,e.caps.elevLvl,i,D.cash);return t.atCap||t.count<=0||D.cash<t.totalCost?!1:(D.cash-=t.totalCost,D.elevatorLevel+=t.count,Zt(),Ae.playUpgrade(),!0)}function Qb(i=1){const e=mt(D.currentMineIdx),t=qs(e.whBaseCost,1.16,D.warehouseLevel,e.caps.whLvl,i,D.cash);return t.atCap||t.count<=0||D.cash<t.totalCost?!1:(D.cash-=t.totalCost,D.warehouseLevel+=t.count,Zt(),zi(),Ae.playUpgrade(),!0)}function eS(i){const e=Id.find(a=>a.key===i);if(!e)return!1;const t=mt(D.currentMineIdx),n=Math.min(e.maxTier,t.caps.partTier),s=D.parts[i]||0;if(s>=n)return!1;const r=Ld(e,s,D.currentMineIdx);return D.cash<r?!1:(D.cash-=r,D.parts[i]=s+1,Zt(),Ae.playManagerPower(),!0)}function fd(i){const e=Wc.find(s=>s.key===i);if(!e)return!1;const t=Dd(e,D.currentMineIdx);if(!D.managers[i])return D.cash<t?!1:(D.cash-=t,D.managers[i]=!0,z.managers[i].active=e.duration,z.managers[i].cooldown=e.cooldown,Zt(),Ae.playManagerPower(),!0);const n=z.managers[i];return n.active>0||n.cooldown>0?!1:(n.active=e.duration,n.cooldown=e.cooldown,Ae.playManagerPower(),!0)}function tS(){z.shafts=[],z.carts=[],z.events=[],z.popups=[],z.surfaceOreKg=0,z.surfaceOreValue=0,z.elevator.y=0,z.elevator.prevY=0,z.elevator.loadKg=0,z.elevator.loadValue=0,z.elevator.batchRemainingKg=0,z.elevator.state="idle_top",z.elevator.targetShaft=-1,z.elevator.direction=0,z.elevator.timer=0,z.pendingCompletionModal=!1,z.cashPerSec=0,z.recentCashBucket=0,z.recentCashTimer=0;for(const i of Object.keys(z.managers))z.managers[i].active=0,z.managers[i].cooldown=0}function Fc(i){const e=Math.max(0,Math.min(D.unlockedMineIdx,Math.floor(Number(i)||0)));return Np(e),tS(),zi(!0),e}function El(){return D.currentMineIdx+1>D.unlockedMineIdx?!1:(Fc(D.currentMineIdx+1),!0)}const fn={shafts:[],unlockBtn:null,elevatorBox:null,refineryBox:null},Zi=new L;function Ji(i,e,t){Zi.set(i,e,t);const n=Zi.distanceTo(kn.position)>1;return Zi.project(kn),{x:(Zi.x*.5+.5)*Te.w,y:(-Zi.y*.5+.5)*Te.h,visible:n&&Zi.z>-1&&Zi.z<1}}function $a(i,e,t,n,s="rgba(8, 16, 28, 0.88)",r="#f8fafc",a=12){Q.font=`800 ${a}px system-ui, -apple-system, sans-serif`;const o=Math.max(64,Q.measureText(t).width+20),l=a+13,c=Math.max(8,Math.min(Te.w-o-8,i-o*.5)),u=e-l*.5,h=c+o*.5;return Ni(Q,c,u,o,l,999),Q.fillStyle=s,Q.fill(),Q.lineWidth=1.6,Q.strokeStyle=n,Q.stroke(),Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle=r,Q.fillText(t,h,e+.5),{x:c,y:u,w:o,h:l}}function nS(i,e,t,n){const s=Math.min(186,Math.max(92,i.w*.82)),r=5,a=i.x+(i.w-s)*.5,o=i.y+i.h+4;Ni(Q,a,o,s,r,999),Q.fillStyle="rgba(8, 15, 26, 0.9)",Q.fill();const l=Math.max(0,Math.min(1,e));t?(Ni(Q,a,o,s,r,999),Q.fillStyle="rgba(16, 185, 129, 0.25)",Q.fill(),Q.lineWidth=1,Q.strokeStyle="#34d399",Q.stroke()):l>.01&&(Ni(Q,a,o,Math.max(6,s*l),r,999),Q.fillStyle=n,Q.fill())}function iS(){Q.setTransform(Te.dpr,0,0,Te.dpr,0,0),Q.clearRect(0,0,Te.w,Te.h),fn.shafts=[],fn.unlockBtn=null;const i=mt(D.currentMineIdx),e=Zn(),t=Ji(dn,z.elevator.y+1.25,.85);if(t.visible&&t.y>46&&t.y<Te.h-46){const r=la(D,z.managers.elevator.active>0),a=`${It(z.elevator.loadKg)} / ${It(r.capacityKg)}`,o=$a(t.x+14,t.y-46,`🛗 ${a}`,"#f59e0b","rgba(10, 18, 30, 0.90)","#fde68a",11);fn.elevatorBox={x:t.x-48,y:t.y-58,w:96,h:112,rect:o}}else fn.elevatorBox=null;const n=Ji(Ya-.5,4.1,.6);if(n.visible&&n.y>46&&n.y<Te.h-46){const r=$a(n.x,n.y,`🏭 Refinaria Nv.${D.warehouseLevel}/${i.caps.whLvl}`,z.managers.warehouse.active>0?"#10b981":"#fb923c","rgba(12, 20, 32, 0.88)","#fed7aa",11);fn.refineryBox={x:r.x-16,y:r.y,w:r.w+32,h:r.h+115}}else fn.refineryBox=null;const s=z.managers.shaft.active>0;for(let r=0;r<z.shafts.length;r++){const a=z.shafts[r],o=i.shafts[r];if(!o)continue;const l=os(D,r,s),c=Ji(Ui-.3,a.y+3.25,.5),u=Ji(a.visualFaceX+.5,a.y+.1,.5);if(!c.visible||c.y<20||u.y>Te.h+40)continue;const h=Math.max(.8,(Ui+a.visualFaceX)*.5),d=Ji(h,a.y+3.45,.65),f=`#${o.emissiveHex.toString(16).padStart(6,"0")}`;let g="",x=f,m="rgba(8, 15, 26, 0.88)",p="#f8fafc";if(a.depleted){const M=a.storedKg>.1?` · 📦 ${It(a.storedKg)}`:"";g=`Poço ${o.id} · ${o.oreName} · ✓ ESGOTADO${M}`,x="#34d399",m="rgba(6, 55, 42, 0.90)",p="#a7f3d0"}else{const M=a.tapBoostTimer>0?" ⚡":"",_=a.storedKg>=.5?` · 📦 ${It(a.storedKg)}`:"";g=`Poço ${o.id} Nv.${l.lvl} · ${o.oreName} · ${It(a.remainingKg)}/${It(a.maxReserveKg)}${_}${M}`,a.tapBoostTimer>0&&(x="#facc15")}const y=$a(d.x,d.y,g,x,m,p,Te.w<460?10:11.5);nS(y,a.remainingKg/Math.max(1,a.maxReserveKg),a.depleted,f),fn.shafts.push({idx:r,x:Math.min(c.x,u.x),y:Math.min(c.y,u.y),w:Math.max(96,Math.abs(u.x-c.x)),h:Math.max(54,Math.abs(u.y-c.y))})}if(e.nextShaft){const r=D.shafts.length,a=e.nextShaft,o=Ji(2.75,-(r+1)*Bt+2.2,1.3);if(o.visible&&o.y>52&&o.y<Te.h-52){let l="",c="#64748b",u="rgba(15, 23, 42, 0.90)",h="#cbd5e1";if(e.isFreeUnlockAvailable)l=`🎁 Poço ${a.id} (${a.oreName} · ${It(a.reserveKg)}) — LIBERAR GRÁTIS!`,c="#fbbf24",u="rgba(6, 78, 59, 0.96)",h="#fef08a";else{const d=D.cash>=a.unlockCost;l=`🔓 Poço ${a.id} (${a.oreName} · ${It(a.reserveKg)}) — ${Ht(a.unlockCost)}`,c=d?"#34d399":"#64748b",u=d?"rgba(6, 78, 59, 0.94)":"rgba(15, 23, 42, 0.90)",h=d?"#ecfdf5":"#cbd5e1"}fn.unlockBtn=$a(o.x,o.y,l,c,u,h,Te.w<460?10.5:12.5)}}for(let r=0;r<z.popups.length;r++){const a=z.popups[r],o=Ji(a.wx,a.wy,a.wz);if(!o.visible)continue;const l=Math.max(0,Math.min(1,a.life/a.maxLife));Q.save(),Q.globalAlpha=l,Q.font="900 15px system-ui, -apple-system, sans-serif",Q.textAlign="center",Q.lineWidth=4,Q.strokeStyle="rgba(4, 9, 17, 0.92)",Q.strokeText(a.text,o.x,o.y),Q.fillStyle=a.color,Q.fillText(a.text,o.x,o.y),Q.restore()}}function qa(i,e,t){return i?e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h:!1}function sS({onOpenTab:i,onRefreshUi:e}){let t=null,n=0,s=0,r=0,a=0,o=0,l=0;Lt.addEventListener("pointerdown",h=>{if(Ae.init(),!!rs()){t=h.pointerId,n=h.clientX,s=h.clientY,r=h.clientY,a=0,o=performance.now(),l=0,Xe.velY=0;try{Lt.setPointerCapture(h.pointerId)}catch{}}}),Lt.addEventListener("pointermove",h=>{if(!rs()||t!==h.pointerId)return;const d=performance.now(),f=h.clientY-r,g=h.clientX-n;a=Math.max(a,Math.hypot(g,h.clientY-s)),r=h.clientY;const x=Xe.z*.92/Math.max(400,Te.h),m=f*x;hd(m);const p=Math.max(8,d-o);l=m/p*1e3,o=d});function c(h,d){const f=Lt.getBoundingClientRect(),g=h-f.left,x=d-f.top;if(qa(fn.unlockBtn,g,x)){Qf()&&e();return}for(let m=0;m<fn.shafts.length;m++){const p=fn.shafts[m];if(qa(p,g,x)){jb(p.idx),e();return}}(qa(fn.elevatorBox,g,x)||qa(fn.refineryBox,g,x))&&i("elevator")}function u(h){if(t===h.pointerId){rs()&&(a<12?c(h.clientX,h.clientY):Xe.velY=Math.max(-22,Math.min(22,l*.72))),t=null;try{Lt.releasePointerCapture(h.pointerId)}catch{}}}Lt.addEventListener("pointerup",u),Lt.addEventListener("pointercancel",u),Lt.addEventListener("wheel",h=>{rs()&&(h.preventDefault(),Xe.velY=0,hd(-h.deltaY*.015))},{passive:!1})}function rS(i){const e={};for(const[t,n]of Object.entries(i))n&&(e[t]=n.rotation.clone());return e}function aS(){const i=on("mine_worker");if(!i)return{root:new lt,update(){}};const e={hips:bn(i,"Hips"),torso:bn(i,"Torso"),head:bn(i,"Head"),upperArmL:bn(i,"UpperArm.L"),lowerArmL:bn(i,"LowerArm.L"),upperArmR:bn(i,"UpperArm.R"),lowerArmR:bn(i,"LowerArm.R"),handR:bn(i,"Hand.R"),upperLegL:bn(i,"UpperLeg.L"),lowerLegL:bn(i,"LowerLeg.L"),upperLegR:bn(i,"UpperLeg.R"),lowerLegR:bn(i,"LowerLeg.R")},t=rS(e),n=on("mine_pickaxe");if(n&&e.handR){i.updateMatrixWorld(!0);const a=new L;e.handR.getWorldScale(a);const o=1/Math.max(.01,a.y);n.scale.setScalar(o*1.05),n.rotation.set(Math.PI*.5,0,Math.PI*.5),n.position.set(.02*o,.06*o,.02*o),e.handR.add(n)}let s=1;function r(a,o=0,l=0,c=0){const u=e[a],h=t[a];!u||!h||u.rotation.set(h.x+o,h.y+l,h.z+c)}return{root:i,update(a,o,l){if(s+=(l-s)*.22,i.rotation.y=s>0?0:Math.PI,a==="rest"){const f=Math.sin(o)*.04;r("torso",.02+f,0,0),r("head",-.05+f*.5,Math.sin(o*.5)*.08,0),r("upperArmR",-.24,.12,-.06),r("lowerArmR",-.32,0,0),r("upperArmL",-.18,-.08,.05),r("lowerArmL",-.25,0,0),r("upperLegL",.04,0,0),r("upperLegR",-.04,0,0),r("lowerLegL",-.04,0,0),r("lowerLegR",-.04,0,0);return}if(a==="mining"){const f=Math.sin(o),g=Math.max(0,f)*1.15-.35;r("torso",.22+g*.18,-.15,0),r("head",-.12,.1,0),r("upperArmR",-1.45+g*1.35,.2,-.15),r("lowerArmR",-.65+g*.45,0,0),r("upperArmL",-.75+g*.35,-.25,.15),r("lowerArmL",-.55,0,0),r("upperLegL",.18,0,0),r("upperLegR",-.18,0,0),r("lowerLegL",-.12,0,0),r("lowerLegR",-.1,0,0);return}const c=Math.sin(o),u=Math.max(0,-c)*.45,h=Math.max(0,c)*.45,d=a==="to_chute";r("torso",d?.12:.06,c*.08,0),r("head",0,-c*.04,0),r("upperLegL",c*.62,0,0),r("upperLegR",-c*.62,0,0),r("lowerLegL",-u,0,0),r("lowerLegR",-h,0,0),d?(r("upperArmR",-.85,.15,-.1),r("lowerArmR",-.75,0,0),r("upperArmL",-.85,-.15,.1),r("lowerArmL",-.75,0,0)):(r("upperArmR",-c*.48,0,0),r("upperArmL",c*.48,0,0),r("lowerArmR",-.35,0,0),r("lowerArmL",-.25,0,0))}}}function oS(i,e){const t=e.shafts[i],n=new lt,s=-(i+1)*Bt;n.position.set(0,s,0);const r=new xe(new yt(14,Bt-.3,.8),new ft({color:t.wallHex,roughness:.92,metalness:.08}));r.position.set(5.65,Bt*.5,-1.58),r.receiveShadow=!0,n.add(r);const a=new xe(new yt(14,.44,2.9),new ft({color:t.rockHex,roughness:.85,metalness:.14}));a.position.set(5.65,-.22,-.15),a.receiveShadow=!0,n.add(a);const o=new xe(new yt(1,.08,1.38),new ft({color:3359061,metalness:.72,roughness:.42}));o.position.set(1.1,.04,.1),o.receiveShadow=!0,n.add(o);const l=new ft({color:t.beamStyle==="hitech"?1976635:4929057,metalness:t.beamStyle==="hitech"?.84:.28,roughness:t.beamStyle==="hitech"?.28:.74}),c=new xe(new yt(1,.24,1.48),l);c.position.set(1.1,3.68,-.32),n.add(c);let u=null;t.beamStyle==="hitech"&&(u=new xe(new yt(1,.09,.12),new ft({color:t.oreHex,emissive:t.emissiveHex,emissiveIntensity:2})),u.position.set(1.1,3.5,.36),n.add(u));const h=[];for(let T=0;T<Du.length;T++){const E=Du[T],v=new lt;v.position.set(E,0,0);const b=on("mine_tunnel_rib");let I=null;if(b&&(Ks(b),I=b.getObjectByName("rib_lamp"),I!=null&&I.material&&(I.material.color.setHex(t.oreHex),I.material.emissive.setHex(t.emissiveHex),I.material.emissiveIntensity=t.beamStyle==="hitech"?2.2:1.65),v.add(b)),t.beamStyle!=="hitech"&&T%2===0){const U=on("mine_torch");U&&(U.position.set(.24,2.05,-.74),v.add(U))}const O=T===0;v.visible=O,v.scale.set(1,O?1:.05,O?1:.05),n.add(v),h.push({stationX:E,thresholdX:T===0?0:E+.25,group:v,lampMesh:I,revealed:O,revealAnim:O?1:0})}const d=new lt;d.position.set(Hr,0,0),n.add(d);const f=new xe(new yt(7.2,Bt-.08,2.95),new ft({color:t.rockHex,roughness:.9}));f.position.set(3.6,Bt*.5-.2,-.15),f.castShadow=!0,f.receiveShadow=!0,d.add(f);const g=on(i%2===0?"mine_rock_1":"mine_rock_2");g&&(g.position.set(-.08,0,-.2),g.scale.multiplyScalar(1.45),d.add(g));const x=on(i%2===0?"mine_crystal_1":"mine_crystal_2");x&&(Ks(x),x.traverse(T=>{T.isMesh&&T.material&&(T.material.color.setHex(t.oreHex),T.material.emissive.setHex(t.emissiveHex),T.material.emissiveIntensity=t.beamStyle==="hitech"?1.5:.48)}),x.position.set(-.18,.72,.35),x.rotation.z=.42,d.add(x));const m=new xe(new yt(.14,2.5,.24),new ft({color:3462041,emissive:1096065,emissiveIntensity:1.8}));m.position.set(-.02,1.55,.45),m.visible=!1,d.add(m);const p=on("mine_chest");p&&(p.position.set(Ui-.18,.05,.05),n.add(p));const y=new xe(new du(.28,0),new ft({color:t.oreHex,emissive:t.emissiveHex,emissiveIntensity:.42,roughness:.45,metalness:.45}));y.position.set(Ui-.18,.54,.05),y.visible=!1,n.add(y);let M=null,_=null;const C=on("mine_drill");if(C){Ks(C);const T=C.getObjectByName("auger_bit");T&&(M=ao(T)),_=C.getObjectByName("core_glow"),C.position.set(Hr-1.5,.05,-.42),C.scale.setScalar(.88),n.add(C)}const R=new hs(t.emissiveHex,t.beamStyle==="hitech"?2.8:2.1,13,1.45);return R.position.set(2.4,2.8,1.45),n.add(R),{bay:n,st:t,baseY:s,deckMesh:o,lintelMesh:c,neonStrip:u,ribs:h,faceGroup:d,crystal:x,depletedStrip:m,chuteOreMound:y,drill:C,augerPivot:M,coreGlowMesh:_,bayLight:R,drillRetract:0,workers:[]}}function lS(i,e){const t=new lt;i.add(t);const n=new xe(new yt(5.6,86,4.2),new ft({color:1973532,roughness:.94}));n.position.set(-6.5,-43,-.4),t.add(n);const s=new xe(new yt(13.6,Bt-.3,2.7),new ft({color:1712172,roughness:.92}));s.position.set(5.65,-2*Bt+2.4,-.2),t.add(s);const r=[];let a=-1;const o=[],l=new jn({map:e.spark,color:16498468,transparent:!0,opacity:0,blending:Dt,depthWrite:!1});for(let u=0;u<42;u++){const h=new Fi(l.clone());h.visible=!1,t.add(h),o.push({sprite:h,life:0,maxLife:.5,vx:0,vy:0,vz:0})}function c(u,h,d,f,g=4){let x=0;for(let m=0;m<o.length&&x<g;m++){const p=o[m];p.life>0||(p.life=.42+Math.random()*.22,p.maxLife=p.life,p.vx=(Math.random()-.5)*3.2,p.vy=1.6+Math.random()*2.4,p.vz=(Math.random()-.5)*1.4,p.sprite.position.set(u,h,d),p.sprite.scale.setScalar(.45+Math.random()*.25),p.sprite.material.color.setHex(f),p.sprite.material.opacity=1,p.sprite.visible=!0,x++)}}return{applyTheme(u){u!=null&&u.theme&&(n.material.color.setHex(u.theme.leftWallHex),s.material.color.setHex(u.theme.leftWallHex))},resetBays(){for(;r.length>0;){const u=r.pop();t.remove(u.bay)}a=-1},update(u){var g;const h=mt(D.currentMineIdx);for(a!==D.currentMineIdx&&(this.resetBays(),this.applyTheme(h),a=D.currentMineIdx),r.length>D.shafts.length&&(this.resetBays(),a=D.currentMineIdx);r.length<D.shafts.length&&r.length<h.shafts.length;){const x=r.length,m=oS(x,h);t.add(m.bay),r.push(m)}const d=Math.min(4,D.parts.drill||0),f=d===0?16096779:ja[d];for(let x=0;x<r.length;x++){const m=r[x],p=z.shafts[x];if(!p)continue;const y=p.visualFaceX,M=p.wallShake>0?Math.sin(z.elapsed*58)*.06*p.wallShake:0,_=Math.max(.8,y+.55),C=-.55+_*.5;if(m.deckMesh.scale.x=_,m.deckMesh.position.x=C,m.lintelMesh.scale.x=_,m.lintelMesh.position.x=C,m.neonStrip){const T=Math.max(.4,_-.25);m.neonStrip.scale.x=T,m.neonStrip.position.x=-.45+T*.5,m.neonStrip.material.emissive.setHex(p.depleted?1096065:m.st.emissiveHex),m.neonStrip.material.emissiveIntensity=p.depleted?.95:2.1}for(let T=0;T<m.ribs.length;T++){const E=m.ribs[T];if(!E.revealed&&y>=E.thresholdX&&(E.revealed=!0,E.group.visible=!0,c(E.stationX,m.baseY+2.1,-.35,m.st.emissiveHex,4)),E.revealed&&E.revealAnim<1){E.revealAnim=Math.min(1,E.revealAnim+u*4.5);const v=.08+.92*(1-Math.pow(1-E.revealAnim,3));E.group.scale.set(1,v,v)}(g=E.lampMesh)!=null&&g.material&&(p.depleted?(E.lampMesh.material.color.setHex(7268279),E.lampMesh.material.emissive.setHex(1096065),E.lampMesh.material.emissiveIntensity=1.2):(E.lampMesh.material.color.setHex(m.st.oreHex),E.lampMesh.material.emissive.setHex(m.st.emissiveHex),E.lampMesh.material.emissiveIntensity=m.st.beamStyle==="hitech"?2.2:1.65))}if(m.faceGroup.position.x=y+M,m.crystal&&(m.crystal.visible=!p.depleted,!p.depleted)){const T=Math.max(.32,1-p.progress*.72);m.crystal.scale.setScalar(T)}if(m.depletedStrip.visible=!!p.depleted,m.chuteOreMound&&(m.chuteOreMound.visible=p.storedKg>.05,m.chuteOreMound.visible)){const T=Math.min(1.35,.38+p.storedKg/Math.max(10,p.maxReserveKg*.12)*.9);m.chuteOreMound.scale.set(T,T*.8,T)}const R=p.depleted?.42:0;for(m.drillRetract+=(R-m.drillRetract)*Math.min(1,u*4),m.drill&&(m.drill.position.x=y-1.5-m.drillRetract),m.augerPivot&&(m.augerPivot.rotation.x=p.drillSpin),m.coreGlowMesh&&m.coreGlowMesh.material&&(p.depleted?(m.coreGlowMesh.material.color.setHex(3462041),m.coreGlowMesh.material.emissive.setHex(1096065),m.coreGlowMesh.material.emissiveIntensity=.85):(m.coreGlowMesh.material.color.setHex(f),m.coreGlowMesh.material.emissive.setHex(f),m.coreGlowMesh.material.emissiveIntensity=p.tapBoostTimer>0?3.5:2.1)),m.bayLight.position.x=Math.max(2.2,y-1.35),m.bayLight.color.setHex(p.depleted?3462041:m.st.emissiveHex),m.bayLight.intensity=p.depleted?1.45:m.st.beamStyle==="hitech"?2.8:2.1;m.workers.length<p.workers.length;){const T=aS();T.root.position.set(1.2,.08,.38),m.bay.add(T.root),m.workers.push(T)}for(let T=0;T<p.workers.length;T++){const E=p.workers[T],v=m.workers[T];v.root.position.set(E.x,.08,.28+T%2*.34);const b=E.phase==="to_chute"?-1:1;v.update(E.phase,E.stride,b)}}if(D.shafts.length<h.shafts.length){const x=D.shafts.length;s.visible=!0,s.position.set(5.65,-(x+1)*Bt+2.2,-.2)}else s.visible=!1;for(;z.events.length>0;){const x=z.events.shift();c(x.x,x.y,x.z,x.color||16498468,x.type==="gold"?6:3)}for(let x=0;x<o.length;x++){const m=o[x];if(!(m.life<=0)){if(m.life-=u,m.life<=0){m.sprite.visible=!1;continue}m.vy-=5.8*u,m.sprite.position.x+=m.vx*u,m.sprite.position.y+=m.vy*u,m.sprite.position.z+=m.vz*u,m.sprite.material.opacity=Math.max(0,m.life/m.maxLife)}}}}}function Ns(i,e,t,n,s=.2,r=.8){const a=new ft({color:n,metalness:s,roughness:r}),o=new xe(new yt(i,e,t),a);return o.receiveShadow=!0,o.castShadow=!0,o}function cS(i,e){const t=new lt;i.add(t);const n=Ns(6.8,1.3,6.2,3880237,.08,.9);n.position.set(dn-4.75,-.65,-.2),t.add(n);const s=Ns(16.8,1.3,6.2,4143408,.08,.9);s.position.set(dn+9.75,-.65,-.2),t.add(s);const r=Ns(16.8,.16,6.24,3101494,.05,.85);r.position.set(dn+9.75,-.02,-.2),t.add(r);const a=new ft({color:9741240,metalness:.85,roughness:.25});for(const O of[-.42,.42]){const U=new xe(new yt(7.2,.08,.08),a);U.position.set((ss+Rr)*.5+.3,.05,O),t.add(U)}const o=new ft({color:4531989,roughness:.85});for(let O=-1.1;O<=4.3;O+=.55){const U=new xe(new yt(.14,.05,1.08),o);U.position.set(O,.02,0),t.add(U)}const l=Ns(1.5,.55,1.35,2437442,.72,.4);l.position.set(ss-.15,.28,0),t.add(l);const c=new xe(new yt(1.18,.45,.98),new ft({color:16498468,metalness:.45,roughness:.35,emissive:14251782,emissiveIntensity:.35}));c.position.set(ss-.15,.36,0),t.add(c);let u=null,h=null;const d=on("mine_headframe");if(d){const O=d.getObjectByName("wheel_pulley"),U=d.getObjectByName("pinion_gear");O&&(u=ao(O)),U&&(h=ao(U)),d.scale.set(1.24,1.06,1.15),d.position.set(dn,0,0),t.add(d)}let f=null;const g=on("mine_refinery");g&&(Ks(g),f=g.getObjectByName("furnace_glow"),g.position.set(Ya,0,-.35),t.add(g));const x=on("mine_ingots");x&&(x.position.set(Ya-2.35,.02,.72),x.scale.multiplyScalar(1.3),t.add(x));const m=on("mine_rock_1");m&&(m.position.set(Ya+2.55,0,.25),m.scale.multiplyScalar(1.35),t.add(m));const p=new ft({color:3359061,metalness:.8,roughness:.38}),y=new xe(new yt(.14,1,.24),p),M=new xe(new yt(.14,1,.24),p),_=new xe(new yt(2.75,1,.4),new ft({color:988970,roughness:.92}));t.add(y,M,_);const C=new ft({color:9741240,metalness:.88,roughness:.24}),R=new xe(new Yn(.036,.036,1,10),C),T=new xe(new Yn(.036,.036,1,10),C);t.add(R,T);let E=null,v=.48;const b=on("mine_elevator")||Ns(2,2.2,1.5,16096779,.6,.35);Ks(b),E=b.getObjectByName("ore_fill"),E&&(v=E.position.y),b.position.set(dn,0,0),t.add(b);const I=[];for(let O=0;O<3;O++){const U=on("mine_cart")||Ns(1.4,.9,.9,16096779);Ks(U);const H=U.getObjectByName("wheels"),G=H?ao(H):null,$=U.getObjectByName("cargo_mound");U.position.set(ss,.08,0),U.visible=!1,t.add(U),I.push({mesh:U,wheels:G,cargo:$})}return{applyTheme(O){O!=null&&O.theme&&(n.material.color.setHex(O.theme.earthHex),s.material.color.setHex(O.theme.earthHex),r.material.color.setHex(O.theme.grassHex))},update(){const O=(D.shafts.length+1)*Bt+4;y.scale.y=O,y.position.set(dn-1.24,-O*.5+.5,0),M.scale.y=O,M.position.set(dn+1.24,-O*.5+.5,0),_.scale.y=O,_.position.set(dn,-O*.5+.5,-1.15);const U=z.elevator.y;b.position.set(dn,U,0),u&&(u.rotation.z=z.elevator.gearAngle),h&&(h.rotation.z=-z.elevator.gearAngle*2);const H=4.47,G=U+2.52,$=Math.max(.2,H-G),ee=ja[Math.min(4,D.parts.cable||0)];C.color.setHex(ee);const K=1+(D.parts.cable||0)*.16;R.scale.set(K,$,K),R.position.set(dn-.12,G+$*.5,0),T.scale.set(K,$,K),T.position.set(dn+.12,G+$*.5,0),e!=null&&e.elevLight&&e.elevLight.position.set(dn,U+1.7,2.1);const re=la(D,z.managers.elevator.active>0);if(E){const Pe=Math.min(1,z.elevator.loadKg/Math.max(1,re.capacityKg));E.visible=Pe>.02,E.scale.y=Math.max(.08,Pe),E.position.y=v-.18*(1-Pe);const ke=Pp(D.currentMineIdx,Math.max(0,z.elevator.targetShaft));ke&&E.material&&(E.material.color.setHex(ke.oreHex),E.material.emissive.setHex(ke.emissiveHex))}const pe=Math.min(1,z.surfaceOreKg/Math.max(15,re.capacityKg));if(c.visible=pe>.01,c.scale.y=Math.max(.1,pe),f&&f.material){const Pe=Math.min(4,D.parts.furnace||0),ke=Pe===0?16347926:ja[Pe];f.material.emissive.setHex(ke),f.material.emissiveIntensity=z.managers.warehouse.active>0?3.5:2.2}const Se=ja[Math.min(4,D.parts.cart||0)];for(let Pe=0;Pe<I.length;Pe++){const ke=I[Pe],Y=z.carts[Pe];if(!Y){ke.mesh.visible=!1;continue}ke.mesh.visible=!0,ke.mesh.position.set(Y.x,.08,0),ke.wheels&&(ke.wheels.rotation.z=Y.wheelAngle),ke.cargo&&(ke.cargo.visible=Y.loadKg>.2,ke.cargo.scale.y=Math.max(.2,Math.min(1.1,Y.loadKg/Math.max(10,re.capacityKg*.45))));const se=ke.mesh.getObjectByName("cart_body");se&&se.material&&se.material.color.setHex((D.parts.cart||0)>0?Se:16096779)}}}}const ep=()=>document.getElementById("mineUiRoot"),uS=()=>document.getElementById("mineDrawer"),tp=()=>document.getElementById("mineDrawerBody");let Tn=null,qn=1,wl=null,Bc=null,kc=null,ar="",oo=null;function hS(){var i;(i=ep())==null||i.classList.remove("hidden"),ar="",an(),np(),Tn&&Do()}function dS(){var i,e,t,n;(i=ep())==null||i.classList.add("hidden"),(e=document.getElementById("mineCompleteModal"))==null||e.classList.add("hidden"),(t=document.getElementById("mineMapModal"))==null||t.classList.add("hidden"),(n=document.getElementById("mineOfflineModal"))==null||n.classList.add("hidden"),_o(null)}function _o(i){Tn=Tn===i?null:i;const e=uS();document.querySelectorAll(".mn-tab-btn").forEach(t=>{t.classList.toggle("active",t.dataset.tab===Tn)}),e&&(Tn?(e.classList.remove("hidden"),ar="",Do()):e.classList.add("hidden"))}function fS(i){Tn=null,_o(i)}function pS(i){const e=document.getElementById("mnMissionBar"),t=document.getElementById("mnMineBadge"),n=document.getElementById("mnMineName"),s=document.getElementById("mnMissionShafts"),r=document.getElementById("mnMissionPct"),a=document.getElementById("mnMissionFill"),o=document.getElementById("mnMissionHint"),l=document.getElementById("btnMineAdvanceQuick");e&&e.classList.toggle("complete",i.isComplete),t&&(t.textContent=`MINA ${i.mine.id}/${i.totalMines}`),n&&(n.textContent=i.mine.name),s&&(s.textContent=`Poços ${i.depletedCount}/${i.totalShafts}`),r&&(r.textContent=`${Math.floor(i.progressPct)}%`),a&&(a.style.width=`${i.progressPct.toFixed(1)}%`),o&&(o.textContent=i.nextActionText),l&&(i.isComplete?(l.classList.remove("hidden"),l.textContent=i.hasNextMine?`MINA ${i.mine.id+1} ▶`:"🗺 MAPA"):l.classList.add("hidden"))}function an(){const i=document.getElementById("mnCashVal"),e=document.getElementById("mnRateVal"),t=document.getElementById("mnCrystalVal"),n=document.getElementById("btnMineMute");i&&(i.textContent=Ht(D.cash)),e&&(e.textContent=`+${Ht(z.cashPerSec)}/s`),t&&(t.textContent=`💎 ${D.crystals}`),n&&(n.textContent=Qe.muted?"🔇":"🔊");const s=Zn();if(pS(s),np(),Tn){const r=z.shafts.map(l=>Math.floor(l.remainingKg)).join(","),a=z.shafts.map(l=>l.depleted?1:0).join(""),o=`${D.currentMineIdx}|${Tn}|${qn}|${Math.floor(D.cash)}|${D.shafts.join(",")}|${r}|${a}|${s.isFreeUnlockAvailable?1:0}|${D.elevatorLevel}|${D.warehouseLevel}|${JSON.stringify(D.parts)}|${Math.ceil(z.managers.shaft.active)}|${Math.ceil(z.managers.shaft.cooldown)}|${Math.ceil(z.managers.elevator.active)}|${Math.ceil(z.managers.warehouse.active)}`;o!==ar&&(ar=o,Do())}}function np(){const i=document.getElementById("mnMgrStrip");if(!i)return;const e=Wc.filter(t=>D.managers[t.key]);if(e.length===0){i.innerHTML="";return}i.innerHTML=e.map(t=>{const n=z.managers[t.key];let s="PRONTO",r="ready";return n.active>0?(s=`⚡ ${Math.ceil(n.active)}s`,r="active"):n.cooldown>0&&(s=`${Math.ceil(n.cooldown)}s`,r="cool"),`<button type="button" class="mn-quick-mgr ${r}" data-mgr="${t.key}">${t.icon} ${s}</button>`}).join("")}function mS(){const i=mt(D.currentMineIdx),e=Zn(),t=z.managers.shaft.active>0,n=e.nextShaft;let s=`<div class="mn-drawer-head">
    <span>⛏ Poços da Mina ${i.id} (${D.shafts.length}/${i.shafts.length})</span>
    <div class="mn-mult-bar">
      ${[1,5,"max"].map(r=>`<button type="button" class="mn-mult-btn ${qn===r?"active":""}" data-mult="${r}">${r==="max"?"MAX":`×${r}`}</button>`).join("")}
    </div>
  </div><div class="mn-card-list">`;for(let r=D.shafts.length-1;r>=0;r--){const a=i.shafts[r],o=z.shafts[r],l=os(D,r,t),c=o?o.remainingKg:Math.max(0,Number(D.shaftRemainingKg[r]??a.reserveKg)),u=!!(o!=null&&o.depleted||c<=.001||D.shaftCleared[r]),h=Math.max(0,Math.min(100,c/a.reserveKg*100)),d=qs(a.baseCost,1.15,l.lvl,l.maxLvl,qn,D.cash),f=!u&&!d.atCap&&d.count>0&&D.cash>=d.totalCost;let g="";u?g='<button type="button" class="mn-buy-btn done" disabled><span>ESGOTADO</span><strong>✓ 100%</strong></button>':d.atCap?g=`<button type="button" class="mn-buy-btn capped" disabled><span>NÍVEL MÁX</span><strong>Nv.${l.maxLvl}</strong></button>`:g=`<button type="button" class="mn-buy-btn" data-buy-shaft="${r}" ${f?"":"disabled"}>
        <span>+${d.count} Nv</span>
        <strong>${Ht(d.totalCost)}</strong>
      </button>`,s+=`<div class="mn-card ${u?"depleted-card":""}">
      <div class="mn-card-info" data-focus-shaft="${r}">
        <div class="mn-card-title">
          Poço ${a.id} · ${a.oreName}
          <span class="mn-lvl">Nv.${l.lvl}/${l.maxLvl}</span>
          ${u?'<span class="mn-done-badge">✓ ESGOTADO</span>':""}
        </div>
        <div class="mn-card-sub">${a.depthM}m · ${l.workerCount} op. · ${It(l.kgPerSec)}/s · Reserva: ${It(c)} / ${It(a.reserveKg)}</div>
        <div class="mn-reserve-track"><div class="mn-reserve-fill" style="width:${h.toFixed(1)}%"></div></div>
      </div>
      ${g}
    </div>`}if(n){const r=e.isFreeUnlockAvailable,a=r||D.cash>=n.unlockCost;s+=`<div class="mn-card ${r?"free-unlock-card":"unlock-card"}">
      <div class="mn-card-info">
        <div class="mn-card-title">${r?"🎁":"🔓"} Poço ${n.id}: ${n.name}</div>
        <div class="mn-card-sub">Profundidade ${n.depthM}m · Reserva ${It(n.reserveKg)} · ${Ht(n.unitValue)}/kg</div>
      </div>
      <button type="button" class="mn-buy-btn ${r?"free":"unlock"}" data-unlock-shaft="1" ${a?"":"disabled"}>
        <span>${r?"LIBERAR":"ESCAVAR"}</span>
        <strong>${r?"GRÁTIS":Ht(n.unlockCost)}</strong>
      </button>
    </div>`}return s+="</div>",s}function gS(){const i=mt(D.currentMineIdx),e=la(D,z.managers.elevator.active>0),t=yo(D,z.managers.warehouse.active>0),n=qs(i.elevBaseCost,1.16,e.lvl,e.maxLvl,qn,D.cash),s=qs(i.whBaseCost,1.16,t.lvl,t.maxLvl,qn,D.cash),r=n.atCap?`<button type="button" class="mn-buy-btn capped" disabled><span>NÍVEL MÁX</span><strong>Nv.${e.maxLvl}</strong></button>`:`<button type="button" class="mn-buy-btn" data-buy-elev="1" ${D.cash>=n.totalCost?"":"disabled"}><span>+${n.count} Nv</span><strong>${Ht(n.totalCost)}</strong></button>`,a=s.atCap?`<button type="button" class="mn-buy-btn capped" disabled><span>NÍVEL MÁX</span><strong>Nv.${t.maxLvl}</strong></button>`:`<button type="button" class="mn-buy-btn" data-buy-wh="1" ${D.cash>=s.totalCost?"":"disabled"}><span>+${s.count} Nv</span><strong>${Ht(s.totalCost)}</strong></button>`;return`<div class="mn-drawer-head">
    <span>🛗 Logística: Elevador & Refinaria</span>
    <div class="mn-mult-bar">
      ${[1,5,"max"].map(o=>`<button type="button" class="mn-mult-btn ${qn===o?"active":""}" data-mult="${o}">${o==="max"?"MAX":`×${o}`}</button>`).join("")}
    </div>
  </div>
  <div class="mn-card-list">
    <div class="mn-card">
      <div class="mn-card-info" data-jump-surface="1">
        <div class="mn-card-title">🛗 Elevador Central <span class="mn-lvl">Nv.${e.lvl}/${e.maxLvl}</span></div>
        <div class="mn-card-sub">Carga: ${It(e.capacityKg)} · Veloc.: ${e.speed.toFixed(1)} m/s</div>
      </div>
      ${r}
    </div>
    <div class="mn-card">
      <div class="mn-card-info" data-jump-surface="1">
        <div class="mn-card-title">🏭 Refinaria & Vagonetes <span class="mn-lvl">Nv.${t.lvl}/${t.maxLvl}</span></div>
        <div class="mn-card-sub">${t.cartCount} vagonete(s) · ${It(t.cartCapKg)}/viagem · ×${t.saleMult.toFixed(2)} venda</div>
      </div>
      ${a}
    </div>
  </div>`}function xS(){const i=mt(D.currentMineIdx),e=i.caps.partTier;let t=`<div class="mn-drawer-head"><span>🔧 Oficina de Peças (Máx Tier ${e} na Mina ${i.id})</span></div><div class="mn-card-list">`;for(const n of Id){const s=Math.min(n.maxTier,e),r=D.parts[n.key]||0,a=r>=s,o=Ld(n,r,D.currentMineIdx),l=r===0?"Padrão":Rp[Math.min(4,r-1)],c=Array.from({length:s},(u,h)=>`<span class="mn-pip ${h<r?"on":""}"></span>`).join("");t+=`<div class="mn-card">
      <div class="mn-card-info">
        <div class="mn-card-title">${n.icon} ${n.name} <span class="mn-lvl">${l} (${r}/${s})</span></div>
        <div class="mn-card-sub">${n.formatBonus(r)} <span class="mn-pips">${c}</span></div>
      </div>
      <button type="button" class="mn-buy-btn ${a?"capped":"part"}" data-buy-part="${n.key}" ${a||D.cash<o?"disabled":""}>
        <span>${a?"MÁX MINA":"EVOLUIR"}</span>
        <strong>${a?"TOP":Ht(o)}</strong>
      </button>
    </div>`}return t+="</div>",t}function _S(){const i=mt(D.currentMineIdx),e=Zn(),t=oa(D.crystals).toFixed(2);let n='<div class="mn-drawer-head"><span>👷 Gerentes & Missão da Mina</span></div><div class="mn-card-list">';for(const s of Wc){const r=D.managers[s.key],a=Dd(s,D.currentMineIdx),o=z.managers[s.key];let l="CONTRATAR",c=Ht(a),u=D.cash<a;r&&(o.active>0?(l="ATIVO",c=`${Math.ceil(o.active)}s`,u=!0):o.cooldown>0?(l="RECARGA",c=`${Math.ceil(o.cooldown)}s`,u=!0):(l="ATIVAR",c="⚡ PRONTO",u=!1)),n+=`<div class="mn-card">
      <div class="mn-card-info">
        <div class="mn-card-title">${s.icon} ${s.name} <span class="mn-lvl">${s.role}</span></div>
        <div class="mn-card-sub">${s.desc}</div>
      </div>
      <button type="button" class="mn-buy-btn mgr" data-mgr-btn="${s.key}" ${u?"disabled":""}>
        <span>${l}</span>
        <strong>${c}</strong>
      </button>
    </div>`}return n+=`<div class="mn-card prestige-card">
    <div class="mn-card-info">
      <div class="mn-card-title">🗺 Missão: Mina ${i.id}/${Yt.length} · ${i.name}</div>
      <div class="mn-card-sub">Progresso ${Math.floor(e.progressPct)}% (${e.depletedCount}/${e.totalShafts} poços) · Recompensa +${i.rewardCrystals} 💎 · Bônus ×${t}</div>
    </div>
    <button type="button" class="mn-buy-btn prestige" data-open-map="1">
      <span>${e.isComplete&&e.hasNextMine?"AVANÇAR":"MAPA"}</span>
      <strong>${e.isComplete&&e.hasNextMine?`Mina ${i.id+1}`:`${D.completedMines.length}/${Yt.length}`}</strong>
    </button>
  </div></div>`,n}function Do(){const i=tp();if(!i)return;const e=i.scrollTop;Tn==="shafts"?i.innerHTML=mS():Tn==="elevator"?i.innerHTML=gS():Tn==="parts"?i.innerHTML=xS():Tn==="managers"&&(i.innerHTML=_S()),i.scrollTop=e}function vS(i){const e=document.getElementById("mineOfflineModal"),t=document.getElementById("mnOfflineAmount"),n=document.getElementById("mnOfflineKg");if(!(!e||!t||!i||i.cash<=0)){if(oo=i,t.textContent=Ht(i.cash),n){const s=i.clearedCount>0?` · ${i.clearedCount} veio(s) esgotado(s)`:"";n.textContent=`${It(i.kg)} escavados${s}`}e.classList.remove("hidden")}}function yS(){const i=document.getElementById("mineCompleteModal");if(!i)return;const e=Zn(),t=e.mine,n=document.getElementById("mnCompleteTitle"),s=document.getElementById("mnCompleteSub"),r=document.getElementById("mnCompleteOre"),a=document.getElementById("mnCompleteCash"),o=document.getElementById("mnCompleteCrystals"),l=document.getElementById("mnCompleteTime"),c=document.getElementById("btnMineCompleteNext");n&&(n.textContent=e.hasNextMine?`MINA ${t.id} CONCLUÍDA!`:"CAMPANHA CONCLUÍDA!"),s&&(s.textContent=e.hasNextMine?`${t.name} esgotada! A Mina ${t.id+1} (${Yt[t.id].name}) foi desbloqueada.`:`Parabéns! Você esgotou todas as ${Yt.length} minas até o Núcleo Quântico!`),r&&(r.textContent=It(e.totalReserveKg)),a&&(a.textContent=Ht(D.mineEarnedCash)),o&&(o.textContent=`+${t.rewardCrystals} 💎`),l&&(l.textContent=Ip(D.mineElapsedSec)),c&&(e.hasNextMine?(c.classList.remove("hidden"),c.textContent=`AVANÇAR PARA MINA ${t.id+1} ▶`):c.classList.add("hidden")),i.classList.remove("hidden")}function Tl(){const i=document.getElementById("mineMapModal"),e=document.getElementById("mnMapChecklist"),t=document.getElementById("mnMapList");if(!i||!e||!t)return;const n=Zn(),s=n.mine,r=oa(D.crystals).toFixed(2);e.innerHTML=`
    <div class="mn-check-row ${n.unlockedCount===n.totalShafts?"done":""}">
      <span>${n.unlockedCount===n.totalShafts?"✅":"⛏"} Poços abertos</span>
      <strong>${n.unlockedCount}/${n.totalShafts}</strong>
    </div>
    <div class="mn-check-row ${n.depletedCount===n.totalShafts?"done":""}">
      <span>${n.depletedCount===n.totalShafts?"✅":"🪨"} Veios esgotados</span>
      <strong>${n.depletedCount}/${n.totalShafts}</strong>
    </div>
    <div class="mn-check-row ${n.isComplete?"done":""}">
      <span>${n.isComplete?"✅":"🏭"} Minério entregue à refinaria</span>
      <strong>${It(n.deliveredKg)} / ${It(n.totalReserveKg)}</strong>
    </div>
    <div class="mn-check-row">
      <span>💎 Bônus permanente / Recompensa da mina</span>
      <strong>×${r} (+${s.rewardCrystals} 💎)</strong>
    </div>
  `,t.innerHTML=Yt.map((a,o)=>{const l=o===D.currentMineIdx,c=D.completedMines.includes(o),u=o<=D.unlockedMineIdx,h=aa(o),d=a.shafts[0].depthM,f=a.shafts[a.shafts.length-1].depthM;let g="";l?g='<span class="mn-done-badge" style="border-color:#fbbf24;color:#fef08a;background:rgba(245,158,11,0.2);">ATIVA</span>':c&&(g='<span class="mn-done-badge">✓ CONCLUÍDA</span>');let x="VIAJAR",m="mn-buy-btn",p=!u;return u?l&&!n.isComplete?(x="ATUAL",p=!0,m="mn-buy-btn capped"):c&&(x="REJOGAR",m="mn-buy-btn prestige"):x="BLOQ.",`<div class="mn-map-card ${l?"active":""} ${c?"completed":""} ${u?"":"locked"}">
      <div class="mn-card-info">
        <div class="mn-card-title">Mina ${a.id}: ${a.name} ${g}</div>
        <div class="mn-card-sub">${d}m–${f}m · Reserva ${It(h)} · +${a.rewardCrystals} 💎 · Máx Nv.${a.caps.shaftLvl}</div>
      </div>
      <button type="button" class="${m}" data-select-mine="${o}" ${p?"disabled":""}>
        <span>${u?"EXPEDIÇÃO":"🔒"}</span>
        <strong>${x}</strong>
      </button>
    </div>`}).join(""),i.classList.remove("hidden")}function Ar(){ar="",Bc&&Bc(),kc&&kc(),Ai(1.2),an()}function MS({onOpenHub:i,onPrestigeResetView:e,onMineChanged:t}){var n,s,r,a,o,l,c,u,h,d,f,g,x,m,p;wl=i,Bc=e,kc=t,(n=document.getElementById("btnMineToHub"))==null||n.addEventListener("click",()=>{Zt(),wl&&wl()}),(s=document.getElementById("btnMineMute"))==null||s.addEventListener("click",()=>{Ae.init(),Qe.muted=!Qe.muted,ra(),an()}),(r=document.getElementById("btnMineMap"))==null||r.addEventListener("click",()=>{Ae.init(),Tl()}),(a=document.getElementById("btnCloseMineMap"))==null||a.addEventListener("click",()=>{var y;(y=document.getElementById("mineMapModal"))==null||y.classList.add("hidden")}),(o=document.getElementById("btnMineAdvanceQuick"))==null||o.addEventListener("click",()=>{Ae.init();const y=Zn();y.isComplete&&y.hasNextMine?El()&&Ar():Tl()}),(l=document.getElementById("btnMineCompleteNext"))==null||l.addEventListener("click",()=>{var y;Ae.init(),(y=document.getElementById("mineCompleteModal"))==null||y.classList.add("hidden"),El()&&Ar()}),(c=document.getElementById("btnMineCompleteReplay"))==null||c.addEventListener("click",()=>{var y;Ae.init(),(y=document.getElementById("mineCompleteModal"))==null||y.classList.add("hidden"),Fc(D.currentMineIdx),Ar()}),(u=document.getElementById("btnMineCompleteStay"))==null||u.addEventListener("click",()=>{var y;(y=document.getElementById("mineCompleteModal"))==null||y.classList.add("hidden")}),(h=document.getElementById("mnMapList"))==null||h.addEventListener("click",y=>{var C;const M=y.target.closest("[data-select-mine]");if(!M||M.disabled)return;Ae.init();const _=Number(M.dataset.selectMine);(C=document.getElementById("mineMapModal"))==null||C.classList.add("hidden"),Fc(_),Ar()}),(d=document.getElementById("btnMineTop"))==null||d.addEventListener("click",()=>Ai(2.4)),(f=document.getElementById("btnMineBottom"))==null||f.addEventListener("click",()=>{const y=-(D.shafts.length*Bt)+1.2;Ai(y)}),(g=document.getElementById("btnMineCloseDrawer"))==null||g.addEventListener("click",()=>_o(null)),document.querySelectorAll(".mn-tab-btn").forEach(y=>{y.addEventListener("click",()=>{Ae.init(),_o(y.dataset.tab)})}),(x=document.getElementById("mnMgrStrip"))==null||x.addEventListener("click",y=>{const M=y.target.closest("[data-mgr]");M&&(Ae.init(),fd(M.dataset.mgr)&&an())}),(m=tp())==null||m.addEventListener("click",y=>{Ae.init();const M=y.target.closest("[data-mult]");if(M){qn=M.dataset.mult==="max"?"max":Number(M.dataset.mult),ar="",Do();return}const _=y.target.closest("[data-buy-shaft]");if(_){Zb(Number(_.dataset.buyShaft),qn)&&an();return}if(y.target.closest("[data-unlock-shaft]")){Qf()&&(Ai(-(D.shafts.length*Bt)+1.5),an());return}if(y.target.closest("[data-buy-elev]")){Jb(qn)&&an();return}if(y.target.closest("[data-buy-wh]")){Qb(qn)&&an();return}const R=y.target.closest("[data-buy-part]");if(R){eS(R.dataset.buyPart)&&an();return}const T=y.target.closest("[data-mgr-btn]");if(T){fd(T.dataset.mgrBtn)&&an();return}if(y.target.closest("[data-open-map]")){const v=Zn();v.isComplete&&v.hasNextMine?El()&&Ar():Tl();return}const E=y.target.closest("[data-focus-shaft]");if(E){const v=Number(E.dataset.focusShaft);Ai(-(v+1)*Bt+1.6);return}y.target.closest("[data-jump-surface]")&&Ai(2)}),(p=document.getElementById("btnClaimOffline"))==null||p.addEventListener("click",()=>{const y=document.getElementById("mineOfflineModal");oo&&Op(oo)&&(zi(!0),Ae.playCash()),oo=null,y==null||y.classList.add("hidden"),an()})}let pn=null,Al=0,Cl=0;function zc(){if(!pn)return;const i=mt(D.currentMineIdx);kb(pn.setup,i),pn.surface.applyTheme(i),pn.shafts.applyTheme(i)}async function bS(i,e){if(!pn){await Fb(i);const t=Bb(),n=cS(t.scene,t.lights),s=lS(t.scene,Xn.vfx);pn={setup:t,surface:n,shafts:s},zi(),zc(),MS({onOpenHub:e,onPrestigeResetView:()=>s.resetBays(),onMineChanged:()=>{s.resetBays(),zc(),Ai(-.3)}}),sS({onOpenTab:r=>fS(r),onRefreshUi:an}),window.addEventListener("beforeunload",()=>Zt()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Zt()})}}function SS(){if(!pn)return;zi(),zc();const i=Up();i&&i.cash>0?vS(i):Zt(),Ai(-.3),hS(),sp(.016)}function ip(){Zt(),dS()}function sp(i){pn&&(Yb(i),Hb(i,pn.setup),pn.surface.update(),pn.shafts.update(i),pn.setup.renderer.render(pn.setup.scene,kn),iS(),z.pendingCompletionModal&&(z.pendingCompletionModal=!1,yS(),an()),Al+=i,Al>=.14&&(Al=0,an()),Cl+=i,Cl>=8&&(Cl=0,Zt()))}const Rl="./",pd={soldier:{file:"soldier.glb",fitHeight:1.38,facingY:Math.PI,anchor:"bottom",poseClip:"Run_Shoot",hideExtraWeapons:!0},enemy_swarmer:{file:"enemy_swarmer.glb",fitHeight:1.08,facingY:0,anchor:"center",poseClip:"CharacterArmature|Run"},enemy_trooper:{file:"enemy_trooper.glb",fitHeight:1.52,facingY:0,anchor:"bottom",poseClip:"CharacterArmature|Run"},enemy_mech:{file:"enemy_mech.glb",fitHeight:2.18,facingY:0,anchor:"bottom",poseClip:"CharacterArmature|Run"},enemy_bomber:{file:"enemy_bomber.glb",fitHeight:1.18,facingY:0,anchor:"center",poseClip:"CharacterArmature|Run"},lootbox:{file:"lootbox.glb",fitHeight:1.08,facingY:0,anchor:"bottom"},turret_double:{file:"turret_double.glb",fitHeight:.72,facingY:Math.PI,anchor:"center"},laser_emitter:{file:"laser_emitter.glb",fitHeight:1.45,facingY:0,anchor:"bottom"},highway_segment:{file:"sculta_highway_segment.glb",preserveScale:!0,preserveMaterials:!0},highway_pylon:{file:"sculta_highway_pylon.glb",preserveScale:!0,preserveMaterials:!0},gate_portal:{file:"sculta_gate_portal.glb",preserveScale:!0,preserveMaterials:!0}},md={muzzle:"muzzle.webp",spark:"spark.webp",flame:"flame.webp",fire:"fire.webp",ring:"ring.webp",flare:"flare.webp",smoke:"smoke.webp"},At={models:{},vfx:{},skyTexture:null,loaded:!1};function ES(i,e){const t=[];i.traverse(n=>{if(n.isLight){t.push(n);return}if(n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.isSkinnedMesh&&(n.frustumCulled=!1),!e.preserveMaterials&&n.material)){const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r.metalness!==void 0&&(r.metalness=Math.min(.82,Math.max(.15,r.metalness))),r.roughness!==void 0&&(r.roughness=Math.min(.85,Math.max(.28,r.roughness)))}});for(const n of t)n.parent&&n.parent.remove(n)}function wS(i,e){const t=i.scene;if(ES(t,e),e.preserveScale){t.rotation.y=e.facingY||0,t.updateMatrixWorld(!0);const h=new gn().setFromObject(t),d=new L;return h.getSize(d),{scene:t,animations:i.animations||[],size:d}}if(e.hideExtraWeapons)for(const h of["Pistol","SMG","Sniper"]){const d=t.getObjectByName(h);d&&(d.visible=!1)}let n=null;if(e.poseClip&&i.animations&&i.animations.length>0){const h=i.animations.find(f=>f.name===e.poseClip)||i.animations[0];n=new Ao(t),n.clipAction(h).play(),n.update(.05)}t.rotation.y=e.facingY||0,t.updateMatrixWorld(!0);const s=new gn().setFromObject(t),r=new L,a=new L;s.getSize(r),s.getCenter(a);const o=Math.max(.05,r.y),l=e.fitHeight/o,c=new lt;t.position.x-=a.x,t.position.z-=a.z,e.anchor==="top"?t.position.y-=s.max.y:e.anchor==="center"?t.position.y-=a.y:t.position.y-=s.min.y,c.add(t),c.scale.setScalar(l),n&&n.stopAllAction();const u=new L(r.x*l,r.y*l,r.z*l);return{scene:c,animations:i.animations||[],size:u}}function Hn(i){const e=At.models[i];return e?jf(e.scene):null}function $s(i,e){const t=At.models[i];if(!t||!t.animations.length)return null;for(const n of e){const s=t.animations.find(r=>r.name===n);if(s)return s}return t.animations[0]}async function TS(i){const e=new $f,t=new pu,n=Object.keys(pd),s=Object.keys(md),r=n.length+s.length+1;let a=0;const o=h=>{a++,i&&i(a,r,h)},l=n.map(async h=>{const d=pd[h],f=`${Rl}assets/models/${d.file}`,g=await e.loadAsync(f);At.models[h]=wS(g,d),o(`Modelo: ${h}`)}),c=s.map(async h=>{const d=`${Rl}assets/vfx/${md[h]}`,f=await t.loadAsync(d);f.colorSpace=Tt,At.vfx[h]=f,o(`VFX: ${h}`)}),u=t.loadAsync(`${Rl}assets/textures/sky_orbital.webp`).then(h=>{h.colorSpace=Tt,h.wrapS=$n,h.wrapT=$n,At.skyTexture=h,o("Cenário Orbital")});await Promise.all([...l,...c,u]),At.loaded=!0}function AS(){const i=Ro();wM();const e=new nu;e.background=new Ie(331032),e.fog=new So(397340,.0072),e.environment=Ff(),e.environmentIntensity=.55;const t=new If(8246268,1451066,1.25);e.add(t);const n=new Ws(14742270,2.35);n.position.set(-10,20,12),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=2,n.shadow.camera.far=85,n.shadow.camera.left=-14,n.shadow.camera.right=14,n.shadow.camera.top=58,n.shadow.camera.bottom=-18,n.shadow.bias=-6e-4,e.add(n);const s=new Ws(16096779,1.35);s.position.set(12,10,-24),e.add(s);const r=new Ws(3718648,.85);r.position.set(-12,7,-32),e.add(r);const a=new hs(3718648,0,11,1.7);a.position.set(0,1.2,-.8),e.add(a);const o=new hs(16096779,0,22,1.4);return o.position.set(0,3.8,-25),e.add(o),CS(e),{renderer:i,scene:e,lights:{hemi:t,keyLight:n,rimLight:s,muzzleLight:a,bossLight:o}}}function CS(i){const e=new lt;if(At.skyTexture){const u=new Yn(132,132,124,48,1,!0,Math.PI*.56,Math.PI*.88),h=new ht({map:At.skyTexture,side:jt,fog:!1,depthWrite:!1}),d=new xe(u,h);d.position.set(0,22,-10),e.add(d)}const t=220,n=new Float32Array(t*3),s=new Float32Array(t*3);for(let u=0;u<t;u++){const h=(Math.random()-.5)*Math.PI*.9,d=88+Math.random()*40;n[u*3]=Math.sin(h)*d,n[u*3+1]=14+Math.random()*54,n[u*3+2]=-Math.cos(h)*d-8,Math.random()<.7?(s[u*3]=.75,s[u*3+1]=.92,s[u*3+2]=1):(s[u*3]=1,s[u*3+1]=.85,s[u*3+2]=.55)}const r=new Gt;r.setAttribute("position",new Vt(n,3)),r.setAttribute("color",new Vt(s,3));const a=new au({map:At.vfx.flare,size:1.15,vertexColors:!0,transparent:!0,opacity:.75,blending:Dt,depthWrite:!1,fog:!1});e.add(new xf(r,a));const o=new ft({color:727081,roughness:.62,metalness:.72}),l=new ht({color:3718648,transparent:!0,opacity:.72}),c=new ht({color:16096779,transparent:!0,opacity:.72});for(let u=0;u<14;u++){const h=u%2===0?-1:1,d=2.8+u%3*.9,f=16+u%4*4,g=2.8+u%3*.8,x=new xe(new yt(d,f,g),o),m=h*(16+u%3*5),p=-12-u*7.2,y=-3.4-u%4*1.4;x.position.set(m,y-f*.5,p),e.add(x);const M=new xe(new yt(.18,f*.55,.22),u%3===0?c:l);M.position.set(m-h*(d*.5+.02),y-f*.35,p),e.add(M)}i.add(e)}const gd=4,xd=28;function RS(i){const e=new lt;i.add(e);const t=[],n=new ht({color:3718648,transparent:!0,opacity:.45,blending:Dt,depthWrite:!1,side:zt}),s=new ht({color:3718648,transparent:!0,opacity:.22}),r=new jn({map:At.vfx.flare,color:3718648,transparent:!0,opacity:.92,blending:Dt,depthWrite:!1}),a=new jn({map:At.vfx.flare,color:16096779,transparent:!0,opacity:.92,blending:Dt,depthWrite:!1}),o=PS(),l=new xn(.06,1.35);for(let c=0;c<xd;c++){const u=new lt,h=Hn("highway_segment");h&&u.add(h);for(const d of[-1,1]){const f=new xe(l,s);f.rotation.x=-Math.PI*.5,f.position.set(d*(qt*.5),.015,.9),u.add(f)}if(c%2===0){const d=new xe(o,n);d.rotation.x=-Math.PI*.5,d.position.set(0,.025,-1.05),u.add(d)}if(c%4===0){const d=c%8===0;for(const f of[-1,1]){const g=Hn("highway_pylon");g&&(g.position.set(f*(qt+.72),0,0),g.rotation.y=f<0?Math.PI:0,u.add(g));const x=new Fi(d?a:r);x.scale.set(1.85,1.85,1),x.position.set(f*(qt+.38),4.24,0),u.add(x)}}u.position.z=14-c*gd,e.add(u),t.push(u)}return{update(c){const u=c%16;for(let h=0;h<xd;h++)t[h].position.z=14-h*gd+u}}}function PS(){const i=new Sf;return i.moveTo(0,.54),i.lineTo(.55,-.2),i.lineTo(.35,-.35),i.lineTo(0,.16),i.lineTo(-.35,-.35),i.lineTo(-.55,-.2),i.closePath(),new fu(i)}const _d=24,IS={rifle:"AK",shotgun:"SMG",gatling:"AK",railgun:"Sniper",rockets:"Sniper"};function LS(i){const e=[{ox:0,oz:0}];if(i<=1)return e;let t=1;for(;e.length<i;){const n=Math.min(6,t+2),s=-t*.72,r=(n-1)*.78;for(let a=0;a<n&&e.length<i;a++){const o=n===1?0:a/(n-1)*2-1;e.push({ox:o*r*.5,oz:s})}t++}return e}function DS(i,e){i.traverse(t=>{if(!t.isMesh||!t.material)return;if(t.name==="ShoulderPad.L"||t.name==="ShoulderPad.R"){t.material=e;return}const s=(Array.isArray(t.material)?t.material:[t.material]).map(r=>{const a=r.clone();return a.name==="Character_Main"?(a.color.setHex(2639723),a.metalness=.55,a.roughness=.34):a.name==="Pants"?(a.color.setHex(1121843),a.metalness=.38,a.roughness=.55):a.name==="Black"&&a.color.setHex(725794),a});t.material=Array.isArray(t.material)?s:s[0]})}function NS(i){const e=new lt;i.add(e);const t=[],n=$s("soldier",["Run_Shoot","Run_Gun","Run"]),s=$s("soldier",["Run_Gun","Run","Idle_Shoot"]),r=new ft({color:3718648,emissive:959977,emissiveIntensity:.65,metalness:.55,roughness:.3});for(let f=0;f<_d;f++){const g=Hn("soldier");if(!g)continue;g.visible=!1;const x={};for(const M of["AK","Pistol","SMG","Sniper"]){const _=g.getObjectByName(M);_&&(_.visible=M==="AK",x[M]=_)}DS(g,r);const m=new Ao(g),p=n?m.clipAction(n):null,y=s?m.clipAction(s):null;p&&(p.play(),m.update(f*.17)),e.add(g),t.push({model:g,mixer:m,runAction:p,menuAction:y,weaponNodes:x,activeClipMode:"run",speedMul:.94+f%5*.04})}const a=new ht({map:At.vfx.ring,color:3718648,transparent:!0,opacity:.55,blending:Dt,depthWrite:!1,side:zt}),o=new xe(new xn(2.6,2.6),a);o.rotation.x=-Math.PI*.5,o.position.y=.035,e.add(o);const l=new ht({map:At.vfx.ring,color:1096065,transparent:!0,opacity:0,blending:Dt,depthWrite:!1,side:zt}),c=new xe(new xn(3.1,3.1),l);c.rotation.x=-Math.PI*.5,c.position.y=.045,e.add(c);const u=[],h=new jn({map:At.vfx.flare,color:3462041,transparent:!0,opacity:.85,blending:Dt,depthWrite:!1});for(let f=0;f<4;f++){const g=new lt,x=Hn("turret_double");x&&(x.scale.setScalar(.62),g.add(x));const m=new Fi(h);m.scale.set(.95,.95,1),m.position.y=-.15,g.add(m),g.visible=!1,e.add(g),u.push(g)}let d="AK";return{update(f){const g=A.player,x=Di(),m=IS[g.weapon]||"AK",p=Rn[g.weapon]||Rn.rifle;g.hitFlash>.2?(r.color.setHex(16478597),r.emissive.setHex(15680580),r.emissiveIntensity=1.1):g.overdriveTimer>0?(r.color.setHex(16498468),r.emissive.setHex(16096779),r.emissiveIntensity=.9):(r.color.set(p.color),r.emissive.set(p.color),r.emissiveIntensity=.65);const y=Math.min(_d,Math.max(0,Math.round(g.squadCount))),M=LS(y),_=x==="menu",C=A.phase==="boss"?.78:1.15,R=g.recoil*.08;for(let E=0;E<t.length;E++){const v=t[E];if(E>=y){v.model.visible=!1;continue}if(v.model.visible=!0,m!==d)for(const[H,G]of Object.entries(v.weaponNodes))G.visible=H===m;_&&v.activeClipMode!=="menu"&&v.menuAction?(v.runAction&&v.runAction.stop(),v.menuAction.reset().play(),v.activeClipMode="menu"):!_&&v.activeClipMode!=="run"&&v.runAction&&(v.menuAction&&v.menuAction.stop(),v.runAction.reset().play(),v.activeClipMode="run"),v.mixer.update(f*C*v.speedMul);const b=M[E],I=pt(g.x+b.ox,-4.75,qt-.65),O=-b.oz+R,U=E===0?1.04:.94;v.model.scale.setScalar(U),v.model.position.set(I,0,O)}d=m;const T=pt(.85+Math.sqrt(Math.max(1,y))*.2,.9,1.9);o.position.set(g.x,.035,.35),o.scale.setScalar(T),o.rotation.z+=f*1.4,a.color.set(g.hitFlash>.2?15680580:g.overdriveTimer>0?16096779:p.color),a.opacity=g.overdriveTimer>0?.85:.55,g.shield>0&&y>0?(c.visible=!0,c.position.set(g.x,.045,.35),c.scale.setScalar(T*1.15),c.rotation.z-=f*1.9,l.opacity=.55+Math.sin(A.elapsed*6)*.15):c.visible=!1;for(let E=0;E<u.length;E++){const v=u[E];if(E<g.drones&&y>0){v.visible=!0;const b=A.elapsed*2.4+E/g.drones*Math.PI*2,I=g.x+Math.cos(b)*1.15,O=-Math.sin(b)*.65-.35,U=1.65+Math.sin(A.elapsed*5+E)*.12;v.position.set(I,U,O)}else v.visible=!1}}}}const US={swarmer:52,trooper:38,mech:18,bomber:26},vd={swarmer:{modelKey:"enemy_swarmer",baseY:.95,bobAmp:.14,scale:1,animRate:1.4},trooper:{modelKey:"enemy_trooper",baseY:0,bobAmp:0,scale:1.04,animRate:1.3},mech:{modelKey:"enemy_mech",baseY:0,bobAmp:0,scale:1.12,animRate:1.05},bomber:{modelKey:"enemy_bomber",baseY:.9,bobAmp:.18,scale:1.08,animRate:1.5}};function OS(i,e=null){const t=[];return i.traverse(n=>{if(n.isMesh){if(e!==null&&n.material){const s=n.material.clone();(s.name==="Main"||s.name==="Main2"||s.name==="Material")&&(s.color.setHex(e),s.emissive.setHex(10033947),s.emissiveIntensity=.55),n.material=s}t.push({mesh:n,origMat:n.material})}}),t}function FS(i){const e=new lt;i.add(e);const t=new ft({color:16777215,emissive:16772565,emissiveIntensity:1.65,roughness:.25,metalness:.15}),n=new jn({map:At.vfx.flare,color:16347926,transparent:!0,opacity:.9,blending:Dt,depthWrite:!1}),s={};for(const[r,a]of Object.entries(US)){const o=vd[r],l=$s(o.modelKey,["CharacterArmature|Run","CharacterArmature|Walk","CharacterArmature|Attack"]),c=[];for(let u=0;u<a;u++){const h=new lt,d=Hn(o.modelKey);if(!d)continue;const f=OS(d,r==="bomber"?15680580:null);h.add(d);let g=null;r==="bomber"&&(g=new Fi(n),g.scale.set(1.3,1.3,1),g.position.set(0,.1,0),h.add(g));const x=new Ao(d);l&&(x.clipAction(l).play(),x.update(u*.23)),h.visible=!1,e.add(h),c.push({container:h,mixer:x,meshMats:f,isFlashing:!1,glow:g,phaseOffset:u*.7})}s[r]=c}return{update(r){const a={swarmer:0,trooper:0,mech:0,bomber:0};for(const o of A.enemies){const l=s[o.type];if(!l)continue;const c=a[o.type];if(c>=l.length)continue;a[o.type]++;const u=l[c],h=vd[o.type];u.container.visible=!0;const d=h.bobAmp?Math.sin(o.phase+u.phaseOffset)*h.bobAmp:0;if(u.container.position.set(o.x,h.baseY+d,-o.z),u.container.scale.setScalar(h.scale),u.mixer.update(r*h.animRate),u.glow){const g=1.15+Math.sin(o.phase*2.1)*.35;u.glow.scale.set(g,g,1)}const f=o.hitFlash>.22;if(f!==u.isFlashing){u.isFlashing=f;for(const g of u.meshMats)g.mesh.material=f?t:g.origMat}}for(const[o,l]of Object.entries(s)){const c=a[o];for(let u=c;u<l.length;u++)l[u].container.visible=!1}}}}const yd=14,Pl=4,Md=8,bd=8;function BS(i){return i.op==="add"?i.val>=0?`+${i.val}`:`${i.val}`:i.op==="mul"?`×${i.val}`:i.op==="div"?`÷${i.val}`:i.op==="firerate"?`CADÊN. +${i.val}%`:i.op==="damage"?`DANO +${i.val}%`:i.op==="shield"?`ESCUDO +${i.val}`:""}function rp(i){return i.op==="mul"||i.op==="firerate"||i.op==="damage"||i.op==="shield"||i.op==="add"&&i.val>=0?i.op==="damage"?{hex:"#f59e0b",num:16096779,glow:"rgba(245, 158, 11, 0.34)",dark:"rgba(69, 26, 3, 0.72)",border:"#fcd34d"}:i.op==="firerate"||i.op==="shield"?{hex:"#10b981",num:1096065,glow:"rgba(16, 185, 129, 0.34)",dark:"rgba(6, 78, 59, 0.72)",border:"#6ee7b7"}:{hex:"#38bdf8",num:3718648,glow:"rgba(56, 189, 248, 0.36)",dark:"rgba(12, 74, 110, 0.72)",border:"#bae6fd"}:{hex:"#ef4444",num:15680580,glow:"rgba(239, 68, 68, 0.36)",dark:"rgba(69, 10, 10, 0.72)",border:"#fca5a5"}}function kS(i,e,t){const n=i.width,s=i.height,r=rp(t);e.clearRect(0,0,n,s);const a=e.createLinearGradient(0,0,0,s);a.addColorStop(0,r.dark),a.addColorStop(.55,r.glow),a.addColorStop(1,"rgba(6, 16, 28, 0.84)"),e.fillStyle=a,e.fillRect(8,8,n-16,s-16),e.fillStyle="rgba(255, 255, 255, 0.04)";for(let c=14;c<s-14;c+=12)e.fillRect(10,c,n-20,2);e.strokeStyle=r.hex,e.lineWidth=10,e.strokeRect(8,8,n-16,s-16),e.strokeStyle=r.border,e.lineWidth=3,e.strokeRect(16,16,n-32,s-32);const o=BS(t),l=o.length>5;if(e.textAlign="center",e.textBaseline="middle",e.font=`900 ${l?82:142}px system-ui, -apple-system, sans-serif`,e.shadowColor=r.hex,e.shadowBlur=22,e.fillStyle="#ffffff",e.fillText(o,n*.5,t.shootable?s*.43:s*.5),e.shadowBlur=0,t.linkId>0&&(e.font="800 30px system-ui, sans-serif",e.fillStyle="#fde68a",e.fillText("🔗 ELO",n*.5,44)),t.shootable){const c=pt(t.chargePool/Math.max(1,t.dmgPerStep),0,1);e.font="800 28px system-ui, sans-serif",e.fillStyle="#e0f2fe",e.fillText(`🎯 ATIRE (+${t.step})`,n*.5,s*.72);const u=n*.68,h=20,d=(n-u)*.5,f=s*.82;e.fillStyle="rgba(6, 16, 28, 0.9)",e.fillRect(d,f,u,h),e.fillStyle=r.hex,e.fillRect(d+3,f+3,Math.max(4,(u-6)*c),h-6),e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=2,e.strokeRect(d,f,u,h)}}function zS(i){const e=new lt;i.add(e);const t=new ft({color:16777215,emissive:16708551,emissiveIntensity:1.5}),n=[];for(let c=0;c<yd;c++){const u=new lt,h=Hn("gate_portal"),d=new ft({color:3718648,emissive:3718648,emissiveIntensity:2.1,roughness:.22,metalness:.15});if(h){const y=h.getObjectByName("emitter_strip");y&&y.traverse(M=>{M.isMesh&&(M.material=d)}),u.add(h)}const f=document.createElement("canvas");f.width=512,f.height=320;const g=f.getContext("2d"),x=new P0(f);x.colorSpace=Tt;const m=new ht({map:x,transparent:!0,side:zt,depthWrite:!1}),p=new xe(new xn(1,2.16),m);u.add(p),u.visible=!1,e.add(u),n.push({group:u,portal:h,stripMat:d,panel:p,panelMat:m,texCanvas:f,texCtx:g,tex:x,cacheKey:""})}const s=[];for(let c=0;c<Pl;c++){const u=new xe(new Yn(.075,.075,1,8),new ht({color:16498468,transparent:!0,opacity:.92}));u.rotation.z=Math.PI*.5,u.visible=!1,e.add(u),s.push(u)}const r=[];for(let c=0;c<Md;c++){const u=new lt,h=Hn("lootbox"),d=[];h&&(h.scale.setScalar(1.38),h.position.y=.08,h.traverse(p=>{p.isMesh&&d.push({mesh:p,origMat:p.material})}),u.add(h));const f=new ht({map:At.vfx.ring,color:16096779,transparent:!0,opacity:.85,blending:Dt,depthWrite:!1,side:zt}),g=new xe(new xn(2.55,2.55),f);g.rotation.x=-Math.PI*.5,g.position.y=.04;const x=new jn({map:At.vfx.flare,color:16096779,transparent:!0,opacity:.88,blending:Dt,depthWrite:!1}),m=new Fi(x);m.scale.set(1.85,1.85,1),m.position.y=1.55,u.add(g,m),u.visible=!1,e.add(u),r.push({group:u,crate:h,crateMeshes:d,baseRing:g,baseMat:f,flareMat:x,isFlashing:!1})}const a=[],o=new ht({color:16708338}),l=new ht({color:15680580,transparent:!0,opacity:.72});for(let c=0;c<bd;c++){const u=new lt,h=Hn("laser_emitter"),d=Hn("laser_emitter");h&&u.add(h),d&&u.add(d);const f=[];for(let g=0;g<4;g++){const x=.34+g*.3,m=new xe(new Yn(.03,.03,1,6),o),p=new xe(new Yn(.075,.075,1,8),l);m.rotation.z=Math.PI*.5,p.rotation.z=Math.PI*.5,m.position.y=x,p.position.y=x,u.add(p,m),f.push(m,p)}u.visible=!1,e.add(u),a.push({group:u,emL:h,emR:d,beams:f})}return{update(){let c=0;const u=new Set;for(let d=0;d<yd;d++){const f=n[d];if(d>=A.gates.length){f.group.visible=!1;continue}const g=A.gates[d];f.group.visible=!0;const x=Math.max(1.8,g.xMax-g.xMin),m=rp(g),p=g.dissolved?(1-g.dissolveAlpha)*1.6:0,y=1+g.pulse*.065;f.group.position.set(g.xCenter,p,-g.z),f.group.scale.set(y,y,1),f.portal&&f.portal.scale.set(x/5.04,1,1),f.stripMat.color.setHex(m.num),f.stripMat.emissive.setHex(m.num),f.panel.scale.x=x-.72,f.panel.position.set(0,1.32,0),f.panelMat.opacity=pt(g.dissolveAlpha,0,1);const M=g.shootable?Math.floor(g.chargePool/Math.max(1,g.dmgPerStep)*24):0,_=`${g.op}|${g.val}|${g.shootable}|${M}|${g.linkId>0}`;if(_!==f.cacheKey&&(f.cacheKey=_,kS(f.texCanvas,f.texCtx,g),f.tex.needsUpdate=!0),g.linkId>0&&!g.dissolved&&!u.has(g.linkId)&&c<Pl){const C=A.gates.find(R=>R!==g&&R.linkId===g.linkId&&!R.dissolved);if(C){u.add(g.linkId);const R=g.xCenter<C.xCenter?g:C,T=g.xCenter<C.xCenter?C:g,E=Math.max(.25,T.xMin-R.xMax+.35),v=s[c++];v.visible=!0,v.scale.y=E,v.position.set((R.xMax+T.xMin)*.5,2.66,-g.z)}}}for(let d=c;d<Pl;d++)s[d].visible=!1;for(let d=0;d<Md;d++){const f=r[d];if(d>=A.pods.length){f.group.visible=!1;continue}const g=A.pods[d];f.group.visible=!0,f.group.position.set(g.x,0,-g.z);let x="#f59e0b";g.rewardType==="weapon"&&Rn[g.rewardArg]?x=Rn[g.rewardArg].color:g.rewardType==="drone"?x="#34d399":g.rewardType==="overdrive"&&(x="#38bdf8"),f.baseMat.color.set(x),f.flareMat.color.set(x),f.baseRing.rotation.z=g.rot*.9,f.crate&&(f.crate.rotation.y=g.rot,f.crate.position.y=.1+Math.sin(A.elapsed*3.5+d)*.08);const m=g.hitFlash>.2;if(m!==f.isFlashing){f.isFlashing=m;for(const p of f.crateMeshes)p.mesh.material=m?t:p.origMat}}const h=.85+Math.sin(A.elapsed*16)*.35;for(let d=0;d<bd;d++){const f=a[d];if(d>=A.barriers.length){f.group.visible=!1;continue}const g=A.barriers[d];f.group.visible=!0;const x=Math.max(.8,g.xMax-g.xMin);f.group.position.set(g.xCenter,0,-g.z),f.emL&&f.emL.position.set(-x*.5,0,0),f.emR&&(f.emR.position.set(x*.5,0,0),f.emR.rotation.y=Math.PI);for(const m of f.beams)m.scale.set(h,x,h)}}}}function HS(i,e){const t=new lt;i.add(t);const n=new lt;n.visible=!1,t.add(n);const s=Hn("enemy_mech"),r=[];s&&(s.scale.setScalar(2.45),s.traverse(E=>{E.isMesh&&(E.material=E.material.clone(),r.push({mesh:E,origMat:E.material,matName:E.material.name||""}))}),n.add(s));for(const E of[-1,1]){const v=Hn("turret_double");v&&(v.scale.setScalar(1.48),v.rotation.y=0,v.position.set(E*1.68,3.82,.25),v.traverse(b=>{b.isMesh&&r.push({mesh:b,origMat:b.material,matName:"trim"})}),n.add(v))}const a=new ht({color:16478597}),o=new xe(new wo(.46,16,12),a);o.position.set(0,2.7,1),n.add(o);const l=new jn({map:At.vfx.flare,color:16096779,transparent:!0,opacity:.9,blending:Dt,depthWrite:!1}),c=new Fi(l);c.scale.set(3.4,3.4,1),c.position.copy(o.position),n.add(c);const u=new ft({color:16777215,emissive:16772565,emissiveIntensity:1.75});let h=null,d=null,f=null,g=null;if(s){h=new Ao(s);const E=$s("enemy_mech",["CharacterArmature|Walk","CharacterArmature|Run"]),v=$s("enemy_mech",["CharacterArmature|Shoot","CharacterArmature|Attack"]),b=$s("enemy_mech",["CharacterArmature|Attack","CharacterArmature|Attack.001","CharacterArmature|Shoot"]);E&&(d=h.clipAction(E)),v&&(f=h.clipAction(v)),b&&(g=h.clipAction(b)),d&&d.play()}const x=[];for(let E=0;E<3;E++){const v=new ht({color:15680580,transparent:!0,opacity:.35,blending:Dt,depthWrite:!1,side:zt}),b=new xe(new xn(1,32),v);b.rotation.x=-Math.PI*.5,b.visible=!1;const I=new ht({color:15680580,transparent:!0,opacity:.72,blending:Dt,depthWrite:!1}),O=new ht({color:16777215}),U=new xe(new Yn(.58,.82,1,10),I),H=new xe(new Yn(.2,.28,1,8),O);U.visible=!1,H.visible=!1,t.add(b,U,H),x.push({lanePlane:b,laneMat:v,outerCyl:U,outerMat:I,innerCyl:H})}let m="",p="walk",y=!1;const M=new L,_=new L,C=new L,R=new L(0,1,0);function T(E){m=E;const v=Iu[E]||Iu.sentinel;a.color.set(v.core),l.color.set(v.trim),e.color.set(v.core);for(const b of r){const I=b.origMat;!I||!I.color||(b.matName==="Main"||b.matName==="Main2"||b.matName==="Grey"?I.color.set(v.hull):b.matName==="Orange"||b.matName==="LightGreen"||b.matName==="trim"?(I.color.set(v.trim),I.emissive&&(I.emissive.set(v.trim),I.emissiveIntensity=.35)):b.matName==="Eye"&&(I.color.set(v.core),I.emissive&&(I.emissive.set(v.core),I.emissiveIntensity=1.2)))}}return{update(E){const v=A.boss;if(!v||A.phase!=="boss"){n.visible=!1,e.intensity=0;for(const H of x)H.lanePlane.visible=!1,H.outerCyl.visible=!1,H.innerCyl.visible=!1;return}n.visible=!0,m!==v.themeKey&&T(v.themeKey),n.position.set(v.x,0,-v.z),e.position.set(v.x,3.8,-v.z+2),e.intensity=v.attackState==="firing"?8.5:v.attackState==="warning"?4.8:2.6;const b=2.9+Math.sin(A.elapsed*9)*.55+(v.attackState==="warning"?1.2:0);c.scale.set(b,b,1);const I=v.hitFlash>.22;if(I!==y){y=I;for(const H of r)H.mesh.material=I?u:H.origMat}if(h){const H=v.attackState==="firing"?"atk":v.attackState==="warning"?"shoot":"walk";if(H!==p){p=H,d&&d.stop(),f&&f.stop(),g&&g.stop();const G=H==="atk"?g||d:H==="shoot"&&f||d;G&&G.reset().play()}h.update(E*1.1)}const U=v.attackState==="warning"||v.attackState==="firing"?v.hazardLanes:[];for(let H=0;H<x.length;H++){const G=x[H];if(H>=U.length){G.lanePlane.visible=!1,G.outerCyl.visible=!1,G.innerCyl.visible=!1;continue}const $=Io(U[H]),ee=$.xMax-$.xMin;if(G.lanePlane.visible=!0,G.lanePlane.scale.set(ee,1,1),G.lanePlane.position.set($.xCenter,.05,-13),v.attackState==="warning")G.laneMat.color.setHex(16096779),G.laneMat.opacity=.28+Math.abs(Math.sin(A.elapsed*16))*.38,G.outerCyl.visible=!1,G.innerCyl.visible=!1;else{G.laneMat.color.setHex(15680580),G.laneMat.opacity=.65,M.set(v.x,2.7,-v.z+1),_.set($.xCenter,.65,2.5),C.subVectors(_,M);const K=C.length();C.normalize(),G.outerCyl.visible=!0,G.innerCyl.visible=!0,G.outerCyl.position.copy(M).addScaledVector(C,K*.5),G.innerCyl.position.copy(G.outerCyl.position),G.outerCyl.quaternion.setFromUnitVectors(R,C),G.innerCyl.quaternion.copy(G.outerCyl.quaternion);const re=.9+Math.sin(A.elapsed*40)*.2;G.outerCyl.scale.set(re,K,re),G.innerCyl.scale.set(re,K,re)}}}}}const Il=220,Ll=96,Sd=24,Ed=260,wd=24;function VS(i,e){const t=new lt;i.add(t);const n=new uu(.065,.52,4,6);n.rotateX(Math.PI*.5);const s=new ht({color:16777215}),r=new bc(n,s,Il);r.instanceMatrix.setUsage(zu),r.frustumCulled=!1;const a=new wo(.24,10,8),o=new ht({color:16777215}),l=new bc(a,o,Ll);l.instanceMatrix.setUsage(zu),l.frustumCulled=!1;const c=new Be,u=new L,h=new Cn,d=new L(1,1,1),f=new Gn,g=new Ie(3718648);for(let M=0;M<Il;M++)r.setColorAt(M,g),r.setMatrixAt(M,c);r.count=0,t.add(r),g.setHex(15680580);for(let M=0;M<Ll;M++)l.setColorAt(M,g),l.setMatrixAt(M,c);l.count=0,t.add(l);const x=[];for(let M=0;M<Sd;M++){const _=new jn({map:At.vfx.muzzle,color:16777215,transparent:!0,opacity:0,blending:Dt,depthWrite:!1}),C=new Fi(_);C.visible=!1,t.add(C),x.push({sp:C,mat:_})}const m=[];for(let M=0;M<Ed;M++){const _=M%3===0?At.vfx.flame:At.vfx.spark,C=new jn({map:_,color:16777215,transparent:!0,opacity:1,blending:Dt,depthWrite:!1}),R=new Fi(C);R.visible=!1,t.add(R),m.push({sp:R,mat:C})}const p=new xn(1,1);p.rotateX(-Math.PI*.5);const y=[];for(let M=0;M<wd;M++){const _=new ht({map:At.vfx.ring,color:16777215,transparent:!0,opacity:1,blending:Dt,depthWrite:!1,side:zt}),C=new xe(p,_);C.visible=!1,t.add(C),y.push({mesh:C,mat:_})}return{update(){const M=Math.min(Il,A.bullets.length);r.count=M;for(let T=0;T<M;T++){const E=A.bullets[T];u.set(E.x,E.y,-E.z);const v=-Math.atan2(E.vx,E.vz);f.set(0,v,0),h.setFromEuler(f);const b=E.heavy?1.55:1.05;d.set(b,b,b*1.25),c.compose(u,h,d),r.setMatrixAt(T,c),g.set(E.color||"#38bdf8"),r.setColorAt(T,g)}M>0&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0));const _=Math.min(Ll,A.enemyBullets.length);l.count=_,h.identity();for(let T=0;T<_;T++){const E=A.enemyBullets[T];u.set(E.x,E.y,-E.z);const v=1+Math.sin(A.elapsed*18+T)*.14,b=E.radius/.24*v;d.set(b,b,b*1.35),c.compose(u,h,d),l.setMatrixAt(T,c),g.set(E.color||"#ef4444"),l.setColorAt(T,g)}_>0&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0));let C=0,R="#38bdf8";for(let T=0;T<Sd;T++){const E=x[T];if(T>=A.muzzleFlashes.length){E.sp.visible=!1;continue}const v=A.muzzleFlashes[T],b=v.life/v.maxLife;E.sp.visible=!0,E.sp.position.set(v.x,v.y,-v.z-.35);const I=.7+b*.55;E.sp.scale.set(I,I,1),E.mat.color.set(v.color),E.mat.opacity=b,b>C&&(C=b,R=v.color)}C>0?(e.color.set(R),e.position.set(A.player.x,1.2,-.7),e.intensity=C*4.5):e.intensity=0;for(let T=0;T<Ed;T++){const E=m[T];if(T>=A.particles.length){E.sp.visible=!1;continue}const v=A.particles[T],b=Math.max(0,v.life/v.maxLife);E.sp.visible=!0,E.sp.position.set(v.x,v.y,-v.z);const I=v.size*(2.6+(1-b)*1.4);E.sp.scale.set(I,I,1),E.mat.color.set(v.color),E.mat.opacity=b}for(let T=0;T<wd;T++){const E=y[T];if(T>=A.shockwaves.length){E.mesh.visible=!1;continue}const v=A.shockwaves[T],b=1-v.life/v.maxLife,I=Math.max(.25,v.maxRadius*2*(.25+b*.85));E.mesh.visible=!0,E.mesh.position.set(v.x,Math.max(.06,v.y*.4),-v.z),E.mesh.scale.set(I,1,I),E.mat.color.set(v.color),E.mat.opacity=Math.max(0,1-b)}}}}function GS(i){var e,t;return i.rewardType==="weapon"?((t=(e=Rn[i.rewardArg])==null?void 0:e.short)==null?void 0:t.toUpperCase())||"ARMA":i.rewardType==="drone"?"DRONE":i.rewardType==="overdrive"?"OVERDRIVE":"+6 TROPAS"}function WS(){if(A.vignetteRed>.01){const i=Q.createRadialGradient(Te.w*.5,Te.h*.5,Te.w*.25,Te.w*.5,Te.h*.5,Te.w*.85);i.addColorStop(0,"rgba(239, 68, 68, 0)"),i.addColorStop(1,`rgba(239, 68, 68, ${A.vignetteRed*.42})`),Q.fillStyle=i,Q.fillRect(0,0,Te.w,Te.h)}if(A.vignetteCyan>.01){const i=Q.createRadialGradient(Te.w*.5,Te.h*.5,Te.w*.28,Te.w*.5,Te.h*.5,Te.w*.85);i.addColorStop(0,"rgba(56, 189, 248, 0)"),i.addColorStop(1,`rgba(56, 189, 248, ${A.vignetteCyan*.3})`),Q.fillStyle=i,Q.fillRect(0,0,Te.w,Te.h)}}function XS(){const i=A.player;if(i.squadCount<=0)return;const e=Li(i.x,2.25,0);if(!e.visible)return;const t=i.shield>0?`${i.squadCount}  🛡${i.shield}`:String(i.squadCount);Q.font="800 14px system-ui, -apple-system, sans-serif";const n=Q.measureText(t).width,s=Math.max(44,n+20),r=25,a=e.x-s*.5,o=e.y-r;Ni(Q,a,o,s,r,999),Q.fillStyle="rgba(6, 16, 28, 0.88)",Q.fill(),Q.lineWidth=1.6,Q.strokeStyle=i.overdriveTimer>0?"#fbbf24":i.shield>0?"#10b981":"#38bdf8",Q.stroke(),Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle="#f8fafc",Q.fillText(t,e.x,o+r*.5+.5)}function KS(){for(const i of A.pods){if(i.z>65||i.z<0)continue;const e=Li(i.x,1.55,i.z);if(!e.visible)continue;let t="#f59e0b";i.rewardType==="weapon"&&Rn[i.rewardArg]?t=Rn[i.rewardArg].color:i.rewardType==="drone"?t="#34d399":i.rewardType==="overdrive"&&(t="#38bdf8");const n=pt(18/Math.max(8,e.dist),.45,1.05),s=GS(i);Q.font=`800 ${Math.round(12*n)}px system-ui, sans-serif`;const r=Math.max(54*n,Q.measureText(s).width+14*n),a=20*n;Ni(Q,e.x-r*.5,e.y-a-10*n,r,a,6),Q.fillStyle="rgba(6, 16, 28, 0.86)",Q.fill(),Q.lineWidth=1.2,Q.strokeStyle=t,Q.stroke(),Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle=t,Q.fillText(s,e.x,e.y-a*.5-10*n);const o=46*n,l=Math.max(4,5*n),c=pt(i.hp/Math.max(1,i.maxHp),0,1);Q.fillStyle="rgba(6, 16, 28, 0.88)",Q.fillRect(e.x-o*.5,e.y-6*n,o,l),Q.fillStyle=t,Q.fillRect(e.x-o*.5+1,e.y-6*n+1,(o-2)*c,l-2)}}function $S(){for(const i of A.barriers){if(i.z>55||i.z<0)continue;const e=Li(i.xCenter,1.75,i.z);if(!e.visible)continue;const t=pt(18/Math.max(8,e.dist),.45,1),n=58*t,s=6*t,r=pt(i.hp/Math.max(1,i.maxHp),0,1);Q.fillStyle="rgba(6, 16, 28, 0.88)",Q.fillRect(e.x-n*.5,e.y-s*.5,n,s),Q.fillStyle="#ef4444",Q.fillRect(e.x-n*.5+1,e.y-s*.5+1,(n-2)*r,s-2)}for(const i of A.enemies){if(i.hp>=i.maxHp||i.z>55||i.z<0)continue;const e=i.type==="mech"?2.45:i.type==="trooper"?1.85:1.65,t=Li(i.x,e,i.z);if(!t.visible)continue;const n=pt(18/Math.max(8,t.dist),.42,1),s=(i.type==="mech"?54:34)*n,r=Math.max(3.5,4.5*n),a=pt(i.hp/Math.max(1,i.maxHp),0,1);Q.fillStyle="rgba(6, 16, 28, 0.86)",Q.fillRect(t.x-s*.5,t.y,s,r),Q.fillStyle=i.type==="mech"?"#f59e0b":"#ef4444",Q.fillRect(t.x-s*.5+1,t.y+1,(s-2)*a,r-2)}if(A.boss&&A.phase==="boss"){const i=A.boss,e=Li(i.x,5.15,i.z);if(e.visible){const t=pt(Te.w*.34,150,240),n=9,s=pt(i.hp/Math.max(1,i.maxHp),0,1);Q.font="800 12px system-ui, sans-serif",Q.textAlign="center",Q.fillStyle="#fbbf24",Q.fillText(i.name.toUpperCase(),e.x,e.y-10),Ni(Q,e.x-t*.5,e.y-3,t,n,4),Q.fillStyle="rgba(6, 16, 28, 0.9)",Q.fill(),Q.fillStyle="#ef4444",Ni(Q,e.x-t*.5+1,e.y-2,Math.max(0,(t-2)*s),n-2,3),Q.fill()}}}function qS(){for(const i of A.popups){const e=Li(i.x,i.y,i.z);if(!e.visible)continue;const t=pt(i.life/(i.maxLife*.4),0,1);Q.save(),Q.globalAlpha=t;const n=Math.round(pt(15*(i.scale||1),13,21));Q.font=`900 ${n}px system-ui, -apple-system, sans-serif`,Q.textAlign="center",Q.textBaseline="middle",Q.lineWidth=4,Q.strokeStyle="rgba(4, 10, 20, 0.92)",Q.strokeText(i.text,e.x,e.y),Q.fillStyle=i.color||"#38bdf8",Q.fillText(i.text,e.x,e.y),Q.restore()}}function YS(){Q.setTransform(Te.dpr,0,0,Te.dpr,0,0),Q.clearRect(0,0,Te.w,Te.h),WS(),Di()==="playing"&&(XS(),KS(),$S(),qS())}let Wn=null;async function jS(i){await TS(i);const e=AS(),t=RS(e.scene),n=NS(e.scene),s=FS(e.scene),r=zS(e.scene),a=HS(e.scene,e.lights.bossLight),o=VS(e.scene,e.lights.muzzleLight);Wn={renderer:e.renderer,scene:e.scene,bridge:t,squad:n,enemies:s,world:r,boss:a,fx:o}}function ap(i=.016){Wn&&(AM(),Wn.bridge.update(A.scrollOffset),Wn.squad.update(i),Wn.enemies.update(i),Wn.world.update(),Wn.boss.update(i),Wn.fx.update(),Wn.renderer.render(Wn.scene,Bn),YS())}const op=document.getElementById("hudLayer"),lp=document.getElementById("menuOverlay"),cp=document.getElementById("pauseOverlay"),up=document.getElementById("resultOverlay");let On=Qe.unlockedSector,Dl=null,ui=null,Hc=null,Cr=null;function ZS(){return On}function hp(){op.classList.add("hidden"),lp.classList.add("hidden"),cp.classList.add("hidden"),up.classList.add("hidden")}function ki(i){RM(i),op.classList.toggle("hidden",i!=="playing"),lp.classList.toggle("hidden",i!=="menu"),cp.classList.toggle("hidden",i!=="paused"),up.classList.toggle("hidden",i!=="victory"&&i!=="defeat"),i==="menu"&&zr()}function dp(){Di()==="playing"&&(document.getElementById("pauseSectorInfo").textContent=A.mode==="endless"?`Modo Infinito — ${Math.round(A.distance)}m`:`${A.sectorCfg.short}: ${A.sectorCfg.name}`,ki("paused"))}function fp(){Di()==="paused"&&(Hc&&Hc(),ki("playing"))}function JS(){const i=document.getElementById("touchHint");i.classList.remove("hidden","fade-out"),Dl&&clearTimeout(Dl),Dl=setTimeout(()=>{i.classList.add("fade-out"),setTimeout(()=>{i.classList.contains("fade-out")&&i.classList.add("hidden")},420)},4500)}function Td(){document.getElementById("btnHudMute").textContent=Qe.muted?"🔇":"🔊"}function pp(){const i=A.player,e=Rn[i.weapon],t=document.getElementById("hudSectorLabel"),n=document.getElementById("hudProgressText"),s=document.getElementById("hudProgressFill");if(A.phase==="boss"&&A.boss){t.textContent=`⚠ ${A.boss.name}`;const a=Math.max(0,Math.ceil(A.boss.hp/A.boss.maxHp*100));n.textContent=`${Math.ceil(A.boss.hp).toLocaleString("pt-BR")} HP`,s.style.width=`${a}%`,s.classList.add("ob-boss-fill")}else if(A.mode==="endless"){t.textContent="Modo Infinito",n.textContent=`${Math.round(A.distance)}m`;const a=pt(A.distance%840/840*100,2,100);s.style.width=`${a}%`,s.classList.remove("ob-boss-fill")}else{t.textContent=Te.w<520?A.sectorCfg.short:`${A.sectorCfg.short} — ${A.sectorCfg.name}`;const a=pt(Math.round(A.distance/A.sectorCfg.length*100),0,100);n.textContent=`${a}%`,s.style.width=`${a}%`,s.classList.remove("ob-boss-fill")}document.getElementById("hudWeaponName").textContent=e.name,document.getElementById("hudWeaponName").style.color=e.color,document.getElementById("hudDpsText").textContent=`${IM().toLocaleString("pt-BR")} DPS`;const r=[];i.overdriveTimer>0&&r.push(`<span class="ob-buff-chip" style="border-color:#38bdf8;color:#7dd3fc;">⚡ OVERDRIVE ${i.overdriveTimer.toFixed(1)}s</span>`),i.drones>0&&r.push(`<span class="ob-buff-chip" style="border-color:#10b981;color:#6ee7b7;">🛸 ${i.drones} Drone${i.drones>1?"s":""}</span>`),i.shield>0&&r.push(`<span class="ob-buff-chip" style="border-color:#34d399;color:#a7f3d0;">🛡 ${i.shield}</span>`),document.getElementById("hudBuffStrip").innerHTML=r.join("")}function zr(){document.getElementById("menuCreditsBadge").textContent=`⚡ ${Qe.credits.toLocaleString("pt-BR")} Cr`;const i=document.getElementById("menuBossPreview");if(On==="endless")i.textContent="Chefões escaláveis";else{const s=as[On-1]||as[0];i.textContent=`Chefão: ${s.boss.name}`}const e=document.getElementById("sectorGrid");e.innerHTML="",as.forEach(s=>{const r=s.id<=Qe.unlockedSector,a=Qe.stars[s.id]||0,o=document.createElement("button");o.type="button",o.className="ob-sector-card"+(On===s.id?" selected":""),o.disabled=!r,o.innerHTML=`
      <div class="ob-sector-top">
        <span>${s.short}</span>
        <span class="ob-stars">${r?"★".repeat(a)+"☆".repeat(3-a):"🔒"}</span>
      </div>
      <div class="ob-sector-sub">${s.name}</div>
    `,o.addEventListener("click",()=>{Ae.init(),On=s.id,zr()}),e.appendChild(o)});const t=document.createElement("button");t.type="button",t.className="ob-sector-card endless"+(On==="endless"?" selected":""),t.innerHTML=`
    <div style="min-width:0;flex:1 1 auto;">
      <div class="ob-sector-top" style="gap:8px;"><span>∞ Modo Infinito</span></div>
      <div class="ob-sector-sub">Puzzles contínuos & chefões escaláveis</div>
    </div>
    <div style="font-size:12px;font-weight:700;color:#7dd3fc;white-space:nowrap;flex-shrink:0;">Recorde: ${Qe.endlessBest.distance}m</div>
  `,t.addEventListener("click",()=>{Ae.init(),On="endless",zr()}),e.appendChild(t);const n=document.getElementById("upgradeGrid");n.innerHTML="",Ep.forEach(s=>{const r=Qe.upgrades[s.key],a=r>=s.max,o=Tp(s,r),l=document.createElement("button");l.type="button",l.className="ob-upg-btn",l.disabled=a||Qe.credits<o,l.innerHTML=`
      <div class="ob-upg-name">${s.name} <span style="color:#94a3b8;">Nv.${r}</span></div>
      <div class="ob-upg-stat">${s.formatBonus(r)}</div>
      <div class="ob-upg-cost">${a?"MÁXIMO":`⚡ ${o} Cr`}</div>
    `,l.addEventListener("click",()=>{Ae.init(),!(a||Qe.credits<o)&&(Qe.credits-=o,Qe.upgrades[s.key]=r+1,ra(),Ae.playGateGood(),zr())}),n.appendChild(l)})}function QS(){const i=A.sectorIdx,e=A.player.squadCount,t=e>=25?3:e>=10?2:1,n=A.creditsEarned+A.sectorCfg.rewardCredits+t*15;Qe.credits+=n,Qe.stars[i]=Math.max(Qe.stars[i]||0,t),i>=Qe.unlockedSector&&i<6&&(Qe.unlockedSector=i+1),ra(),Ae.playVictory(),document.getElementById("resultTitle").textContent="SETOR CONQUISTADO!",document.getElementById("resultTitle").style.color="#34d399",document.getElementById("resultStars").textContent="★".repeat(t)+"☆".repeat(3-t),document.getElementById("resultStars").style.display="block",document.getElementById("resultSubtitle").textContent=`${A.sectorCfg.name} — Chefão neutralizado`,document.getElementById("resSquadVal").textContent=String(e),document.getElementById("resSquadLbl").textContent="Esquadrão",document.getElementById("resKillsVal").textContent=String(A.kills),document.getElementById("resCreditsVal").textContent=`+${n}`;const s=document.getElementById("btnResultPrimary");s.textContent=i<6?"PRÓXIMO SETOR":"JOGAR MODO INFINITO",s.dataset.action=i<6?"next":"endless",document.getElementById("btnResultSecondary").textContent="Voltar ao Hangar",ki("victory")}function e1(){const i=A.mode==="endless",e=Math.round(A.distance),t=i?e:Math.min(99,Math.round(A.distance/A.sectorCfg.length*100)),n=i?Math.floor(e/25):Math.max(10,Math.floor(t*.35)),s=A.creditsEarned+n;Qe.credits+=s,i&&(Qe.endlessBest.distance=Math.max(Qe.endlessBest.distance,e),Qe.endlessBest.score=Math.max(Qe.endlessBest.score,A.score)),ra(),Ae.playDefeat(),document.getElementById("resultTitle").textContent=i?"FIM DA CORRIDA":"ESQUADRÃO ELIMINADO",document.getElementById("resultTitle").style.color=i?"#38bdf8":"#fb7185",document.getElementById("resultStars").style.display="none",document.getElementById("resultSubtitle").textContent=i?`Distância percorrida: ${e}m (Recorde: ${Qe.endlessBest.distance}m)`:`${A.sectorCfg.name} — Progresso de ${t}%`,document.getElementById("resSquadVal").textContent=i?`${e}m`:`${t}%`,document.getElementById("resSquadLbl").textContent=i?"Distância":"Progresso",document.getElementById("resKillsVal").textContent=String(A.kills),document.getElementById("resCreditsVal").textContent=`+${s}`;const r=document.getElementById("btnResultPrimary");r.textContent="TENTAR NOVAMENTE",r.dataset.action="retry",document.getElementById("btnResultSecondary").textContent="Melhorias no Hangar",ki("defeat")}function t1({onStartMission:i,onResumeResetTimer:e,onOpenHub:t}){ui=i,Hc=e,Cr=t,document.getElementById("btnStartMission").addEventListener("click",()=>{ui&&ui(On)}),document.getElementById("btnHudPause").addEventListener("click",dp),document.getElementById("btnHudMute").addEventListener("click",()=>{Ae.init(),Qe.muted=!Qe.muted,ra(),Td()}),document.getElementById("btnResume").addEventListener("click",fp),document.getElementById("btnRestartPause").addEventListener("click",()=>{ui&&ui(A.mode==="endless"?"endless":A.sectorIdx)}),document.getElementById("btnMenuPause").addEventListener("click",()=>{ki("menu")});const n=document.getElementById("btnOrbitalToHub");n&&n.addEventListener("click",()=>{Cr&&Cr()});const s=document.getElementById("btnHubPause");s&&s.addEventListener("click",()=>{Cr&&Cr()}),document.getElementById("btnResultPrimary").addEventListener("click",()=>{const r=document.getElementById("btnResultPrimary").dataset.action;ui&&(r==="next"?(On=Math.min(6,A.sectorIdx+1),ui(On)):r==="endless"?(On="endless",ui("endless")):ui(A.mode==="endless"?"endless":A.sectorIdx))}),document.getElementById("btnResultSecondary").addEventListener("click",()=>{ki("menu")}),Td(),zr()}window.addEventListener("resize",Po);Po();NM();let ia=performance.now(),Nl=0,Vc=!1,Gc=!1,Dr=!1;A.player.squadCount=5;function Ri(i,e="",t="",n="",s=0){const r=document.getElementById("loadingOverlay"),a=document.getElementById("loadingKickerText"),o=document.getElementById("loadingTitleText"),l=document.getElementById("loadingStatusText"),c=document.getElementById("loadingBarFill");r&&(i?(r.classList.remove("hidden","fade-out"),a&&(a.textContent=e),o&&(o.textContent=t),l&&(l.textContent=n,l.style.color=""),c&&(c.style.width=`${s}%`)):(r.classList.add("fade-out"),setTimeout(()=>r.classList.add("hidden"),320)))}async function n1(){Vc||(Ri(!0,"SISTEMA ORBITAL v3","ORBITAL BREACH","Carregando arsenal 3D...",5),t1({onStartMission:id,onResumeResetTimer:()=>{ia=performance.now()},onOpenHub:()=>Su()}),DM({onPause:dp,onResume:fp,onStart:()=>id(ZS())}),XM({onModeChange:ki,onTouchHint:JS,onUpdateHud:pp,onVictory:QS,onDefeat:e1}),await jS((i,e,t)=>{const n=Math.round(i/e*100);Ri(!0,"SISTEMA ORBITAL v3","ORBITAL BREACH",`Carregando arsenal 3D (${n}%) — ${t}`,n)}),Vc=!0)}async function i1(){Gc||(Ri(!0,"MINERAÇÃO INDUSTRIAL 3D","DEEP CORE TYCOON","Montando máquinas Sculta e poços 3D...",5),await bS((i,e,t)=>{const n=Math.round(i/e*100);Ri(!0,"MINERAÇÃO INDUSTRIAL 3D","DEEP CORE TYCOON",`Preparando mina 3D (${n}%) — ${t}`,n)},()=>Su()),Gc=!0)}function Su(){Dr||(zs()&&hp(),rs()&&ip(),kf(),Bf(397084),lo("hub"),history.replaceState(null,"","#hub"),Od())}async function vo(i){if(!Dr){Dr=!0;try{Bp(),zs()&&i!=="orbital"&&hp(),rs()&&i!=="mine"&&ip(),kf(),i==="orbital"?(await n1(),lo("orbital"),history.replaceState(null,"","#orbital"),ki("menu"),ia=performance.now(),ap(.016),Ri(!1)):i==="mine"&&(await i1(),lo("mine"),history.replaceState(null,"","#mine"),ia=performance.now(),SS(),Ri(!1))}catch(e){console.error("Erro ao iniciar módulo 3D:",e);const t=e!=null&&e.message?`Detalhe: ${e.message}`:"Toque aqui para voltar ao Portal de Jogos.";Ri(!0,"ERRO WEBGL","Falha no Motor 3D",t,100);const n=document.getElementById("loadingStatusText"),s=document.getElementById("loadingOverlay");n&&(n.style.color="#fb7185");const r=()=>{s==null||s.removeEventListener("click",r),Ri(!1),Dr=!1,Su()};s==null||s.addEventListener("click",r,{once:!0}),setTimeout(()=>{Nu()!=="orbital"&&Nu()!=="mine"&&r()},2500)}finally{Dr=!1}}}function mp(i){const e=Math.min(.05,Math.max(.001,(i-ia)/1e3));if(ia=i,zs()&&Vc){const t=Di();t==="playing"?(QM(e),Nl+=e,Nl>=.08&&(Nl=0,pp())):t==="menu"&&(A.elapsed+=e,A.scrollOffset=(A.scrollOffset+12.5*e)%16,A.player.squadCount=5,A.player.stride+=e*9,A.player.x=Math.sin(A.elapsed*.65)*1.1,ze.x=A.player.x*.25),ap(e)}else rs()&&Gc&&sp(e);requestAnimationFrame(mp)}kp({onSelectOrbital:()=>vo("orbital"),onSelectMine:()=>vo("mine")});Bf(397084);requestAnimationFrame(mp);const Ad=window.location.hash;Ad==="#orbital"?vo("orbital"):Ad==="#mine"?vo("mine"):(lo("hub"),Od());
