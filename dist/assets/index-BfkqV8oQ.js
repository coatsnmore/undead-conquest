var Il=Object.defineProperty;var Ul=(s,e,t)=>e in s?Il(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var V=(s,e,t)=>Ul(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const un={magic_missile:{id:"magic_missile",name:"Magic Missile",shortName:"Missile",icon:"✦",color:7921807,tierColors:[7921807,6088916,11075450],description:"Fast necrotic bolts fired toward your reticle.",tiers:[{tierName:"Magic Missile I",baseDamage:22,manaCost:5,cooldown:.25,bolts:1,summary:"1 rapid soul bolt (22 dmg)"},{tierName:"Triple Soulbolts II",baseDamage:30,manaCost:6,cooldown:.24,bolts:3,summary:"3 spread arcane bolts (30 dmg each)"},{tierName:"Eldritch Barrage III",baseDamage:42,manaCost:7,cooldown:.22,bolts:5,summary:"5 piercing fan bolts (42 dmg each)"}]},firestorm:{id:"firestorm",name:"Firestorm",shortName:"Fire",icon:"🔥",color:15229228,tierColors:[15229228,16729368,16758832],description:"Calls down an infernal blast at the reticle.",tiers:[{tierName:"Firestorm I",baseDamage:42,manaCost:20,cooldown:2.2,aoeRadius:3.4,summary:"3.4m fire blast (42 dmg)"},{tierName:"Inferno Tempest II",baseDamage:76,manaCost:22,cooldown:2.05,aoeRadius:4.9,summary:"4.9m twin-pillar inferno (76 dmg)"},{tierName:"Cataclysm Meteor III",baseDamage:120,manaCost:24,cooldown:1.9,aoeRadius:6.5,summary:"6.5m solar cataclysm with flame spires (120 dmg)"}]},frost_nova:{id:"frost_nova",name:"Blizzard Nova",shortName:"Ice",icon:"❄",color:7260656,tierColors:[7260656,5103871,13104895],description:"Freezes a zone at the reticle, chilling and slowing defenders.",tiers:[{tierName:"Blizzard Nova I",baseDamage:26,manaCost:18,cooldown:2.5,aoeRadius:3.8,slowDuration:3.5,zoneDuration:0,freezeDuration:0,summary:"3.8m frost burst, 3.5s chill (26 dmg)"},{tierName:"Glacial Gale II",baseDamage:48,manaCost:20,cooldown:2.35,aoeRadius:5.4,slowDuration:6,zoneDuration:3.2,freezeDuration:.4,summary:"5.4m lingering blizzard (3.2s zone, 6s chill, 48 dmg)"},{tierName:"Absolute Zero III",baseDamage:76,manaCost:22,cooldown:2.2,aoeRadius:7.1,slowDuration:8.5,zoneDuration:4.8,freezeDuration:1.5,summary:"7.1m ice-spire tempest, 1.5s freeze & 4.8s blizzard (76 dmg)"}]},chain_lightning:{id:"chain_lightning",name:"Chain Lightning",shortName:"Volt",icon:"⚡",color:9105663,tierColors:[9105663,6080767,13011711],description:"Unleashes jagged lightning that jumps between clustered defenders.",tiers:[{tierName:"Chain Lightning I",baseDamage:32,manaCost:18,cooldown:1.85,maxBounces:4,bounceRange:5.5,summary:"Arcs to 4 foes within 5.5m (32 dmg)"},{tierName:"Storm Chain II",baseDamage:54,manaCost:20,cooldown:1.7,maxBounces:8,bounceRange:8.2,summary:"Forked arcs across 8 foes within 8.2m (54 dmg)"},{tierName:"Tempest Overcharge III",baseDamage:82,manaCost:22,cooldown:1.55,maxBounces:13,bounceRange:10.8,summary:"Split storm arcs across 13 foes within 10.8m (82 dmg)"}]}},fn=["magic_missile","firestorm","frost_nova","chain_lightning"],An=["","I","II","III"];function _i(s,e){const t=Math.max(0,Math.min(2,Math.floor(e)-1));return un[s].tiers[t]}function Bi(s,e,t){return Math.round(_i(s,e).baseDamage*t)}const gr={necromancer:{maxHp:160,speed:6.6,radius:.55,damage:18,attackRange:15,attackCooldown:.25,armor:2,threatPriority:3,scale:1.08},skeleton:{maxHp:46,speed:5.6,radius:.44,damage:11,attackRange:1.15,attackCooldown:.82,armor:0,threatPriority:1,scale:.94},golem_clay:{maxHp:340,speed:4.2,radius:.85,damage:20,attackRange:1.65,attackCooldown:1.15,armor:5,threatPriority:5.5,scale:1.55},golem_stone:{maxHp:280,speed:4,radius:.85,damage:28,attackRange:1.8,attackCooldown:1.35,armor:6,threatPriority:3.8,scale:1.6},golem_blood:{maxHp:240,speed:5.2,radius:.78,damage:34,attackRange:1.6,attackCooldown:.85,armor:2,threatPriority:3.5,scale:1.48},militia:{maxHp:34,speed:4,radius:.44,damage:7,attackRange:1.15,attackCooldown:1.05,armor:0,threatPriority:1,scale:.96},knight:{maxHp:110,speed:3.1,radius:.56,damage:15,attackRange:1.35,attackCooldown:1.25,armor:5,threatPriority:1.25,scale:1.12},cleric:{maxHp:56,speed:3.4,radius:.46,damage:8,attackRange:8.5,attackCooldown:2.3,armor:1,threatPriority:4.6,scale:1.02},mage:{maxHp:48,speed:3.3,radius:.46,damage:19,attackRange:10.5,attackCooldown:2.7,armor:0,threatPriority:4.2,scale:1.02},champion:{maxHp:440,speed:3.7,radius:.88,damage:28,attackRange:2.1,attackCooldown:1.3,armor:5,threatPriority:3.2,scale:1.62},dragon_fire:{maxHp:620,speed:4,radius:1.25,damage:32,attackRange:2.8,attackCooldown:1.35,armor:6,threatPriority:4,scale:1.78},dragon_ice:{maxHp:660,speed:3.8,radius:1.25,damage:29,attackRange:2.8,attackCooldown:1.4,armor:7,threatPriority:4,scale:1.78},dragon_lightning:{maxHp:590,speed:4.4,radius:1.2,damage:34,attackRange:2.8,attackCooldown:1.25,armor:5,threatPriority:4,scale:1.75},king:{maxHp:960,speed:3.9,radius:1.02,damage:36,attackRange:2.5,attackCooldown:1.2,armor:7,threatPriority:3.8,scale:1.88},king_fire:{maxHp:980,speed:4,radius:1.04,damage:38,attackRange:2.55,attackCooldown:1.18,armor:7,threatPriority:4,scale:1.9},king_ice:{maxHp:1060,speed:3.7,radius:1.06,damage:34,attackRange:2.55,attackCooldown:1.25,armor:9,threatPriority:4,scale:1.92},king_lightning:{maxHp:940,speed:4.35,radius:1.02,damage:40,attackRange:2.55,attackCooldown:1.1,armor:6,threatPriority:4,scale:1.88},omniking:{maxHp:2200,speed:4.3,radius:1.25,damage:48,attackRange:3,attackCooldown:1.05,armor:10,threatPriority:4.5,scale:2.25}},Nl={graveyard:{label:"Graveyard Village",icon:"⚰",rewardSummary:"+Skeleton Cap / Upgrade"},shrine:{label:"Arcane Shrine",icon:"✦",rewardSummary:"Spell Upgrade / Regen"},foundry:{label:"Foundry Garrison",icon:"⚒",rewardSummary:"Forge Golem Lieutenant"},treasury:{label:"Royal Treasury",icon:"♛",rewardSummary:"-Royal Gold / Upgrade"},dragon_lair:{label:"Dragon Lair",icon:"🐉",rewardSummary:"Elemental Spell Tier Up"},castle:{label:"The King's Castle",icon:"⚔",rewardSummary:"Final Siege"}},Rn={fire:{label:"Fire King",icon:"🔥",color:"#ff7b29",spellId:"firestorm",boonSummary:"Fire Crown Boon",regions:["Ashen Barony","Cinder Duchy","Scorched Marches","Pyrelands","Emberhold","Brimstone Reach","Vulcania","Charred Demesne"],kings:["King Ignar the Scorched","Pyre-Lord Malakor","Emperor Cinderhelm","King Solarius Ashborn","Sovereign Vaelor","King Branth of the Pyre"]},ice:{label:"Ice King",icon:"❄",color:"#6ec9f0",spellId:"frost_nova",boonSummary:"Frost Crown Boon",regions:["Frostmarch Reach","Winterfell Wastes","Glacial Principality","Rimecrown Basin","Permafrost Vale","Bleakspire North","Hoarfrost Crown","Shivering Coast"],kings:["King Boreas the Frozen","Glacial Monarch Rime","King Haldr Frostvein","Tsar Wintermaw","King Cyros the Pale","Sovereign Glacien"]},lightning:{label:"Storm King",icon:"⚡",color:"#c094ff",spellId:"chain_lightning",boonSummary:"Storm Crown Boon",regions:["Tempest Dominion","Thunderhead Peaks","Stormspire Realm","Fulminar Highlands","Arcbolt Coast","Cloudrend Sovereignty","Galewatch Empire","Skyfury Crags"],kings:["King Voltus Stormborn","Tempest Sovereign Kael","King Fulmar Skyrend","Arch-Monarch Zephron","King Thundarion","Lord-King Aetheris"]},omni:{label:"The Omniking",icon:"👑",color:"#ffe07a",boonSummary:"Final Boss · Level 20",regions:["The Eternal Throne"],kings:["Aurelius, The Omniking"]}},aa={fire:{label:"Fire Dragon Lair",icon:"🔥",spellId:"firestorm",rewardTag:"Upgrade Firestorm",bosses:["Ignis, the Cinder Wyrm","Pyreclaw the Scorched","Ashenmaw the Tyrant"],lairs:["Cinder Crater","Caldera of Ash","Emberpeak Roost"]},ice:{label:"Ice Dragon Lair",icon:"❄",spellId:"frost_nova",rewardTag:"Upgrade Blizzard",bosses:["Glacius, the Frost Wyrm","Rimefang the Pale","Wintermaw the Eternal"],lairs:["Glacier Hollow","Frostbite Spire","Permafrost Gorge"]},lightning:{label:"Storm Dragon Lair",icon:"⚡",spellId:"chain_lightning",rewardTag:"Upgrade Lightning",bosses:["Voltscale, Storm Wyrm","Tempestwing the Arc","Fulminar the Skyrend"],lairs:["Thunder Crag","Stormspire Summit","Tempest Aerie"]}},Fl={graveyard:["Ashhollow Parish","Mirebrook Crypts","Weeping Barrow","Blackroot Hamlet","Crowfen Ossuary","Duskwood Graves"],shrine:["Duskspire Shrine","Cathedral of Cinders","Obsidian Reliquary","Shattered Sanctum","Moonwell Cloister","Veilstone Chapel"],foundry:["Ironforge Garrison","Grimwall Bastion","Anvil Keep","Redstone Foundry","Smelter Gate","Vanguard Forge"],treasury:["Gilded Trade Post","Crown Mint","Tollbridge Vault","Sovereign Coffers","Goldway Customs","Royal Granary"],castle:["King's Citadel"]},Ol={graveyard:["Warden Malcor","Reeve Hawthorne","Gravedigger Vane","Bailiff Thorne","Overseer Graves"],shrine:["Arch-Inquisitor Solen","High Confessor Mirel","Magister Vex","Prelate Cinder","Templar Voss"],foundry:["Captain Ironhelm","Forgemaster Garrick","Sir Roderic the Steadfast","Marshal Blackiron","Warden Halstead"],treasury:["Lord Treasurer Valen","Guildmaster Thorne","Commander Aurelius","Exchequer Brandt","Tax-Lord Kael"],castle:["King Aldric the Sunlit"]},Bl=["Rich Harvest: +25% raise speed","Cursed Fog: Tighter melee clashes","Reinforced Wall: More armored Knights","Arcane Leyline: Faster Mana recovery"];function dn(s,e){return s[e%s.length]}function kl(s=20){const e=Math.floor(Math.random()*1e3),t=["fire","ice","lightning"],n={fire:0,ice:0,lightning:0},i=[],r=[];for(let a=1;a<=s;a++){const o=[];if(a===1){const c=t[e%3],l=n[c]++,h=Rn[c];o.push({id:"r1_0",level:1,lane:1,name:dn(h.regions,e+l),element:c,kingName:dn(h.kings,e+l),nextIds:[],cleared:!1})}else if(a===s){const c=Rn.omni;o.push({id:`r${a}_0`,level:a,lane:1,name:c.regions[0],element:"omni",kingName:c.kings[0],nextIds:[],cleared:!1})}else(a%2===1&&a<s-1?[0,1,2]:[0,2]).forEach((h,f)=>{const d=t[(e+a+f)%3],m=n[d]++,_=Rn[d];o.push({id:`r${a}_${f}`,level:a,lane:h,name:dn(_.regions,e+m),element:d,kingName:dn(_.kings,e+m),nextIds:[],cleared:!1})});i.push(o),r.push(...o)}for(let a=0;a<i.length-1;a++){const o=i[a],c=i[a+1];o.length===1?o[0].nextIds=c.map(l=>l.id):c.length===1?o.forEach(l=>{l.nextIds=[c[0].id]}):(o.forEach(l=>{const h=c.filter(f=>Math.abs(f.lane-l.lane)<=1);l.nextIds=(h.length>0?h:[c[0]]).map(f=>f.id)}),c.forEach(l=>{o.some(f=>f.nextIds.includes(l.id))||[...o].sort((d,m)=>Math.abs(d.lane-l.lane)-Math.abs(m.lane-l.lane))[0].nextIds.push(l.id)}))}return r}function zl(s){const e=new Set,t=s.regionAtlas.find(n=>n.id===s.currentRegionId);if(!t){const n=s.regionAtlas.find(i=>i.level===1);return n&&e.add(n.id),e}for(const n of t.nextIds)e.add(n);return e}function ko(s=5,e="fire",t="King Ignar the Scorched"){const n=Math.floor(Math.random()*1e3),i=[],o=s===7?[[{lane:1,type:"graveyard"}],[{lane:0,type:"dragon_lair",dragonElement:"fire"},{lane:2,type:"shrine"}],[{lane:0,type:"treasury"},{lane:1,type:"foundry"},{lane:2,type:"dragon_lair",dragonElement:"ice"}],[{lane:0,type:"graveyard"},{lane:1,type:"dragon_lair",dragonElement:"lightning"},{lane:2,type:"shrine"}],[{lane:0,type:"dragon_lair",dragonElement:"fire"},{lane:1,type:"foundry"},{lane:2,type:"treasury"}],[{lane:0,type:"dragon_lair",dragonElement:"ice"},{lane:2,type:"dragon_lair",dragonElement:"lightning"}],[{lane:1,type:"castle"}]]:[[{lane:1,type:"graveyard"}],[{lane:0,type:"dragon_lair",dragonElement:"fire"},{lane:2,type:"shrine"}],[{lane:0,type:"foundry"},{lane:1,type:"dragon_lair",dragonElement:"ice"},{lane:2,type:"treasury"}],[{lane:0,type:"dragon_lair",dragonElement:"lightning"},{lane:2,type:"foundry"}],[{lane:1,type:"castle"}]],c=o.length-1,l=[],h={graveyard:0,shrine:0,foundry:0,treasury:0,dragon_lair:0,castle:0},f={fire:0,ice:0,lightning:0};o.forEach((d,m)=>{const _=[];d.forEach((g,p)=>{const u=`t${m}_n${p}`;let w,T;if(g.type==="dragon_lair"){const C=g.dragonElement??"fire",b=f[C]++,E=aa[C];w=dn(E.lairs,n+b),T=dn(E.bosses,n+b)}else if(g.type==="castle")w=e==="omni"?"The Eternal Throne":"King's Citadel",T=t;else{const C=h[g.type]++;w=dn(Fl[g.type],n+C),T=dn(Ol[g.type],n+C)}const M={id:u,tier:m,lane:g.lane,type:g.type,dragonElement:g.dragonElement,kingElement:g.type==="castle"?e:void 0,name:w,nextIds:[],cleared:!1,modifier:m>0&&m<c&&g.type!=="dragon_lair"?dn(Bl,n+m+p):void 0,bossName:T};_.push(M),i.push(M)}),l.push(_)});for(let d=0;d<l.length-1;d++){const m=l[d],_=l[d+1];m.length===1?m[0].nextIds=_.map(g=>g.id):_.length===1?m.forEach(g=>{g.nextIds=[_[0].id]}):(m.forEach(g=>{const p=_.filter(u=>Math.abs(u.lane-g.lane)<=1);g.nextIds=(p.length>0?p:[_[0]]).map(u=>u.id)}),_.forEach(g=>{m.some(u=>u.nextIds.includes(g.id))||[...m].sort((w,T)=>Math.abs(w.lane-g.lane)-Math.abs(T.lane-g.lane))[0].nextIds.push(g.id)}))}return i}function _r(s,e="standard"){const t=["magic_missile","firestorm","frost_nova","chain_lightning"],n={magic_missile:1,firestorm:1,frost_nova:1,chain_lightning:1};if(s==="skirmish")return{mode:"skirmish",difficulty:"standard",totalTiers:1,realmLevel:1,maxRealmLevels:20,regionAtlas:[],currentRegionId:null,activeRegionName:"Skirmish Arena",activeKingElement:"fire",activeKingName:"King Ignar",nodes:[],currentNodeId:null,lastClearedTier:-1,royalGold:0,skeletonCap:35,startingSkeletons:20,unlockedSpells:[...t],spellLevels:{...n},spellPower:1,maxHpBonus:20,manaRegenBonus:2,hpRegen:2,soulSiphonHeal:3,golems:[],conqueredCount:0,kingsSlain:0,dragonsSlain:0,totalKills:0,corpsesRaised:0,totalDamageDealt:0,runTimeSeconds:0,conqueredRegions:[]};const i=kl(20),r=i[0],a=e==="easy"?7:5,o=e==="easy";return{mode:"campaign",difficulty:e,totalTiers:a,realmLevel:1,maxRealmLevels:20,regionAtlas:i,currentRegionId:r.id,activeRegionName:r.name,activeKingElement:r.element,activeKingName:r.kingName,nodes:ko(a,r.element,r.kingName),currentNodeId:null,lastClearedTier:-1,royalGold:o?4:8,skeletonCap:o?18:14,startingSkeletons:o?10:6,unlockedSpells:[...t],spellLevels:{...n},spellPower:o?1.05:1,maxHpBonus:o?30:0,manaRegenBonus:o?2:0,hpRegen:o?2:.5,soulSiphonHeal:o?4:3,golems:[],conqueredCount:0,kingsSlain:0,dragonsSlain:0,totalKills:0,corpsesRaised:0,totalDamageDealt:0,runTimeSeconds:0,conqueredRegions:[]}}function Gl(s,e){s.currentRegionId=e.id,s.realmLevel=e.level,s.activeRegionName=e.name,s.activeKingElement=e.element,s.activeKingName=e.kingName,s.currentNodeId=null,s.lastClearedTier=-1,s.royalGold=s.difficulty==="easy"?4:8,s.golems.forEach(n=>{n.hp=n.maxHp}),s.startingSkeletons=Math.min(s.skeletonCap,Math.max(s.startingSkeletons,Math.ceil(s.skeletonCap*.75)));const t=s.totalTiers===7?7:5;s.nodes=ko(t,e.element,e.kingName)}function Hl(s){const e=new Set;if(s.lastClearedTier<0){const n=s.nodes.find(i=>i.tier===0);return n&&e.add(n.id),e}const t=s.nodes.find(n=>n.id===s.currentNodeId);if(t)for(const n of t.nextIds)e.add(n);return e}function Hn(s,e,t){const n=un[s],i=e.spellLevels[s]??1;if(i>=3)return{id:`mastery_${s}`,icon:n.icon,title:`${n.name} Mastery (+25% Power)`,description:`${n.name} is already Tier III! Empower all spells with +25% Spell Power and +4 Mana/sec regeneration.`,tag:t??"Max Tier Mastery",apply:l=>{l.spellPower+=.25,l.manaRegenBonus+=4}};const r=i+1,a=Bi(s,i,e.spellPower),o=_i(s,r),c=Bi(s,r,e.spellPower);return{id:`upgrade_${s}_t${r}`,icon:n.icon,title:`${o.tierName} (Tier ${An[i]} → ${An[r]})`,description:`Power ${a} → ${c}. ${o.summary}.`,tag:t??`Upgrade ${n.shortName} · Tier ${An[r]}`,apply:l=>{l.spellLevels[s]=Math.min(3,(l.spellLevels[s]??1)+1)}}}function Ns(s,e){const t={clay:"Forge Clay Golem",stone:"Forge Stone Golem",blood:"Forge Blood Golem"},n={clay:"🗿",stone:"⛰",blood:"🩸"},i={clay:`Bind ${e}'s essence into a massive Clay Golem (340 HP). Periodically taunts nearby defenders off your skeletons.`,stone:`Bind ${e}'s essence into a Stone Golem (280 HP). Unleashes seismic AoE slams that stun surrounding enemies.`,blood:`Bind ${e}'s essence into a Blood Golem (240 HP). High melee DPS with vampiric life-leech on every strike.`},r=s==="clay"?"golem_clay":s==="stone"?"golem_stone":"golem_blood";return{id:`golem_${s}`,icon:n[s],title:t[s],description:i[s],tag:"Persistent Lieutenant",apply:a=>{const o=gr[r].maxHp;a.golems.push({id:`golem_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,variant:s,name:s==="clay"?"Clay Colossus":s==="stone"?"Stone Monolith":"Blood Reaver",hp:o,maxHp:o,infusion:e})}}}function Fs(){return{id:"undying_regen",icon:"💚",title:"Undying Regeneration",description:"City passive upgrade: +3.5 HP/sec regeneration for your Necromancer & Golems (+1.5 HP/sec to Skeletons), +2 HP to Soul Siphon on kill, and +25 Max HP.",tag:"Passive Regeneration",apply:s=>{s.hpRegen+=3.5,s.soulSiphonHeal+=2,s.maxHpBonus+=25}}}function $i(s,e){return fn.filter(t=>t!==e&&(s.spellLevels[t]??1)<3)}function Vl(s){const e=Rn[s.activeKingElement],t=e.spellId??"firestorm",n=Hn(t,s,`${e.icon} Sovereign Crown Boon`),i=n.apply;return n.apply=r=>{i(r),r.spellPower+=.2,r.maxHpBonus+=35},n.description+=" Also grants +20% Spell Power and +35 Max HP.",[n,{id:"king_legion",icon:"💀",title:"Royal Ossuary (+14 Skeleton Cap)",description:"Claim the fallen King’s catacombs: +14 Max Skeleton Cap, +8 starting skeletons, and +25% Spell Power.",tag:"Sovereign Legion",apply:r=>{r.skeletonCap+=14,r.startingSkeletons=Math.min(r.skeletonCap,r.startingSkeletons+8),r.spellPower+=.25}},{id:"king_immortality",icon:"👑",title:"Crown of Undying Life",description:"+5.0 HP/sec passive regeneration, +4 HP Soul Siphon on kill, +60 Max HP, and +5 Mana/sec.",tag:"Sovereign Vitality",apply:r=>{r.hpRegen+=5,r.soulSiphonHeal+=4,r.maxHpBonus+=60,r.manaRegenBonus+=5}}]}function Wl(s,e){const t=[];if(s.type==="dragon_lair"){const n=s.dragonElement??"fire",i=aa[n],r=i.spellId,a=Hn(r,e,`Dragon Boon · ${i.icon}`),o=a.apply;a.apply=l=>{o(l),l.spellPower+=.1},a.description+=" Also grants +10% global Spell Power from Dragon Essence.",t.push(a);const c=$i(e,r);c.length>0?t.push(Hn(c[s.tier%c.length],e)):t.push({id:"dragon_arcane_hoard",icon:"🔮",title:"Draconic Spellpower (+30%)",description:"+30% Spell Power across all spells and +6 Mana/sec regeneration.",tag:"Dragon Hoard",apply:l=>{l.spellPower+=.3,l.manaRegenBonus+=6}}),t.push({id:"dragon_vitality",icon:"🐉",title:"Dragonblood Regeneration",description:"+4.0 HP/sec passive regeneration, +3 Soul Siphon heal on kill, +40 Max HP, and -10% Royal Gold.",tag:"Draconic Sustain",apply:l=>{l.hpRegen+=4,l.soulSiphonHeal+=3,l.maxHpBonus+=40,l.royalGold=Math.max(0,l.royalGold-10)}})}else if(s.type==="graveyard"){t.push({id:"grave_cap",icon:"💀",title:"Expand Ossuary (+10 Cap)",description:"Claim the village graveyard. +10 Max Skeleton Cap and begin every battle with +6 raised skeletons.",tag:"Horde Growth",apply:i=>{i.skeletonCap+=10,i.startingSkeletons=Math.min(i.skeletonCap,i.startingSkeletons+6)}});const n=$i(e);t.push(Hn(n[0]??"magic_missile",e)),t.push(Fs())}else if(s.type==="shrine"){const n=$i(e),i=n[0]??"firestorm",r=n[1]??(i==="chain_lightning"?"frost_nova":"chain_lightning");t.push(Hn(i,e)),t.push(Hn(r,e)),t.push(Fs())}else if(s.type==="foundry")t.push(Ns("clay",s.bossName)),t.push(Ns("stone",s.bossName)),t.push(Ns("blood",s.bossName));else if(s.type==="treasury"){t.push({id:"heist_royal",icon:"👑",title:"Raid Royal Coffers (-24% Gold)",description:"Burn the tax ledgers and haul away the Crown’s war chest. Reduces the Royal Gold Pool by 24%!",tag:"Major Economic Strike",apply:i=>{i.royalGold=Math.max(0,i.royalGold-24)}});const n=$i(e);t.push(Hn(n[s.tier%Math.max(1,n.length)]??"magic_missile",e)),t.push(Fs())}return t.slice(0,3)}const Pa=Math.SQRT1_2;class Xl{constructor(e,t){V(this,"keys",new Set);V(this,"mouseClientX",window.innerWidth*.55);V(this,"mouseClientY",window.innerHeight*.5);V(this,"mouseLeftDown",!1);V(this,"mouseMovedRecently",!1);V(this,"shieldQueued",!1);V(this,"explosionQueued",!1);V(this,"recallQueued",!1);V(this,"stanceQueued",!1);V(this,"debugQueued",!1);V(this,"cycleDelta",0);V(this,"directSpellIndex",null);V(this,"activePadIndex",null);V(this,"prevButtons",[]);V(this,"prevStickNav",0);V(this,"stickAimOffset",{x:4.5,z:-4.5});V(this,"usingGamepad",!1);V(this,"gamepadConnected",!1);V(this,"gamepadName","");V(this,"resetAll",()=>{this.keys.clear(),this.mouseLeftDown=!1,this.shieldQueued=!1,this.explosionQueued=!1,this.recallQueued=!1,this.stanceQueued=!1,this.debugQueued=!1,this.cycleDelta=0,this.directSpellIndex=null});V(this,"onKeyDown",e=>{const t=e.code;if(t==="MetaLeft"||t==="MetaRight"||t==="AltLeft"||t==="AltRight"){this.keys.clear();return}["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&e.preventDefault();const n=this.keys.has(t);this.keys.add(t),this.usingGamepad=!1,!n&&((t==="ShiftLeft"||t==="ShiftRight")&&(this.shieldQueued=!0),t==="Space"&&(this.explosionQueued=!0),t==="KeyR"&&(this.recallQueued=!0),(t==="Tab"||t==="KeyG"||t==="KeyF")&&(this.stanceQueued=!0),t==="KeyQ"&&(this.cycleDelta-=1),t==="KeyE"&&(this.cycleDelta+=1),t==="Digit1"&&(this.directSpellIndex=0),t==="Digit2"&&(this.directSpellIndex=1),t==="Digit3"&&(this.directSpellIndex=2),t==="Digit4"&&(this.directSpellIndex=3),t==="KeyH"&&(this.debugQueued=!0))});V(this,"onKeyUp",e=>{this.keys.delete(e.code)});V(this,"onMouseMove",e=>{const t=Math.hypot(e.clientX-this.mouseClientX,e.clientY-this.mouseClientY);this.mouseClientX=e.clientX,this.mouseClientY=e.clientY,t>8&&(this.mouseMovedRecently=!0,this.usingGamepad=!1)});V(this,"onMouseDown",e=>{this.usingGamepad=!1,this.mouseMovedRecently=!0,e.button===0&&(this.mouseLeftDown=!0),e.button===2&&(this.shieldQueued=!0)});V(this,"onMouseUp",e=>{e.button===0&&(this.mouseLeftDown=!1)});V(this,"onWheel",e=>{Math.abs(e.deltaY)>4&&(this.cycleDelta+=e.deltaY>0?1:-1)});this.scene=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.resetAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.resetAll()}),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),t.addEventListener("contextmenu",n=>{n.preventDefault(),this.mouseLeftDown=!1}),t.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("gamepadconnected",n=>{this.activePadIndex=n.gamepad.index,this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(n.gamepad.id),this.usingGamepad=!0,this.mouseMovedRecently=!1}),window.addEventListener("gamepaddisconnected",n=>{this.activePadIndex===n.gamepad.index&&(this.activePadIndex=null,this.prevButtons=[]),this.scanGamepads()})}cleanPadName(e){return e.replace(/\s*\([^)]*Vendor:[^)]*\)/gi,"").trim().slice(0,34)||"Gamepad"}getValidGamepads(){if(!navigator.getGamepads)return[];const e=navigator.getGamepads(),t=[];for(let n=0;n<e.length;n++){const i=e[n];i&&i.connected&&(i.buttons.length>0||i.axes.length>0)&&t.push(i)}return t}hasActivePadInput(e){for(let t=0;t<e.buttons.length;t++){const n=e.buttons[t];if(n&&(n.pressed||n.value>.25))return!0}for(let t=0;t<Math.min(4,e.axes.length);t++)if(Math.abs(e.axes[t])>.28)return!0;return!1}scanGamepads(){const e=this.getValidGamepads();if(e.length===0)return this.gamepadConnected=!1,this.gamepadName="",this.activePadIndex=null,null;const t=e.find(i=>this.hasActivePadInput(i));if(t)return this.activePadIndex!==t.index&&(this.activePadIndex=t.index,this.prevButtons=[]),this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(t.id),t;if(this.activePadIndex!==null){const i=e.find(r=>r.index===this.activePadIndex);if(i)return this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(i.id),i}const n=e.find(i=>i.mapping==="standard"&&i.buttons.length>=12&&i.axes.length>=4)??e.find(i=>i.buttons.length>=8)??e[0];return this.activePadIndex=n.index,this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(n.id),n}getDiagnosticsMessage(){if(!navigator.getGamepads)return"Browser does not support the Web Gamepad API.";if(this.getValidGamepads().length===0)return"No controller detected yet — wake controller & press A/B/Trigger while focused in this window.";const t=this.scanGamepads();return`Connected: ${this.cleanPadName(t.id)} (${t.mapping||"raw"} · ${t.buttons.length} btns, ${t.axes.length} axes)`}screenVecToIsoWorld(e,t){return{x:(e+t)*Pa,z:(t-e)*Pa}}readPadButtons(e){return e.buttons.map(t=>!!(t&&(t.pressed||t.value>.25)))}pollMenuGamepad(){const e=this.scanGamepads();if(!e)return{navDelta:0,confirm:!1,cancel:!1,connected:!1,gamepadName:""};const t=this.readPadButtons(e),n=h=>!!(t[h]&&!this.prevButtons[h]);let i=0;(n(12)||n(14)||n(4))&&(i=-1),(n(13)||n(15)||n(5))&&(i=1);const r=e.axes[0]??0,a=e.axes[1]??0,o=r>.55||a>.55?1:r<-.55||a<-.55?-1:0;o!==0&&this.prevStickNav===0&&(i=o),this.prevStickNav=o;const c=n(0)||n(9),l=n(1);return(i!==0||c||l)&&(this.usingGamepad=!0,this.mouseMovedRecently=!1),this.prevButtons=t,{navDelta:i,confirm:c,cancel:l,connected:!0,gamepadName:this.gamepadName}}poll(e,t){let n=0,i=0;(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i-=1);let r=n,a=i,o=this.mouseLeftDown,c=this.shieldQueued,l=this.explosionQueued,h=this.recallQueued,f=this.stanceQueued,d=this.cycleDelta;const m=this.directSpellIndex,_=this.debugQueued;this.shieldQueued=!1,this.explosionQueued=!1,this.recallQueued=!1,this.stanceQueued=!1,this.debugQueued=!1,this.cycleDelta=0,this.directSpellIndex=null;const g=this.scanGamepads();if(g){const C=g.axes[0]??0,b=g.axes[1]??0,E=Math.hypot(C,b);if(E>.16){const q=(E-.16)/.84;r=C/E*Math.min(1,q),a=b/E*Math.min(1,q),this.usingGamepad=!0}const R=g.axes[2]??0,y=g.axes[3]??0,x=Math.hypot(R,y);if(x>.18){const q=this.screenVecToIsoWorld(R/x,y/x),$=3.5+Math.min(1,x)*11.5;this.stickAimOffset.x=q.x*$,this.stickAimOffset.z=q.z*$,this.usingGamepad=!0,this.mouseMovedRecently=!1}else if(this.usingGamepad&&E>.35&&Math.hypot(this.stickAimOffset.x,this.stickAimOffset.z)<.5){const q=this.screenVecToIsoWorld(C/E,b/E);this.stickAimOffset.x=q.x*5.5,this.stickAimOffset.z=q.z*5.5}const P=this.readPadButtons(g),k=q=>!!(P[q]&&!this.prevButtons[q]),G=g.mapping!=="standard"&&g.axes.length>=6&&g.axes[5]>.3,Y=g.mapping!=="standard"&&g.axes.length>=5&&g.axes[4]>.3;(P[7]||G)&&(o=!0,this.usingGamepad=!0,this.mouseMovedRecently=!1),(k(6)||Y&&!this.prevButtons[6])&&(c=!0,this.usingGamepad=!0),k(4)&&(d-=1,this.usingGamepad=!0),k(5)&&(d+=1,this.usingGamepad=!0),(k(0)||k(2))&&(l=!0,this.usingGamepad=!0),k(1)&&(h=!0,this.usingGamepad=!0),(k(12)||k(13)||k(14)||k(15)||k(3))&&(f=!0,this.usingGamepad=!0),this.prevButtons=P}const p=Math.hypot(r,a);let u=0,w=0;if(p>.01){const C=Math.min(1,p),b=this.screenVecToIsoWorld(r/p*C,a/p*C);u=b.x,w=b.z}let T=e+this.stickAimOffset.x,M=t+this.stickAimOffset.z;if(!this.usingGamepad||this.mouseMovedRecently){const C=this.scene.screenToGround(this.mouseClientX,this.mouseClientY);Number.isFinite(C.x)&&Number.isFinite(C.z)&&(T=C.x,M=C.z)}return{moveX:u,moveZ:w,aimX:T,aimZ:M,castPrimary:o,boneShieldPressed:c,corpseExplosionPressed:l,recallHordePressed:h,cycleSpellDelta:d,directSpellIndex:m,toggleStancePressed:f,toggleDebugPressed:_,gamepadConnected:this.gamepadConnected,gamepadName:this.gamepadName,usingGamepad:this.usingGamepad}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oa="172",ql=0,La=1,$l=2,zo=1,Go=2,hn=3,Ln=0,Dt=1,rt=2,Cn=0,pi=1,Da=2,Ia=3,Ua=4,Yl=5,Wn=100,Kl=101,jl=102,Zl=103,Jl=104,Ql=200,ec=201,tc=202,nc=203,vr=204,xr=205,ic=206,sc=207,rc=208,ac=209,oc=210,lc=211,cc=212,hc=213,dc=214,Mr=0,Sr=1,yr=2,vi=3,Er=4,Tr=5,br=6,wr=7,Ho=0,uc=1,fc=2,Pn=0,pc=1,mc=2,gc=3,Vo=4,_c=5,vc=6,xc=7,Wo=300,xi=301,Mi=302,Ar=303,Rr=304,Cs=306,ki=1e3,qn=1001,Cr=1002,Wt=1003,Mc=1004,Yi=1005,en=1006,Os=1007,$n=1008,Sc=1008,vn=1009,Xo=1010,qo=1011,zi=1012,la=1013,Yn=1014,pn=1015,Gi=1016,ca=1017,ha=1018,Si=1020,$o=35902,Yo=1021,Ko=1022,Zt=1023,jo=1024,Zo=1025,mi=1026,yi=1027,Jo=1028,da=1029,Qo=1030,ua=1031,fa=1033,_s=33776,vs=33777,xs=33778,Ms=33779,Pr=35840,Lr=35841,Dr=35842,Ir=35843,Ur=36196,Nr=37492,Fr=37496,Or=37808,Br=37809,kr=37810,zr=37811,Gr=37812,Hr=37813,Vr=37814,Wr=37815,Xr=37816,qr=37817,$r=37818,Yr=37819,Kr=37820,jr=37821,Ss=36492,Zr=36494,Jr=36495,el=36283,Qr=36284,ea=36285,ta=36286,yc=3200,Ec=3201,tl=0,Tc=1,wn="",Ht="srgb",Ei="srgb-linear",Es="linear",et="srgb",Zn=7680,Na=519,bc=512,wc=513,Ac=514,nl=515,Rc=516,Cc=517,Pc=518,Lc=519,Fa=35044,Oa="300 es",mn=2e3,Ts=2001;class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bs=Math.PI/180,na=180/Math.PI;function Hi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[s&255]+yt[s>>8&255]+yt[s>>16&255]+yt[s>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function ke(s,e,t){return Math.max(e,Math.min(t,s))}function Dc(s,e){return(s%e+e)%e}function ks(s,e,t){return(1-t)*s+t*e}function Pi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,i,r,a,o,c,l){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],_=n[8],g=i[0],p=i[3],u=i[6],w=i[1],T=i[4],M=i[7],C=i[2],b=i[5],E=i[8];return r[0]=a*g+o*w+c*C,r[3]=a*p+o*T+c*b,r[6]=a*u+o*M+c*E,r[1]=l*g+h*w+f*C,r[4]=l*p+h*T+f*b,r[7]=l*u+h*M+f*E,r[2]=d*g+m*w+_*C,r[5]=d*p+m*T+_*b,r[8]=d*u+m*M+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,m=l*r-a*c,_=t*f+n*d+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-o*t)*g,e[6]=m*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zs.makeScale(e,t)),this}rotate(e){return this.premultiply(zs.makeRotation(-e)),this}translate(e,t){return this.premultiply(zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zs=new De;function il(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ic(){const s=bs("canvas");return s.style.display="block",s}const Ba={};function ui(s){s in Ba||(Ba[s]=!0,console.warn(s))}function Uc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Nc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ka=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),za=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oc(){const s={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(i.r=gn(i.r),i.g=gn(i.g),i.b=gn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?Es:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ei]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:ka,fromXYZ:za,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:et,toXYZ:ka,fromXYZ:za,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),s}const Ye=Oc();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Jn;class Bc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jn===void 0&&(Jn=bs("canvas")),Jn.width=e.width,Jn.height=e.height;const n=Jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=bs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gn(t[n]/255)*255):t[n]=gn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kc=0;class sl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Gs(i[a].image)):r.push(Gs(i[a]))}else r=Gs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Gs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zc=0;class Rt extends wi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=qn,i=qn,r=en,a=$n,o=Zt,c=vn,l=Rt.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=Hi(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Wo;Rt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],_=c[9],g=c[2],p=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,M=(m+1)/2,C=(u+1)/2,b=(h+d)/4,E=(f+g)/4,R=(_+p)/4;return T>M&&T>C?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=b/n,r=E/n):M>C?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=R/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=E/r,i=R/r),this.set(n,i,r,t),this}let w=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-_)/w,this.y=(f-g)/w,this.z=(d-h)/w,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gc extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new sl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Gc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rl extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hc extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const d=r[a+0],m=r[a+1],_=r[a+2],g=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(f!==g||c!==d||l!==m||h!==_){let p=1-o;const u=c*d+l*m+h*_+f*g,w=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){const C=Math.sqrt(T),b=Math.atan2(C,u*w);p=Math.sin(p*b)/C,o=Math.sin(o*b)/C}const M=o*w;if(c=c*p+d*M,l=l*p+m*M,h=h*p+_*M,f=f*p+g*M,p===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*f+c*m-l*d,e[t+1]=c*_+h*d+l*f-o*m,e[t+2]=l*_+h*m+o*d-c*f,e[t+3]=h*_-o*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(r/2),d=c(n/2),m=c(i/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*m*_,this._y=l*m*f-d*h*_,this._z=l*h*_+d*m*f,this._w=l*h*f-d*m*_;break;case"YXZ":this._x=d*h*f+l*m*_,this._y=l*m*f-d*h*_,this._z=l*h*_-d*m*f,this._w=l*h*f+d*m*_;break;case"ZXY":this._x=d*h*f-l*m*_,this._y=l*m*f+d*h*_,this._z=l*h*_+d*m*f,this._w=l*h*f-d*m*_;break;case"ZYX":this._x=d*h*f-l*m*_,this._y=l*m*f+d*h*_,this._z=l*h*_-d*m*f,this._w=l*h*f+d*m*_;break;case"YZX":this._x=d*h*f+l*m*_,this._y=l*m*f+d*h*_,this._z=l*h*_-d*m*f,this._w=l*h*f-d*m*_;break;case"XZY":this._x=d*h*f-l*m*_,this._y=l*m*f-d*h*_,this._z=l*h*_+d*m*f,this._w=l*h*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ga.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ga.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=i+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hs.copy(this).projectOnVector(e),this.sub(Hs)}reflect(e){return this.sub(Hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hs=new N,Ga=new Vi;class Wi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(r,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ki.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ki.copy(n.boundingBox)),Ki.applyMatrix4(e.matrixWorld),this.union(Ki)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),ji.subVectors(this.max,Li),Qn.subVectors(e.a,Li),ei.subVectors(e.b,Li),ti.subVectors(e.c,Li),xn.subVectors(ei,Qn),Mn.subVectors(ti,ei),Fn.subVectors(Qn,ti);let t=[0,-xn.z,xn.y,0,-Mn.z,Mn.y,0,-Fn.z,Fn.y,xn.z,0,-xn.x,Mn.z,0,-Mn.x,Fn.z,0,-Fn.x,-xn.y,xn.x,0,-Mn.y,Mn.x,0,-Fn.y,Fn.x,0];return!Vs(t,Qn,ei,ti,ji)||(t=[1,0,0,0,1,0,0,0,1],!Vs(t,Qn,ei,ti,ji))?!1:(Zi.crossVectors(xn,Mn),t=[Zi.x,Zi.y,Zi.z],Vs(t,Qn,ei,ti,ji))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const rn=[new N,new N,new N,new N,new N,new N,new N,new N],$t=new N,Ki=new Wi,Qn=new N,ei=new N,ti=new N,xn=new N,Mn=new N,Fn=new N,Li=new N,ji=new N,Zi=new N,On=new N;function Vs(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){On.fromArray(s,r);const o=i.x*Math.abs(On.x)+i.y*Math.abs(On.y)+i.z*Math.abs(On.z),c=e.dot(On),l=t.dot(On),h=n.dot(On);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Vc=new Wi,Di=new N,Ws=new N;class Ps{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vc.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Di.subVectors(e,this.center);const t=Di.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Di,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Di.copy(e.center).add(Ws)),this.expandByPoint(Di.copy(e.center).sub(Ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const an=new N,Xs=new N,Ji=new N,Sn=new N,qs=new N,Qi=new N,$s=new N;class pa{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=an.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,t),an.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xs.copy(e).add(t).multiplyScalar(.5),Ji.copy(t).sub(e).normalize(),Sn.copy(this.origin).sub(Xs);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ji),o=Sn.dot(this.direction),c=-Sn.dot(Ji),l=Sn.lengthSq(),h=Math.abs(1-a*a);let f,d,m,_;if(h>0)if(f=a*c-o,d=a*o-c,_=r*h,f>=0)if(d>=-_)if(d<=_){const g=1/h;f*=g,d*=g,m=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=_?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Xs).addScaledVector(Ji,d),m}intersectSphere(e,t){an.subVectors(e.center,this.origin);const n=an.dot(this.direction),i=an.dot(an)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,t,n,i,r){qs.subVectors(t,e),Qi.subVectors(n,e),$s.crossVectors(qs,Qi);let a=this.direction.dot($s),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Sn.subVectors(this.origin,e);const c=o*this.direction.dot(Qi.crossVectors(Sn,Qi));if(c<0)return null;const l=o*this.direction.dot(qs.cross(Sn));if(l<0||c+l>a)return null;const h=-o*Sn.dot($s);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,i,r,a,o,c,l,h,f,d,m,_,g,p){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,f,d,m,_,g,p)}set(e,t,n,i,r,a,o,c,l,h,f,d,m,_,g,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=_,u[11]=g,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ni.setFromMatrixColumn(e,0).length(),r=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*h,m=a*f,_=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+_*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=_+m*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,m=c*f,_=l*h,g=l*f;t[0]=d+g*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,m=c*f,_=l*h,g=l*f;t[0]=d-g*o,t[4]=-a*f,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,m=a*f,_=o*h,g=o*f;t[0]=c*h,t[4]=_*l-m,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,m=a*l,_=o*c,g=o*l;t[0]=c*h,t[4]=g-d*f,t[8]=_*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*f+_,t[10]=d-g*f}else if(e.order==="XZY"){const d=a*c,m=a*l,_=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+g,t[5]=a*h,t[9]=m*f-_,t[2]=_*f-m,t[6]=o*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wc,e,Xc)}lookAt(e,t,n){const i=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),yn.crossVectors(n,Nt),yn.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),yn.crossVectors(n,Nt)),yn.normalize(),es.crossVectors(Nt,yn),i[0]=yn.x,i[4]=es.x,i[8]=Nt.x,i[1]=yn.y,i[5]=es.y,i[9]=Nt.y,i[2]=yn.z,i[6]=es.z,i[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],_=n[2],g=n[6],p=n[10],u=n[14],w=n[3],T=n[7],M=n[11],C=n[15],b=i[0],E=i[4],R=i[8],y=i[12],x=i[1],P=i[5],k=i[9],G=i[13],Y=i[2],q=i[6],$=i[10],ee=i[14],X=i[3],oe=i[7],fe=i[11],Se=i[15];return r[0]=a*b+o*x+c*Y+l*X,r[4]=a*E+o*P+c*q+l*oe,r[8]=a*R+o*k+c*$+l*fe,r[12]=a*y+o*G+c*ee+l*Se,r[1]=h*b+f*x+d*Y+m*X,r[5]=h*E+f*P+d*q+m*oe,r[9]=h*R+f*k+d*$+m*fe,r[13]=h*y+f*G+d*ee+m*Se,r[2]=_*b+g*x+p*Y+u*X,r[6]=_*E+g*P+p*q+u*oe,r[10]=_*R+g*k+p*$+u*fe,r[14]=_*y+g*G+p*ee+u*Se,r[3]=w*b+T*x+M*Y+C*X,r[7]=w*E+T*P+M*q+C*oe,r[11]=w*R+T*k+M*$+C*fe,r[15]=w*y+T*G+M*ee+C*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],m=e[14],_=e[3],g=e[7],p=e[11],u=e[15];return _*(+r*c*f-i*l*f-r*o*d+n*l*d+i*o*m-n*c*m)+g*(+t*c*m-t*l*d+r*a*d-i*a*m+i*l*h-r*c*h)+p*(+t*l*f-t*o*m-r*a*f+n*a*m+r*o*h-n*l*h)+u*(-i*o*h-t*c*f+t*o*d+i*a*f-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],m=e[11],_=e[12],g=e[13],p=e[14],u=e[15],w=f*p*l-g*d*l+g*c*m-o*p*m-f*c*u+o*d*u,T=_*d*l-h*p*l-_*c*m+a*p*m+h*c*u-a*d*u,M=h*g*l-_*f*l+_*o*m-a*g*m-h*o*u+a*f*u,C=_*f*c-h*g*c-_*o*d+a*g*d+h*o*p-a*f*p,b=t*w+n*T+i*M+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=w*E,e[1]=(g*d*r-f*p*r-g*i*m+n*p*m+f*i*u-n*d*u)*E,e[2]=(o*p*r-g*c*r+g*i*l-n*p*l-o*i*u+n*c*u)*E,e[3]=(f*c*r-o*d*r-f*i*l+n*d*l+o*i*m-n*c*m)*E,e[4]=T*E,e[5]=(h*p*r-_*d*r+_*i*m-t*p*m-h*i*u+t*d*u)*E,e[6]=(_*c*r-a*p*r-_*i*l+t*p*l+a*i*u-t*c*u)*E,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*m+t*c*m)*E,e[8]=M*E,e[9]=(_*f*r-h*g*r-_*n*m+t*g*m+h*n*u-t*f*u)*E,e[10]=(a*g*r-_*o*r+_*n*l-t*g*l-a*n*u+t*o*u)*E,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*m-t*o*m)*E,e[12]=C*E,e[13]=(h*g*i-_*f*i+_*n*d-t*g*d-h*n*p+t*f*p)*E,e[14]=(_*o*i-a*g*i-_*n*c+t*g*c+a*n*p-t*o*p)*E,e[15]=(a*f*i-h*o*i+h*n*c-t*f*c-a*n*d+t*o*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,m=r*h,_=r*f,g=a*h,p=a*f,u=o*f,w=c*l,T=c*h,M=c*f,C=n.x,b=n.y,E=n.z;return i[0]=(1-(g+u))*C,i[1]=(m+M)*C,i[2]=(_-T)*C,i[3]=0,i[4]=(m-M)*b,i[5]=(1-(d+u))*b,i[6]=(p+w)*b,i[7]=0,i[8]=(_+T)*E,i[9]=(p-w)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ni.set(i[0],i[1],i[2]).length();const a=ni.set(i[4],i[5],i[6]).length(),o=ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yt.copy(this);const l=1/r,h=1/a,f=1/o;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=h,Yt.elements[5]*=h,Yt.elements[6]*=h,Yt.elements[8]*=f,Yt.elements[9]*=f,Yt.elements[10]*=f,t.setFromRotationMatrix(Yt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=mn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,_;if(o===mn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ts)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=mn){const c=this.elements,l=1/(t-e),h=1/(n-i),f=1/(a-r),d=(t+e)*l,m=(n+i)*h;let _,g;if(o===mn)_=(a+r)*f,g=-2*f;else if(o===Ts)_=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ni=new N,Yt=new ot,Wc=new N(0,0,0),Xc=new N(1,1,1),yn=new N,es=new N,Nt=new N,Ha=new ot,Va=new Vi;class nn{constructor(e=0,t=0,n=0,i=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Va.setFromEuler(this),this.setFromQuaternion(Va,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qc=0;const Wa=new N,ii=new Vi,on=new ot,ts=new N,Ii=new N,$c=new N,Yc=new Vi,Xa=new N(1,0,0),qa=new N(0,1,0),$a=new N(0,0,1),Ya={type:"added"},Kc={type:"removed"},si={type:"childadded",child:null},Ys={type:"childremoved",child:null};class xt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new N,t=new nn,n=new Vi,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new De}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(Xa,e)}rotateY(e){return this.rotateOnAxis(qa,e)}rotateZ(e){return this.rotateOnAxis($a,e)}translateOnAxis(e,t){return Wa.copy(e).applyQuaternion(this.quaternion),this.position.add(Wa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xa,e)}translateY(e){return this.translateOnAxis(qa,e)}translateZ(e){return this.translateOnAxis($a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ts.copy(e):ts.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Ii,ts,this.up):on.lookAt(ts,Ii,this.up),this.quaternion.setFromRotationMatrix(on),i&&(on.extractRotation(i.matrixWorld),ii.setFromRotationMatrix(on),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ya),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kc),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ya),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,e,$c),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,Yc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new N(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kt=new N,ln=new N,Ks=new N,cn=new N,ri=new N,ai=new N,Ka=new N,js=new N,Zs=new N,Js=new N,Qs=new tt,er=new tt,tr=new tt;class jt{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kt.subVectors(e,t),i.cross(Kt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kt.subVectors(i,t),ln.subVectors(n,t),Ks.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(ln),c=Kt.dot(Ks),l=ln.dot(ln),h=ln.dot(Ks),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cn.x),c.addScaledVector(a,cn.y),c.addScaledVector(o,cn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Qs.setScalar(0),er.setScalar(0),tr.setScalar(0),Qs.fromBufferAttribute(e,t),er.fromBufferAttribute(e,n),tr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Qs,r.x),a.addScaledVector(er,r.y),a.addScaledVector(tr,r.z),a}static isFrontFacing(e,t,n,i){return Kt.subVectors(n,t),ln.subVectors(e,t),Kt.cross(ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Kt.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return jt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ri.subVectors(i,n),ai.subVectors(r,n),js.subVectors(e,n);const c=ri.dot(js),l=ai.dot(js);if(c<=0&&l<=0)return t.copy(n);Zs.subVectors(e,i);const h=ri.dot(Zs),f=ai.dot(Zs);if(h>=0&&f<=h)return t.copy(i);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ri,a);Js.subVectors(e,r);const m=ri.dot(Js),_=ai.dot(Js);if(_>=0&&m<=_)return t.copy(r);const g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(ai,o);const p=h*_-m*f;if(p<=0&&f-h>=0&&m-_>=0)return Ka.subVectors(r,i),o=(f-h)/(f-h+(m-_)),t.copy(i).addScaledVector(Ka,o);const u=1/(p+g+d);return a=g*u,o=d*u,t.copy(n).addScaledVector(ri,a).addScaledVector(ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const al={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},ns={h:0,s:0,l:0};function nr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Dc(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nr(a,r,e+1/3),this.g=nr(a,r,e),this.b=nr(a,r,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=al[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Ye.fromWorkingColorSpace(Et.copy(this),e),Math.round(ke(Et.r*255,0,255))*65536+Math.round(ke(Et.g*255,0,255))*256+Math.round(ke(Et.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Et.copy(this),t);const n=Et.r,i=Et.g,r=Et.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Ht){Ye.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,n=Et.g,i=Et.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(ns);const n=ks(En.h,ns.h,t),i=ks(En.s,ns.s,t),r=ks(En.l,ns.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new Fe;Fe.NAMES=al;let jc=0;class Ai extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=pi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vr,this.blendDst=xr,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vr&&(n.blendSrc=this.blendSrc),this.blendDst!==xr&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class it extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new N,is=new ze;class tn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXY(t,is.x,is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fa&&(e.usage=this.usage),e}}class ol extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ll extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zc=0;const Gt=new ot,ir=new xt,oi=new N,Ft=new Wi,Ui=new Wi,vt=new N;class It extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(il(e)?ll:ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return ir.lookAt(e),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ft.min,Ui.min),Ft.expandByPoint(vt),vt.addVectors(Ft.max,Ui.max),Ft.expandByPoint(vt)):(Ft.expandByPoint(Ui.min),Ft.expandByPoint(Ui.max))}Ft.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vt.fromBufferAttribute(o,l),c&&(oi.fromBufferAttribute(e,l),vt.add(oi)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new N,c[R]=new N;const l=new N,h=new N,f=new N,d=new ze,m=new ze,_=new ze,g=new N,p=new N;function u(R,y,x){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,x),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),_.fromBufferAttribute(r,x),h.sub(l),f.sub(l),m.sub(d),_.sub(d);const P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(P),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(P),o[R].add(g),o[y].add(g),o[x].add(g),c[R].add(p),c[y].add(p),c[x].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,y=w.length;R<y;++R){const x=w[R],P=x.start,k=x.count;for(let G=P,Y=P+k;G<Y;G+=3)u(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const T=new N,M=new N,C=new N,b=new N;function E(R){C.fromBufferAttribute(i,R),b.copy(C);const y=o[R];T.copy(y),T.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(b,y);const P=M.dot(c[R])<0?-1:1;a.setXYZW(R,T.x,T.y,T.z,P)}for(let R=0,y=w.length;R<y;++R){const x=w[R],P=x.start,k=x.count;for(let G=P,Y=P+k;G<Y;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h);let m=0,_=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*h;for(let u=0;u<h;u++)d[_++]=l[m++]}return new tn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ja=new ot,Bn=new pa,ss=new Ps,Za=new N,rs=new N,as=new N,os=new N,sr=new N,ls=new N,Ja=new N,cs=new N;class Ne extends xt{constructor(e=new It,t=new it){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){ls.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(sr.fromBufferAttribute(f,e),a?ls.addScaledVector(sr,h):ls.addScaledVector(sr.sub(t),h))}t.add(ls)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(r),Bn.copy(e.ray).recast(e.near),!(ss.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(ss,Za)===null||Bn.origin.distanceToSquared(Za)>(e.far-e.near)**2))&&(ja.copy(r).invert(),Bn.copy(e.ray).applyMatrix4(ja),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const p=d[_],u=a[p.materialIndex],w=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=w,C=T;M<C;M+=3){const b=o.getX(M),E=o.getX(M+1),R=o.getX(M+2);i=hs(this,u,e,n,l,h,f,b,E,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,u=g;p<u;p+=3){const w=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);i=hs(this,a,e,n,l,h,f,w,T,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const p=d[_],u=a[p.materialIndex],w=Math.max(p.start,m.start),T=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=w,C=T;M<C;M+=3){const b=M,E=M+1,R=M+2;i=hs(this,u,e,n,l,h,f,b,E,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,u=g;p<u;p+=3){const w=p,T=p+1,M=p+2;i=hs(this,a,e,n,l,h,f,w,T,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Jc(s,e,t,n,i,r,a,o){let c;if(e.side===Dt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ln,o),c===null)return null;cs.copy(o),cs.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(cs);return l<t.near||l>t.far?null:{distance:l,point:cs.clone(),object:s}}function hs(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,rs),s.getVertexPosition(c,as),s.getVertexPosition(l,os);const h=Jc(s,e,t,n,rs,as,os,Ja);if(h){const f=new N;jt.getBarycoord(Ja,rs,as,os,f),i&&(h.uv=jt.getInterpolatedAttribute(i,o,c,l,f,new ze)),r&&(h.uv1=jt.getInterpolatedAttribute(r,o,c,l,f,new ze)),a&&(h.normal=jt.getInterpolatedAttribute(a,o,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new N,materialIndex:0};jt.getNormal(rs,as,os,d.normal),h.face=d,h.barycoord=f}return h}class Jt extends It{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let d=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function _(g,p,u,w,T,M,C,b,E,R,y){const x=M/E,P=C/R,k=M/2,G=C/2,Y=b/2,q=E+1,$=R+1;let ee=0,X=0;const oe=new N;for(let fe=0;fe<$;fe++){const Se=fe*P-G;for(let Oe=0;Oe<q;Oe++){const nt=Oe*x-k;oe[g]=nt*w,oe[p]=Se*T,oe[u]=Y,l.push(oe.x,oe.y,oe.z),oe[g]=0,oe[p]=0,oe[u]=b>0?1:-1,h.push(oe.x,oe.y,oe.z),f.push(Oe/E),f.push(1-fe/R),ee+=1}}for(let fe=0;fe<R;fe++)for(let Se=0;Se<E;Se++){const Oe=d+Se+q*fe,nt=d+Se+q*(fe+1),j=d+(Se+1)+q*(fe+1),ie=d+(Se+1)+q*fe;c.push(Oe,nt,ie),c.push(nt,j,ie),X+=6}o.addGroup(m,X,y),m+=X,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ti(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wt(s){const e={};for(let t=0;t<s.length;t++){const n=Ti(s[t]);for(const i in n)e[i]=n[i]}return e}function Qc(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const eh={clone:Ti,merge:wt};var th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=th,this.fragmentShader=nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=Qc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class hl extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=mn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tn=new N,Qa=new ze,eo=new ze;class Vt extends hl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z)}getViewSize(e,t){return this.getViewBounds(e,Qa,eo),t.subVectors(eo,Qa)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const li=-90,ci=1;class ih extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Vt(li,ci,e,t);i.layers=this.layers,this.add(i);const r=new Vt(li,ci,e,t);r.layers=this.layers,this.add(r);const a=new Vt(li,ci,e,t);a.layers=this.layers,this.add(a);const o=new Vt(li,ci,e,t);o.layers=this.layers,this.add(o);const c=new Vt(li,ci,e,t);c.layers=this.layers,this.add(c);const l=new Vt(li,ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class dl extends Rt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:xi,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sh extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new dl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jt(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Cn});r.uniforms.tEquirect.value=t;const a=new Ne(i,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=en),new ih(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class ga{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const rr=new N,ah=new N,oh=new De;class bn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=rr.subVectors(n,t).cross(ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(rr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||oh.getNormalMatrix(e),i=this.coplanarPoint(rr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kn=new Ps,ds=new N;class _a{constructor(e=new bn,t=new bn,n=new bn,i=new bn,r=new bn,a=new bn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],f=i[6],d=i[7],m=i[8],_=i[9],g=i[10],p=i[11],u=i[12],w=i[13],T=i[14],M=i[15];if(n[0].setComponents(c-r,d-l,p-m,M-u).normalize(),n[1].setComponents(c+r,d+l,p+m,M+u).normalize(),n[2].setComponents(c+a,d+h,p+_,M+w).normalize(),n[3].setComponents(c-a,d-h,p-_,M-w).normalize(),n[4].setComponents(c-o,d-f,p-g,M-T).normalize(),t===mn)n[5].setComponents(c+o,d+f,p+g,M+T).normalize();else if(t===Ts)n[5].setComponents(o,f,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(e){return kn.center.set(0,0,0),kn.radius=.7071067811865476,kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ds.x=i.normal.x>0?e.max.x:e.min.x,ds.y=i.normal.y>0?e.max.y:e.min.y,ds.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ds)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ws extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const As=new N,Rs=new N,to=new ot,Ni=new pa,us=new Ps,ar=new N,no=new N;class ul extends xt{constructor(e=new It,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)As.fromBufferAttribute(t,i-1),Rs.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=As.distanceTo(Rs);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),us.radius+=r,e.ray.intersectsSphere(us)===!1)return;to.copy(i).invert(),Ni.copy(e.ray).applyMatrix4(to);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let g=m,p=_-1;g<p;g+=l){const u=h.getX(g),w=h.getX(g+1),T=fs(this,e,Ni,c,u,w);T&&t.push(T)}if(this.isLineLoop){const g=h.getX(_-1),p=h.getX(m),u=fs(this,e,Ni,c,g,p);u&&t.push(u)}}else{const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let g=m,p=_-1;g<p;g+=l){const u=fs(this,e,Ni,c,g,g+1);u&&t.push(u)}if(this.isLineLoop){const g=fs(this,e,Ni,c,_-1,m);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fs(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(As.fromBufferAttribute(a,i),Rs.fromBufferAttribute(a,r),t.distanceSqToSegment(As,Rs,ar,no)>n)return;ar.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ar);if(!(c<e.near||c>e.far))return{distance:c,point:no.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const io=new N,so=new N;class fl extends ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)io.fromBufferAttribute(t,i),so.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+io.distanceTo(so);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Je extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class lh extends Rt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pl extends Rt{constructor(e,t,n,i,r,a,o,c,l,h=mi){if(h!==mi&&h!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mi&&(n=Yn),n===void 0&&h===yi&&(n=Si),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Wt,this.minFilter=c!==void 0?c:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bi extends It{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new N,h=new ze;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ls extends It{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],d=[],m=[];let _=0;const g=[],p=n/2;let u=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(m,2));function w(){const M=new N,C=new N;let b=0;const E=(t-e)/n;for(let R=0;R<=r;R++){const y=[],x=R/r,P=x*(t-e)+e;for(let k=0;k<=i;k++){const G=k/i,Y=G*c+o,q=Math.sin(Y),$=Math.cos(Y);C.x=P*q,C.y=-x*n+p,C.z=P*$,f.push(C.x,C.y,C.z),M.set(q,E,$).normalize(),d.push(M.x,M.y,M.z),m.push(G,1-x),y.push(_++)}g.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){const x=g[y][R],P=g[y+1][R],k=g[y+1][R+1],G=g[y][R+1];(e>0||y!==0)&&(h.push(x,P,G),b+=3),(t>0||y!==r-1)&&(h.push(P,k,G),b+=3)}l.addGroup(u,b,0),u+=b}function T(M){const C=_,b=new ze,E=new N;let R=0;const y=M===!0?e:t,x=M===!0?1:-1;for(let k=1;k<=i;k++)f.push(0,p*x,0),d.push(0,x,0),m.push(.5,.5),_++;const P=_;for(let k=0;k<=i;k++){const Y=k/i*c+o,q=Math.cos(Y),$=Math.sin(Y);E.x=y*$,E.y=p*x,E.z=y*q,f.push(E.x,E.y,E.z),d.push(0,x,0),b.x=q*.5+.5,b.y=$*.5*x+.5,m.push(b.x,b.y),_++}for(let k=0;k<i;k++){const G=C+k,Y=P+k;M===!0?h.push(Y,Y+1,G):h.push(Y+1,Y,G),R+=3}l.addGroup(u,R,M===!0?1:2),u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class va extends Ls{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new va(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class In extends It{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=e/o,d=t/c,m=[],_=[],g=[],p=[];for(let u=0;u<h;u++){const w=u*d-a;for(let T=0;T<l;T++){const M=T*f-r;_.push(M,-w,0),g.push(0,0,1),p.push(T/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let w=0;w<o;w++){const T=w+l*u,M=w+l*(u+1),C=w+1+l*(u+1),b=w+1+l*u;m.push(T,M,b),m.push(M,C,b)}this.setIndex(m),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lt extends It{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let f=e;const d=(t-e)/i,m=new N,_=new ze;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){const u=r+p/n*a;m.x=f*Math.cos(u),m.y=f*Math.sin(u),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,h.push(_.x,_.y)}f+=d}for(let g=0;g<i;g++){const p=g*(n+1);for(let u=0;u<n;u++){const w=u+p,T=w,M=w+n+1,C=w+n+2,b=w+1;o.push(T,M,b),o.push(M,C,b)}}this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ia extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ch extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hh extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xa extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dh extends xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const or=new ot,ro=new N,ao=new N;class ml{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ro.setFromMatrixPosition(e.matrixWorld),t.position.copy(ro),ao.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ao),t.updateMatrixWorld(),or.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(or),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(or)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oo=new ot,Fi=new N,lr=new N;class uh extends ml{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fi),lr.copy(n.position),lr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lr),n.updateMatrixWorld(),i.makeTranslation(-Fi.x,-Fi.y,-Fi.z),oo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo)}}class gl extends xa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ma extends hl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class fh extends ml{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lo extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ph extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const co=new ot;class mh{constructor(e,t,n=0,i=1/0){this.ray=new pa(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return co.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(co),this}intersectObject(e,t=!0,n=[]){return sa(e,this,n,t),n.sort(ho),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)sa(e[i],this,n,t);return n.sort(ho),n}}function ho(s,e){return s.distance-e.distance}function sa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)sa(r[a],e,t,!0)}}class gh extends fl{constructor(e=10,t=10,n=4473924,i=8947848){n=new Fe(n),i=new Fe(i);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let d=0,m=0,_=-o;d<=t;d++,_+=a){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const g=d===r?n:i;g.toArray(l,m),m+=3,g.toArray(l,m),m+=3,g.toArray(l,m),m+=3,g.toArray(l,m),m+=3}const h=new It;h.setAttribute("position",new ft(c,3)),h.setAttribute("color",new ft(l,3));const f=new ws({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function uo(s,e,t,n){const i=_h(n);switch(t){case Yo:return s*e;case jo:return s*e;case Zo:return s*e*2;case Jo:return s*e/i.components*i.byteLength;case da:return s*e/i.components*i.byteLength;case Qo:return s*e*2/i.components*i.byteLength;case ua:return s*e*2/i.components*i.byteLength;case Ko:return s*e*3/i.components*i.byteLength;case Zt:return s*e*4/i.components*i.byteLength;case fa:return s*e*4/i.components*i.byteLength;case _s:case vs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xs:case Ms:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lr:case Ir:return Math.max(s,16)*Math.max(e,8)/4;case Pr:case Dr:return Math.max(s,8)*Math.max(e,8)/2;case Ur:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Or:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Br:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kr:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wr:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xr:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case qr:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $r:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yr:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kr:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jr:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ss:case Zr:case Jr:return Math.ceil(s/4)*Math.ceil(e/4)*16;case el:case Qr:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ea:case ta:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _h(s){switch(s){case vn:case Xo:return{byteLength:1,components:1};case zi:case qo:case Gi:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case Yn:case la:case pn:return{byteLength:4,components:1};case $o:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _l(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function vh(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,o),f.length===0)s.bufferSubData(l,0,h);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){const _=f[d],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){const g=f[m];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var xh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mh=`#ifdef USE_ALPHAHASH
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
#endif`,Sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Th=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bh=`#ifdef USE_AOMAP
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
#endif`,wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ah=`#ifdef USE_BATCHING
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
#endif`,Rh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ph=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dh=`#ifdef USE_IRIDESCENCE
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
#endif`,Ih=`#ifdef USE_BUMPMAP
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hh=`#define PI 3.141592653589793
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
} // validated`,Vh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wh=`vec3 transformedNormal = objectNormal;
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
#endif`,Xh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kh="gl_FragColor = linearToOutputTexel( gl_FragColor );",jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zh=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qh=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hd=`uniform bool receiveShadow;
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
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gd=`PhysicalMaterial material;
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
#endif`,_d=`struct PhysicalMaterial {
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
}`,vd=`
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rd=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`#ifdef USE_MORPHTARGETS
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
#endif`,Nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iu=`float getShadowMask() {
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
}`,su=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,lu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,du=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uu=`#ifdef USE_TRANSMISSION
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
#endif`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xu=`uniform sampler2D t2D;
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
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`#include <common>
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
}`,bu=`#if DEPTH_PACKING == 3200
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
}`,wu=`#define DISTANCE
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
}`,Au=`#define DISTANCE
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
}`,Ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pu=`uniform float scale;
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
}`,Lu=`uniform vec3 diffuse;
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
}`,Du=`#include <common>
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Uu=`#define LAMBERT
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
}`,Nu=`#define LAMBERT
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
}`,Fu=`#define MATCAP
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
}`,Ou=`#define MATCAP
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
}`,Bu=`#define NORMAL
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
}`,ku=`#define NORMAL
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
}`,zu=`#define PHONG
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
}`,Gu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,Vu=`#define STANDARD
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
}`,Wu=`#define TOON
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
}`,Xu=`#define TOON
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
}`,qu=`uniform float size;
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
}`,$u=`uniform vec3 diffuse;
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
}`,Yu=`#include <common>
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
}`,Ku=`uniform vec3 color;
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
}`,ju=`uniform float rotation;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:xh,alphahash_pars_fragment:Mh,alphamap_fragment:Sh,alphamap_pars_fragment:yh,alphatest_fragment:Eh,alphatest_pars_fragment:Th,aomap_fragment:bh,aomap_pars_fragment:wh,batching_pars_vertex:Ah,batching_vertex:Rh,begin_vertex:Ch,beginnormal_vertex:Ph,bsdfs:Lh,iridescence_fragment:Dh,bumpmap_pars_fragment:Ih,clipping_planes_fragment:Uh,clipping_planes_pars_fragment:Nh,clipping_planes_pars_vertex:Fh,clipping_planes_vertex:Oh,color_fragment:Bh,color_pars_fragment:kh,color_pars_vertex:zh,color_vertex:Gh,common:Hh,cube_uv_reflection_fragment:Vh,defaultnormal_vertex:Wh,displacementmap_pars_vertex:Xh,displacementmap_vertex:qh,emissivemap_fragment:$h,emissivemap_pars_fragment:Yh,colorspace_fragment:Kh,colorspace_pars_fragment:jh,envmap_fragment:Zh,envmap_common_pars_fragment:Jh,envmap_pars_fragment:Qh,envmap_pars_vertex:ed,envmap_physical_pars_fragment:dd,envmap_vertex:td,fog_vertex:nd,fog_pars_vertex:id,fog_fragment:sd,fog_pars_fragment:rd,gradientmap_pars_fragment:ad,lightmap_pars_fragment:od,lights_lambert_fragment:ld,lights_lambert_pars_fragment:cd,lights_pars_begin:hd,lights_toon_fragment:ud,lights_toon_pars_fragment:fd,lights_phong_fragment:pd,lights_phong_pars_fragment:md,lights_physical_fragment:gd,lights_physical_pars_fragment:_d,lights_fragment_begin:vd,lights_fragment_maps:xd,lights_fragment_end:Md,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:yd,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Td,map_fragment:bd,map_pars_fragment:wd,map_particle_fragment:Ad,map_particle_pars_fragment:Rd,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Ld,morphcolor_vertex:Dd,morphnormal_vertex:Id,morphtarget_pars_vertex:Ud,morphtarget_vertex:Nd,normal_fragment_begin:Fd,normal_fragment_maps:Od,normal_pars_fragment:Bd,normal_pars_vertex:kd,normal_vertex:zd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:Xd,opaque_fragment:qd,packing:$d,premultiplied_alpha_fragment:Yd,project_vertex:Kd,dithering_fragment:jd,dithering_pars_fragment:Zd,roughnessmap_fragment:Jd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:eu,shadowmap_pars_vertex:tu,shadowmap_vertex:nu,shadowmask_pars_fragment:iu,skinbase_vertex:su,skinning_pars_vertex:ru,skinning_vertex:au,skinnormal_vertex:ou,specularmap_fragment:lu,specularmap_pars_fragment:cu,tonemapping_fragment:hu,tonemapping_pars_fragment:du,transmission_fragment:uu,transmission_pars_fragment:fu,uv_pars_fragment:pu,uv_pars_vertex:mu,uv_vertex:gu,worldpos_vertex:_u,background_vert:vu,background_frag:xu,backgroundCube_vert:Mu,backgroundCube_frag:Su,cube_vert:yu,cube_frag:Eu,depth_vert:Tu,depth_frag:bu,distanceRGBA_vert:wu,distanceRGBA_frag:Au,equirect_vert:Ru,equirect_frag:Cu,linedashed_vert:Pu,linedashed_frag:Lu,meshbasic_vert:Du,meshbasic_frag:Iu,meshlambert_vert:Uu,meshlambert_frag:Nu,meshmatcap_vert:Fu,meshmatcap_frag:Ou,meshnormal_vert:Bu,meshnormal_frag:ku,meshphong_vert:zu,meshphong_frag:Gu,meshphysical_vert:Hu,meshphysical_frag:Vu,meshtoon_vert:Wu,meshtoon_frag:Xu,points_vert:qu,points_frag:$u,shadow_vert:Yu,shadow_frag:Ku,sprite_vert:ju,sprite_frag:Zu},se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Qt={basic:{uniforms:wt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:wt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:wt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:wt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:wt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:wt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:wt([se.points,se.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:wt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:wt([se.common,se.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:wt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:wt([se.sprite,se.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:wt([se.common,se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:wt([se.lights,se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Qt.physical={uniforms:wt([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const ps={r:0,b:0,g:0},zn=new nn,Ju=new ot;function Qu(s,e,t,n,i,r,a){const o=new Fe(0);let c=r===!0?0:1,l,h,f=null,d=0,m=null;function _(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function g(T){let M=!1;const C=_(T);C===null?u(o,c):C&&C.isColor&&(u(C,1),M=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(T,M){const C=_(M);C&&(C.isCubeTexture||C.mapping===Cs)?(h===void 0&&(h=new Ne(new Jt(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ti(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zn.copy(M.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ju.makeRotationFromEuler(zn)),h.material.toneMapped=Ye.getTransfer(C.colorSpace)!==et,(f!==C||d!==C.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,f=C,d=C.version,m=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ne(new In(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ti(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(C.colorSpace)!==et,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||d!==C.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=C,d=C.version,m=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function u(T,M){T.getRGB(ps,cl(s)),n.buffers.color.setClear(ps.r,ps.g,ps.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),c=M,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,u(o,c)},render:g,addToRenderList:p,dispose:w}}function ef(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(x,P,k,G,Y){let q=!1;const $=f(G,k,P);r!==$&&(r=$,l(r.object)),q=m(x,G,k,Y),q&&_(x,G,k,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(x,P,k,G),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function f(x,P,k){const G=k.wireframe===!0;let Y=n[x.id];Y===void 0&&(Y={},n[x.id]=Y);let q=Y[P.id];q===void 0&&(q={},Y[P.id]=q);let $=q[G];return $===void 0&&($=d(c()),q[G]=$),$}function d(x){const P=[],k=[],G=[];for(let Y=0;Y<t;Y++)P[Y]=0,k[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:G,object:x,attributes:{},index:null}}function m(x,P,k,G){const Y=r.attributes,q=P.attributes;let $=0;const ee=k.getAttributes();for(const X in ee)if(ee[X].location>=0){const fe=Y[X];let Se=q[X];if(Se===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(Se=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(Se=x.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;$++}return r.attributesNum!==$||r.index!==G}function _(x,P,k,G){const Y={},q=P.attributes;let $=0;const ee=k.getAttributes();for(const X in ee)if(ee[X].location>=0){let fe=q[X];fe===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),Y[X]=Se,$++}r.attributes=Y,r.attributesNum=$,r.index=G}function g(){const x=r.newAttributes;for(let P=0,k=x.length;P<k;P++)x[P]=0}function p(x){u(x,0)}function u(x,P){const k=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;k[x]=1,G[x]===0&&(s.enableVertexAttribArray(x),G[x]=1),Y[x]!==P&&(s.vertexAttribDivisor(x,P),Y[x]=P)}function w(){const x=r.newAttributes,P=r.enabledAttributes;for(let k=0,G=P.length;k<G;k++)P[k]!==x[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function T(x,P,k,G,Y,q,$){$===!0?s.vertexAttribIPointer(x,P,k,Y,q):s.vertexAttribPointer(x,P,k,G,Y,q)}function M(x,P,k,G){g();const Y=G.attributes,q=k.getAttributes(),$=P.defaultAttributeValues;for(const ee in q){const X=q[ee];if(X.location>=0){let oe=Y[ee];if(oe===void 0&&(ee==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),ee==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),oe!==void 0){const fe=oe.normalized,Se=oe.itemSize,Oe=e.get(oe);if(Oe===void 0)continue;const nt=Oe.buffer,j=Oe.type,ie=Oe.bytesPerElement,ve=j===s.INT||j===s.UNSIGNED_INT||oe.gpuType===la;if(oe.isInterleavedBufferAttribute){const le=oe.data,we=le.stride,Ce=oe.offset;if(le.isInstancedInterleavedBuffer){for(let Be=0;Be<X.locationSize;Be++)u(X.location+Be,le.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<X.locationSize;Be++)p(X.location+Be);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let Be=0;Be<X.locationSize;Be++)T(X.location+Be,Se/X.locationSize,j,fe,we*ie,(Ce+Se/X.locationSize*Be)*ie,ve)}else{if(oe.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)u(X.location+le,oe.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<X.locationSize;le++)p(X.location+le);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let le=0;le<X.locationSize;le++)T(X.location+le,Se/X.locationSize,j,fe,Se*ie,Se/X.locationSize*le*ie,ve)}}else if($!==void 0){const fe=$[ee];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(X.location,fe);break;case 3:s.vertexAttrib3fv(X.location,fe);break;case 4:s.vertexAttrib4fv(X.location,fe);break;default:s.vertexAttrib1fv(X.location,fe)}}}}w()}function C(){R();for(const x in n){const P=n[x];for(const k in P){const G=P[k];for(const Y in G)h(G[Y].object),delete G[Y];delete P[k]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const k in P){const G=P[k];for(const Y in G)h(G[Y].object),delete G[Y];delete P[k]}delete n[x.id]}function E(x){for(const P in n){const k=n[P];if(k[x.id]===void 0)continue;const G=k[x.id];for(const Y in G)h(G[Y].object),delete G[Y];delete k[x.id]}}function R(){y(),a=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:w}}function tf(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];t.update(m,n,1)}function c(l,h,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function nf(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Zt&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==vn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==pn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:C,maxSamples:b}}function sf(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new bn,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){const _=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,u=s.get(f);if(!i||_===null||_.length===0||r&&!p)r?h(null):l();else{const w=r?0:n,T=w*4;let M=u.clippingState||null;c.value=M,M=h(_,d,T,m);for(let C=0;C!==T;++C)M[C]=t[C];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,_){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=c.value,_!==!0||p===null){const u=m+g*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let T=0,M=m;T!==g;++T,M+=4)a.copy(f[T]).applyMatrix4(w,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function rf(s){let e=new WeakMap;function t(a,o){return o===Ar?a.mapping=xi:o===Rr&&(a.mapping=Mi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ar||o===Rr)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new sh(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const fi=4,fo=[.125,.215,.35,.446,.526,.582],Xn=20,cr=new Ma,po=new Fe;let hr=null,dr=0,ur=0,fr=!1;const Vn=(1+Math.sqrt(5))/2,hi=1/Vn,mo=[new N(-Vn,hi,0),new N(Vn,hi,0),new N(-hi,0,Vn),new N(hi,0,Vn),new N(0,Vn,-hi),new N(0,Vn,hi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class go{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){hr=this._renderer.getRenderTarget(),dr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hr,dr,ur),this._renderer.xr.enabled=fr,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===Mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hr=this._renderer.getRenderTarget(),dr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Gi,format:Zt,colorSpace:Ei,depthBuffer:!1},i=_o(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_o(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=af(r)),this._blurMaterial=of(r,e,t)}return i}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,cr)}_sceneToCubeUV(e,t,n,i){const o=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(po),h.toneMapping=Pn,h.autoClear=!1;const m=new it({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),_=new Ne(new Jt,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(po),g=!0);for(let u=0;u<6;u++){const w=u%3;w===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):w===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));const T=this._cubeSize;ms(i,w*T,u>2?T:0,T,T),h.setRenderTarget(i),g&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===xi||e.mapping===Mi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;ms(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,cr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mo[(i-r-1)%mo.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ne(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xn-1),g=r/_,p=isFinite(r)?1+Math.floor(h*g):Xn;p>Xn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xn}`);const u=[];let w=0;for(let E=0;E<Xn;++E){const R=E/g,y=Math.exp(-R*R/2);u.push(y),E===0?w+=y:E<p&&(w+=2*y)}for(let E=0;E<u.length;E++)u[E]=u[E]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=_,d.mipInt.value=T-n;const M=this._sizeLods[i],C=3*M*(i>T-fi?i-T+fi:0),b=4*(this._cubeSize-M);ms(t,C,b,3*M,2*M),c.setRenderTarget(t),c.render(f,cr)}}function af(s){const e=[],t=[],n=[];let i=s;const r=s-fi+1+fo.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-fi?c=fo[a-s+fi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,g=3,p=2,u=1,w=new Float32Array(g*_*m),T=new Float32Array(p*_*m),M=new Float32Array(u*_*m);for(let b=0;b<m;b++){const E=b%3*2/3-1,R=b>2?0:-1,y=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];w.set(y,g*_*b),T.set(d,p*_*b);const x=[b,b,b,b,b,b];M.set(x,u*_*b)}const C=new It;C.setAttribute("position",new tn(w,g)),C.setAttribute("uv",new tn(T,p)),C.setAttribute("faceIndex",new tn(M,u)),e.push(C),i>fi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _o(s,e,t){const n=new Kn(s,e,t);return n.texture.mapping=Cs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function of(s,e,t){const n=new Float32Array(Xn),i=new N(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function vo(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function xo(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function lf(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ar||c===Rr,h=c===xi||c===Mi;if(l||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new go(s)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return l&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new go(s)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hf(s,e,t,n){const i={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete i[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)e.update(d[m],s.ARRAY_BUFFER)}function l(f){const d=[],m=f.index,_=f.attributes.position;let g=0;if(m!==null){const w=m.array;g=m.version;for(let T=0,M=w.length;T<M;T+=3){const C=w[T+0],b=w[T+1],E=w[T+2];d.push(C,b,b,E,E,C)}}else if(_!==void 0){const w=_.array;g=_.version;for(let T=0,M=w.length/3-1;T<M;T+=3){const C=T+0,b=T+1,E=T+2;d.push(C,b,b,E,E,C)}}else return;const p=new(il(d)?ll:ol)(d,1);p.version=g;const u=r.get(f);u&&e.remove(u),r.set(f,p)}function h(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function df(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,m){s.drawElements(n,m,r,d*a),t.update(m,n,1)}function l(d,m,_){_!==0&&(s.drawElementsInstanced(n,m,r,d*a,_),t.update(m,n,_))}function h(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let p=0;for(let u=0;u<_;u++)p+=m[u];t.update(p,n,1)}function f(d,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)l(d[u]/a,m[u],g[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,g,0,_);let u=0;for(let w=0;w<_;w++)u+=m[w]*g[w];t.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function uf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ff(s,e,t){const n=new WeakMap,i=new tt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let x=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var m=x;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),g===!0&&(M=2),p===!0&&(M=3);let C=o.attributes.position.count*M,b=1;C>e.maxTextureSize&&(b=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const E=new Float32Array(C*b*4*f),R=new rl(E,C,b,f);R.type=pn,R.needsUpdate=!0;const y=M*4;for(let P=0;P<f;P++){const k=u[P],G=w[P],Y=T[P],q=C*b*4*P;for(let $=0;$<k.count;$++){const ee=$*y;_===!0&&(i.fromBufferAttribute(k,$),E[q+ee+0]=i.x,E[q+ee+1]=i.y,E[q+ee+2]=i.z,E[q+ee+3]=0),g===!0&&(i.fromBufferAttribute(G,$),E[q+ee+4]=i.x,E[q+ee+5]=i.y,E[q+ee+6]=i.z,E[q+ee+7]=0),p===!0&&(i.fromBufferAttribute(Y,$),E[q+ee+8]=i.x,E[q+ee+9]=i.y,E[q+ee+10]=i.z,E[q+ee+11]=Y.itemSize===4?i.w:1)}}d={count:f,texture:R,size:new ze(C,b)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<l.length;p++)_+=l[p];const g=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function pf(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=e.get(c,h);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const vl=new Rt,Mo=new pl(1,1),xl=new rl,Ml=new Hc,Sl=new dl,So=[],yo=[],Eo=new Float32Array(16),To=new Float32Array(9),bo=new Float32Array(4);function Ri(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=So[i];if(r===void 0&&(r=new Float32Array(i),So[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function _t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ds(s,e){let t=yo[e];t===void 0&&(t=new Int32Array(e),yo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;s.uniform2fv(this.addr,e),_t(t,e)}}function _f(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;s.uniform3fv(this.addr,e),_t(t,e)}}function vf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;s.uniform4fv(this.addr,e),_t(t,e)}}function xf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;bo.set(n),s.uniformMatrix2fv(this.addr,!1,bo),_t(t,n)}}function Mf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;To.set(n),s.uniformMatrix3fv(this.addr,!1,To),_t(t,n)}}function Sf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Eo.set(n),s.uniformMatrix4fv(this.addr,!1,Eo),_t(t,n)}}function yf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;s.uniform2iv(this.addr,e),_t(t,e)}}function Tf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;s.uniform3iv(this.addr,e),_t(t,e)}}function bf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;s.uniform4iv(this.addr,e),_t(t,e)}}function wf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Af(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;s.uniform2uiv(this.addr,e),_t(t,e)}}function Rf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;s.uniform3uiv(this.addr,e),_t(t,e)}}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;s.uniform4uiv(this.addr,e),_t(t,e)}}function Pf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Mo.compareFunction=nl,r=Mo):r=vl,t.setTexture2D(e||r,i)}function Lf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ml,i)}function Df(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sl,i)}function If(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||xl,i)}function Uf(s){switch(s){case 5126:return mf;case 35664:return gf;case 35665:return _f;case 35666:return vf;case 35674:return xf;case 35675:return Mf;case 35676:return Sf;case 5124:case 35670:return yf;case 35667:case 35671:return Ef;case 35668:case 35672:return Tf;case 35669:case 35673:return bf;case 5125:return wf;case 36294:return Af;case 36295:return Rf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return Lf;case 35680:case 36300:case 36308:case 36293:return Df;case 36289:case 36303:case 36311:case 36292:return If}}function Nf(s,e){s.uniform1fv(this.addr,e)}function Ff(s,e){const t=Ri(e,this.size,2);s.uniform2fv(this.addr,t)}function Of(s,e){const t=Ri(e,this.size,3);s.uniform3fv(this.addr,t)}function Bf(s,e){const t=Ri(e,this.size,4);s.uniform4fv(this.addr,t)}function kf(s,e){const t=Ri(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function zf(s,e){const t=Ri(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Gf(s,e){const t=Ri(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hf(s,e){s.uniform1iv(this.addr,e)}function Vf(s,e){s.uniform2iv(this.addr,e)}function Wf(s,e){s.uniform3iv(this.addr,e)}function Xf(s,e){s.uniform4iv(this.addr,e)}function qf(s,e){s.uniform1uiv(this.addr,e)}function $f(s,e){s.uniform2uiv(this.addr,e)}function Yf(s,e){s.uniform3uiv(this.addr,e)}function Kf(s,e){s.uniform4uiv(this.addr,e)}function jf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||vl,r[a])}function Zf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ml,r[a])}function Jf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Sl,r[a])}function Qf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);gt(n,r)||(s.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||xl,r[a])}function ep(s){switch(s){case 5126:return Nf;case 35664:return Ff;case 35665:return Of;case 35666:return Bf;case 35674:return kf;case 35675:return zf;case 35676:return Gf;case 5124:case 35670:return Hf;case 35667:case 35671:return Vf;case 35668:case 35672:return Wf;case 35669:case 35673:return Xf;case 5125:return qf;case 36294:return $f;case 36295:return Yf;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Qf}}class tp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uf(t.type)}}class np{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ep(t.type)}}class ip{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const pr=/(\w+)(\])?(\[|\.)?/g;function wo(s,e){s.seq.push(e),s.map[e.id]=e}function sp(s,e,t){const n=s.name,i=n.length;for(pr.lastIndex=0;;){const r=pr.exec(n),a=pr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){wo(t,l===void 0?new tp(o,s,e):new np(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new ip(o),wo(t,f)),t=f}}}class ys{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);sp(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Ao(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const rp=37297;let ap=0;function op(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ro=new De;function lp(s){Ye._getMatrix(Ro,Ye.workingColorSpace,s);const e=`mat3( ${Ro.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Es:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Co(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+op(s.getShaderSource(e),a)}else return i}function cp(s,e){const t=lp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hp(s,e){let t;switch(e){case pc:t="Linear";break;case mc:t="Reinhard";break;case gc:t="Cineon";break;case Vo:t="ACESFilmic";break;case vc:t="AgX";break;case xc:t="Neutral";break;case _c:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gs=new N;function dp(){Ye.getLuminanceCoefficients(gs);const s=gs.x.toFixed(4),e=gs.y.toFixed(4),t=gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function up(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oi).join(`
`)}function fp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Oi(s){return s!==""}function Po(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ra(s){return s.replace(mp,_p)}const gp=new Map;function _p(s,e){let t=Ue[e];if(t===void 0){const n=gp.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ra(t)}const vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Do(s){return s.replace(vp,xp)}function xp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Io(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Go?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xi:case Mi:e="ENVMAP_TYPE_CUBE";break;case Cs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Mi:e="ENVMAP_MODE_REFRACTION";break}return e}function Ep(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ho:e="ENVMAP_BLENDING_MULTIPLY";break;case uc:e="ENVMAP_BLENDING_MIX";break;case fc:e="ENVMAP_BLENDING_ADD";break}return e}function Tp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bp(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Mp(t),l=Sp(t),h=yp(t),f=Ep(t),d=Tp(t),m=up(t),_=fp(r),g=i.createProgram();let p,u,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oi).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oi).join(`
`),u.length>0&&(u+=`
`)):(p=[Io(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),u=[Io(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Pn?hp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,cp("linearToOutputTexel",t.outputColorSpace),dp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),a=ra(a),a=Po(a,t),a=Lo(a,t),o=ra(o),o=Po(o,t),o=Lo(o,t),a=Do(a),o=Do(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===Oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const T=w+p+a,M=w+u+o,C=Ao(i,i.VERTEX_SHADER,T),b=Ao(i,i.FRAGMENT_SHADER,M);i.attachShader(g,C),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(P){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(g).trim(),G=i.getShaderInfoLog(C).trim(),Y=i.getShaderInfoLog(b).trim();let q=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,C,b);else{const ee=Co(i,C,"vertex"),X=Co(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ee+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||Y==="")&&($=!1);$&&(P.diagnostics={runnable:q,programLog:k,vertexShader:{log:G,prefix:p},fragmentShader:{log:Y,prefix:u}})}i.deleteShader(C),i.deleteShader(b),R=new ys(i,g),y=pp(i,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,rp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ap++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=b,this}let wp=0;class Ap{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rp(e),t.set(e,n)),n}}class Rp{constructor(e){this.id=wp++,this.code=e,this.usedTimes=0}}function Cp(s,e,t,n,i,r,a){const o=new ma,c=new Ap,l=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,x,P,k,G){const Y=k.fog,q=G.geometry,$=y.isMeshStandardMaterial?k.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),X=ee&&ee.mapping===Cs?ee.image.height:null,oe=_[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=fe!==void 0?fe.length:0;let Oe=0;q.morphAttributes.position!==void 0&&(Oe=1),q.morphAttributes.normal!==void 0&&(Oe=2),q.morphAttributes.color!==void 0&&(Oe=3);let nt,j,ie,ve;if(oe){const Qe=Qt[oe];nt=Qe.vertexShader,j=Qe.fragmentShader}else nt=y.vertexShader,j=y.fragmentShader,c.update(y),ie=c.getVertexShaderID(y),ve=c.getFragmentShaderID(y);const le=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Ce=G.isInstancedMesh===!0,Be=G.isBatchedMesh===!0,ct=!!y.map,We=!!y.matcap,ut=!!ee,L=!!y.aoMap,Bt=!!y.lightMap,Ge=!!y.bumpMap,He=!!y.normalMap,ye=!!y.displacementMap,at=!!y.emissiveMap,Me=!!y.metalnessMap,A=!!y.roughnessMap,v=y.anisotropy>0,B=y.clearcoat>0,Z=y.dispersion>0,Q=y.iridescence>0,K=y.sheen>0,xe=y.transmission>0,ce=v&&!!y.anisotropyMap,pe=B&&!!y.clearcoatMap,Xe=B&&!!y.clearcoatNormalMap,ne=B&&!!y.clearcoatRoughnessMap,me=Q&&!!y.iridescenceMap,be=Q&&!!y.iridescenceThicknessMap,Ae=K&&!!y.sheenColorMap,ge=K&&!!y.sheenRoughnessMap,Ve=!!y.specularMap,Ie=!!y.specularColorMap,st=!!y.specularIntensityMap,D=xe&&!!y.transmissionMap,re=xe&&!!y.thicknessMap,W=!!y.gradientMap,J=!!y.alphaMap,de=y.alphaTest>0,he=!!y.alphaHash,Le=!!y.extensions;let ht=Pn;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ht=s.toneMapping);const St={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:j,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Be,batchingColor:Be&&G._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&G.instanceColor!==null,instancingMorph:Ce&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ei,alphaToCoverage:!!y.alphaToCoverage,map:ct,matcap:We,envMap:ut,envMapMode:ut&&ee.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:Bt,bumpMap:Ge,normalMap:He,displacementMap:d&&ye,emissiveMap:at,normalMapObjectSpace:He&&y.normalMapType===Tc,normalMapTangentSpace:He&&y.normalMapType===tl,metalnessMap:Me,roughnessMap:A,anisotropy:v,anisotropyMap:ce,clearcoat:B,clearcoatMap:pe,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:Q,iridescenceMap:me,iridescenceThicknessMap:be,sheen:K,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:Ve,specularColorMap:Ie,specularIntensityMap:st,transmission:xe,transmissionMap:D,thicknessMap:re,gradientMap:W,opaque:y.transparent===!1&&y.blending===pi&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:he,combine:y.combine,mapUv:ct&&g(y.map.channel),aoMapUv:L&&g(y.aoMap.channel),lightMapUv:Bt&&g(y.lightMap.channel),bumpMapUv:Ge&&g(y.bumpMap.channel),normalMapUv:He&&g(y.normalMap.channel),displacementMapUv:ye&&g(y.displacementMap.channel),emissiveMapUv:at&&g(y.emissiveMap.channel),metalnessMapUv:Me&&g(y.metalnessMap.channel),roughnessMapUv:A&&g(y.roughnessMap.channel),anisotropyMapUv:ce&&g(y.anisotropyMap.channel),clearcoatMapUv:pe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(y.sheenRoughnessMap.channel),specularMapUv:Ve&&g(y.specularMap.channel),specularColorMapUv:Ie&&g(y.specularColorMap.channel),specularIntensityMapUv:st&&g(y.specularIntensityMap.channel),transmissionMapUv:D&&g(y.transmissionMap.channel),thicknessMapUv:re&&g(y.thicknessMap.channel),alphaMapUv:J&&g(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(He||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(ct||J),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:G.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Oe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:ct&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===et,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rt,flipSided:y.side===Dt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function u(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)x.push(P),x.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(w(x,y),T(x,y),x.push(s.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function w(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function T(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const x=_[y.type];let P;if(x){const k=Qt[x];P=eh.clone(k.uniforms)}else P=y.uniforms;return P}function C(y,x){let P;for(let k=0,G=h.length;k<G;k++){const Y=h[k];if(Y.cacheKey===x){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new bp(s,x,y,r),h.push(P)),P}function b(y){if(--y.usedTimes===0){const x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:M,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:R}}function Pp(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Lp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Uo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function No(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f,d,m,_,g,p){let u=s[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},s[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=g,u.group=p),e++,u}function o(f,d,m,_,g,p){const u=a(f,d,m,_,g,p);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):t.push(u)}function c(f,d,m,_,g,p){const u=a(f,d,m,_,g,p);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||Lp),n.length>1&&n.sort(d||Uo),i.length>1&&i.sort(d||Uo)}function h(){for(let f=e,d=s.length;f<d;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Dp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new No,s.set(n,[a])):i>=r.length?(a=new No,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ip(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Fe};break;case"SpotLight":t={position:new N,direction:new N,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Up(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Np=0;function Fp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Op(s){const e=new Ip,t=Up(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new ot,a=new ot;function o(l){let h=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,_=0,g=0,p=0,u=0,w=0,T=0,M=0,C=0,b=0,E=0;l.sort(Fp);for(let y=0,x=l.length;y<x;y++){const P=l[y],k=P.color,G=P.intensity,Y=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*G,f+=k.g*G,d+=k.b*G;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],G);E++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,X=t.get(P);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=$,m++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(k).multiplyScalar(G),$.distance=Y,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[g]=$;const ee=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,ee.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[g]=ee.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[g]=X,n.spotShadowMap[g]=q,M++}g++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(k).multiplyScalar(G),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=$,p++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const ee=P.shadow,X=t.get(P);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=P.shadow.matrix,T++}n.point[_]=$,_++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(G),$.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[u]=$,u++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==u||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==M||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,R.directionalLength=m,R.pointLength=_,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=u,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=M,R.numSpotMaps=C,R.numLightProbes=E,n.version=Np++)}function c(l,h){let f=0,d=0,m=0,_=0,g=0;const p=h.matrixWorldInverse;for(let u=0,w=l.length;u<w;u++){const T=l[u];if(T.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(T.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Fo(s){const e=new Op(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Bp(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Fo(s),e.set(i,[o])):r>=a.length?(o=new Fo(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zp=`uniform sampler2D shadow_pass;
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
}`;function Gp(s,e,t){let n=new _a;const i=new ze,r=new ze,a=new tt,o=new ch({depthPacking:Ec}),c=new hh,l={},h=t.maxTextureSize,f={[Ln]:Dt,[Dt]:Ln,[rt]:rt},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:kp,fragmentShader:zp}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new It;_.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ne(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let u=this.type;this.render=function(b,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const y=s.getRenderTarget(),x=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Cn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=u!==hn&&this.type===hn,Y=u===hn&&this.type!==hn;for(let q=0,$=b.length;q<$;q++){const ee=b[q],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const oe=X.getFrameExtents();if(i.multiply(oe),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,X.mapSize.y=r.y)),X.map===null||G===!0||Y===!0){const Se=this.type!==hn?{minFilter:Wt,magFilter:Wt}:{};X.map!==null&&X.map.dispose(),X.map=new Kn(i.x,i.y,Se),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const fe=X.getViewportCount();for(let Se=0;Se<fe;Se++){const Oe=X.getViewport(Se);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),k.viewport(a),X.updateMatrices(ee,Se),n=X.getFrustum(),M(E,R,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===hn&&w(X,R),X.needsUpdate=!1}u=this.type,p.needsUpdate=!1,s.setRenderTarget(y,x,P)};function w(b,E){const R=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Kn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,R,d,g,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,R,m,g,null)}function T(b,E,R,y){let x=null;const P=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)x=P;else if(x=R.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const k=x.uuid,G=E.uuid;let Y=l[k];Y===void 0&&(Y={},l[k]=Y);let q=Y[G];q===void 0&&(q=x.clone(),Y[G]=q,E.addEventListener("dispose",C)),x=q}if(x.visible=E.visible,x.wireframe=E.wireframe,y===hn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:f[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=s.properties.get(x);k.light=R}return x}function M(b,E,R,y,x){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===hn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const G=e.update(b),Y=b.material;if(Array.isArray(Y)){const q=G.groups;for(let $=0,ee=q.length;$<ee;$++){const X=q[$],oe=Y[X.materialIndex];if(oe&&oe.visible){const fe=T(b,oe,y,x);b.onBeforeShadow(s,b,E,R,G,fe,X),s.renderBufferDirect(R,null,G,fe,b,X),b.onAfterShadow(s,b,E,R,G,fe,X)}}}else if(Y.visible){const q=T(b,Y,y,x);b.onBeforeShadow(s,b,E,R,G,q,null),s.renderBufferDirect(R,null,G,q,b,null),b.onAfterShadow(s,b,E,R,G,q,null)}}const k=b.children;for(let G=0,Y=k.length;G<Y;G++)M(k[G],E,R,y,x)}function C(b){b.target.removeEventListener("dispose",C);for(const R in l){const y=l[R],x=b.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Hp={[Mr]:Sr,[yr]:br,[Er]:wr,[vi]:Tr,[Sr]:Mr,[br]:yr,[wr]:Er,[Tr]:vi};function Vp(s,e){function t(){let D=!1;const re=new tt;let W=null;const J=new tt(0,0,0,0);return{setMask:function(de){W!==de&&!D&&(s.colorMask(de,de,de,de),W=de)},setLocked:function(de){D=de},setClear:function(de,he,Le,ht,St){St===!0&&(de*=ht,he*=ht,Le*=ht),re.set(de,he,Le,ht),J.equals(re)===!1&&(s.clearColor(de,he,Le,ht),J.copy(re))},reset:function(){D=!1,W=null,J.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,W=null,J=null,de=null;return{setReversed:function(he){if(re!==he){const Le=e.get("EXT_clip_control");re?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const ht=de;de=null,this.setClear(ht)}re=he},getReversed:function(){return re},setTest:function(he){he?le(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(he){W!==he&&!D&&(s.depthMask(he),W=he)},setFunc:function(he){if(re&&(he=Hp[he]),J!==he){switch(he){case Mr:s.depthFunc(s.NEVER);break;case Sr:s.depthFunc(s.ALWAYS);break;case yr:s.depthFunc(s.LESS);break;case vi:s.depthFunc(s.LEQUAL);break;case Er:s.depthFunc(s.EQUAL);break;case Tr:s.depthFunc(s.GEQUAL);break;case br:s.depthFunc(s.GREATER);break;case wr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=he}},setLocked:function(he){D=he},setClear:function(he){de!==he&&(re&&(he=1-he),s.clearDepth(he),de=he)},reset:function(){D=!1,W=null,J=null,de=null,re=!1}}}function i(){let D=!1,re=null,W=null,J=null,de=null,he=null,Le=null,ht=null,St=null;return{setTest:function(Qe){D||(Qe?le(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!D&&(s.stencilMask(Qe),re=Qe)},setFunc:function(Qe,Xt,sn){(W!==Qe||J!==Xt||de!==sn)&&(s.stencilFunc(Qe,Xt,sn),W=Qe,J=Xt,de=sn)},setOp:function(Qe,Xt,sn){(he!==Qe||Le!==Xt||ht!==sn)&&(s.stencilOp(Qe,Xt,sn),he=Qe,Le=Xt,ht=sn)},setLocked:function(Qe){D=Qe},setClear:function(Qe){St!==Qe&&(s.clearStencil(Qe),St=Qe)},reset:function(){D=!1,re=null,W=null,J=null,de=null,he=null,Le=null,ht=null,St=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,m=[],_=null,g=!1,p=null,u=null,w=null,T=null,M=null,C=null,b=null,E=new Fe(0,0,0),R=0,y=!1,x=null,P=null,k=null,G=null,Y=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ee=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=ee>=2);let oe=null,fe={};const Se=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),nt=new tt().fromArray(Se),j=new tt().fromArray(Oe);function ie(D,re,W,J){const de=new Uint8Array(4),he=s.createTexture();s.bindTexture(D,he),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<W;Le++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(re+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return he}const ve={};ve[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(vi),Ge(!1),He(La),le(s.CULL_FACE),L(Cn);function le(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ce(D,re){return f[D]!==re?(s.bindFramebuffer(D,re),f[D]=re,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=re),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=re),!0):!1}function Be(D,re){let W=m,J=!1;if(D){W=d.get(re),W===void 0&&(W=[],d.set(re,W));const de=D.textures;if(W.length!==de.length||W[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Le=de.length;he<Le;he++)W[he]=s.COLOR_ATTACHMENT0+he;W.length=de.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function ct(D){return _!==D?(s.useProgram(D),_=D,!0):!1}const We={[Wn]:s.FUNC_ADD,[Kl]:s.FUNC_SUBTRACT,[jl]:s.FUNC_REVERSE_SUBTRACT};We[Zl]=s.MIN,We[Jl]=s.MAX;const ut={[Ql]:s.ZERO,[ec]:s.ONE,[tc]:s.SRC_COLOR,[vr]:s.SRC_ALPHA,[oc]:s.SRC_ALPHA_SATURATE,[rc]:s.DST_COLOR,[ic]:s.DST_ALPHA,[nc]:s.ONE_MINUS_SRC_COLOR,[xr]:s.ONE_MINUS_SRC_ALPHA,[ac]:s.ONE_MINUS_DST_COLOR,[sc]:s.ONE_MINUS_DST_ALPHA,[lc]:s.CONSTANT_COLOR,[cc]:s.ONE_MINUS_CONSTANT_COLOR,[hc]:s.CONSTANT_ALPHA,[dc]:s.ONE_MINUS_CONSTANT_ALPHA};function L(D,re,W,J,de,he,Le,ht,St,Qe){if(D===Cn){g===!0&&(we(s.BLEND),g=!1);return}if(g===!1&&(le(s.BLEND),g=!0),D!==Yl){if(D!==p||Qe!==y){if((u!==Wn||M!==Wn)&&(s.blendEquation(s.FUNC_ADD),u=Wn,M=Wn),Qe)switch(D){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Da:s.blendFunc(s.ONE,s.ONE);break;case Ia:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ua:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Da:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ia:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ua:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,T=null,C=null,b=null,E.set(0,0,0),R=0,p=D,y=Qe}return}de=de||re,he=he||W,Le=Le||J,(re!==u||de!==M)&&(s.blendEquationSeparate(We[re],We[de]),u=re,M=de),(W!==w||J!==T||he!==C||Le!==b)&&(s.blendFuncSeparate(ut[W],ut[J],ut[he],ut[Le]),w=W,T=J,C=he,b=Le),(ht.equals(E)===!1||St!==R)&&(s.blendColor(ht.r,ht.g,ht.b,St),E.copy(ht),R=St),p=D,y=!1}function Bt(D,re){D.side===rt?we(s.CULL_FACE):le(s.CULL_FACE);let W=D.side===Dt;re&&(W=!W),Ge(W),D.blending===pi&&D.transparent===!1?L(Cn):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),at(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(D){x!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),x=D)}function He(D){D!==ql?(le(s.CULL_FACE),D!==P&&(D===La?s.cullFace(s.BACK):D===$l?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),P=D}function ye(D){D!==k&&($&&s.lineWidth(D),k=D)}function at(D,re,W){D?(le(s.POLYGON_OFFSET_FILL),(G!==re||Y!==W)&&(s.polygonOffset(re,W),G=re,Y=W)):we(s.POLYGON_OFFSET_FILL)}function Me(D){D?le(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+q-1),oe!==D&&(s.activeTexture(D),oe=D)}function v(D,re,W){W===void 0&&(oe===null?W=s.TEXTURE0+q-1:W=oe);let J=fe[W];J===void 0&&(J={type:void 0,texture:void 0},fe[W]=J),(J.type!==D||J.texture!==re)&&(oe!==W&&(s.activeTexture(W),oe=W),s.bindTexture(D,re||ve[D]),J.type=D,J.texture=re)}function B(){const D=fe[oe];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(D){nt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),nt.copy(D))}function ge(D){j.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function Ve(D,re){let W=l.get(re);W===void 0&&(W=new WeakMap,l.set(re,W));let J=W.get(D);J===void 0&&(J=s.getUniformBlockIndex(re,D.name),W.set(D,J))}function Ie(D,re){const J=l.get(re).get(D);c.get(re)!==J&&(s.uniformBlockBinding(re,J,D.__bindingPointIndex),c.set(re,J))}function st(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,fe={},f={},d=new WeakMap,m=[],_=null,g=!1,p=null,u=null,w=null,T=null,M=null,C=null,b=null,E=new Fe(0,0,0),R=0,y=!1,x=null,P=null,k=null,G=null,Y=null,nt.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:we,bindFramebuffer:Ce,drawBuffers:Be,useProgram:ct,setBlending:L,setMaterial:Bt,setFlipSided:Ge,setCullFace:He,setLineWidth:ye,setPolygonOffset:at,setScissorTest:Me,activeTexture:A,bindTexture:v,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:me,texImage3D:be,updateUBOMapping:Ve,uniformBlockBinding:Ie,texStorage2D:Xe,texStorage3D:ne,texSubImage2D:K,texSubImage3D:xe,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Ae,viewport:ge,reset:st}}function Wp(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return m?new OffscreenCanvas(A,v):bs("canvas")}function g(A,v,B){let Z=1;const Q=Me(A);if((Q.width>B||Q.height>B)&&(Z=B/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(Z*Q.width),xe=Math.floor(Z*Q.height);f===void 0&&(f=_(K,xe));const ce=v?_(K,xe):f;return ce.width=K,ce.height=xe,ce.getContext("2d").drawImage(A,0,0,K,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+xe+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function p(A){return A.generateMipmaps}function u(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,v,B,Z,Q=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=v;if(v===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8)),v===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),v===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8)),v===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),v===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),v===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),v===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),v===s.RGBA){const xe=Q?Es:Ye.getTransfer(Z);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=xe===et?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(A,v){let B;return A?v===null||v===Yn||v===Si?B=s.DEPTH24_STENCIL8:v===pn?B=s.DEPTH32F_STENCIL8:v===zi&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Yn||v===Si?B=s.DEPTH_COMPONENT24:v===pn?B=s.DEPTH_COMPONENT32F:v===zi&&(B=s.DEPTH_COMPONENT16),B}function C(A,v){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wt&&A.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function b(A){const v=A.target;v.removeEventListener("dispose",b),R(v),v.isVideoTexture&&h.delete(v)}function E(A){const v=A.target;v.removeEventListener("dispose",E),x(v)}function R(A){const v=n.get(A);if(v.__webglInit===void 0)return;const B=A.source,Z=d.get(B);if(Z){const Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(A),Object.keys(Z).length===0&&d.delete(B)}n.remove(A)}function y(A){const v=n.get(A);s.deleteTexture(v.__webglTexture);const B=A.source,Z=d.get(B);delete Z[v.__cacheKey],a.memory.textures--}function x(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)s.deleteFramebuffer(v.__webglFramebuffer[Z]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=A.textures;for(let Z=0,Q=B.length;Z<Q;Z++){const K=n.get(B[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(A)}let P=0;function k(){P=0}function G(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function Y(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function q(A,v){const B=n.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,A,v);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+v)}function $(A,v){const B=n.get(A);if(A.version>0&&B.__version!==A.version){j(B,A,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+v)}function ee(A,v){const B=n.get(A);if(A.version>0&&B.__version!==A.version){j(B,A,v);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+v)}function X(A,v){const B=n.get(A);if(A.version>0&&B.__version!==A.version){ie(B,A,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+v)}const oe={[ki]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Cr]:s.MIRRORED_REPEAT},fe={[Wt]:s.NEAREST,[Mc]:s.NEAREST_MIPMAP_NEAREST,[Yi]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Os]:s.LINEAR_MIPMAP_NEAREST,[$n]:s.LINEAR_MIPMAP_LINEAR},Se={[bc]:s.NEVER,[Lc]:s.ALWAYS,[wc]:s.LESS,[nl]:s.LEQUAL,[Ac]:s.EQUAL,[Pc]:s.GEQUAL,[Rc]:s.GREATER,[Cc]:s.NOTEQUAL};function Oe(A,v){if(v.type===pn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===en||v.magFilter===Os||v.magFilter===Yi||v.magFilter===$n||v.minFilter===en||v.minFilter===Os||v.minFilter===Yi||v.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,oe[v.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,oe[v.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,oe[v.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,fe[v.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Wt||v.minFilter!==Yi&&v.minFilter!==$n||v.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(A,v){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",b));const Z=v.source;let Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));const K=Y(v);if(K!==A.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[K].usedTimes++;const xe=Q[A.__cacheKey];xe!==void 0&&(Q[A.__cacheKey].usedTimes--,xe.usedTimes===0&&y(v)),A.__cacheKey=K,A.__webglTexture=Q[K].texture}return B}function j(A,v,B){let Z=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=s.TEXTURE_3D);const Q=nt(A,v),K=v.source;t.bindTexture(Z,A.__webglTexture,s.TEXTURE0+B);const xe=n.get(K);if(K.version!==xe.__version||Q===!0){t.activeTexture(s.TEXTURE0+B);const ce=Ye.getPrimaries(Ye.workingColorSpace),pe=v.colorSpace===wn?null:Ye.getPrimaries(v.colorSpace),Xe=v.colorSpace===wn||ce===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ne=g(v.image,!1,i.maxTextureSize);ne=at(v,ne);const me=r.convert(v.format,v.colorSpace),be=r.convert(v.type);let Ae=T(v.internalFormat,me,be,v.colorSpace,v.isVideoTexture);Oe(Z,v);let ge;const Ve=v.mipmaps,Ie=v.isVideoTexture!==!0,st=xe.__version===void 0||Q===!0,D=K.dataReady,re=C(v,ne);if(v.isDepthTexture)Ae=M(v.format===yi,v.type),st&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ne.width,ne.height,0,me,be,null));else if(v.isDataTexture)if(Ve.length>0){Ie&&st&&t.texStorage2D(s.TEXTURE_2D,re,Ae,Ve[0].width,Ve[0].height);for(let W=0,J=Ve.length;W<J;W++)ge=Ve[W],Ie?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ge.width,ge.height,me,be,ge.data):t.texImage2D(s.TEXTURE_2D,W,Ae,ge.width,ge.height,0,me,be,ge.data);v.generateMipmaps=!1}else Ie?(st&&t.texStorage2D(s.TEXTURE_2D,re,Ae,ne.width,ne.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,me,be,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Ae,ne.width,ne.height,0,me,be,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ie&&st&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,Ae,Ve[0].width,Ve[0].height,ne.depth);for(let W=0,J=Ve.length;W<J;W++)if(ge=Ve[W],v.format!==Zt)if(me!==null)if(Ie){if(D)if(v.layerUpdates.size>0){const de=uo(ge.width,ge.height,v.format,v.type);for(const he of v.layerUpdates){const Le=ge.data.subarray(he*de/ge.data.BYTES_PER_ELEMENT,(he+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,he,ge.width,ge.height,1,me,Le)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Ae,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ge.width,ge.height,ne.depth,me,be,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,Ae,ge.width,ge.height,ne.depth,0,me,be,ge.data)}else{Ie&&st&&t.texStorage2D(s.TEXTURE_2D,re,Ae,Ve[0].width,Ve[0].height);for(let W=0,J=Ve.length;W<J;W++)ge=Ve[W],v.format!==Zt?me!==null?Ie?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,W,Ae,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ge.width,ge.height,me,be,ge.data):t.texImage2D(s.TEXTURE_2D,W,Ae,ge.width,ge.height,0,me,be,ge.data)}else if(v.isDataArrayTexture)if(Ie){if(st&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,Ae,ne.width,ne.height,ne.depth),D)if(v.layerUpdates.size>0){const W=uo(ne.width,ne.height,v.format,v.type);for(const J of v.layerUpdates){const de=ne.data.subarray(J*W/ne.data.BYTES_PER_ELEMENT,(J+1)*W/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,me,be,de)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,be,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,me,be,ne.data);else if(v.isData3DTexture)Ie?(st&&t.texStorage3D(s.TEXTURE_3D,re,Ae,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,be,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,me,be,ne.data);else if(v.isFramebufferTexture){if(st)if(Ie)t.texStorage2D(s.TEXTURE_2D,re,Ae,ne.width,ne.height);else{let W=ne.width,J=ne.height;for(let de=0;de<re;de++)t.texImage2D(s.TEXTURE_2D,de,Ae,W,J,0,me,be,null),W>>=1,J>>=1}}else if(Ve.length>0){if(Ie&&st){const W=Me(Ve[0]);t.texStorage2D(s.TEXTURE_2D,re,Ae,W.width,W.height)}for(let W=0,J=Ve.length;W<J;W++)ge=Ve[W],Ie?D&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,me,be,ge):t.texImage2D(s.TEXTURE_2D,W,Ae,me,be,ge);v.generateMipmaps=!1}else if(Ie){if(st){const W=Me(ne);t.texStorage2D(s.TEXTURE_2D,re,Ae,W.width,W.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,be,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ae,me,be,ne);p(v)&&u(Z),xe.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ie(A,v,B){if(v.image.length!==6)return;const Z=nt(A,v),Q=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const K=n.get(Q);if(Q.version!==K.__version||Z===!0){t.activeTexture(s.TEXTURE0+B);const xe=Ye.getPrimaries(Ye.workingColorSpace),ce=v.colorSpace===wn?null:Ye.getPrimaries(v.colorSpace),pe=v.colorSpace===wn||xe===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Xe=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Xe&&!ne?me[J]=g(v.image[J],!0,i.maxCubemapSize):me[J]=ne?v.image[J].image:v.image[J],me[J]=at(v,me[J]);const be=me[0],Ae=r.convert(v.format,v.colorSpace),ge=r.convert(v.type),Ve=T(v.internalFormat,Ae,ge,v.colorSpace),Ie=v.isVideoTexture!==!0,st=K.__version===void 0||Z===!0,D=Q.dataReady;let re=C(v,be);Oe(s.TEXTURE_CUBE_MAP,v);let W;if(Xe){Ie&&st&&t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Ve,be.width,be.height);for(let J=0;J<6;J++){W=me[J].mipmaps;for(let de=0;de<W.length;de++){const he=W[de];v.format!==Zt?Ae!==null?Ie?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Ae,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,Ve,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Ae,ge,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,Ve,he.width,he.height,0,Ae,ge,he.data)}}}else{if(W=v.mipmaps,Ie&&st){W.length>0&&re++;const J=Me(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Ve,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Ae,ge,me[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,me[J].width,me[J].height,0,Ae,ge,me[J].data);for(let de=0;de<W.length;de++){const Le=W[de].image[J].image;Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Le.width,Le.height,Ae,ge,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,Ve,Le.width,Le.height,0,Ae,ge,Le.data)}}else{Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,ge,me[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,Ae,ge,me[J]);for(let de=0;de<W.length;de++){const he=W[de];Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Ae,ge,he.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,Ve,Ae,ge,he.image[J])}}}p(v)&&u(s.TEXTURE_CUBE_MAP),K.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ve(A,v,B,Z,Q,K){const xe=r.convert(B.format,B.colorSpace),ce=r.convert(B.type),pe=T(B.internalFormat,xe,ce,B.colorSpace),Xe=n.get(v),ne=n.get(B);if(ne.__renderTarget=v,!Xe.__hasExternalTextures){const me=Math.max(1,v.width>>K),be=Math.max(1,v.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,pe,me,be,v.depth,0,xe,ce,null):t.texImage2D(Q,K,pe,me,be,0,xe,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),He(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,ne.__webglTexture,0,Ge(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,ne.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(A,v,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),v.depthBuffer){const Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=M(v.stencilBuffer,Q),xe=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Ge(v);He(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,K,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,K,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,K,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,A)}else{const Z=v.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],xe=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),pe=T(K.internalFormat,xe,ce,K.colorSpace),Xe=Ge(v);B&&He(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,pe,v.width,v.height):He(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe,pe,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,pe,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const Q=Z.__webglTexture,K=Ge(v);if(v.depthTexture.format===mi)He(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(v.depthTexture.format===yi)He(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ce(A){const v=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");we(v.__webglFramebuffer,A)}else if(B){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=s.createRenderbuffer(),le(v.__webglDepthbuffer[Z],A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),le(v.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(A,v,B){const Z=n.get(A);v!==void 0&&ve(Z.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ce(A)}function ct(A){const v=A.texture,B=n.get(A),Z=n.get(v);A.addEventListener("dispose",E);const Q=A.textures,K=A.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=v.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let pe=0;pe<v.mipmaps.length;pe++)B.__webglFramebuffer[ce][pe]=s.createFramebuffer()}else B.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)B.__webglFramebuffer[ce]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ce=0,pe=Q.length;ce<pe;ce++){const Xe=n.get(Q[ce]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&He(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const pe=Q[ce];B.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const Xe=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),me=T(pe.internalFormat,Xe,ne,pe.colorSpace,A.isXRRenderTarget===!0),be=Ge(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,be,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),le(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)ve(B.__webglFramebuffer[ce][pe],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else ve(B.__webglFramebuffer[ce],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(v)&&u(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ce=0,pe=Q.length;ce<pe;ce++){const Xe=Q[ce],ne=n.get(Xe);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),Oe(s.TEXTURE_2D,Xe),ve(B.__webglFramebuffer,A,Xe,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),p(Xe)&&u(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),Oe(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)ve(B.__webglFramebuffer[pe],A,v,s.COLOR_ATTACHMENT0,ce,pe);else ve(B.__webglFramebuffer,A,v,s.COLOR_ATTACHMENT0,ce,0);p(v)&&u(ce),t.unbindTexture()}A.depthBuffer&&Ce(A)}function We(A){const v=A.textures;for(let B=0,Z=v.length;B<Z;B++){const Q=v[B];if(p(Q)){const K=w(A),xe=n.get(Q).__webglTexture;t.bindTexture(K,xe),u(K),t.unbindTexture()}}}const ut=[],L=[];function Bt(A){if(A.samples>0){if(He(A)===!1){const v=A.textures,B=A.width,Z=A.height;let Q=s.COLOR_BUFFER_BIT;const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(A),ce=v.length>1;if(ce)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const Xe=n.get(v[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,B,Z,0,0,B,Z,Q,s.NEAREST),c===!0&&(ut.length=0,L.length=0,ut.push(s.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ut.push(K),L.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const Xe=n.get(v[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const v=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Ge(A){return Math.min(i.maxSamples,A.samples)}function He(A){const v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ye(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function at(A,v){const B=A.colorSpace,Z=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ei&&B!==wn&&(Ye.getTransfer(B)===et?(Z!==Zt||Q!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=Be,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=He}function Xp(s,e){function t(n,i=wn){let r;const a=Ye.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===ca)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$o)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xo)return s.BYTE;if(n===qo)return s.SHORT;if(n===zi)return s.UNSIGNED_SHORT;if(n===la)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Gi)return s.HALF_FLOAT;if(n===Yo)return s.ALPHA;if(n===Ko)return s.RGB;if(n===Zt)return s.RGBA;if(n===jo)return s.LUMINANCE;if(n===Zo)return s.LUMINANCE_ALPHA;if(n===mi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===Jo)return s.RED;if(n===da)return s.RED_INTEGER;if(n===Qo)return s.RG;if(n===ua)return s.RG_INTEGER;if(n===fa)return s.RGBA_INTEGER;if(n===_s||n===vs||n===xs||n===Ms)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pr||n===Lr||n===Dr||n===Ir)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ir)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ur||n===Nr||n===Fr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ur||n===Nr)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Or||n===Br||n===kr||n===zr||n===Gr||n===Hr||n===Vr||n===Wr||n===Xr||n===qr||n===$r||n===Yr||n===Kr||n===jr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Or)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Br)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$r)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ss||n===Zr||n===Jr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ss)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===Qr||n===ea||n===ta)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ss)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const qp={type:"move"};class mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),u=this._getHandJoint(l,g);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const $p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yp=`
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

}`;class Kp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Rt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dn({vertexShader:$p,fragmentShader:Yp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jp extends wi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,_=null;const g=new Kp,p=t.getContextAttributes();let u=null,w=null;const T=[],M=[],C=new ze;let b=null;const E=new Vt;E.viewport=new tt;const R=new Vt;R.viewport=new tt;const y=[E,R],x=new ph;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=T[j];return ie===void 0&&(ie=new mr,T[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=T[j];return ie===void 0&&(ie=new mr,T[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=T[j];return ie===void 0&&(ie=new mr,T[j]=ie),ie.getHandSpace()};function G(j){const ie=M.indexOf(j.inputSource);if(ie===-1)return;const ve=T[ie];ve!==void 0&&(ve.update(j.inputSource,j.frame,l||a),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",q);for(let j=0;j<T.length;j++){const ie=M[j];ie!==null&&(M[j]=null,T[j].disconnect(ie))}P=null,k=null,g.reset(),e.setRenderTarget(u),m=null,d=null,f=null,i=null,w=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ve=null,le=null,we=null;p.depth&&(we=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?yi:mi,le=p.stencil?Si:Yn);const Ce={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=new XRWebGLBinding(i,t),d=f.createProjectionLayer(Ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Kn(d.textureWidth,d.textureHeight,{format:Zt,type:vn,depthTexture:new pl(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Kn(m.framebufferWidth,m.framebufferHeight,{format:Zt,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(j){for(let ie=0;ie<j.removed.length;ie++){const ve=j.removed[ie],le=M.indexOf(ve);le>=0&&(M[le]=null,T[le].disconnect(ve))}for(let ie=0;ie<j.added.length;ie++){const ve=j.added[ie];let le=M.indexOf(ve);if(le===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=M.length){M.push(ve),le=Ce;break}else if(M[Ce]===null){M[Ce]=ve,le=Ce;break}if(le===-1)break}const we=T[le];we&&we.connect(ve)}}const $=new N,ee=new N;function X(j,ie,ve){$.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(ve.matrixWorld);const le=$.distanceTo(ee),we=ie.projectionMatrix.elements,Ce=ve.projectionMatrix.elements,Be=we[14]/(we[10]-1),ct=we[14]/(we[10]+1),We=(we[9]+1)/we[5],ut=(we[9]-1)/we[5],L=(we[8]-1)/we[0],Bt=(Ce[8]+1)/Ce[0],Ge=Be*L,He=Be*Bt,ye=le/(-L+Bt),at=ye*-L;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(at),j.translateZ(ye),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),we[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Me=Be+ye,A=ct+ye,v=Ge-at,B=He+(le-at),Z=We*ct/A*Me,Q=ut*ct/A*Me;j.projectionMatrix.makePerspective(v,B,Z,Q,Me,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ie=j.near,ve=j.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),x.near=R.near=E.near=ie,x.far=R.far=E.far=ve,(P!==x.near||k!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,k=x.far),E.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,x.layers.mask=E.layers.mask|R.layers.mask;const le=j.parent,we=x.cameras;oe(x,le);for(let Ce=0;Ce<we.length;Ce++)oe(we[Ce],le);we.length===2?X(x,E,R):x.projectionMatrix.copy(E.projectionMatrix),fe(j,x,le)};function fe(j,ie,ve){ve===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=na*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let Se=null;function Oe(j,ie){if(h=ie.getViewerPose(l||a),_=ie,h!==null){const ve=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let le=!1;ve.length!==x.cameras.length&&(x.cameras.length=0,le=!0);for(let Ce=0;Ce<ve.length;Ce++){const Be=ve[Ce];let ct=null;if(m!==null)ct=m.getViewport(Be);else{const ut=f.getViewSubImage(d,Be);ct=ut.viewport,Ce===0&&(e.setRenderTargetTextures(w,ut.colorTexture,d.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(w))}let We=y[Ce];We===void 0&&(We=new Vt,We.layers.enable(Ce),We.viewport=new tt,y[Ce]=We),We.matrix.fromArray(Be.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Be.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ct.x,ct.y,ct.width,ct.height),Ce===0&&(x.matrix.copy(We.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),le===!0&&x.cameras.push(We)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){const Ce=f.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(e,Ce,i.renderState)}}for(let ve=0;ve<T.length;ve++){const le=M[ve],we=T[ve];le!==null&&we!==void 0&&we.update(le,ie,l||a)}Se&&Se(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}const nt=new _l;nt.setAnimationLoop(Oe),this.setAnimationLoop=function(j){Se=j},this.dispose=function(){}}}const Gn=new nn,Zp=new ot;function Jp(s,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,cl(s)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,w,T,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,M)):u.isMeshMatcapMaterial?(r(p,u),_(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),g(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,w,T):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Dt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Dt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const w=e.get(u),T=w.envMap,M=w.envMapRotation;T&&(p.envMap.value=T,Gn.copy(M),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),p.envMapRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(Gn)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,w,T){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=T*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function g(p,u){const w=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qp(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){const M=T.program;n.uniformBlockBinding(w,M)}function l(w,T){let M=i[w.id];M===void 0&&(_(w),M=h(w),i[w.id]=M,w.addEventListener("dispose",p));const C=T.program;n.updateUBOMapping(w,C);const b=e.render.frame;r[w.id]!==b&&(d(w),r[w.id]=b)}function h(w){const T=f();w.__bindingPointIndex=T;const M=s.createBuffer(),C=w.__size,b=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,C,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,M),M}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const T=i[w.id],M=w.uniforms,C=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,E=M.length;b<E;b++){const R=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,x=R.length;y<x;y++){const P=R[y];if(m(P,b,y,C)===!0){const k=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let q=0;q<G.length;q++){const $=G[q],ee=g($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,k+Y,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,Y),Y+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(w,T,M,C){const b=w.value,E=T+"_"+M;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const R=C[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return C[E]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function _(w){const T=w.uniforms;let M=0;const C=16;for(let E=0,R=T.length;E<R;E++){const y=Array.isArray(T[E])?T[E]:[T[E]];for(let x=0,P=y.length;x<P;x++){const k=y[x],G=Array.isArray(k.value)?k.value:[k.value];for(let Y=0,q=G.length;Y<q;Y++){const $=G[Y],ee=g($),X=M%C,oe=X%ee.boundary,fe=X+oe;M+=oe,fe!==0&&C-fe<ee.storage&&(M+=C-fe),k.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=ee.storage}}}const b=M%C;return b>0&&(M+=C-b),w.__size=M,w.__cache={},this}function g(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function p(w){const T=w.target;T.removeEventListener("dispose",p);const M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function u(){for(const w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:c,update:l,dispose:u}}class em{constructor(e={}){const{canvas:t=Ic(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,u=null;const w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=Pn,this.toneMappingExposure=1;const M=this;let C=!1,b=0,E=0,R=null,y=-1,x=null;const P=new tt,k=new tt;let G=null;const Y=new Fe(0);let q=0,$=t.width,ee=t.height,X=1,oe=null,fe=null;const Se=new tt(0,0,$,ee),Oe=new tt(0,0,$,ee);let nt=!1;const j=new _a;let ie=!1,ve=!1;this.transmissionResolutionScale=1;const le=new ot,we=new ot,Ce=new N,Be=new tt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function ut(){return R===null?X:1}let L=n;function Bt(S,I){return t.getContext(S,I)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oa}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){const I="webgl2";if(L=Bt(I,S),L===null)throw Bt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ge,He,ye,at,Me,A,v,B,Z,Q,K,xe,ce,pe,Xe,ne,me,be,Ae,ge,Ve,Ie,st,D;function re(){Ge=new cf(L),Ge.init(),Ie=new Xp(L,Ge),He=new nf(L,Ge,e,Ie),ye=new Vp(L,Ge),He.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),at=new uf(L),Me=new Pp,A=new Wp(L,Ge,ye,Me,He,Ie,at),v=new rf(M),B=new lf(M),Z=new vh(L),st=new ef(L,Z),Q=new hf(L,Z,at,st),K=new pf(L,Q,Z,at),Ae=new ff(L,He,A),ne=new sf(Me),xe=new Cp(M,v,B,Ge,He,st,ne),ce=new Jp(M,Me),pe=new Dp,Xe=new Bp(Ge),be=new Qu(M,v,B,ye,K,m,c),me=new Gp(M,K,He),D=new Qp(L,at,He,ye),ge=new tf(L,Ge,at),Ve=new df(L,Ge,at),at.programs=xe.programs,M.capabilities=He,M.extensions=Ge,M.properties=Me,M.renderLists=pe,M.shadowMap=me,M.state=ye,M.info=at}re();const W=new jp(M,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=Ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize($,ee,!1))},this.getSize=function(S){return S.set($,ee)},this.setSize=function(S,I,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,ee=I,t.width=Math.floor(S*X),t.height=Math.floor(I*X),z===!0&&(t.style.width=S+"px",t.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set($*X,ee*X).floor()},this.setDrawingBufferSize=function(S,I,z){$=S,ee=I,X=z,t.width=Math.floor(S*z),t.height=Math.floor(I*z),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,I,z,H){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,I,z,H),ye.viewport(P.copy(Se).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Oe)},this.setScissor=function(S,I,z,H){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,I,z,H),ye.scissor(k.copy(Oe).multiplyScalar(X).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(S){ye.setScissorTest(nt=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(S=!0,I=!0,z=!0){let H=0;if(S){let U=!1;if(R!==null){const te=R.texture.format;U=te===fa||te===ua||te===da}if(U){const te=R.texture.type,ae=te===vn||te===Yn||te===zi||te===Si||te===ca||te===ha,ue=be.getClearColor(),_e=be.getClearAlpha(),Re=ue.r,Pe=ue.g,Ee=ue.b;ae?(_[0]=Re,_[1]=Pe,_[2]=Ee,_[3]=_e,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Re,g[1]=Pe,g[2]=Ee,g[3]=_e,L.clearBufferiv(L.COLOR,0,g))}else H|=L.COLOR_BUFFER_BIT}I&&(H|=L.DEPTH_BUFFER_BIT),z&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),be.dispose(),pe.dispose(),Xe.dispose(),Me.dispose(),v.dispose(),B.dispose(),K.dispose(),st.dispose(),D.dispose(),xe.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ea),W.removeEventListener("sessionend",Ta),Un.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=at.autoReset,I=me.enabled,z=me.autoUpdate,H=me.needsUpdate,U=me.type;re(),at.autoReset=S,me.enabled=I,me.autoUpdate=z,me.needsUpdate=H,me.type=U}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Le(S){const I=S.target;I.removeEventListener("dispose",Le),ht(I)}function ht(S){St(S),Me.remove(S)}function St(S){const I=Me.get(S).programs;I!==void 0&&(I.forEach(function(z){xe.releaseProgram(z)}),S.isShaderMaterial&&xe.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,z,H,U,te){I===null&&(I=ct);const ae=U.isMesh&&U.matrixWorld.determinant()<0,ue=Al(S,I,z,H,U);ye.setMaterial(H,ae);let _e=z.index,Re=1;if(H.wireframe===!0){if(_e=Q.getWireframeAttribute(z),_e===void 0)return;Re=2}const Pe=z.drawRange,Ee=z.attributes.position;let qe=Pe.start*Re,Ke=(Pe.start+Pe.count)*Re;te!==null&&(qe=Math.max(qe,te.start*Re),Ke=Math.min(Ke,(te.start+te.count)*Re)),_e!==null?(qe=Math.max(qe,0),Ke=Math.min(Ke,_e.count)):Ee!=null&&(qe=Math.max(qe,0),Ke=Math.min(Ke,Ee.count));const pt=Ke-qe;if(pt<0||pt===1/0)return;st.setup(U,H,ue,z,_e);let dt,$e=ge;if(_e!==null&&(dt=Z.get(_e),$e=Ve,$e.setIndex(dt)),U.isMesh)H.wireframe===!0?(ye.setLineWidth(H.wireframeLinewidth*ut()),$e.setMode(L.LINES)):$e.setMode(L.TRIANGLES);else if(U.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),ye.setLineWidth(Te*ut()),U.isLineSegments?$e.setMode(L.LINES):U.isLineLoop?$e.setMode(L.LINE_LOOP):$e.setMode(L.LINE_STRIP)}else U.isPoints?$e.setMode(L.POINTS):U.isSprite&&$e.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$e.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))$e.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Te=U._multiDrawStarts,Mt=U._multiDrawCounts,je=U._multiDrawCount,qt=_e?Z.get(_e).bytesPerElement:1,jn=Me.get(H).currentProgram.getUniforms();for(let Ut=0;Ut<je;Ut++)jn.setValue(L,"_gl_DrawID",Ut),$e.render(Te[Ut]/qt,Mt[Ut])}else if(U.isInstancedMesh)$e.renderInstances(qe,pt,U.count);else if(z.isInstancedBufferGeometry){const Te=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Mt=Math.min(z.instanceCount,Te);$e.renderInstances(qe,pt,Mt)}else $e.render(qe,pt)};function Qe(S,I,z){S.transparent===!0&&S.side===rt&&S.forceSinglePass===!1?(S.side=Dt,S.needsUpdate=!0,qi(S,I,z),S.side=Ln,S.needsUpdate=!0,qi(S,I,z),S.side=rt):qi(S,I,z)}this.compile=function(S,I,z=null){z===null&&(z=S),u=Xe.get(z),u.init(I),T.push(u),z.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),S!==z&&S.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let ae=0;ae<te.length;ae++){const ue=te[ae];Qe(ue,z,U),H.add(ue)}else Qe(te,z,U),H.add(te)}),T.pop(),u=null,H},this.compileAsync=function(S,I,z=null){const H=this.compile(S,I,z);return new Promise(U=>{function te(){if(H.forEach(function(ae){Me.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){U(S);return}setTimeout(te,10)}Ge.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Xt=null;function sn(S){Xt&&Xt(S)}function Ea(){Un.stop()}function Ta(){Un.start()}const Un=new _l;Un.setAnimationLoop(sn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(S){Xt=S,W.setAnimationLoop(S),S===null?Un.stop():Un.start()},W.addEventListener("sessionstart",Ea),W.addEventListener("sessionend",Ta),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(I),I=W.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,I,R),u=Xe.get(S,T.length),u.init(I),T.push(u),we.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),j.setFromProjectionMatrix(we),ve=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,ve),p=pe.get(S,w.length),p.init(),w.push(p),W.enabled===!0&&W.isPresenting===!0){const te=M.xr.getDepthSensingMesh();te!==null&&Is(te,I,-1/0,M.sortObjects)}Is(S,I,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(oe,fe),We=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,We&&be.addToRenderList(p,S),this.info.render.frame++,ie===!0&&ne.beginShadows();const z=u.state.shadowsArray;me.render(z,S,I),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,U=p.transmissive;if(u.setupLights(),I.isArrayCamera){const te=I.cameras;if(U.length>0)for(let ae=0,ue=te.length;ae<ue;ae++){const _e=te[ae];wa(H,U,S,_e)}We&&be.render(S);for(let ae=0,ue=te.length;ae<ue;ae++){const _e=te[ae];ba(p,S,_e,_e.viewport)}}else U.length>0&&wa(H,U,S,I),We&&be.render(S),ba(p,S,I);R!==null&&E===0&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(M,S,I),st.resetDefaultState(),y=-1,x=null,T.pop(),T.length>0?(u=T[T.length-1],ie===!0&&ne.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Is(S,I,z,H){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){H&&Be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);const ae=K.update(S),ue=S.material;ue.visible&&p.push(S,ae,ue,z,Be.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){const ae=K.update(S),ue=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Be.copy(S.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Be.copy(ae.boundingSphere.center)),Be.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(ue)){const _e=ae.groups;for(let Re=0,Pe=_e.length;Re<Pe;Re++){const Ee=_e[Re],qe=ue[Ee.materialIndex];qe&&qe.visible&&p.push(S,ae,qe,z,Be.z,Ee)}}else ue.visible&&p.push(S,ae,ue,z,Be.z,null)}}const te=S.children;for(let ae=0,ue=te.length;ae<ue;ae++)Is(te[ae],I,z,H)}function ba(S,I,z,H){const U=S.opaque,te=S.transmissive,ae=S.transparent;u.setupLightsView(z),ie===!0&&ne.setGlobalState(M.clippingPlanes,z),H&&ye.viewport(P.copy(H)),U.length>0&&Xi(U,I,z),te.length>0&&Xi(te,I,z),ae.length>0&&Xi(ae,I,z),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function wa(S,I,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[H.id]===void 0&&(u.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Gi:vn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const te=u.state.transmissionRenderTarget[H.id],ae=H.viewport||P;te.setSize(ae.z*M.transmissionResolutionScale,ae.w*M.transmissionResolutionScale);const ue=M.getRenderTarget();M.setRenderTarget(te),M.getClearColor(Y),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),We&&be.render(z);const _e=M.toneMapping;M.toneMapping=Pn;const Re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),u.setupLightsView(H),ie===!0&&ne.setGlobalState(M.clippingPlanes,H),Xi(S,z,H),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ee=0,qe=I.length;Ee<qe;Ee++){const Ke=I[Ee],pt=Ke.object,dt=Ke.geometry,$e=Ke.material,Te=Ke.group;if($e.side===rt&&pt.layers.test(H.layers)){const Mt=$e.side;$e.side=Dt,$e.needsUpdate=!0,Aa(pt,z,H,dt,$e,Te),$e.side=Mt,$e.needsUpdate=!0,Pe=!0}}Pe===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}M.setRenderTarget(ue),M.setClearColor(Y,q),Re!==void 0&&(H.viewport=Re),M.toneMapping=_e}function Xi(S,I,z){const H=I.isScene===!0?I.overrideMaterial:null;for(let U=0,te=S.length;U<te;U++){const ae=S[U],ue=ae.object,_e=ae.geometry,Re=H===null?ae.material:H,Pe=ae.group;ue.layers.test(z.layers)&&Aa(ue,I,z,_e,Re,Pe)}}function Aa(S,I,z,H,U,te){S.onBeforeRender(M,I,z,H,U,te),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(M,I,z,H,S,te),U.transparent===!0&&U.side===rt&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,M.renderBufferDirect(z,I,H,U,S,te),U.side=Ln,U.needsUpdate=!0,M.renderBufferDirect(z,I,H,U,S,te),U.side=rt):M.renderBufferDirect(z,I,H,U,S,te),S.onAfterRender(M,I,z,H,U,te)}function qi(S,I,z){I.isScene!==!0&&(I=ct);const H=Me.get(S),U=u.state.lights,te=u.state.shadowsArray,ae=U.state.version,ue=xe.getParameters(S,U.state,te,I,z),_e=xe.getProgramCacheKey(ue);let Re=H.programs;H.environment=S.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(S.isMeshStandardMaterial?B:v).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",Le),Re=new Map,H.programs=Re);let Pe=Re.get(_e);if(Pe!==void 0){if(H.currentProgram===Pe&&H.lightsStateVersion===ae)return Ca(S,ue),Pe}else ue.uniforms=xe.getUniforms(S),S.onBeforeCompile(ue,M),Pe=xe.acquireProgram(ue,_e),Re.set(_e,Pe),H.uniforms=ue.uniforms;const Ee=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),Ca(S,ue),H.needsLights=Cl(S),H.lightsStateVersion=ae,H.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Pe,H.uniformsList=null,Pe}function Ra(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=ys.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Ca(S,I){const z=Me.get(S);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function Al(S,I,z,H,U){I.isScene!==!0&&(I=ct),A.resetTextureUnits();const te=I.fog,ae=H.isMeshStandardMaterial?I.environment:null,ue=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ei,_e=(H.isMeshStandardMaterial?B:v).get(H.envMap||ae),Re=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Pe=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!z.morphAttributes.position,qe=!!z.morphAttributes.normal,Ke=!!z.morphAttributes.color;let pt=Pn;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=M.toneMapping);const dt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,$e=dt!==void 0?dt.length:0,Te=Me.get(H),Mt=u.state.lights;if(ie===!0&&(ve===!0||S!==x)){const Tt=S===x&&H.id===y;ne.setState(H,S,Tt)}let je=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Mt.state.version||Te.outputColorSpace!==ue||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==_e||H.fog===!0&&Te.fog!==te||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Re||Te.vertexTangents!==Pe||Te.morphTargets!==Ee||Te.morphNormals!==qe||Te.morphColors!==Ke||Te.toneMapping!==pt||Te.morphTargetsCount!==$e)&&(je=!0):(je=!0,Te.__version=H.version);let qt=Te.currentProgram;je===!0&&(qt=qi(H,I,U));let jn=!1,Ut=!1,Ci=!1;const lt=qt.getUniforms(),kt=Te.uniforms;if(ye.useProgram(qt.program)&&(jn=!0,Ut=!0,Ci=!0),H.id!==y&&(y=H.id,Ut=!0),jn||x!==S){ye.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),Nc(le),Fc(le),lt.setValue(L,"projectionMatrix",le)):lt.setValue(L,"projectionMatrix",S.projectionMatrix),lt.setValue(L,"viewMatrix",S.matrixWorldInverse);const Ct=lt.map.cameraPosition;Ct!==void 0&&Ct.setValue(L,Ce.setFromMatrixPosition(S.matrixWorld)),He.logarithmicDepthBuffer&&lt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&lt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Ut=!0,Ci=!0)}if(U.isSkinnedMesh){lt.setOptional(L,U,"bindMatrix"),lt.setOptional(L,U,"bindMatrixInverse");const Tt=U.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),lt.setValue(L,"boneTexture",Tt.boneTexture,A))}U.isBatchedMesh&&(lt.setOptional(L,U,"batchingTexture"),lt.setValue(L,"batchingTexture",U._matricesTexture,A),lt.setOptional(L,U,"batchingIdTexture"),lt.setValue(L,"batchingIdTexture",U._indirectTexture,A),lt.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&lt.setValue(L,"batchingColorTexture",U._colorsTexture,A));const zt=z.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&Ae.update(U,z,qt),(Ut||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,lt.setValue(L,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(kt.envMap.value=_e,kt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(kt.envMapIntensity.value=I.environmentIntensity),Ut&&(lt.setValue(L,"toneMappingExposure",M.toneMappingExposure),Te.needsLights&&Rl(kt,Ci),te&&H.fog===!0&&ce.refreshFogUniforms(kt,te),ce.refreshMaterialUniforms(kt,H,X,ee,u.state.transmissionRenderTarget[S.id]),ys.upload(L,Ra(Te),kt,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ys.upload(L,Ra(Te),kt,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&lt.setValue(L,"center",U.center),lt.setValue(L,"modelViewMatrix",U.modelViewMatrix),lt.setValue(L,"normalMatrix",U.normalMatrix),lt.setValue(L,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Tt=H.uniformsGroups;for(let Ct=0,Us=Tt.length;Ct<Us;Ct++){const Nn=Tt[Ct];D.update(Nn,qt),D.bind(Nn,qt)}}return qt}function Rl(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Cl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,I,z){Me.get(S.texture).__webglTexture=I,Me.get(S.depthTexture).__webglTexture=z;const H=Me.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const z=Me.get(S);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0};const Pl=L.createFramebuffer();this.setRenderTarget=function(S,I=0,z=0){R=S,b=I,E=z;let H=!0,U=null,te=!1,ae=!1;if(S){const _e=Me.get(S);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(_e.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(_e.__hasExternalTextures)A.rebindTextures(S,Me.get(S.texture).__webglTexture,Me.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ee=S.depthTexture;if(_e.__boundDepthTexture!==Ee){if(Ee!==null&&Me.has(Ee)&&(S.width!==Ee.image.width||S.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ae=!0);const Pe=Me.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[I])?U=Pe[I][z]:U=Pe[I],te=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?U=Me.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?U=Pe[z]:U=Pe,P.copy(S.viewport),k.copy(S.scissor),G=S.scissorTest}else P.copy(Se).multiplyScalar(X).floor(),k.copy(Oe).multiplyScalar(X).floor(),G=nt;if(z!==0&&(U=Pl),ye.bindFramebuffer(L.FRAMEBUFFER,U)&&H&&ye.drawBuffers(S,U),ye.viewport(P),ye.scissor(k),ye.setScissorTest(G),te){const _e=Me.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,z)}else if(ae){const _e=Me.get(S.texture),Re=I;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.__webglTexture,z,Re)}else if(S!==null&&z!==0){const _e=Me.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,z)}y=-1},this.readRenderTargetPixels=function(S,I,z,H,U,te,ae){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ae!==void 0&&(ue=ue[ae]),ue){ye.bindFramebuffer(L.FRAMEBUFFER,ue);try{const _e=S.texture,Re=_e.format,Pe=_e.type;if(!He.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-H&&z>=0&&z<=S.height-U&&L.readPixels(I,z,H,U,Ie.convert(Re),Ie.convert(Pe),te)}finally{const _e=R!==null?Me.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(S,I,z,H,U,te,ae){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ae!==void 0&&(ue=ue[ae]),ue){const _e=S.texture,Re=_e.format,Pe=_e.type;if(!He.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-H&&z>=0&&z<=S.height-U){ye.bindFramebuffer(L.FRAMEBUFFER,ue);const Ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ee),L.bufferData(L.PIXEL_PACK_BUFFER,te.byteLength,L.STREAM_READ),L.readPixels(I,z,H,U,Ie.convert(Re),Ie.convert(Pe),0);const qe=R!==null?Me.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,qe);const Ke=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Uc(L,Ke,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,te),L.deleteBuffer(Ee),L.deleteSync(Ke),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,z=0){S.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-z),U=Math.floor(S.image.width*H),te=Math.floor(S.image.height*H),ae=I!==null?I.x:0,ue=I!==null?I.y:0;A.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,ae,ue,U,te),ye.unbindTexture()};const Ll=L.createFramebuffer(),Dl=L.createFramebuffer();this.copyTextureToTexture=function(S,I,z=null,H=null,U=0,te=null){S.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],I=arguments[2],te=arguments[3]||0,z=null),te===null&&(U!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let ae,ue,_e,Re,Pe,Ee,qe,Ke,pt;const dt=S.isCompressedTexture?S.mipmaps[te]:S.image;if(z!==null)ae=z.max.x-z.min.x,ue=z.max.y-z.min.y,_e=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,Pe=z.min.y,Ee=z.isBox3?z.min.z:0;else{const zt=Math.pow(2,-U);ae=Math.floor(dt.width*zt),ue=Math.floor(dt.height*zt),S.isDataArrayTexture?_e=dt.depth:S.isData3DTexture?_e=Math.floor(dt.depth*zt):_e=1,Re=0,Pe=0,Ee=0}H!==null?(qe=H.x,Ke=H.y,pt=H.z):(qe=0,Ke=0,pt=0);const $e=Ie.convert(I.format),Te=Ie.convert(I.type);let Mt;I.isData3DTexture?(A.setTexture3D(I,0),Mt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(A.setTexture2DArray(I,0),Mt=L.TEXTURE_2D_ARRAY):(A.setTexture2D(I,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);const je=L.getParameter(L.UNPACK_ROW_LENGTH),qt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),jn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ut=L.getParameter(L.UNPACK_SKIP_ROWS),Ci=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ee);const lt=S.isDataArrayTexture||S.isData3DTexture,kt=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const zt=Me.get(S),Tt=Me.get(I),Ct=Me.get(zt.__renderTarget),Us=Me.get(Tt.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let Nn=0;Nn<_e;Nn++)lt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(S).__webglTexture,U,Ee+Nn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(I).__webglTexture,te,pt+Nn)),L.blitFramebuffer(Re,Pe,ae,ue,qe,Ke,ae,ue,L.DEPTH_BUFFER_BIT,L.NEAREST);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||S.isRenderTargetTexture||Me.has(S)){const zt=Me.get(S),Tt=Me.get(I);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Ll),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dl);for(let Ct=0;Ct<_e;Ct++)lt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.__webglTexture,U,Ee+Ct):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,U),kt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,te,pt+Ct):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tt.__webglTexture,te),U!==0?L.blitFramebuffer(Re,Pe,ae,ue,qe,Ke,ae,ue,L.COLOR_BUFFER_BIT,L.NEAREST):kt?L.copyTexSubImage3D(Mt,te,qe,Ke,pt+Ct,Re,Pe,ae,ue):L.copyTexSubImage2D(Mt,te,qe,Ke,Re,Pe,ae,ue);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else kt?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Mt,te,qe,Ke,pt,ae,ue,_e,$e,Te,dt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,te,qe,Ke,pt,ae,ue,_e,$e,dt.data):L.texSubImage3D(Mt,te,qe,Ke,pt,ae,ue,_e,$e,Te,dt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,te,qe,Ke,ae,ue,$e,Te,dt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,te,qe,Ke,dt.width,dt.height,$e,dt.data):L.texSubImage2D(L.TEXTURE_2D,te,qe,Ke,ae,ue,$e,Te,dt);L.pixelStorei(L.UNPACK_ROW_LENGTH,je),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,jn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ci),te===0&&I.generateMipmaps&&L.generateMipmap(Mt),ye.unbindTexture()},this.copyTextureToTexture3D=function(S,I,z=null,H=null,U=0){return S.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,S=arguments[2],I=arguments[3],U=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,z,H,U)},this.initRenderTarget=function(S){Me.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){b=0,E=0,R=null,ye.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const F={stoneLight:4933711,stoneDark:2960176,woodDark:3877922,woodMuted:5390128,ironDark:3948101,steel:7370114,steelBright:10133677,cloakBlack:1972772,cloakTrim:4857124,bone:14274488,boneDark:10918788,necroGlow:6481544,rustIron:6112828,clayBase:7229237,clayDark:4862753,clayGlow:14261059,stoneGolem:6053992,stoneGolemMoss:3953212,stoneGlow:7592168,bloodBase:6887452,bloodDark:4001040,bloodGlow:15087942,militiaTunic:6049601,militiaPants:3682860,skinMuted:12754560,knightSteel:6712698,knightTrim:12096066,knightPlume:9380904,clericRobe:13090473,clericTrim:13212732,clericGlow:16768890,mageRobe:3482957,mageTrim:8207218,mageGlow:13196543,championArmor:8159887,championCape:8002080,kingGold:14264382,kingCape:9181216,dragonFireScale:6167320,dragonFireBelly:2823960,dragonFireGlow:16740132,dragonIceScale:3889264,dragonIceBelly:2175554,dragonIceGlow:8186111,dragonVoltScale:2959693,dragonVoltBelly:1972787,dragonVoltGlow:10285311,roofSlate:2894132,roofRed:4924452,plasterMuted:5853512,windowWarm:14259778},yl=new Jt(1,1,1);function El(s,e=0,t=0){return new ia({color:s,roughness:.86,metalness:.14,flatShading:!0,emissive:e,emissiveIntensity:t})}function O(s,e,t,n,i,r,a,o,c,l=0,h=0){const f=new Ne(yl,El(o,l,h));return f.scale.set(e,t,n),f.position.set(i,r,a),f.castShadow=!0,f.receiveShadow=!0,s.add(f),c&&l===0&&(c.meshes.push(f),c.colors.push(o)),f}function tm(s,e,t,n){const i=new In(t,.13),r=new it({color:920333,side:rt,depthTest:!1}),a=new Ne(i,r);a.position.set(0,e,0),a.renderOrder=20,a.visible=!1;const o=new In(t-.04,.08),c=new it({color:n?5424242:13186363,side:rt,depthTest:!1}),l=new Ne(o,c);return l.position.set(0,0,.005),l.renderOrder=21,a.add(l),s.add(a),{hpBarBg:a,hpBarFill:l}}function nm(s,e=1){const t=new Je,n=new Je,i=new Je,r=new Je,a=new Je;let o,c;t.add(n),n.add(r),n.add(a),n.add(i);const l={meshes:[],colors:[]},h=new Ne(new Lt(.01,.44,12),new it({color:328710,transparent:!0,opacity:.45,depthWrite:!1}));switch(h.rotation.x=-Math.PI/2,h.position.y=.02,t.add(h),s){case"necromancer":{const _=new Ne(new Lt(.5,.64,18),new it({color:F.necroGlow,transparent:!0,opacity:.45,side:rt,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.03,t.add(_),O(r,.18,.34,.2,-.14,.17,0,F.cloakBlack,l),O(a,.18,.34,.2,.14,.17,0,F.cloakBlack,l),O(n,.52,.64,.36,0,.64,0,F.cloakBlack,l),O(n,.56,.18,.4,0,.86,0,F.cloakTrim,l),O(n,.14,.52,.38,0,.6,.02,F.boneDark,l),O(n,.22,.18,.26,-.34,.92,0,F.bone,l),O(n,.22,.18,.26,.34,.92,0,F.bone,l),O(n,.4,.38,.4,0,1.18,-.02,F.cloakBlack,l),O(n,.28,.26,.24,0,1.15,.1,F.boneDark,l),O(n,.06,.05,.06,-.07,1.17,.22,F.necroGlow,void 0,F.necroGlow,2.2),O(n,.06,.05,.06,.07,1.17,.22,F.necroGlow,void 0,F.necroGlow,2.2),i.position.set(.36,.78,.14),O(i,.09,1.38,.09,0,.12,.12,F.boneDark,l),O(i,.24,.1,.16,0,.76,.12,F.bone,l),O(i,.16,.22,.16,0,.94,.12,F.necroGlow,void 0,F.necroGlow,2);break}case"skeleton":{O(r,.11,.36,.11,-.11,.18,0,F.boneDark,l),O(a,.11,.36,.11,.11,.18,0,F.boneDark,l),O(n,.36,.46,.22,0,.6,0,F.bone,l),O(n,.4,.08,.25,0,.72,0,F.boneDark,l),O(n,.36,.08,.25,0,.56,0,F.boneDark,l),O(n,.3,.28,.28,0,1,0,F.bone,l),O(n,.06,.05,.04,-.06,1,.14,F.necroGlow,void 0,F.necroGlow,1.4),O(n,.06,.05,.04,.06,1,.14,F.necroGlow,void 0,F.necroGlow,1.4),O(n,.08,.32,.28,-.26,.62,.1,F.rustIron,l),i.position.set(.24,.68,.08),O(i,.07,.54,.1,0,.22,.18,F.steel,l),O(i,.18,.06,.08,0,-.02,.18,F.rustIron,l);break}case"golem_clay":case"golem_stone":case"golem_blood":{const _=s==="golem_clay"?F.clayBase:s==="golem_stone"?F.stoneGolem:F.bloodBase,g=s==="golem_clay"?F.clayDark:s==="golem_stone"?F.stoneGolemMoss:F.bloodDark,p=s==="golem_clay"?F.clayGlow:s==="golem_stone"?F.stoneGlow:F.bloodGlow;O(r,.28,.42,.3,-.22,.21,0,g,l),O(a,.28,.42,.3,.22,.21,0,g,l),O(n,.78,.72,.54,0,.78,0,_,l),O(n,.34,.36,.42,-.5,.96,0,g,l),O(n,.34,.36,.42,.5,.96,0,g,l),O(n,.24,.24,.12,0,.82,.26,p,void 0,p,2.2),O(n,.38,.34,.36,0,1.28,.04,_,l),O(n,.2,.06,.06,0,1.3,.22,p,void 0,p,2),O(n,.26,.6,.28,-.52,.54,.14,_,l),i.position.set(.52,.76,.14),O(i,.28,.66,.32,0,-.22,.12,_,l),O(i,.32,.22,.34,0,-.46,.16,g,l);break}case"militia":{O(r,.13,.34,.14,-.11,.17,0,F.militiaPants,l),O(a,.13,.34,.14,.11,.17,0,F.militiaPants,l),O(n,.42,.5,.28,0,.6,0,F.militiaTunic,l),O(n,.28,.28,.28,0,1,0,F.skinMuted,l),O(n,.32,.12,.32,0,1.16,0,F.woodDark,l),i.position.set(.28,.68,.1),O(i,.06,1.05,.06,0,.22,.16,F.woodMuted,l),O(i,.22,.18,.06,0,.74,.16,F.steel,l);break}case"knight":{O(r,.17,.36,.18,-.13,.18,0,F.ironDark,l),O(a,.17,.36,.18,.13,.18,0,F.ironDark,l),O(n,.5,.56,.36,0,.64,0,F.knightSteel,l),O(n,.18,.18,.38,0,.66,.02,F.knightTrim,l),O(n,.2,.2,.26,-.32,.84,0,F.steelBright,l),O(n,.2,.2,.26,.32,.84,0,F.steelBright,l),O(n,.32,.32,.32,0,1.08,0,F.knightSteel,l),O(n,.24,.05,.06,0,1.08,.16,1052692,l),O(n,.08,.2,.24,0,1.28,-.04,F.knightPlume,l),O(n,.1,.52,.38,-.34,.64,.14,F.knightSteel,l),O(n,.12,.34,.14,-.35,.64,.14,F.knightTrim,l),i.position.set(.32,.72,.1),O(i,.08,.76,.12,0,.3,.18,F.steelBright,l),O(i,.24,.07,.1,0,-.02,.18,F.knightTrim,l);break}case"cleric":{O(r,.14,.3,.16,-.1,.15,0,F.woodDark,l),O(a,.14,.3,.16,.1,.15,0,F.woodDark,l),O(n,.46,.64,.34,0,.58,0,F.clericRobe,l),O(n,.16,.62,.37,0,.58,.01,F.clericTrim,l),O(n,.32,.32,.32,0,1.06,0,F.clericRobe,l),O(n,.22,.22,.16,0,1.04,.12,F.skinMuted,l),O(n,.28,.06,.06,0,1.36,0,F.clericGlow,void 0,F.clericGlow,2),i.position.set(.3,.72,.1),O(i,.07,1.24,.07,0,.14,.12,F.clericTrim,l),O(i,.2,.2,.2,0,.82,.12,F.clericGlow,void 0,F.clericGlow,2.2);break}case"mage":{O(r,.14,.3,.16,-.1,.15,0,F.cloakBlack,l),O(a,.14,.3,.16,.1,.15,0,F.cloakBlack,l),O(n,.46,.64,.34,0,.58,0,F.mageRobe,l),O(n,.48,.14,.36,0,.82,0,F.mageTrim,l),O(n,.28,.26,.26,0,1.02,0,F.skinMuted,l),O(n,.48,.07,.48,0,1.16,0,F.mageRobe,l),O(n,.28,.2,.28,0,1.28,-.02,F.mageRobe,l),O(n,.14,.18,.14,0,1.44,-.05,F.mageTrim,l),i.position.set(.3,.72,.1),O(i,.07,1.26,.07,0,.16,.12,F.woodDark,l),O(i,.2,.22,.2,0,.86,.12,F.mageGlow,void 0,F.mageGlow,2.3);break}case"dragon_fire":case"dragon_ice":case"dragon_lightning":{const _=s==="dragon_fire"?F.dragonFireScale:s==="dragon_ice"?F.dragonIceScale:F.dragonVoltScale,g=s==="dragon_fire"?F.dragonFireBelly:s==="dragon_ice"?F.dragonIceBelly:F.dragonVoltBelly,p=s==="dragon_fire"?F.dragonFireGlow:s==="dragon_ice"?F.dragonIceGlow:F.dragonVoltGlow,u=new Ne(new Lt(.65,.85,22),new it({color:p,transparent:!0,opacity:.42,side:rt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.03,t.add(u),O(r,.24,.44,.28,-.34,.22,.1,g,l),O(a,.24,.44,.28,.34,.22,.1,g,l),O(n,.72,.56,1.05,0,.68,-.05,_,l),O(n,.54,.18,.9,0,.42,-.02,g,l),O(n,.12,.22,.18,0,1.04,.15,p,void 0,p,2),O(n,.12,.24,.18,0,1.02,-.15,p,void 0,p,2),O(n,.1,.18,.18,0,.94,-.45,p,void 0,p,1.8),O(n,.32,.26,.62,0,.54,-.78,_,l),O(n,.2,.18,.55,0,.46,-1.24,g,l),O(n,.14,.18,.24,0,.5,-1.56,p,void 0,p,1.8),i.position.set(0,.94,.44),O(i,.34,.46,.34,0,.18,.08,_,l),O(i,.46,.36,.54,0,.46,.28,_,l),O(i,.34,.16,.42,0,.3,.42,g,l),O(i,.09,.08,.08,-.16,.52,.5,p,void 0,p,2.4),O(i,.09,.08,.08,.16,.52,.5,p,void 0,p,2.4),O(i,.09,.12,.38,-.2,.68,.04,F.bone,l),O(i,.09,.12,.38,.2,.68,.04,F.bone,l);const w=new Je;w.position.set(-.36,.88,.05),O(w,.85,.1,.55,-.45,.14,-.05,_,l),O(w,.72,.08,.44,-1.08,.24,-.18,g,l),O(w,.95,.1,.1,-.46,.18,.22,p,void 0,p,1.4),n.add(w),o=w;const T=new Je;T.position.set(.36,.88,.05),O(T,.85,.1,.55,.45,.14,-.05,_,l),O(T,.72,.08,.44,1.08,.24,-.18,g,l),O(T,.95,.1,.1,.46,.18,.22,p,void 0,p,1.4),n.add(T),c=T;break}case"champion":case"king":case"king_fire":case"king_ice":case"king_lightning":case"omniking":{const _=s==="omniking",g=s!=="champion",p=s==="king_fire"?8135965:s==="king_ice"?5207700:s==="king_lightning"?4734840:_?1906980:g?F.kingGold:F.championArmor,u=s==="king_fire"?16743209:s==="king_ice"?8186111:s==="king_lightning"?13011711:_?15909198:g?F.kingCape:F.knightTrim,w=s==="king_fire"?9379092:s==="king_ice"?2507870:s==="king_lightning"?2760525:_?6033700:g?F.kingCape:F.championCape,T=s==="king_fire"?16739108:s==="king_ice"?8122111:s==="king_lightning"?12029183:_?16770180:F.kingGold;if(g){const M=new Ne(new Lt(.62,.82,24),new it({color:T,transparent:!0,opacity:_?.65:.45,side:rt,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=.03,t.add(M)}O(r,.2,.4,.22,-.15,.2,0,F.ironDark,l),O(a,.2,.4,.22,.15,.2,0,F.ironDark,l),O(n,.6,.64,.42,0,.7,0,p,l),O(n,.24,.24,.34,-.4,.94,0,u,l),O(n,.24,.24,.34,.4,.94,0,u,l),O(n,.56,.86,.1,0,.62,-.26,w,l),O(n,.36,.36,.36,0,1.2,0,p,l),O(n,.42,.12,.42,0,1.42,0,T,void 0,T,1.3),g&&(O(n,.1,.18,.1,-.14,1.54,.14,T,void 0,T,1.6),O(n,.1,.24,.1,0,1.58,.14,T,void 0,T,1.8),O(n,.1,.18,.1,.14,1.54,.14,T,void 0,T,1.6)),_&&(O(n,.18,.24,.18,-.64,1.48,.05,16739108,void 0,16739108,2.5),O(n,.18,.24,.18,.64,1.48,.05,8122111,void 0,8122111,2.5),O(n,.2,.28,.2,0,1.92,-.05,13011711,void 0,13011711,2.6)),i.position.set(.42,.78,.12),O(i,.13,_?1.5:1.28,.16,0,.52,.22,g?T:F.steelBright,g?void 0:l,g?T:0,g?1.3:0),O(i,.4,.1,.14,0,-.04,.22,F.kingGold,l);break}}t.scale.setScalar(e);const f=s==="necromancer"||s==="skeleton"||s==="golem_clay"||s==="golem_stone"||s==="golem_blood";let d,m;if(s!=="necromancer"&&s!=="champion"&&s!=="king"&&s!=="king_fire"&&s!=="king_ice"&&s!=="king_lightning"&&s!=="omniking"&&s!=="dragon_fire"&&s!=="dragon_ice"&&s!=="dragon_lightning"){const _=tm(t,1.65,.9,f);d=_.hpBarBg,m=_.hpBarFill}return{root:t,body:n,weaponPivot:i,leftLeg:r,rightLeg:a,leftWing:o,rightWing:c,hpBarBg:d,hpBarFill:m,hitFlashMeshes:l.meshes,originalColors:l.colors}}function im(){const s=new Je;O(s,.56,.14,.34,0,.08,0,3878701),O(s,.24,.16,.24,.3,.09,.04,F.boneDark);const e=new Ne(new bi(.46,10),new it({color:5050388,transparent:!0,opacity:.75,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.025,s.add(e);const t=new Ne(new Lt(.48,.62,20),new it({color:F.necroGlow,transparent:!0,opacity:.85,side:rt,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.04,s.add(t),{mesh:s,ringMesh:t}}function sm(s){const e=new Je,t=3.2+s%3*.7,n=2.6+s%2*.8,i=2.8+(s+1)%2*.6,r=s%2===0?F.roofSlate:F.roofRed;return O(e,t+.25,.6,i+.25,0,.3,0,F.stoneDark),O(e,t,n,i,0,.6+n/2,0,F.plasterMuted),O(e,.18,n,i+.08,-t/2+.1,.6+n/2,0,F.woodDark),O(e,.18,n,i+.08,t/2-.1,.6+n/2,0,F.woodDark),O(e,t+.08,.18,i+.08,0,.6+n*.55,0,F.woodDark),O(e,t+.5,.45,i+.5,0,.6+n+.22,0,r),O(e,t*.78,.45,i+.45,0,.6+n+.66,0,r),O(e,t*.45,.45,i+.4,0,.6+n+1.1,0,r),O(e,.55,1.4,.55,t*.28,.6+n+1.2,-i*.2,F.stoneLight),O(e,.48,.58,.1,-t*.22,.6+n*.52,i/2+.04,F.windowWarm,void 0,F.windowWarm,1.1),O(e,.48,.58,.1,t*.22,.6+n*.52,i/2+.04,F.windowWarm,void 0,F.windowWarm,1.1),O(e,.68,1.25,.12,0,.95,i/2+.04,F.woodDark),e}function rm(s){const e=new Je,t=5.4+s%2*1.4;O(e,2.8,.8,2.8,0,.4,0,F.stoneDark),O(e,2.3,t,2.3,0,.8+t/2,0,F.stoneLight),O(e,2.8,.45,2.8,0,.8+t+.2,0,F.stoneDark);const n=.8+t+.68;for(const i of[-1.1,1.1])for(const r of[-1.1,1.1])O(e,.52,.58,.52,i,n,r,F.stoneLight);return O(e,.18,.85,.1,0,.8+t*.68,1.16,1052180),O(e,.72,1.55,.08,0,.8+t*.45,1.2,F.championCape),e}function am(){const s=new Je;return O(s,3.6,.4,3.8,0,.2,0,F.stoneDark),O(s,3,2.5,3.2,0,1.65,0,F.stoneLight),O(s,3.4,.35,3.6,0,3.05,0,F.stoneDark),O(s,2.3,.5,2.6,0,3.45,0,F.stoneLight),O(s,1.05,1.7,.2,0,1.25,1.56,791568),O(s,.45,.9,.08,0,1.1,1.66,F.necroGlow,void 0,F.necroGlow,.85),O(s,.36,2.4,.36,-1.15,1.6,1.62,F.stoneDark),O(s,.36,2.4,.36,1.15,1.6,1.62,F.stoneDark),s}function om(){const s=new Je;return O(s,.8,3,.8,-1.5,1.5,0,F.stoneLight),O(s,.8,3,.8,1.5,1.5,0,F.stoneLight),O(s,4,.65,.85,0,3.2,0,F.stoneDark),O(s,1.2,.45,.7,-1.1,3.75,0,F.stoneLight),s}function lm(s){const e=new Je,t=[],n=44;for(let r=0;r<n;r++){const a=r/n*Math.PI*2,o=s+1.8+r%3*.95,c=Math.cos(a)*o,l=Math.sin(a)*o;if(r%5===0){const h=new Je;h.position.set(c,0,l),O(h,1.15,.5,1.15,0,.25,0,F.stoneDark),O(h,.8,2.3,.8,0,1.55,0,F.stoneLight),O(h,1.05,.28,1.05,0,2.8,0,F.ironDark),O(h,.5,.44,.5,0,3.1,0,15232044,void 0,15232044,2.6);const f=new gl(15236410,18,18,1.7);f.position.set(0,3.5,0),h.add(f),t.push(f),e.add(h)}else if(r%4===1){const h=new Je;h.position.set(c,0,l),h.rotation.y=r*1.3,O(h,.6,2.7,.6,0,1.35,0,F.woodDark),O(h,1.7,.3,.3,.55,2.45,0,F.woodDark),O(h,.3,.3,1.5,-.35,2.8,.4,F.woodDark),O(h,1.2,.25,.25,-.55,2,-.1,F.woodDark),e.add(h)}else if(r%4===2){const h=new Je;h.position.set(c,0,l),h.lookAt(0,0,0),O(h,3,1.15,.55,0,.58,0,F.stoneDark);for(let f=-1.1;f<=1.1;f+=.55)O(h,.08,1.05,.08,f,1.65,0,F.ironDark);O(h,2.6,.08,.1,0,1.9,0,F.ironDark),e.add(h)}else{const h=new Je;h.position.set(c,0,l),h.rotation.y=a+Math.PI/2,O(h,.85,1.2,.26,0,.6,0,F.stoneLight),O(h,.56,.26,.26,0,1.32,0,F.stoneLight),O(h,.5,.72,.2,1.05,.36,.2,F.stoneDark),e.add(h)}}const i=28;for(let r=0;r<i;r++){const a=r/i*Math.PI*2+.11,o=s+7.5+r%3*3.4,c=Math.cos(a)*o,l=Math.sin(a)*o;let h;r%7===0?h=rm(r):r%5===2?h=am():r%4===3?h=om():h=sm(r),h.position.set(c,0,l),h.lookAt(0,0,0),h.rotation.y+=(r%3-1)*.18,e.add(h)}for(let r=0;r<22;r++){const a=r/22*Math.PI*2+.2,o=s*(.45+r%4*.12),c=new Ne(yl,El(r%2===0?2499626:2170660));c.scale.set(1.8+r%2*.8,.06,1.4+(r+1)%2*.6),c.position.set(Math.cos(a)*o,.02,Math.sin(a)*o),c.rotation.y=r*.7%Math.PI,c.receiveShadow=!0,e.add(c)}return{group:e,braziers:t}}class cm{constructor(e){V(this,"renderer");V(this,"scene");V(this,"camera");V(this,"arenaRadius",32);V(this,"camOffset",new N(26,31,26));V(this,"camTarget",new N(0,0,0));V(this,"frustumSize",25.5);V(this,"shakeIntensity",0);V(this,"reticleGroup");V(this,"reticleRing");V(this,"reticleAoeRing");V(this,"shieldGroup");V(this,"debugGroup");V(this,"debugEnabled",!1);V(this,"braziers");V(this,"elapsed",0);V(this,"handleResize",()=>{const e=window.innerWidth/window.innerHeight;this.camera.left=-this.frustumSize*e/2,this.camera.right=this.frustumSize*e/2,this.camera.top=this.frustumSize/2,this.camera.bottom=-this.frustumSize/2,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)});this.renderer=new em({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Go,this.renderer.toneMapping=Vo,this.renderer.toneMappingExposure=1.08,this.scene=new rh,this.scene.background=new Fe(789263),this.scene.fog=new ga(789263,.0082);const t=window.innerWidth/window.innerHeight;this.camera=new Ma(-this.frustumSize*t/2,this.frustumSize*t/2,this.frustumSize/2,-this.frustumSize/2,.1,165),this.camera.position.copy(this.camOffset),this.camera.lookAt(this.camTarget);const n=new dh(7240857,1774872,.75);this.scene.add(n);const i=new lo(12767472,1.55);i.position.set(22,42,16),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.camera.near=2,i.shadow.camera.far=120;const r=46;i.shadow.camera.left=-r,i.shadow.camera.right=r,i.shadow.camera.top=r,i.shadow.camera.bottom=-r,i.shadow.bias=-8e-4,this.scene.add(i);const a=new lo(10112059,.65);a.position.set(-28,18,-24),this.scene.add(a);const o=this.createStoneTileTexture();o.wrapS=ki,o.wrapT=ki,o.repeat.set(42,42);const c=new In(180,180),l=new ia({map:o,roughness:.95,metalness:.05}),h=new Ne(c,l);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,this.scene.add(h);const f=new Ne(new Lt(this.arenaRadius-.22,this.arenaRadius+.14,80),new it({color:6043180,transparent:!0,opacity:.52,side:rt}));f.rotation.x=-Math.PI/2,f.position.y=.03,this.scene.add(f);const d=new gh(this.arenaRadius*2,26,3353899,2236194);d.position.y=.015,(Array.isArray(d.material)?d.material:[d.material]).forEach(T=>{T.transparent=!0,T.opacity=.25}),this.scene.add(d);const _=lm(this.arenaRadius);this.scene.add(_.group),this.braziers=_.braziers,this.reticleGroup=new Je,this.reticleRing=new Ne(new Lt(.45,.62,24),new it({color:F.necroGlow,transparent:!0,opacity:.9,side:rt,depthWrite:!1})),this.reticleRing.rotation.x=-Math.PI/2,this.reticleRing.position.y=.06,this.reticleGroup.add(this.reticleRing);const g=new Ne(new bi(.14,12),new it({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.07,this.reticleGroup.add(g),this.reticleAoeRing=new Ne(new Lt(.92,1,32),new it({color:F.necroGlow,transparent:!0,opacity:.38,side:rt,depthWrite:!1})),this.reticleAoeRing.rotation.x=-Math.PI/2,this.reticleAoeRing.position.y=.05,this.reticleAoeRing.visible=!1,this.reticleGroup.add(this.reticleAoeRing),this.scene.add(this.reticleGroup),this.shieldGroup=new Je,this.shieldGroup.visible=!1;const p=new Jt(.16,.56,.12),u=new ia({color:F.bone,emissive:3894872,emissiveIntensity:.9,flatShading:!0});for(let T=0;T<6;T++){const M=T/6*Math.PI*2,C=new Ne(p,u);C.position.set(Math.cos(M)*1.15,.95,Math.sin(M)*1.15),C.rotation.y=-M,C.rotation.z=.25,this.shieldGroup.add(C)}const w=new Ne(new Lt(.95,1.15,24),new it({color:8120516,transparent:!0,opacity:.45,side:rt,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.y=.08,this.shieldGroup.add(w),this.scene.add(this.shieldGroup),this.debugGroup=new Je,this.scene.add(this.debugGroup),window.addEventListener("resize",this.handleResize)}createStoneTileTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.fillStyle="#18161a",n.fillRect(0,0,128,128);const i=[[2,2,60,60,"#201e23"],[66,2,60,60,"#1d1b20"],[2,66,60,60,"#1c1a1f"],[66,66,60,60,"#222025"]];for(const[a,o,c,l,h]of i)n.fillStyle=h,n.fillRect(a,o,c,l),n.strokeStyle="#110f13",n.lineWidth=2,n.strokeRect(a,o,c,l),n.fillStyle="rgba(255,245,220,0.035)",n.fillRect(a+6,o+8,12,6),n.fillStyle="rgba(0,0,0,0.14)",n.fillRect(a+34,o+38,14,10);const r=new lh(t);return r.magFilter=Wt,r.minFilter=Sc,r}addShake(e){this.shakeIntensity=Math.min(.85,Math.max(this.shakeIntensity,e))}setReticle(e,t,n,i){this.reticleGroup.position.set(e,0,t),this.reticleRing.material.color.setHex(n),i&&i>0?(this.reticleAoeRing.visible=!0,this.reticleAoeRing.scale.set(i,i,1),this.reticleAoeRing.material.color.setHex(n)):this.reticleAoeRing.visible=!1}updateCamera(e,t,n){this.elapsed+=n;const i=1-Math.exp(-7.5*n);this.camTarget.x+=(e-this.camTarget.x)*i,this.camTarget.z+=(t-this.camTarget.z)*i;let r=0,a=0;this.shakeIntensity>.005?(r=(Math.random()-.5)*this.shakeIntensity,a=(Math.random()-.5)*this.shakeIntensity,this.shakeIntensity*=Math.exp(-10*n)):this.shakeIntensity=0,this.camera.position.set(this.camTarget.x+this.camOffset.x+r,this.camOffset.y+a,this.camTarget.z+this.camOffset.z),this.camera.lookAt(this.camTarget.x,0,this.camTarget.z);for(let o=0;o<this.braziers.length;o++)this.braziers[o].intensity=15+Math.sin(this.elapsed*7.3+o*2.1)*2.8;this.reticleRing.rotation.z=this.elapsed*1.4}worldToScreen(e,t,n){const i=new N(e,t,n);return i.project(this.camera),{sx:(i.x*.5+.5)*window.innerWidth,sy:(-i.y*.5+.5)*window.innerHeight}}screenToGround(e,t){const n=e/window.innerWidth*2-1,i=-(t/window.innerHeight)*2+1,r=new mh;r.setFromCamera(new ze(n,i),this.camera);const a=new bn(new N(0,1,0),0),o=new N;return r.ray.intersectPlane(a,o),{x:o.x,z:o.z}}render(){this.renderer.render(this.scene,this.camera)}}class hm{constructor(){V(this,"ctx",null);V(this,"muted",!1)}ensureContext(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}toggleMute(){return this.muted=!this.muted,this.muted}playMissile(){const e=this.ensureContext();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(190,t+.12),i.gain.setValueAtTime(.08,t),i.gain.exponentialRampToValueAtTime(.001,t+.13),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.14)}playFirestorm(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,.36,380,.16);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(38,t+.35),i.gain.setValueAtTime(.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.38)}playFrostNova(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[880,1180,1480].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type="sine",r.frequency.setValueAtTime(n,t+i*.03),r.frequency.exponentialRampToValueAtTime(n*.65,t+.3+i*.03),a.gain.setValueAtTime(.05,t+i*.03),a.gain.exponentialRampToValueAtTime(.001,t+.32+i*.03),r.connect(a).connect(e.destination),r.start(t+i*.03),r.stop(t+.34+i*.03)})}playLightning(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,.18,2200,.11);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="square",n.frequency.setValueAtTime(920,t),n.frequency.exponentialRampToValueAtTime(220,t+.16),i.gain.setValueAtTime(.06,t),i.gain.exponentialRampToValueAtTime(.001,t+.17),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.18)}playBoneShield(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[220,330,440].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t+i*.04),a.gain.setValueAtTime(.07,t+i*.04),a.gain.exponentialRampToValueAtTime(.001,t+.25+i*.04),r.connect(a).connect(e.destination),r.start(t+i*.04),r.stop(t+.27+i*.04)})}playRaiseSkeleton(){const e=this.ensureContext();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(165,t),n.frequency.exponentialRampToValueAtTime(340,t+.18),i.gain.setValueAtTime(.055,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.21)}playCorpseExplosion(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,.28,500,.17);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(180,t),n.frequency.exponentialRampToValueAtTime(42,t+.25),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.26),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.28)}playHit(e=!1){const t=this.ensureContext();if(!t)return;const n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type=e?"sawtooth":"triangle",i.frequency.setValueAtTime(e?120:210,n),i.frequency.exponentialRampToValueAtTime(55,n+.07),r.gain.setValueAtTime(e?.07:.035,n),r.gain.exponentialRampToValueAtTime(.001,n+.08),i.connect(r).connect(t.destination),i.start(n),i.stop(n+.09)}playBossHorn(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[110,165].forEach(n=>{const i=e.createOscillator(),r=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(n,t),i.frequency.linearRampToValueAtTime(n*.92,t+.85),r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.08,t+.12),r.gain.exponentialRampToValueAtTime(.001,t+.9),i.connect(r).connect(e.destination),i.start(t),i.stop(t+.92)})}playVictory(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[220,277.18,329.63,440].forEach((n,i)=>{const r=e.createOscillator(),a=e.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t+i*.11),a.gain.setValueAtTime(.08,t+i*.11),a.gain.exponentialRampToValueAtTime(.001,t+i*.11+.45),r.connect(a).connect(e.destination),r.start(t+i*.11),r.stop(t+i*.11+.48)})}noiseBurst(e,t,n,i){const r=Math.floor(e.sampleRate*t),a=e.createBuffer(1,r,e.sampleRate),o=a.getChannelData(0);for(let d=0;d<r;d++)o[d]=(Math.random()*2-1)*(1-d/r);const c=e.createBufferSource();c.buffer=a;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=n;const h=e.createGain(),f=e.currentTime;h.gain.setValueAtTime(i,f),h.gain.exponentialRampToValueAtTime(.001,f+t),c.connect(l).connect(h).connect(e.destination),c.start(f)}}const bt=new hm;class dm{constructor(e=2.5){V(this,"cellSize");V(this,"invCellSize");V(this,"cells",new Map);V(this,"pool",[]);this.cellSize=e,this.invCellSize=1/e}hashKey(e,t){return e+32768<<16^t+32768}clear(){for(const e of this.cells.values())e.length=0,this.pool.push(e);this.cells.clear()}insert(e){const t=Math.floor(e.x*this.invCellSize),n=Math.floor(e.z*this.invCellSize),i=this.hashKey(t,n);let r=this.cells.get(i);r||(r=this.pool.pop()??[],this.cells.set(i,r)),r.push(e)}queryRadius(e,t,n,i=[]){i.length=0;const r=Math.floor((e-n)*this.invCellSize),a=Math.floor((e+n)*this.invCellSize),o=Math.floor((t-n)*this.invCellSize),c=Math.floor((t+n)*this.invCellSize),l=n*n;for(let h=r;h<=a;h++)for(let f=o;f<=c;f++){const d=this.cells.get(this.hashKey(h,f));if(d)for(let m=0;m<d.length;m++){const _=d[m];if(_.dead)continue;const g=_.x-e,p=_.z-t;g*g+p*p<=l&&i.push(_)}}return i}getOccupiedCells(){const e=[];for(const[t,n]of this.cells.entries()){if(n.length===0)continue;const i=n[0],r=Math.floor(i.x*this.invCellSize),a=Math.floor(i.z*this.invCellSize);e.push({cx:r,cz:a,count:n.length})}return e}}const um=new Jt(.16,.16,.16),fm=new Jt(.28,.24,.56);class pm{constructor(e,t,n,i){V(this,"units",[]);V(this,"unitMap",new Map);V(this,"corpses",[]);V(this,"projectiles",[]);V(this,"lingeringZones",[]);V(this,"telegraphs",[]);V(this,"particles",[]);V(this,"transients",[]);V(this,"floatingTexts",[]);V(this,"grid",new dm(2.5));V(this,"neighborScratch",[]);V(this,"targetScratch",[]);V(this,"nextId",1);V(this,"player",null);V(this,"activeBoss",null);V(this,"running",!1);V(this,"paused",!0);V(this,"campaignState");V(this,"activeNode",null);V(this,"mana",100);V(this,"maxMana",100);V(this,"activeSpell","magic_missile");V(this,"spellCooldowns",{magic_missile:0,firestorm:0,frost_nova:0,chain_lightning:0});V(this,"shieldActiveTimer",0);V(this,"shieldHp",0);V(this,"shieldCooldown",0);V(this,"explosionCooldown",0);V(this,"recallTimer",0);V(this,"stance","aggressive");V(this,"battleElapsed",0);V(this,"waveIndex",0);V(this,"totalWaves",3);V(this,"waveTimer",0);V(this,"bossSpawned",!1);V(this,"bossReinforceTimer",10);V(this,"skirmishWaveTimer",0);V(this,"skirmishWaveNum",1);V(this,"battleEnded",!1);V(this,"lowManaToastTimer",0);V(this,"regenTickDisplayTimer",0);V(this,"siphonHealAccum",0);V(this,"siphonToastTimer",0);V(this,"debugLines",null);V(this,"debugCellsGroup",new Je);V(this,"titleFireActive",!1);V(this,"titleFireGroup",new Je);V(this,"titleFireLight",null);V(this,"titleEmberTimer",0);V(this,"omniCycleIdx",0);V(this,"lastGamepadConnected",!1);this.arena=e,this.input=t,this.floatingLayer=n,this.callbacks=i,this.arena.debugGroup.add(this.debugCellsGroup),this.arena.scene.add(this.titleFireGroup)}setActiveSpell(e){this.campaignState&&this.campaignState.unlockedSpells.includes(e)&&(this.activeSpell=e)}toggleDebug(){return this.arena.debugEnabled=!this.arena.debugEnabled,this.arena.debugGroup.visible=this.arena.debugEnabled,this.arena.debugEnabled}startBackgroundShowcase(){this.clearArena(),this.running=!0,this.paused=!0,this.titleFireActive=!0,this.titleEmberTimer=0,this.player=this.spawnUnit("necromancer","player",0,0);for(let t=0;t<8;t++){const n=t/8*Math.PI*2;this.spawnUnit("skeleton","player",Math.cos(n)*3.8,Math.sin(n)*3.8)}for(let t=0;t<10;t++){const n=t/10*Math.PI*2+.3,i=t%4===0?"mage":t%3===0?"knight":"militia";this.spawnUnit(i,"enemy",Math.cos(n)*11.5,Math.sin(n)*11.5)}const e=[16731412,16743204,16758832];for(let t=0;t<12;t++){const n=t/12*Math.PI*2,i=t%2===0?7.2:14.5,r=Math.cos(n)*i,a=Math.sin(n)*i,o=new Je;o.position.set(r,0,a),o.userData.phase=t*1.1;const c=new Ne(new Jt(.95,2.2,.95),new it({color:e[t%3],transparent:!0,opacity:.78}));c.position.y=1.1,o.add(c);const l=new Ne(new Jt(.5,1.45,.5),new it({color:16769658,transparent:!0,opacity:.9}));l.position.y=.75,o.add(l),this.titleFireGroup.add(o)}this.titleFireLight=new gl(16739108,48,38,1.4),this.titleFireLight.position.set(0,5.5,0),this.titleFireGroup.add(this.titleFireLight)}startBattle(e,t){this.input.resetAll(),this.clearArena(),this.campaignState=e,this.activeNode=t,this.running=!0,this.paused=!1,this.battleEnded=!1,this.battleElapsed=0,this.waveIndex=0,this.bossSpawned=!1,this.bossReinforceTimer=10,this.activeBoss=null,this.skirmishWaveNum=1,this.skirmishWaveTimer=14,this.stance="aggressive",this.recallTimer=0,this.lowManaToastTimer=0,this.regenTickDisplayTimer=0,this.siphonHealAccum=0,this.siphonToastTimer=0,this.maxMana=100+e.manaRegenBonus*4,this.mana=this.maxMana,this.activeSpell=e.unlockedSpells[0]??"magic_missile",this.spellCooldowns={magic_missile:0,firestorm:0,frost_nova:0,chain_lightning:0},this.shieldActiveTimer=0,this.shieldHp=0,this.shieldCooldown=0,this.explosionCooldown=0,this.player=this.spawnUnit("necromancer","player",0,0),this.player.maxHp=gr.necromancer.maxHp+e.maxHpBonus,this.player.hp=this.player.maxHp,e.golems.forEach((i,r)=>{const a=r/Math.max(1,e.golems.length)*Math.PI*2+.5,o=i.variant==="clay"?"golem_clay":i.variant==="stone"?"golem_stone":"golem_blood",c=this.spawnUnit(o,"player",Math.cos(a)*2.8,Math.sin(a)*2.8);c.maxHp=i.maxHp,c.hp=Math.min(i.maxHp,Math.max(40,i.hp)),c.golemVariant=i.variant,c.golemInfusion=i.infusion});const n=Math.min(e.skeletonCap,e.startingSkeletons);for(let i=0;i<n;i++){const r=i/Math.max(1,n)*Math.PI*2,a=2+i%3*.9;this.spawnUnit("skeleton","player",Math.cos(r)*a,Math.sin(r)*a)}e.mode==="skirmish"?(this.totalWaves=999,this.spawnDefenderRing(18,4,3,5,13.5),this.callbacks.onBanner("MILESTONE 1 SKIRMISH — 20 SKELETONS VS 30 DEFENDERS")):t&&(this.totalWaves=t.type==="castle"?3:2+Math.min(2,Math.floor(t.tier/2)),this.waveTimer=.6,this.callbacks.onBanner(`INVADING ${t.name.toUpperCase()}`))}clearArena(){for(const e of this.units)this.arena.scene.remove(e.rig.root);this.units.length=0,this.unitMap.clear();for(const e of this.corpses)this.arena.scene.remove(e.mesh);this.corpses.length=0;for(const e of this.projectiles)this.arena.scene.remove(e.mesh);this.projectiles.length=0;for(const e of this.lingeringZones)this.arena.scene.remove(e.mesh);this.lingeringZones.length=0;for(const e of this.telegraphs)this.arena.scene.remove(e.mesh);this.telegraphs.length=0;for(const e of this.particles)this.arena.scene.remove(e.mesh);this.particles.length=0;for(const e of this.transients)this.arena.scene.remove(e.mesh);this.transients.length=0;for(const e of this.floatingTexts)e.el.remove();for(this.floatingTexts.length=0;this.titleFireGroup.children.length>0;)this.titleFireGroup.remove(this.titleFireGroup.children[0]);this.titleFireLight=null,this.titleFireActive=!1,this.arena.shieldGroup.visible=!1,this.grid.clear()}spawnUnit(e,t,n,i){var m,_;const r=gr[e],a=nm(e,r.scale);a.root.position.set(n,0,i),this.arena.scene.add(a.root);const o=((m=this.campaignState)==null?void 0:m.difficulty)==="easy"?.1:.14,c=Math.max(1,((_=this.campaignState)==null?void 0:_.realmLevel)??1),l=t==="enemy"&&this.activeNode?1+this.activeNode.tier*o:1,h=t==="enemy"?1+(c-1)*.24:1,f=t==="enemy"?1+(c-1)*.16:1,d={id:this.nextId++,kind:e,faction:t,x:n,z:i,vx:0,vz:0,facing:0,hp:Math.round(r.maxHp*l*h),maxHp:Math.round(r.maxHp*l*h),radius:r.radius,speed:r.speed,damage:Math.round(r.damage*(1+(l-1)*.65)*f),attackRange:r.attackRange,attackCooldown:r.attackCooldown,attackTimer:Math.random()*.35,armor:r.armor,threatPriority:r.threatPriority,targetId:null,assignedAttackers:0,hitFlash:0,swingAnim:0,walkPhase:Math.random()*Math.PI*2,slowTimer:0,stunTimer:0,specialTimer:2.5+Math.random()*2,dead:!1,rig:a};return this.units.push(d),this.unitMap.set(d.id,d),d}spawnDefenderRing(e,t,n,i,r=18){const a=[];for(let l=0;l<e;l++)a.push("militia");for(let l=0;l<t;l++)a.push("knight");for(let l=0;l<n;l++)a.push("cleric");for(let l=0;l<i;l++)a.push("mage");const o=a.length,c=Math.random()*Math.PI*2;for(let l=0;l<o;l++){const h=a[l],f=c+l/o*Math.PI*2+(Math.random()-.5)*.18,d=h==="mage"||h==="cleric"?2.4:h==="knight"?-.6:.4,m=Math.min(this.arena.arenaRadius-1.5,r+d);this.spawnUnit(h,"enemy",Math.cos(f)*m,Math.sin(f)*m)}}spawnNextCampaignWave(){var c;if(!this.activeNode)return;this.waveIndex++;const e=this.activeNode.tier,t=this.waveIndex,n=Math.floor((Math.max(1,((c=this.campaignState)==null?void 0:c.realmLevel)??1)-1)/3),i=8+e*2+t*2+Math.min(6,n*2),r=(e>=1||t>=2?1+e+Math.floor(t/2):0)+Math.min(4,n),a=(e>=1?1+Math.floor((e+t)/2):t>=2?1:0)+Math.min(2,Math.floor(n/2)),o=1+Math.floor((e+t)/2)+Math.min(3,Math.floor(n/2));this.spawnDefenderRing(i,r,a,o,24.5),this.callbacks.onBanner(`WAVE ${this.waveIndex} / ${this.totalWaves}`)}spawnNodeBoss(){if(!this.activeNode)return;this.bossSpawned=!0;const e=this.activeNode.type==="castle",t=this.activeNode.type==="dragon_lair";let n="champion";if(e){const o=this.activeNode.kingElement??this.campaignState.activeKingElement;n=o==="omni"?"omniking":o==="ice"?"king_ice":o==="lightning"?"king_lightning":"king_fire"}else t&&(n=this.activeNode.dragonElement==="ice"?"dragon_ice":this.activeNode.dragonElement==="lightning"?"dragon_lightning":"dragon_fire");const i=Math.random()*Math.PI*2,r=21,a=this.spawnUnit(n,"enemy",Math.cos(i)*r,Math.sin(i)*r);a.isBoss=!0,a.bossName=this.activeNode.bossName,this.activeBoss=a,this.spawnDefenderRing(e?8:5,e?4:2,e?2:1,e?3:2,23.5),bt.playBossHorn(),this.arena.addShake(n==="omniking"?.85:t?.65:.45),this.callbacks.onBanner(n==="omniking"?`FINAL BOSS — ${a.bossName.toUpperCase()}!`:e?`SIEGE CLIMAX: ${a.bossName.toUpperCase()}!`:t?`ANCIENT DRAGON DESCENDS: ${a.bossName.toUpperCase()}!`:`CHAMPION ARRIVES: ${a.bossName.toUpperCase()}!`)}update(e){var i,r;const t=Math.min(.05,e);if(!this.running){this.arena.render();return}if(this.paused){if(this.battleElapsed+=t,this.titleFireActive){this.titleFireLight&&(this.titleFireLight.intensity=44+Math.sin(this.battleElapsed*9.5)*10);for(const c of this.titleFireGroup.children)if(c instanceof Je){const l=c.userData.phase??0,h=.8+Math.sin(this.battleElapsed*8+l)*.3;c.scale.set(1,h,1),c.rotation.y+=t*1.2}if(this.titleEmberTimer-=t,this.titleEmberTimer<=0){this.titleEmberTimer=.09;const c=Math.random()*Math.PI*2,l=4+Math.random()*12;this.spawnBurstParticles(Math.cos(c)*l,.8,Math.sin(c)*l,Math.random()>.4?16743204:16765286,2,2.4)}this.updateParticles(t)}const a=Math.cos(this.battleElapsed*.22)*3,o=Math.sin(this.battleElapsed*.22)*3;this.arena.updateCamera(a,o,t),this.arena.render();return}this.battleElapsed+=t,this.campaignState&&(this.campaignState.runTimeSeconds+=t),this.grid.clear();for(let a=0;a<this.units.length;a++){const o=this.units[a];o.dead||(o.assignedAttackers=0,this.grid.insert(o))}const n=this.player;if(n&&!n.dead){this.lowManaToastTimer>0&&(this.lowManaToastTimer=Math.max(0,this.lowManaToastTimer-t));const a=this.campaignState.hpRegen;if(a>0){if(n.hp<n.maxHp){const M=n.hp;n.hp=Math.min(n.maxHp,n.hp+a*t),this.regenTickDisplayTimer+=t,this.regenTickDisplayTimer>=2.2&&n.hp>M&&(this.regenTickDisplayTimer=0,this.spawnFloatText(n.x,2,n.z,`+${Math.max(1,Math.round(a*2))}`,"#62e688"))}for(let M=0;M<this.units.length;M++){const C=this.units[M];if(!(C.dead||C.faction!=="player"||C.kind==="necromancer")&&C.hp<C.maxHp){const b=C.golemVariant?.85:.45;C.hp=Math.min(C.maxHp,C.hp+a*b*t)}}}this.siphonHealAccum>0&&(this.siphonToastTimer-=t,this.siphonToastTimer<=0&&(this.spawnFloatText(n.x+.35,2.15,n.z,`+${Math.round(this.siphonHealAccum)} SIPHON`,"#78e08f"),this.siphonHealAccum=0,this.siphonToastTimer=.55));const o=this.input.poll(n.x,n.z);if(this.lastGamepadConnected=o.gamepadConnected,o.toggleDebugPressed&&this.toggleDebug(),o.toggleStancePressed&&(this.stance=this.stance==="aggressive"?"defensive":"aggressive",this.callbacks.onBanner(this.stance==="aggressive"?"HORDE STANCE: AGGRESSIVE SWARM":"HORDE STANCE: DEFENSIVE GUARD")),o.recallHordePressed&&(this.recallTimer=2.6,this.spawnRingVfx(n.x,n.z,5.2,F.necroGlow,.45),this.callbacks.onBanner("RECALLING UNDEAD HORDE!"),bt.playRaiseSkeleton()),o.directSpellIndex!==null){const M=fn[o.directSpellIndex];M&&this.campaignState.unlockedSpells.includes(M)&&(this.activeSpell=M)}else if(o.cycleSpellDelta!==0&&this.campaignState.unlockedSpells.length>1){const M=this.campaignState.unlockedSpells,b=(Math.max(0,M.indexOf(this.activeSpell))+o.cycleSpellDelta+M.length)%M.length;this.activeSpell=M[b]}n.vx=o.moveX*n.speed,n.vz=o.moveZ*n.speed,n.x+=n.vx*t,n.z+=n.vz*t,this.clampToArena(n);const c=o.aimX-n.x,l=o.aimZ-n.z,h=Math.hypot(c,l),f=22;let d=o.aimX,m=o.aimZ;h>f&&(d=n.x+c/h*f,m=n.z+l/h*f),n.facing=Math.atan2(d-n.x,m-n.z);const _=un[this.activeSpell],g=this.campaignState.spellLevels[this.activeSpell]??1,p=_i(this.activeSpell,g),u=_.tierColors[Math.min(2,g-1)];this.arena.setReticle(d,m,u,p.aoeRadius);const w=(r=(i=this.activeNode)==null?void 0:i.modifier)!=null&&r.includes("Arcane Leyline")?4.5:0,T=11+this.campaignState.manaRegenBonus+w;this.mana=Math.min(this.maxMana,this.mana+T*t);for(const M of fn)this.spellCooldowns[M]>0&&(this.spellCooldowns[M]=Math.max(0,this.spellCooldowns[M]-t));this.shieldCooldown>0&&(this.shieldCooldown=Math.max(0,this.shieldCooldown-t)),this.explosionCooldown>0&&(this.explosionCooldown=Math.max(0,this.explosionCooldown-t)),this.recallTimer>0&&(this.recallTimer=Math.max(0,this.recallTimer-t)),this.shieldActiveTimer>0?(this.shieldActiveTimer=Math.max(0,this.shieldActiveTimer-t),this.arena.shieldGroup.visible=this.shieldActiveTimer>0&&this.shieldHp>0,this.arena.shieldGroup.position.set(n.x,0,n.z),this.arena.shieldGroup.rotation.y+=t*3.8,this.shieldActiveTimer<=0&&(this.shieldHp=0)):this.arena.shieldGroup.visible=!1,o.boneShieldPressed&&this.shieldCooldown<=0&&this.mana>=20&&(this.mana-=20,this.shieldActiveTimer=4.2,this.shieldHp=85+this.campaignState.maxHpBonus*.4,this.shieldCooldown=6.5,this.arena.shieldGroup.visible=!0,bt.playBoneShield(),this.spawnFloatText(n.x,2.2,n.z,"BONE SHIELD","#7be8c4")),o.corpseExplosionPressed&&this.explosionCooldown<=0&&this.mana>=12&&this.tryCorpseExplosion(d,m),o.castPrimary&&this.tryCastActiveSpell(n,d,m),this.arena.updateCamera(n.x,n.z,t)}if(this.updateWaveAndEconomy(t),this.battleEnded||this.paused){this.arena.render();return}if(this.updateUnitsAI(t),this.battleEnded||this.paused){this.arena.render();return}this.updateCorpses(t),this.updateProjectiles(t),this.updateLingeringZones(t),this.updateTelegraphs(t),this.updateParticles(t),this.updateTransients(t),this.updateFloatingTexts(t),this.updateVisualsAndCleanup(t),this.arena.debugEnabled&&this.renderDebugOverlay(),this.arena.render()}updateWaveAndEconomy(e){if(this.battleEnded)return;const t=this.countFaction("enemy");if(this.campaignState.mode==="skirmish"){if(this.skirmishWaveTimer-=e,this.skirmishWaveTimer<=0||t<=6){this.skirmishWaveNum++,this.skirmishWaveTimer=18;const i=this.skirmishWaveNum;this.spawnDefenderRing(10+Math.min(12,i*2),2+Math.min(5,Math.floor(i/2)),1+Math.min(3,Math.floor(i/2)),2+Math.min(5,Math.floor(i/2)),19),this.callbacks.onBanner(`SKIRMISH REINFORCEMENTS — WAVE ${i}`)}return}const n=this.campaignState.difficulty==="easy"?.14:.24;if(this.campaignState.royalGold=Math.min(100,this.campaignState.royalGold+e*n),this.campaignState.royalGold>=100){this.battleEnded=!0,this.paused=!0,this.input.resetAll(),this.callbacks.onDefeat("The Royal Gold Pool reached 100%. The Crown funded an unstoppable Crusade that overwhelmed your army.");return}this.bossSpawned?this.activeBoss&&!this.activeBoss.dead?(this.bossReinforceTimer-=e,this.bossReinforceTimer<=0&&t<=7&&(this.bossReinforceTimer=11.5,this.spawnDefenderRing(5,1,0,1,24.5))):this.activeBoss&&this.activeBoss.dead&&t<=2&&(this.battleEnded=!0,this.paused=!0,this.input.resetAll(),this.syncPersistentGolems(),bt.playVictory(),this.callbacks.onNodeVictory(this.activeNode)):(this.waveTimer-=e,this.waveIndex<this.totalWaves&&(this.waveTimer<=0||this.waveIndex>0&&t<=3)?(this.spawnNextCampaignWave(),this.waveTimer=15.5):this.waveIndex>=this.totalWaves&&(t<=4||this.waveTimer<=0)&&(this.spawnNodeBoss(),this.bossReinforceTimer=10.5))}syncPersistentGolems(){const e=this.units.filter(n=>!n.dead&&n.faction==="player"&&n.golemVariant!==void 0),t=this.campaignState.hpRegen>=4?.6:.4;this.campaignState.golems=e.map((n,i)=>({id:`g_${i}_${Date.now()}`,variant:n.golemVariant,name:n.golemVariant==="clay"?"Clay Colossus":n.golemVariant==="stone"?"Stone Monolith":"Blood Reaver",hp:Math.min(n.maxHp,Math.round(n.hp+n.maxHp*t)),maxHp:n.maxHp,infusion:n.golemInfusion}))}tryCastActiveSpell(e,t,n){const i=un[this.activeSpell],r=Math.max(1,Math.min(3,this.campaignState.spellLevels[this.activeSpell]??1)),a=_i(this.activeSpell,r),o=i.tierColors[r-1];if(this.spellCooldowns[this.activeSpell]>0)return;if(this.mana<a.manaCost){this.lowManaToastTimer<=0&&(this.lowManaToastTimer=.85,this.spawnFloatText(e.x,2.2,e.z,"LOW MANA","#5aa8ff"));return}this.mana-=a.manaCost,this.spellCooldowns[this.activeSpell]=a.cooldown,e.swingAnim=1;const c=Bi(this.activeSpell,r,this.campaignState.spellPower);if(this.activeSpell==="magic_missile"){const l=t-e.x,h=n-e.z,f=Math.atan2(h,l),d=24+(r-1)*2.5,m=a.bolts??1,_=r===2?.13:.11,g=r>=3?1:0;for(let p=0;p<m;p++){const u=(p-(m-1)/2)*_,w=f+u;this.spawnProjectile(e.x+Math.cos(w)*.75,e.z+Math.sin(w)*.75,Math.cos(w)*d,Math.sin(w)*d,c,"player",o,.52+(r-1)*.08,g,1+(r-1)*.28)}bt.playMissile()}else if(this.activeSpell==="firestorm"){const l=a.aoeRadius??3.4;if(this.spawnRingVfx(t,n,l,o,.58+r*.08),this.spawnFirePillarVfx(t,n,l*.48,o,4.2+r*1.1),r>=2&&(this.spawnRingVfx(t,n,l*.65,16755251,.45),this.spawnFirePillarVfx(t,n,l*.25,16768358,6)),r>=3){for(let f=0;f<4;f++){const d=f/4*Math.PI*2+Math.random()*.5,m=l*.6;this.spawnFirePillarVfx(t+Math.cos(d)*m,n+Math.sin(d)*m,1.15,16729368,5.2)}this.spawnRingVfx(t,n,l*1.06,16770180,.85)}this.spawnBurstParticles(t,.5,n,o,20+r*12,6.2+r*1.4),this.arena.addShake(.24+r*.14),bt.playFirestorm();const h=this.grid.queryRadius(t,n,l+1.5,[]);for(const f of h)f.faction==="enemy"&&!f.dead&&Math.hypot(f.x-t,f.z-n)<=l+f.radius&&this.damageUnit(f,c,r>=3?"#ffd05c":"#ff8647")}else if(this.activeSpell==="frost_nova"){const l=a.aoeRadius??3.8,h=a.slowDuration??3.5,f=a.freezeDuration??0,d=a.zoneDuration??0;this.spawnRingVfx(t,n,l,o,.65+r*.12),this.spawnBurstParticles(t,.45,n,o,18+r*10,5+r*1),r>=2&&this.spawnRingVfx(t,n,l*.6,16777215,.55),r>=3&&(this.spawnIceSpiresVfx(t,n,l*.78,8),this.arena.addShake(.32)),d>0&&this.spawnLingeringBlizzard(t,n,l,d,Math.max(8,Math.round(c*.24)),h,o),bt.playFrostNova();const m=this.grid.queryRadius(t,n,l+1.5,[]);for(const _ of m)_.faction==="enemy"&&!_.dead&&Math.hypot(_.x-t,_.z-n)<=l+_.radius&&(_.slowTimer=Math.max(_.slowTimer,h),f>0&&!_.isBoss&&(_.stunTimer=Math.max(_.stunTimer,f)),this.damageUnit(_,c,r>=3?"#d6f8ff":"#80dcff"))}else if(this.activeSpell==="chain_lightning"){const l=a.bounceRange??5.5,h=a.maxBounces??4,f=this.grid.queryRadius(t,n,l+1.5,[]).filter(p=>p.faction==="enemy"&&!p.dead);if(f.length===0){this.mana=Math.min(this.maxMana,this.mana+a.manaCost*.5),this.spawnRingVfx(t,n,1.8,o,.25),bt.playLightning();return}f.sort((p,u)=>Math.hypot(p.x-t,p.z-n)-Math.hypot(u.x-t,u.z-n));const d=new Set,m=[{fromX:e.x,fromZ:e.z,target:f[0],depth:0}];d.add(f[0].id),bt.playLightning(),this.arena.addShake(.16+r*.08);let _=0;const g=r>=3?2:1;for(;m.length>0&&_<h;){const p=m.shift(),u=p.target;if(u.dead)continue;_++,this.spawnLightningArc(p.fromX,p.fromZ,u.x,u.z,o,r>=2),r>=2&&this.spawnRingVfx(u.x,u.z,r>=3?2.1:1.4,o,.28);const w=Math.max(Math.round(c*.55),Math.round(c*(1-p.depth*.06)));this.damageUnit(u,w,r>=3?"#d4a6ff":"#8af0ff"),this.spawnBurstParticles(u.x,.9,u.z,o,5+r*2,3.6+r*.6);const T=this.grid.queryRadius(u.x,u.z,l,[]).filter(M=>M.faction==="enemy"&&!M.dead&&!d.has(M.id)).sort((M,C)=>Math.hypot(M.x-u.x,M.z-u.z)-Math.hypot(C.x-u.x,C.z-u.z));for(let M=0;M<Math.min(g,T.length);M++){const C=T[M];d.add(C.id),m.push({fromX:u.x,fromZ:u.z,target:C,depth:p.depth+1})}}}}tryCorpseExplosion(e,t){const r=this.corpses.filter(o=>!o.raised&&!o.exploded&&Math.hypot(o.x-e,o.z-t)<=10.5).sort((o,c)=>Math.hypot(o.x-e,o.z-t)-Math.hypot(c.x-e,c.z-t));if(r.length===0){this.spawnFloatText(e,1,t,"NO CORPSES NEAR RETICLE","#938a7a");return}this.mana-=12,this.explosionCooldown=1.3;const a=this.campaignState.spellPower;bt.playCorpseExplosion(),this.arena.addShake(.48);for(const o of r.slice(0,5)){o.exploded=!0,this.spawnRingVfx(o.x,o.z,6.4,14236466,.62),this.spawnRingVfx(o.x,o.z,6.4*.6,16743209,.45),this.spawnBurstParticles(o.x,.35,o.z,14698546,24,8.2),this.spawnBurstParticles(o.x,.35,o.z,F.bone,10,6.4);const c=this.grid.queryRadius(o.x,o.z,6.4+1.5,[]);for(const l of c)l.faction==="enemy"&&!l.dead&&Math.hypot(l.x-o.x,l.z-o.z)<=6.4+l.radius&&this.damageUnit(l,Math.round(64*a),"#ff5544")}}updateUnitsAI(e){var n;const t=this.player;for(let i=0;i<this.units.length;i++){const r=this.units[i];if(r.dead||r.kind==="necromancer")continue;if(r.slowTimer>0&&(r.slowTimer=Math.max(0,r.slowTimer-e)),r.stunTimer>0){r.stunTimer=Math.max(0,r.stunTimer-e),r.vx*=.8,r.vz*=.8;continue}r.attackTimer>0&&(r.attackTimer=Math.max(0,r.attackTimer-e)),r.specialTimer>0&&(r.specialTimer=Math.max(0,r.specialTimer-e));const a=r.faction==="player"?"enemy":"player";if(r.kind==="cleric"&&r.attackTimer<=0){const b=this.grid.queryRadius(r.x,r.z,7.5,this.targetScratch);let E=null,R=.88;for(const y of b)if(y.faction==="enemy"&&!y.dead){const x=y.hp/y.maxHp;x<R&&(R=x,E=y)}if(E){const y=Math.round(22+(((n=this.activeNode)==null?void 0:n.tier)??0)*5);E.hp=Math.min(E.maxHp,E.hp+y),r.attackTimer=r.attackCooldown,r.swingAnim=1,this.spawnRingVfx(E.x,E.z,1.3,F.clericGlow,.45),this.spawnFloatText(E.x,1.9,E.z,`+${y}`,"#ffe380")}}if(r.kind==="golem_clay"&&r.specialTimer<=0){r.specialTimer=5.5,this.spawnRingVfx(r.x,r.z,5.5,F.clayGlow,.55);const b=this.grid.queryRadius(r.x,r.z,5.5,this.targetScratch);for(const E of b)E.faction==="enemy"&&(E.targetId=r.id);this.spawnFloatText(r.x,2.3,r.z,"TAUNT","#e6b25e")}if(r.kind==="golem_stone"&&r.specialTimer<=0){const E=this.grid.queryRadius(r.x,r.z,3.6,this.targetScratch).filter(R=>R.faction==="enemy");if(E.length>=2){r.specialTimer=5,r.swingAnim=1,this.spawnRingVfx(r.x,r.z,3.6,F.stoneGlow,.5),this.arena.addShake(.25),bt.playHit(!0);for(const R of E)R.stunTimer=Math.max(R.stunTimer,1.4),this.damageUnit(R,26,"#87e5f5")}}if((r.kind==="champion"||r.kind==="king"||r.kind==="king_fire"||r.kind==="king_ice"||r.kind==="king_lightning"||r.kind==="omniking")&&r.specialTimer<=0){const b=t&&!t.dead?t:r;if(r.swingAnim=1,r.kind==="king_fire"){r.specialTimer=4.6;for(let E=0;E<3;E++){const R=E/3*Math.PI*2+this.battleElapsed;this.spawnTelegraphAoE(b.x+Math.cos(R)*3.2,b.z+Math.sin(R)*3.2,3.4,1.1,r.damage,"enemy",16739108)}}else if(r.kind==="king_ice")r.specialTimer=5,this.spawnTelegraphAoE(b.x,b.z,5.2,1.25,r.damage,"enemy",7260656);else if(r.kind==="king_lightning"){r.specialTimer=4.1;for(let E=0;E<4;E++)this.spawnTelegraphAoE(b.x+(Math.random()-.5)*9,b.z+(Math.random()-.5)*9,2.6,.95,r.damage,"enemy",12621055)}else if(r.kind==="omniking"){r.specialTimer=3.8;const E=this.omniCycleIdx++%3;if(E===0)for(let R=0;R<4;R++){const y=R/4*Math.PI*2+this.battleElapsed;this.spawnTelegraphAoE(b.x+Math.cos(y)*3.8,b.z+Math.sin(y)*3.8,3.6,1.1,r.damage,"enemy",16739108)}else if(E===1)this.spawnTelegraphAoE(b.x,b.z,5.8,1.2,r.damage,"enemy",7260656);else for(let R=0;R<5;R++)this.spawnTelegraphAoE(b.x+(Math.random()-.5)*10,b.z+(Math.random()-.5)*10,2.7,.9,r.damage,"enemy",12621055)}else r.specialTimer=r.kind==="king"?4.8:6.2,this.spawnTelegraphAoE(b.x,b.z,r.kind==="king"?4.2:3.2,1.15,r.kind==="king"?38:26,"enemy",14236466)}if((r.kind==="dragon_fire"||r.kind==="dragon_ice"||r.kind==="dragon_lightning")&&r.specialTimer<=0){const b=t&&!t.dead?t:r;if(r.swingAnim=1,r.kind==="dragon_fire"){r.specialTimer=5;const E=b.x-r.x,R=b.z-r.z,y=Math.atan2(R,E);for(let x=-1;x<=1;x++){const P=y+x*.36,k=5.5+(x===0?1.5:0);this.spawnTelegraphAoE(r.x+Math.cos(P)*k,r.z+Math.sin(P)*k,3.2,1.1,30,"enemy",16739108)}}else if(r.kind==="dragon_ice")r.specialTimer=5.4,this.spawnTelegraphAoE(b.x,b.z,4.8,1.25,28,"enemy",7260656);else{r.specialTimer=4.4;for(let E=0;E<3;E++){const R=(Math.random()-.5)*8,y=(Math.random()-.5)*8;this.spawnTelegraphAoE(b.x+R,b.z+y,2.5,.95,28,"enemy",12029183)}}}const o=r.faction==="player"?this.stance==="defensive"?9:18:22,c=this.grid.queryRadius(r.x,r.z,o,this.targetScratch);let l=null,h=-1;if(r.faction==="enemy"&&r.targetId!==null){const b=this.unitMap.get(r.targetId);b&&!b.dead&&b.kind==="golem_clay"&&Math.hypot(b.x-r.x,b.z-r.z)<6.5&&(l=b)}if(!l)for(let b=0;b<c.length;b++){const E=c[b];if(E.faction!==a||E.dead)continue;const R=E.x-r.x,y=E.z-r.z,x=Math.max(.65,R*R+y*y);let P=E.threatPriority/(x*(1+E.assignedAttackers));E.id===r.targetId&&(P*=1.18),P>h&&(h=P,l=E)}if(!l&&(r.faction==="enemy"||this.stance==="aggressive"))for(let b=0;b<this.units.length;b++){const E=this.units[b];if(E.faction!==a||E.dead)continue;const R=E.x-r.x,y=E.z-r.z,x=Math.max(1,R*R+y*y),P=E.threatPriority/(x*(1+E.assignedAttackers));P>h&&(h=P,l=E)}l?(r.targetId=l.id,l.assignedAttackers++):r.targetId=null;let f=0,d=0;const m=r.radius*2.55,_=this.grid.queryRadius(r.x,r.z,m,this.neighborScratch);for(let b=0;b<_.length;b++){const E=_[b];if(E.id===r.id||E.dead)continue;const R=r.x-E.x,y=r.z-E.z,x=Math.hypot(R,y),P=r.radius+E.radius+.14;if(x<P){const k=(P-x)/Math.max(.05,P);x>.001?(f+=R/x*k*4.4,d+=y/x*k*4.4):(f+=(Math.random()-.5)*3,d+=(Math.random()-.5)*3)}}if(r.faction==="player"&&t&&!t.dead){const b=t.x-r.x,E=t.z-r.z,R=Math.hypot(b,E);this.recallTimer>0?R>2.2&&(f+=b/R*3.8,d+=E/R*3.8):this.stance==="defensive"?R>4.2&&(f+=b/R*2.2,d+=E/R*2.2):R>13&&(f+=b/R*1.1,d+=E/R*1.1)}let g=!1;if(l&&!(r.faction==="player"&&this.recallTimer>0)){const b=l.x-r.x,E=l.z-r.z,R=Math.hypot(b,E),y=r.attackRange+l.radius;R<=y?(g=!0,r.facing=Math.atan2(b,E),(r.kind==="mage"||r.kind==="cleric")&&R<4.2&&(f-=b/Math.max(.1,R)*1.1,d-=E/Math.max(.1,R)*1.1),r.attackTimer<=0&&this.performUnitAttack(r,l)):(f+=b/R*1.9,d+=E/R*1.9)}const p=r.slowTimer>0?.5:1,u=r.speed*p*(this.recallTimer>0&&r.faction==="player"?1.45:1),w=Math.hypot(f,d);let T=0,M=0;if(w>.05){const b=Math.min(g?.45:1,w);T=f/w*u*b,M=d/w*u*b}const C=1-Math.exp(-10*e);r.vx+=(T-r.vx)*C,r.vz+=(M-r.vz)*C,r.x+=r.vx*e,r.z+=r.vz*e,this.clampToArena(r),!g&&Math.hypot(r.vx,r.vz)>.3&&(r.facing=Math.atan2(r.vx,r.vz))}}performUnitAttack(e,t){if(e.attackTimer=e.attackCooldown,e.swingAnim=1,e.kind==="mage"){this.spawnTelegraphAoE(t.x,t.z,2.3,1.05,e.damage,"enemy",F.mageGlow);return}if(e.kind==="cleric"){const n=t.x-e.x,i=t.z-e.z,r=Math.max(.01,Math.hypot(n,i));this.spawnProjectile(e.x,e.z,n/r*13,i/r*13,e.damage,"enemy",F.clericGlow,.4);return}if(this.damageUnit(t,e.damage),e.kind==="golem_blood"){const n=Math.round(e.damage*.35);e.hp=Math.min(e.maxHp,e.hp+n),this.spawnBurstParticles(e.x,1.1,e.z,F.bloodGlow,4,2.4)}if(e.kind==="champion"||e.kind==="king"||e.kind==="king_fire"||e.kind==="king_ice"||e.kind==="king_lightning"||e.kind==="omniking"){const n=this.grid.queryRadius(t.x,t.z,e.kind==="omniking"?3.2:2.3,[]);for(const i of n)i.faction==="player"&&i.id!==t.id&&this.damageUnit(i,Math.round(e.damage*.55));this.arena.addShake(e.kind==="omniking"?.24:.14)}}damageUnit(e,t,n){if(e.dead||this.battleEnded)return;if(e.kind==="necromancer"&&this.shieldActiveTimer>0&&this.shieldHp>0){const r=Math.min(this.shieldHp,t);if(this.shieldHp-=r,t-=r,this.spawnFloatText(e.x,2,e.z,"BLOCKED","#7be8c4"),this.shieldHp<=0&&(this.shieldActiveTimer=0,this.arena.shieldGroup.visible=!1),t<=0)return}const i=Math.max(1,Math.round(t-e.armor*.55));if(e.hp-=i,e.hitFlash=.14,e.faction==="enemy"&&this.campaignState&&(this.campaignState.totalDamageDealt+=i),e.faction==="enemy"||e.kind==="necromancer"){const r=n??(e.kind==="necromancer"?"#ff4d4d":"#f0e2c6");this.spawnFloatText(e.x+(Math.random()-.5)*.4,1.6*e.rig.root.scale.y,e.z,`${i}`,r)}e.hp<=0&&this.killUnit(e)}killUnit(e){var t,n,i;if(!e.dead){if(e.dead=!0,e.kind==="necromancer"){this.spawnBurstParticles(e.x,.8,e.z,F.necroGlow,24,6),this.battleEnded=!0,this.paused=!0,this.input.resetAll(),this.callbacks.onDefeat("Your Necromancer has fallen in battle. The horde crumbles to dust.");return}if(e.faction==="enemy"){if(this.campaignState.totalKills++,this.spawnBurstParticles(e.x,.6,e.z,9379105,9,4.2),this.player&&!this.player.dead){const c=this.campaignState.soulSiphonHeal*(e.isBoss?3:1);if(this.player.hp<this.player.maxHp){const l=Math.min(this.player.maxHp-this.player.hp,c);this.player.hp+=l,this.siphonHealAccum+=l,this.siphonToastTimer<=0&&(this.siphonToastTimer=.22)}this.mana=Math.min(this.maxMana,this.mana+2)}const r=(n=(t=this.activeNode)==null?void 0:t.modifier)!=null&&n.includes("Rich Harvest")?.8:1,{mesh:a,ringMesh:o}=im();a.position.set(e.x,0,e.z),this.arena.scene.add(a),this.corpses.push({id:this.nextId++,x:e.x,z:e.z,age:0,raiseDuration:1.5*r,maxAge:28,raised:!1,exploded:!1,mesh:a,ringMesh:o}),e.isBoss&&((e.kind==="dragon_fire"||e.kind==="dragon_ice"||e.kind==="dragon_lightning")&&this.campaignState.dragonsSlain++,this.arena.addShake(.5),this.spawnBurstParticles(e.x,1.2,e.z,F.kingGold,28,7.5),this.callbacks.onBanner(`${((i=e.bossName)==null?void 0:i.toUpperCase())??"CHAMPION"} VANQUISHED!`))}else this.spawnBurstParticles(e.x,.7,e.z,F.bone,10,4.2)}}updateCorpses(e){let t=this.countKind("skeleton");for(let n=this.corpses.length-1;n>=0;n--){const i=this.corpses[n];if(i.age+=e,i.exploded){this.arena.scene.remove(i.mesh),this.corpses.splice(n,1);continue}const r=Math.min(1,i.age/i.raiseDuration),a=t<this.campaignState.skeletonCap,o=.55+r*.55;if(i.ringMesh.scale.set(o,o,1),i.ringMesh.material.color.setHex(a?F.necroGlow:8019018),i.ringMesh.material.opacity=a?.4+r*.55:.25,a&&i.age>=i.raiseDuration){i.raised=!0,t++,this.campaignState&&this.campaignState.corpsesRaised++,this.spawnUnit("skeleton","player",i.x,i.z),this.spawnRingVfx(i.x,i.z,1.25,F.necroGlow,.35),this.spawnBurstParticles(i.x,.3,i.z,F.necroGlow,7,3.2),bt.playRaiseSkeleton(),this.arena.scene.remove(i.mesh),this.corpses.splice(n,1);continue}i.age>=i.maxAge&&(this.arena.scene.remove(i.mesh),this.corpses.splice(n,1))}}spawnProjectile(e,t,n,i,r,a,o,c,l=0,h=1){const f=new it({color:o}),d=new Ne(fm,f);d.position.set(e,.85,t),d.rotation.y=Math.atan2(n,i),d.scale.setScalar(h),this.arena.scene.add(d),this.projectiles.push({x:e,z:t,vx:n,vz:i,radius:c,damage:r,faction:a,life:1.5,color:o,pierceLeft:l,hitIds:new Set,mesh:d})}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const n=this.projectiles[t];n.x+=n.vx*e,n.z+=n.vz*e,n.life-=e,n.mesh.position.set(n.x,.85,n.z);let i=!1;const r=this.grid.queryRadius(n.x,n.z,n.radius+1.2,this.neighborScratch);for(const a of r)if(a.faction!==n.faction&&!a.dead&&!n.hitIds.has(a.id)&&Math.hypot(a.x-n.x,a.z-n.z)<=a.radius+n.radius)if(n.hitIds.add(a.id),this.damageUnit(a,n.damage),this.spawnBurstParticles(n.x,.85,n.z,n.color,6,3.8),bt.playHit(!1),n.pierceLeft>0)n.pierceLeft--;else{i=!0;break}(i||n.life<=0)&&(this.arena.scene.remove(n.mesh),this.projectiles.splice(t,1))}}spawnLingeringBlizzard(e,t,n,i,r,a,o){const c=new Je;c.position.set(e,.05,t);const l=new Ne(new bi(n,32),new it({color:o,transparent:!0,opacity:.2,side:rt,depthWrite:!1}));l.rotation.x=-Math.PI/2,c.add(l);const h=new Ne(new Lt(n-.2,n,32),new it({color:14219519,transparent:!0,opacity:.65,side:rt,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.02,c.add(h),this.arena.scene.add(c),this.lingeringZones.push({x:e,z:t,radius:n,life:i,maxLife:i,tickTimer:.65,damagePerTick:r,slowDuration:a,color:o,mesh:c})}updateLingeringZones(e){for(let t=this.lingeringZones.length-1;t>=0;t--){const n=this.lingeringZones[t];if(n.life-=e,n.tickTimer-=e,n.mesh.rotation.y+=e*1.4,n.tickTimer<=0){n.tickTimer=.7,this.spawnBurstParticles(n.x+(Math.random()-.5)*n.radius,.35,n.z+(Math.random()-.5)*n.radius,n.color,6,2.6);const i=this.grid.queryRadius(n.x,n.z,n.radius+1.2,[]);for(const r of i)r.faction==="enemy"&&!r.dead&&Math.hypot(r.x-n.x,r.z-n.z)<=n.radius+r.radius&&(r.slowTimer=Math.max(r.slowTimer,n.slowDuration*.6),this.damageUnit(r,n.damagePerTick,"#9ee8ff"))}n.life<=0&&(this.arena.scene.remove(n.mesh),this.lingeringZones.splice(t,1))}}spawnTelegraphAoE(e,t,n,i,r,a,o){const c=new Je;c.position.set(e,.05,t);const l=new Ne(new Lt(n-.14,n,28),new it({color:o,transparent:!0,opacity:.85,side:rt,depthWrite:!1}));l.rotation.x=-Math.PI/2,c.add(l);const h=new Ne(new bi(n,28),new it({color:o,transparent:!0,opacity:.25,side:rt,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.scale.setScalar(.05),c.add(h),this.arena.scene.add(c),this.telegraphs.push({x:e,z:t,radius:n,delay:i,age:0,damage:r,faction:a,color:o,mesh:c,fillMesh:h})}updateTelegraphs(e){for(let t=this.telegraphs.length-1;t>=0;t--){const n=this.telegraphs[t];n.age+=e;const i=Math.min(1,n.age/n.delay);if(n.fillMesh.scale.setScalar(.05+i*.95),n.age>=n.delay){this.spawnRingVfx(n.x,n.z,n.radius,n.color,.35),this.spawnBurstParticles(n.x,.4,n.z,n.color,14,5.2);const r=this.grid.queryRadius(n.x,n.z,n.radius,[]);for(const a of r)a.faction!==n.faction&&this.damageUnit(a,n.damage);this.arena.scene.remove(n.mesh),this.telegraphs.splice(t,1)}}}spawnBurstParticles(e,t,n,i,r,a){const o=new it({color:i});for(let c=0;c<r;c++){const l=Math.random()*Math.PI*2,h=(.35+Math.random()*.65)*a,f=new Ne(um,o);f.position.set(e,t,n),this.arena.scene.add(f);const d=.28+Math.random()*.28;this.particles.push({x:e,y:t,z:n,vx:Math.cos(l)*h,vy:1.8+Math.random()*3.8,vz:Math.sin(l)*h,life:d,maxLife:d,mesh:f})}}updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];n.life-=e,n.vy-=14*e,n.x+=n.vx*e,n.y=Math.max(.08,n.y+n.vy*e),n.z+=n.vz*e,n.mesh.position.set(n.x,n.y,n.z);const i=Math.max(.01,n.life/n.maxLife);n.mesh.scale.setScalar(i),n.life<=0&&(this.arena.scene.remove(n.mesh),this.particles.splice(t,1))}}spawnRingVfx(e,t,n,i,r){const a=new Ne(new Lt(n*.72,n,28),new it({color:i,transparent:!0,opacity:.82,side:rt,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e,.08,t),a.scale.setScalar(.25),this.arena.scene.add(a),this.transients.push({mesh:a,life:r,maxLife:r,expandRate:1})}spawnFirePillarVfx(e,t,n,i=16739108,r=4.2){const a=new Ne(new Ls(n*.55,n,r,8,1,!0),new it({color:i,transparent:!0,opacity:.72,side:rt,depthWrite:!1}));a.position.set(e,r/2,t),this.arena.scene.add(a),this.transients.push({mesh:a,life:.4,maxLife:.4})}spawnIceSpiresVfx(e,t,n,i){const r=new va(.45,2.6,5);for(let a=0;a<i;a++){const o=a/i*Math.PI*2,c=new Ne(r,new it({color:12514559,transparent:!0,opacity:.85}));c.position.set(e+Math.cos(o)*n,1.25,t+Math.sin(o)*n),c.rotation.z=(Math.random()-.5)*.25,this.arena.scene.add(c),this.transients.push({mesh:c,life:.95,maxLife:.95})}}spawnLightningArc(e,t,n,i,r=9105663,a=!1){const o=a?2:1;for(let c=0;c<o;c++){const l=[],h=a?7:6;for(let _=0;_<=h;_++){const g=_/h,p=_===0||_===h?0:c===0?.45:.78;l.push(new N(e+(n-e)*g+(Math.random()-.5)*p,.95+(Math.random()-.5)*.3,t+(i-t)*g+(Math.random()-.5)*p))}const f=new It().setFromPoints(l),d=new ws({color:c===0?r:16777215,transparent:!0,opacity:1}),m=new ul(f,d);this.arena.scene.add(m),this.transients.push({mesh:m,life:.26,maxLife:.26})}}updateTransients(e){for(let t=this.transients.length-1;t>=0;t--){const n=this.transients[t];n.life-=e;const i=1-Math.max(0,n.life/n.maxLife);if(n.expandRate){const a=.25+i*.85;n.mesh.scale.set(a,a,1)}const r=n.mesh.material;r&&"opacity"in r&&(r.opacity=Math.max(0,1-i)),n.life<=0&&(this.arena.scene.remove(n.mesh),this.transients.splice(t,1))}}spawnFloatText(e,t,n,i,r){if(this.floatingTexts.length>42)return;const a=document.createElement("div");a.className="float-text",a.textContent=i,a.style.color=r,this.floatingLayer.appendChild(a),this.floatingTexts.push({x:e,y:t,z:n,life:.72,maxLife:.72,el:a})}updateFloatingTexts(e){for(let t=this.floatingTexts.length-1;t>=0;t--){const n=this.floatingTexts[t];n.life-=e,n.y+=e*1.45;const{sx:i,sy:r}=this.arena.worldToScreen(n.x,n.y,n.z);n.el.style.left=`${i}px`,n.el.style.top=`${r}px`,n.el.style.opacity=`${Math.max(0,n.life/n.maxLife)}`,n.life<=0&&(n.el.remove(),this.floatingTexts.splice(t,1))}}updateVisualsAndCleanup(e){const t=this.arena.camera.quaternion;for(let n=this.units.length-1;n>=0;n--){const i=this.units[n];if(i.dead){this.arena.scene.remove(i.rig.root),this.unitMap.delete(i.id),this.units.splice(n,1);continue}const{rig:r}=i;r.root.position.set(i.x,0,i.z),r.body.rotation.y=i.facing;const a=Math.hypot(i.vx,i.vz);if(a>.25?(i.walkPhase+=e*(7.5+a*1.1),r.body.position.y=Math.abs(Math.sin(i.walkPhase))*.1,r.leftLeg.rotation.x=Math.sin(i.walkPhase)*.55,r.rightLeg.rotation.x=-Math.sin(i.walkPhase)*.55):(r.body.position.y*=.85,r.leftLeg.rotation.x*=.8,r.rightLeg.rotation.x*=.8),i.swingAnim>0?(i.swingAnim=Math.max(0,i.swingAnim-e*4.5),r.weaponPivot.rotation.x=Math.sin(i.swingAnim*Math.PI)*1.15):r.weaponPivot.rotation.x=0,r.leftWing&&r.rightWing){const o=Math.sin(this.battleElapsed*5.2+i.id)*.42;r.leftWing.rotation.z=o,r.rightWing.rotation.z=-o}if(i.hitFlash>0){i.hitFlash=Math.max(0,i.hitFlash-e);for(let o=0;o<r.hitFlashMeshes.length;o++)r.hitFlashMeshes[o].material.color.setHex(16777215)}else if(i.slowTimer>0)for(let o=0;o<r.hitFlashMeshes.length;o++)r.hitFlashMeshes[o].material.color.setHex(r.originalColors[o]).lerp(new Fe(6211829),.55);else for(let o=0;o<r.hitFlashMeshes.length;o++)r.hitFlashMeshes[o].material.color.setHex(r.originalColors[o]);if(r.hpBarBg&&r.hpBarFill){const o=i.hp<i.maxHp;if(r.hpBarBg.visible=o,o){r.hpBarBg.quaternion.copy(t);const c=Math.max(.01,i.hp/i.maxHp);r.hpBarFill.scale.x=c,r.hpBarFill.position.x=-(1-c)*.43}}}}renderDebugOverlay(){for(this.debugLines&&(this.arena.debugGroup.remove(this.debugLines),this.debugLines.geometry.dispose(),this.debugLines=null);this.debugCellsGroup.children.length>0;)this.debugCellsGroup.remove(this.debugCellsGroup.children[0]);const e=this.grid.cellSize,t=new In(e-.08,e-.08),n=new it({color:5424242,transparent:!0,opacity:.14,side:rt,depthWrite:!1});for(const r of this.grid.getOccupiedCells()){const a=new Ne(t,n);a.rotation.x=-Math.PI/2,a.position.set((r.cx+.5)*e,.04,(r.cz+.5)*e),this.debugCellsGroup.add(a)}const i=[];for(const r of this.units){if(r.dead||r.faction!=="player"||r.kind==="necromancer"||r.targetId===null)continue;const a=this.unitMap.get(r.targetId);!a||a.dead||i.push(r.x,.45,r.z,a.x,.45,a.z)}if(i.length>0){const r=new It;r.setAttribute("position",new ft(i,3));const a=new ws({color:7921807,transparent:!0,opacity:.65});this.debugLines=new fl(r,a),this.arena.debugGroup.add(this.debugLines)}}clampToArena(e){const t=this.arena.arenaRadius-e.radius-.35,n=Math.hypot(e.x,e.z);n>t&&(e.x=e.x/n*t,e.z=e.z/n*t)}countFaction(e){let t=0;for(let n=0;n<this.units.length;n++)!this.units[n].dead&&this.units[n].faction===e&&t++;return t}countKind(e){let t=0;for(let n=0;n<this.units.length;n++)!this.units[n].dead&&this.units[n].kind===e&&t++;return t}getHudSnapshot(){var a,o,c,l,h,f,d,m,_,g,p,u,w,T,M,C,b;const e=this.player,t=this.units.filter(E=>!E.dead&&E.faction==="player"&&E.golemVariant!==void 0).map(E=>({name:E.golemVariant==="clay"?"Clay Colossus":E.golemVariant==="stone"?"Stone Monolith":"Blood Reaver",hp:E.hp,maxHp:E.maxHp,variant:E.golemVariant})),n=((a=this.campaignState)==null?void 0:a.mode)==="skirmish",i=n?"Milestone 1 Skirmish Arena":`Realm ${((o=this.campaignState)==null?void 0:o.realmLevel)??1}/${((c=this.campaignState)==null?void 0:c.maxRealmLevels)??20} · ${((l=this.activeNode)==null?void 0:l.name)??"Undead Conquest"}`,r=n?`Endless Wave ${this.skirmishWaveNum} • Spatial Hash & Boid Frontline Test`:this.bossSpawned?`Boss Climax • Slay ${((h=this.activeNode)==null?void 0:h.bossName)??"Champion"}`:`Tier ${(((f=this.activeNode)==null?void 0:f.tier)??0)+1} • Wave ${Math.max(1,this.waveIndex)} / ${this.totalWaves}${(d=this.activeNode)!=null&&d.modifier?` • ${this.activeNode.modifier}`:""}`;return{visible:this.running&&!this.paused,mode:((m=this.campaignState)==null?void 0:m.mode)??"campaign",nodeTitle:i,nodeSubtitle:r,royalGold:((_=this.campaignState)==null?void 0:_.royalGold)??0,hp:(e==null?void 0:e.hp)??0,maxHp:(e==null?void 0:e.maxHp)??160,mana:this.mana,maxMana:this.maxMana,skeletonCount:this.countKind("skeleton"),skeletonCap:((g=this.campaignState)==null?void 0:g.skeletonCap)??20,corpseCount:this.corpses.length,enemyCount:this.countFaction("enemy"),stance:this.stance,unlockedSpells:((p=this.campaignState)==null?void 0:p.unlockedSpells)??["magic_missile","firestorm","frost_nova","chain_lightning"],spellLevels:((u=this.campaignState)==null?void 0:u.spellLevels)??{magic_missile:1,firestorm:1,frost_nova:1,chain_lightning:1},spellPower:((w=this.campaignState)==null?void 0:w.spellPower)??1,activeSpell:this.activeSpell,spellCooldowns:{...this.spellCooldowns},shieldCooldown:this.shieldCooldown,shieldActiveTimer:this.shieldActiveTimer,explosionCooldown:this.explosionCooldown,bossName:this.activeBoss&&!this.activeBoss.dead?this.activeBoss.bossName??"Champion":null,bossHp:((T=this.activeBoss)==null?void 0:T.hp)??0,bossMaxHp:((M=this.activeBoss)==null?void 0:M.maxHp)??1,golems:t,gamepadConnected:this.lastGamepadConnected,debugEnabled:this.arena.debugEnabled,muted:bt.muted,hpRegen:((C=this.campaignState)==null?void 0:C.hpRegen)??0,soulSiphonHeal:((b=this.campaignState)==null?void 0:b.soulSiphonHeal)??3}}}class mm{constructor(e,t){V(this,"root");V(this,"toastEl");V(this,"toastTimeout",null);V(this,"nodeTitleEl");V(this,"nodeSubEl");V(this,"purseWrapEl");V(this,"purseValEl");V(this,"purseFillEl");V(this,"bossWrapEl");V(this,"bossNameEl");V(this,"bossFillEl");V(this,"hpFillEl");V(this,"hpValEl");V(this,"manaFillEl");V(this,"manaValEl");V(this,"skelValEl");V(this,"corpseValEl");V(this,"enemyValEl");V(this,"sustainValEl");V(this,"stanceEl");V(this,"gamepadPillEl");V(this,"debugPillEl");V(this,"mutePillEl");V(this,"golemRosterEl");V(this,"controlsHintEl");V(this,"spellDetailEl");V(this,"spellSlots",new Map);V(this,"shieldCdEl");V(this,"shieldSlotEl");V(this,"shieldKeyEl");V(this,"explosionCdEl");V(this,"explosionKeyEl");this.callbacks=t,this.root=e,this.root.innerHTML=`
      <div class="hud-top">
        <div class="gothic-panel hud-node-info">
          <div class="hud-node-title" id="hud-node-title">Ashhollow Parish</div>
          <div class="hud-node-sub" id="hud-node-sub">Wave 1 / 3 • Raise your horde</div>
        </div>

        <div class="gothic-panel hud-royal-purse" id="hud-purse-wrap">
          <div class="purse-header">
            <span>Royal Gold Pool</span>
            <span id="hud-purse-val">8%</span>
          </div>
          <div class="purse-bar-bg">
            <div class="purse-bar-fill" id="hud-purse-fill" style="width: 8%"></div>
          </div>
        </div>

        <div class="hud-top-right">
          <div class="hud-badges">
            <button class="hud-pill" id="hud-gamepad-pill" tabindex="-1" title="Click to scan for Gamepad">KB + Mouse</button>
            <button class="hud-pill" id="hud-debug-pill" tabindex="-1" title="Toggle Spatial Hash & AI Target Overlay (H)">AI Grid [H]</button>
            <button class="hud-pill" id="hud-mute-pill" tabindex="-1" title="Toggle Sound">Audio: On</button>
            <button class="hud-pill" id="hud-menu-pill" tabindex="-1" title="Return to Title">Title</button>
          </div>
        </div>
      </div>

      <div class="gothic-panel boss-bar-wrap" id="hud-boss-wrap">
        <div class="boss-name" id="hud-boss-name">Champion</div>
        <div class="boss-hp-track">
          <div class="boss-hp-fill" id="hud-boss-fill" style="width: 100%"></div>
        </div>
      </div>

      <div class="gothic-panel banner-toast" id="hud-banner-toast"></div>

      <div class="gothic-panel controls-hint" id="hud-controls-hint">
        <b>WASD</b> Move • <b>Mouse</b> Aim • <b>LMB</b> Cast<br/>
        <b>RMB / Shift</b> Bone Shield • <b>Space</b> Corpse Explode<br/>
        <b>Q/E / 1-4</b> Spells • <b>R</b> Recall • <b>Tab</b> Stance
      </div>

      <div class="hud-bottom">
        <div class="orb-container">
          <div class="orb-liquid hp" id="hud-hp-fill" style="height: 100%"></div>
          <div class="orb-gloss"></div>
          <div class="orb-label">
            <span class="orb-val" id="hud-hp-val">160</span>
            <span class="orb-tag">Life</span>
          </div>
        </div>

        <div class="hud-center-deck">
          <div class="gothic-panel horde-strip">
            <div class="horde-stat">
              <span class="stat-dot" style="background: #dfd6c3"></span>
              Skeletons: <strong id="hud-skel-val">0 / 14</strong>
            </div>
            <div class="horde-stat">
              <span class="stat-dot" style="background: #62e688"></span>
              Corpses: <strong id="hud-corpse-val">0</strong>
            </div>
            <div class="horde-stat">
              <span class="stat-dot" style="background: #c93338"></span>
              Foes: <strong id="hud-enemy-val">0</strong>
            </div>
            <div class="horde-stat" title="Soul Siphon heals on every enemy kill; Undying Regeneration heals HP per second">
              <span class="stat-dot" style="background: #78e08f"></span>
              <strong id="hud-sustain-val">Siphon +3</strong>
            </div>
            <div class="stance-badge aggressive" id="hud-stance">Swarm</div>
          </div>

          <div class="gothic-panel spell-active-detail" id="hud-spell-detail">
            <strong>Magic Missile I</strong> · Base Power: 22
          </div>

          <div class="gothic-panel spell-bar" id="hud-spell-bar"></div>
        </div>

        <div class="orb-container">
          <div class="orb-liquid mana" id="hud-mana-fill" style="height: 100%"></div>
          <div class="orb-gloss"></div>
          <div class="orb-label">
            <span class="orb-val" id="hud-mana-val">100</span>
            <span class="orb-tag">Mana</span>
          </div>
        </div>
      </div>

      <div class="gothic-panel golem-roster" id="hud-golem-roster" style="display: none"></div>
    `,this.nodeTitleEl=e.querySelector("#hud-node-title"),this.nodeSubEl=e.querySelector("#hud-node-sub"),this.purseWrapEl=e.querySelector("#hud-purse-wrap"),this.purseValEl=e.querySelector("#hud-purse-val"),this.purseFillEl=e.querySelector("#hud-purse-fill"),this.bossWrapEl=e.querySelector("#hud-boss-wrap"),this.bossNameEl=e.querySelector("#hud-boss-name"),this.bossFillEl=e.querySelector("#hud-boss-fill"),this.hpFillEl=e.querySelector("#hud-hp-fill"),this.hpValEl=e.querySelector("#hud-hp-val"),this.manaFillEl=e.querySelector("#hud-mana-fill"),this.manaValEl=e.querySelector("#hud-mana-val"),this.skelValEl=e.querySelector("#hud-skel-val"),this.corpseValEl=e.querySelector("#hud-corpse-val"),this.enemyValEl=e.querySelector("#hud-enemy-val"),this.sustainValEl=e.querySelector("#hud-sustain-val"),this.stanceEl=e.querySelector("#hud-stance"),this.gamepadPillEl=e.querySelector("#hud-gamepad-pill"),this.debugPillEl=e.querySelector("#hud-debug-pill"),this.mutePillEl=e.querySelector("#hud-mute-pill"),this.golemRosterEl=e.querySelector("#hud-golem-roster"),this.controlsHintEl=e.querySelector("#hud-controls-hint"),this.spellDetailEl=e.querySelector("#hud-spell-detail"),this.toastEl=e.querySelector("#hud-banner-toast"),this.gamepadPillEl.addEventListener("click",a=>{a.currentTarget.blur(),this.callbacks.onScanGamepad()}),this.debugPillEl.addEventListener("click",a=>{a.currentTarget.blur(),this.callbacks.onToggleDebug()}),this.mutePillEl.addEventListener("click",a=>{a.currentTarget.blur(),this.callbacks.onToggleMute()}),e.querySelector("#hud-menu-pill").addEventListener("click",a=>{a.currentTarget.blur(),this.callbacks.onOpenMenu()});const n=e.querySelector("#hud-spell-bar");fn.forEach((a,o)=>{const c=un[a],l=c.tiers[0],h=document.createElement("div");h.className="spell-slot tier-1",h.title=`${c.name} — ${c.description}`,h.innerHTML=`
        <span class="spell-key">${o+1}</span>
        <span class="spell-cost">${l.manaCost}</span>
        <span class="spell-icon">${c.icon}</span>
        <span class="spell-name">${c.shortName}</span>
        <span class="spell-power">${l.baseDamage}</span>
        <span class="spell-tier-pip">I</span>
        <div class="spell-cd-overlay" style="display: none"></div>
      `,h.addEventListener("click",()=>this.callbacks.onSelectSpell(a)),n.appendChild(h),this.spellSlots.set(a,{el:h,cdEl:h.querySelector(".spell-cd-overlay"),powerEl:h.querySelector(".spell-power"),tierEl:h.querySelector(".spell-tier-pip"),costEl:h.querySelector(".spell-cost")})});const i=document.createElement("div");i.className="spell-slot utility",i.title="Bone Shield (LT / RMB / Shift) — Absorbs incoming hits for 4s",i.innerHTML=`
      <span class="spell-key" id="hud-shield-key">RMB</span>
      <span class="spell-cost">20</span>
      <span class="spell-icon">🦴</span>
      <span class="spell-name">Shield</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `,n.appendChild(i),this.shieldSlotEl=i,this.shieldKeyEl=i.querySelector("#hud-shield-key"),this.shieldCdEl=i.querySelector(".spell-cd-overlay");const r=document.createElement("div");r.className="spell-slot utility",r.title="Corpse Explosion (A / Space) — Detonate corpses near reticle for burst AoE",r.innerHTML=`
      <span class="spell-key" id="hud-explode-key">SPC</span>
      <span class="spell-cost">12</span>
      <span class="spell-icon">💥</span>
      <span class="spell-name">Explode</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `,n.appendChild(r),this.explosionKeyEl=r.querySelector("#hud-explode-key"),this.explosionCdEl=r.querySelector(".spell-cd-overlay")}showBanner(e,t=2600){this.toastEl.textContent=e,this.toastEl.classList.add("show"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("show")},t)}update(e){if(this.root.style.display=e.visible?"block":"none",!e.visible)return;if(this.nodeTitleEl.textContent=e.nodeTitle,this.nodeSubEl.textContent=e.nodeSubtitle,e.mode==="campaign"){this.purseWrapEl.style.display="block";const r=Math.min(100,Math.max(0,e.royalGold));this.purseValEl.textContent=`${Math.floor(r)}%`,this.purseFillEl.style.width=`${r.toFixed(1)}%`,this.purseFillEl.classList.toggle("danger",r>=75)}else this.purseWrapEl.style.display="none";if(e.bossName){this.bossWrapEl.classList.add("visible"),this.bossNameEl.textContent=e.bossName;const r=Math.max(0,e.bossHp/Math.max(1,e.bossMaxHp)*100);this.bossFillEl.style.width=`${r.toFixed(1)}%`}else this.bossWrapEl.classList.remove("visible");this.hpValEl.textContent=`${Math.ceil(e.hp)}`,this.hpFillEl.style.height=`${Math.max(0,e.hp/Math.max(1,e.maxHp)*100)}%`,this.manaValEl.textContent=`${Math.floor(e.mana)}`,this.manaFillEl.style.height=`${Math.max(0,e.mana/Math.max(1,e.maxMana)*100)}%`,this.skelValEl.textContent=`${e.skeletonCount} / ${e.skeletonCap}`,this.corpseValEl.textContent=`${e.corpseCount}`,this.enemyValEl.textContent=`${e.enemyCount}`,this.sustainValEl.textContent=e.hpRegen>0?`Siphon +${e.soulSiphonHeal} · Regen +${e.hpRegen.toFixed(1)}/s`:`Siphon +${e.soulSiphonHeal}/kill`,this.stanceEl.textContent=e.stance==="aggressive"?"Aggressive Swarm":"Defensive Guard",this.stanceEl.className=`stance-badge ${e.stance}`;for(const r of fn){const a=this.spellSlots.get(r),o=e.unlockedSpells.includes(r),c=e.spellLevels[r]??1,l=_i(r,c),h=Bi(r,c,e.spellPower);a.el.classList.toggle("locked",!o),a.el.classList.toggle("selected",o&&e.activeSpell===r),a.el.classList.toggle("tier-1",c===1),a.el.classList.toggle("tier-2",c===2),a.el.classList.toggle("tier-3",c>=3),a.powerEl.textContent=`${h} DMG`,a.tierEl.textContent=An[c]??"I",a.costEl.textContent=`${l.manaCost}`,a.el.title=`${l.tierName} · Base Power: ${h} · ${l.summary}`;const f=e.spellCooldowns[r]??0;o&&f>.05?(a.cdEl.style.display="flex",a.cdEl.textContent=f.toFixed(1)):a.cdEl.style.display="none"}const t=e.spellLevels[e.activeSpell]??1,n=_i(e.activeSpell,t),i=Bi(e.activeSpell,t,e.spellPower);this.spellDetailEl.innerHTML=`<strong>${n.tierName}</strong> · Base Power: <strong>${i}</strong> · ${n.summary}`,this.shieldSlotEl.classList.toggle("selected",e.shieldActiveTimer>0),e.shieldCooldown>.05?(this.shieldCdEl.style.display="flex",this.shieldCdEl.textContent=e.shieldCooldown.toFixed(1)):this.shieldCdEl.style.display="none",e.explosionCooldown>.05?(this.explosionCdEl.style.display="flex",this.explosionCdEl.textContent=e.explosionCooldown.toFixed(1)):this.explosionCdEl.style.display="none",e.golems.length>0?(this.golemRosterEl.style.display="block",this.golemRosterEl.innerHTML='<div class="golem-roster-title">Golem Lieutenants</div>'+e.golems.map(r=>{const a=Math.max(0,r.hp/Math.max(1,r.maxHp)*100),o=r.variant==="clay"?"#b37a42":r.variant==="stone"?"#67b7cc":"#c93338";return`
              <div class="golem-item">
                <div class="golem-item-head">
                  <span>${r.name}</span>
                  <span>${Math.ceil(r.hp)}/${r.maxHp}</span>
                </div>
                <div class="golem-hp-bar">
                  <div class="golem-hp-fill" style="width:${a.toFixed(0)}%;background:${o}"></div>
                </div>
              </div>
            `}).join("")):this.golemRosterEl.style.display="none",this.gamepadPillEl.textContent=e.gamepadConnected?"Gamepad Ready":"KB + Mouse",this.gamepadPillEl.classList.toggle("gamepad-on",e.gamepadConnected),this.debugPillEl.classList.toggle("active",e.debugEnabled),this.mutePillEl.textContent=e.muted?"Audio: Off":"Audio: On",e.gamepadConnected?(this.shieldKeyEl.textContent="LT",this.explosionKeyEl.textContent="A",this.controlsHintEl.innerHTML=`
        <b>L-Stick</b> Move • <b>R-Stick</b> Aim • <b>RT</b> Cast<br/>
        <b>LT</b> Bone Shield • <b>LB/RB</b> Spells • <b>A</b> Explode<br/>
        <b>B</b> Recall • <b>D-Pad</b> Stance • <b>[H]</b> AI Grid
      `):(this.shieldKeyEl.textContent="RMB",this.explosionKeyEl.textContent="SPC",this.controlsHintEl.innerHTML=`
        <b>WASD</b> Move • <b>Mouse</b> Aim • <b>LMB</b> Cast<br/>
        <b>RMB / Shift</b> Bone Shield • <b>Space</b> Corpse Explode<br/>
        <b>Q/E / 1-4</b> Spells • <b>R</b> Recall • <b>Tab</b> Stance
      `)}}function Oo(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),n=e%60;return`${t}:${n.toString().padStart(2,"0")}`}function di(s){return s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e4?`${(s/1e3).toFixed(1)}k`:`${Math.round(s).toLocaleString()}`}class gm{constructor(e,t){V(this,"isOpen",!1);V(this,"openedAt",0);V(this,"focusIndex",0);V(this,"padStatusEl",null);this.root=e,this.callbacks=t}canInteract(){return performance.now()-this.openedAt>=350}markOpened(){this.isOpen=!0,this.openedAt=performance.now(),this.focusIndex=0,this.root.classList.add("active")}hide(){this.isOpen=!1,this.padStatusEl=null,this.root.innerHTML="",this.root.classList.remove("active")}getFocusableButtons(){return Array.from(this.root.querySelectorAll("button")).filter(e=>!e.disabled)}applyGamepadHighlight(e){this.getFocusableButtons().forEach((n,i)=>{n.classList.toggle("gamepad-focus",e&&i===this.focusIndex)})}handleMenuGamepad(e){var n;if(!this.isOpen||(this.padStatusEl&&(e.connected?(this.padStatusEl.textContent=`🎮 Controller Connected: ${e.gamepadName} (D-Pad/Stick to select, A to confirm)`,this.padStatusEl.className="title-pad-status connected"):(this.padStatusEl.textContent="No gamepad active — connect a controller and press any button (A / Trigger) to wake it",this.padStatusEl.className="title-pad-status")),!e.connected))return;const t=this.getFocusableButtons();t.length!==0&&(this.focusIndex>=t.length&&(this.focusIndex=0),e.navDelta!==0?(this.focusIndex=(this.focusIndex+e.navDelta+t.length)%t.length,this.applyGamepadHighlight(!0)):e.confirm&&this.canInteract()?(this.applyGamepadHighlight(!0),(n=t[this.focusIndex])==null||n.click()):this.applyGamepadHighlight(!0))}buildTitleEmbersHtml(){const e=[];for(let t=0;t<28;t++){const n=t*37%98+1,i=3+t%4*2,r=3.2+t%6*.85,a=-(t*.63%r),o=(t%2===0?1:-1)*(16+t%5*14);e.push(`<span class="fire-ember" style="left:${n}%;width:${i}px;height:${i}px;animation-duration:${r.toFixed(2)}s;animation-delay:${a.toFixed(2)}s;--drift:${o}px;"></span>`)}return`
      <div class="fire-backdrop-layer">
        <div class="fire-wave"></div>
        <div class="fire-wave wave-2"></div>
        ${e.join("")}
      </div>
    `}showTitle(){this.markOpened(),this.root.innerHTML=`
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel title-card">
          <div class="title-eyebrow">Dark-Fantasy Horde Auto-Battler · 20 Ascending Realms</div>
          <h1 class="title-main">Undead Conquest</h1>
          <p class="title-sub">
            Raise a swarming skeleton legion, hunt elemental Dragons to upgrade your spells to Tier III,
            topple Fire, Ice, and Storm Kings across 20 increasingly brutal Realms, and dethrone
            <strong>The Omniking</strong>.
          </p>
          <div class="title-actions">
            <button class="gothic-btn necro" id="btn-start-easy">7-Tier Conquest (Easy)</button>
            <button class="gothic-btn primary" id="btn-start-campaign">5-Tier Conquest (Standard)</button>
            <button class="gothic-btn" id="btn-start-skirmish">Endless Skirmish</button>
          </div>
          <div class="title-pad-status" id="title-pad-status">
            No gamepad active — connect a controller and press any button (A / Trigger) to wake it
          </div>
          <div class="title-features">
            <div>
              <strong>20 Realms &amp; The Omniking</strong>
              Slay Elemental Kings to unlock the Inter-Region Atlas, climbing 20 harder tiers to the Omniking.
            </div>
            <div>
              <strong>3-Tier Elemental Spells</strong>
              Start with all 4 spells; conquer Dragon Lairs &amp; Shrines to evolve Fire, Ice, Volt &amp; Volley.
            </div>
            <div>
              <strong>Soul Siphon &amp; Golems</strong>
              Heal on every kill, stack city Regeneration, and forge persistent Clay, Stone &amp; Blood Golems.
            </div>
          </div>
        </div>
      </div>
    `,this.padStatusEl=this.root.querySelector("#title-pad-status"),this.root.querySelector("#btn-start-easy").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("easy")}),this.root.querySelector("#btn-start-campaign").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("standard")}),this.root.querySelector("#btn-start-skirmish").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartSkirmish()})}showWorldMap(e){this.markOpened(),this.padStatusEl=null;const t=Hl(e),n=e.totalTiers===7,i=Rn[e.activeKingElement],r=Math.round((e.realmLevel-1)*24),a=d=>{const m=n?8:11,_=n?84:78,g=Math.max(1,e.totalTiers-1);return{x:m+d.tier/g*_,y:[21,50,79][d.lane]??50}},o=n?["I · Outskirts","II · Hamlets","III · Borders","IV · Provinces","V · Heartland","VI · Bastion","VII · Capital"]:["Tier I · Outskirts","Tier II · Borderlands","Tier III · Provinces","Tier IV · Heartland","Tier V · Capital"],c=new Map(e.nodes.map(d=>[d.id,d])),l=[];for(const d of e.nodes){const m=a(d);for(const _ of d.nextIds){const g=c.get(_);if(!g)continue;const p=a(g),u=d.cleared&&t.has(g.id)||d.id===e.currentNodeId&&t.has(g.id),w=u?"#d4a644":d.cleared?"#4fa866":"#4a413b",T=u?"":'stroke-dasharray="5,5"';l.push(`<line x1="${m.x}%" y1="${m.y}%" x2="${p.x}%" y2="${p.y}%" stroke="${w}" stroke-width="${u?3:2}" ${T} />`)}}const h=fn.map(d=>`${un[d].icon}${An[e.spellLevels[d]??1]}`).join(" ");this.root.innerHTML=`
      <div class="overlay-backdrop">
        <div class="gothic-panel map-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Realm ${e.realmLevel} / ${e.maxRealmLevels} · ${e.activeRegionName}</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                Ruler: <strong style="color:${i.color}">${i.icon} ${e.activeKingName} (${i.label})</strong>
                ${r>0?` · Enemy Scaling: <strong style="color:#e6765c">+${r}% HP</strong>`:""}
              </div>
            </div>
            <div class="map-stats">
              <div>Royal Gold: <strong style="color:${e.royalGold>=70?"#e05246":"#d4a644"}">${Math.floor(e.royalGold)}%</strong></div>
              <div>Skeletons: <strong>${e.startingSkeletons} / ${e.skeletonCap}</strong></div>
              <div>Sustain: <strong style="color:#78e08f">+${e.soulSiphonHeal}/kill · +${e.hpRegen.toFixed(1)}/s</strong></div>
              <div>Golems: <strong>${e.golems.length}</strong></div>
              <div>Spells: <strong>${h}</strong></div>
            </div>
          </div>

          <div class="map-tier-labels" style="grid-template-columns: repeat(${e.totalTiers}, 1fr)">
            ${o.map(d=>`<div>${d}</div>`).join("")}
          </div>

          <div class="map-canvas-wrap" id="map-nodes-stage">
            <svg class="map-svg">${l.join("")}</svg>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              ${e.golems.length>0?`Active Golems: ${e.golems.map(d=>`${d.name} (${d.hp}/${d.maxHp})`).join(" · ")}`:"Conquer a Foundry Garrison to forge a persistent Golem, or slay Dragons to upgrade elemental spells."}
            </div>
            <button class="gothic-btn" id="btn-map-title">Abandon Run</button>
          </div>
        </div>
      </div>
    `;const f=this.root.querySelector("#map-nodes-stage");for(const d of e.nodes){const m=a(d),_=Nl[d.type],g=d.type==="dragon_lair"&&d.dragonElement?aa[d.dragonElement]:null,p=d.type==="castle"&&d.kingElement?Rn[d.kingElement]:null,u=t.has(d.id),w=document.createElement("button"),T=g?`dragon-${d.dragonElement}`:"",M=p&&d.kingElement==="omni"?"omni-node":p?`dragon-${d.kingElement}`:"";w.className=`map-node-btn ${n?"compact":""} ${d.type==="castle"?"boss":""} ${T} ${M} ${d.cleared?"cleared":u?"available":"locked"}`,w.style.left=`${m.x}%`,w.style.top=`${m.y}%`,w.disabled=!u,w.innerHTML=`
        <div class="node-icon">${g?`${g.icon}🐉`:p?`${p.icon}👑`:_.icon}</div>
        <div class="node-name">${d.name}</div>
        <div class="node-type">${g?g.label:p?p.label:_.label}</div>
        <div class="node-reward-tag">${d.cleared?"Conquered":g?g.rewardTag:p?p.boonSummary:_.rewardSummary}</div>
      `,u&&w.addEventListener("click",()=>{this.canInteract()&&this.callbacks.onSelectNode(d)}),f.appendChild(w)}this.root.querySelector("#btn-map-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}showRegionMap(e){this.markOpened(),this.padStatusEl=null;const t=zl(e),n=152,i=88,r=i*2+(e.maxRealmLevels-1)*n,a=[22,54,83],o=g=>({x:i+(g.level-1)*n,yPct:a[g.lane]??54}),c=new Map(e.regionAtlas.map(g=>[g.id,g])),l=[];for(const g of e.regionAtlas){const p=o(g);for(const u of g.nextIds){const w=c.get(u);if(!w)continue;const T=o(w),M=g.id===e.currentRegionId&&t.has(w.id),C=M?"#ffd166":g.cleared&&w.cleared?"#4fa866":"#4a413b",b=M?"":'stroke-dasharray="6,5"';l.push(`<line x1="${p.x}" y1="${p.yPct}%" x2="${T.x}" y2="${T.yPct}%" stroke="${C}" stroke-width="${M?3.5:2}" ${b} />`)}}const h=[],f=Math.min(e.maxRealmLevels,e.realmLevel+1);for(let g=1;g<=e.maxRealmLevels;g++){const p=i+(g-1)*n,u=g===e.maxRealmLevels?"omni":g===f?"current":"";h.push(`<div class="atlas-level-tag ${u}" style="left:${p}px">${g===e.maxRealmLevels?"LVL 20 · OMNIKING":`REALM ${g}`}</div>`)}const d=fn.map(g=>`${un[g].icon}${An[e.spellLevels[g]??1]}`).join(" ");this.root.innerHTML=`
      <div class="overlay-backdrop">
        <div class="gothic-panel map-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Atlas of Realms · Choose Your Path (Level ${f} / ${e.maxRealmLevels})</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                ${e.activeKingName} fell! Select the next Elemental King's Region. Every Realm grows deadlier until <strong>Level 20: The Omniking</strong>.
              </div>
            </div>
            <div class="map-stats">
              <div>Kings Slain: <strong style="color:#ffd166">${e.kingsSlain}</strong></div>
              <div>Skeletons: <strong>${e.startingSkeletons} / ${e.skeletonCap}</strong></div>
              <div>Spell Power: <strong style="color:#78e08f">${Math.round(e.spellPower*100)}%</strong></div>
              <div>Spells: <strong>${d}</strong></div>
            </div>
          </div>

          <div class="atlas-scroll-wrap" id="atlas-scroll">
            <div class="atlas-inner" id="atlas-stage" style="width:${r}px">
              <svg class="map-svg" width="${r}" height="365">${l.join("")}</svg>
              ${h.join("")}
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              Next Realm Scaling: <strong style="color:#ff865c">+${Math.round((f-1)*24)}% Enemy HP · +${Math.round((f-1)*16)}% Enemy Damage</strong> · Golems fully repaired &amp; Royal Gold reset.
            </div>
            <button class="gothic-btn" id="btn-atlas-title">Abandon Run</button>
          </div>
        </div>
      </div>
    `;const m=this.root.querySelector("#atlas-stage");for(const g of e.regionAtlas){const p=o(g),u=Rn[g.element],w=t.has(g.id),T=g.id===e.currentRegionId,M=document.createElement("button"),C=g.element==="omni"?"omni-node":`dragon-${g.element}`;M.className=`map-node-btn compact ${C} ${g.cleared?"cleared":w?"available":"locked"}`,M.style.left=`${p.x}px`,M.style.top=`${p.yPct}%`,M.disabled=!w,M.innerHTML=`
        <div class="node-icon">${u.icon}</div>
        <div class="node-name">${g.name}</div>
        <div class="node-type" style="color:${w||T?u.color:""}">${u.label}</div>
        <div class="node-reward-tag">${g.cleared?"Conquered":g.element==="omni"?"Final Boss":`+${(g.level-1)*24}% HP`}</div>
      `,w&&M.addEventListener("click",()=>{this.canInteract()&&this.callbacks.onSelectRegion(g)}),m.appendChild(M)}const _=this.root.querySelector("#atlas-scroll");if(_){const g=i+(f-1)*n-_.clientWidth*.42;_.scrollLeft=Math.max(0,g)}this.root.querySelector("#btn-atlas-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}showRewards(e,t,n=!1){this.markOpened(),this.padStatusEl=null,this.root.innerHTML=`
      <div class="overlay-backdrop">
        <div class="gothic-panel reward-modal">
          <div class="title-eyebrow">${n?"Sovereign Dethroned":"Town Conquered"}</div>
          <h2 class="map-title" style="margin-bottom:6px">${n?`${e.bossName} Has Fallen!`:`${e.name} Has Fallen`}</h2>
          <p style="margin:0;font-size:13px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
            ${n?"Claim your Sovereign Crown Boon before charting your path to the next Region on the Atlas of Realms.":`${e.bossName} was defeated. Claim your spoil of conquest before advancing across the region.`}
          </p>
          <div class="reward-grid" id="reward-cards"></div>
        </div>
      </div>
    `;const i=this.root.querySelector("#reward-cards");t.forEach(r=>{const a=document.createElement("button");a.className="reward-card",a.innerHTML=`
        <div class="reward-card-icon">${r.icon}</div>
        <div class="reward-card-title">${r.title}</div>
        <div class="reward-card-desc">${r.description}</div>
        <div class="reward-card-tag">${r.tag}</div>
      `,a.addEventListener("click",()=>{this.canInteract()&&this.callbacks.onPickReward(r,n)}),i.appendChild(a)})}showVictory(e){this.markOpened(),this.padStatusEl=null;const t=fn.map(n=>`${un[n].icon} ${An[e.spellLevels[n]??1]}`).join(" · ");this.root.innerHTML=`
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel defeat-card">
          <div class="title-eyebrow" style="color:#ffd166">Absolute Dominion · Level 20 Cleared</div>
          <h1 class="title-main" style="font-size:40px">The Omniking Has Fallen</h1>
          <p class="title-sub" style="margin-bottom:16px">
            Aurelius, The Omniking, lies shattered beneath your legion. All twenty realms bow to eternal undeath!
          </p>
          <div class="run-stats-grid">
            <div class="run-stat-box"><div class="run-stat-label">Realms Conquered</div><div class="run-stat-value">${e.realmLevel} / ${e.maxRealmLevels}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Kings Slain</div><div class="run-stat-value">${e.kingsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Dragons Slain</div><div class="run-stat-value">${e.dragonsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Time</div><div class="run-stat-value">${Oo(e.runTimeSeconds)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Towns Conquered</div><div class="run-stat-value">${e.conqueredCount}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Defenders Slain</div><div class="run-stat-value">${di(e.totalKills)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Skeletons Raised</div><div class="run-stat-value">${di(e.corpsesRaised)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Damage Dealt</div><div class="run-stat-value">${di(e.totalDamageDealt)}</div></div>
          </div>
          <div class="run-build-strip">
            <div>Spells: <strong>${t}</strong></div>
            <div>Spell Power: <strong>${Math.round(e.spellPower*100)}%</strong></div>
            <div>Skeleton Cap: <strong>${e.skeletonCap}</strong></div>
            <div>Golems: <strong>${e.golems.length}</strong></div>
          </div>
          <div class="title-actions">
            <button class="gothic-btn primary" id="btn-win-again">New Conquest</button>
            <button class="gothic-btn" id="btn-win-title">Title Screen</button>
          </div>
        </div>
      </div>
    `,this.root.querySelector("#btn-win-again").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign(e.difficulty)}),this.root.querySelector("#btn-win-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}showDefeat(e,t){this.markOpened(),this.padStatusEl=null;const n=Math.min(100,Math.round(t.realmLevel/t.maxRealmLevels*100)),i=fn.map(a=>`${un[a].icon} ${An[t.spellLevels[a]??1]}`).join(" · "),r=t.conqueredRegions.length>0?t.conqueredRegions.slice(-5).join(" → "):`${t.activeRegionName} (Realm ${t.realmLevel})`;this.root.innerHTML=`
      <div class="overlay-backdrop">
        <div class="gothic-panel defeat-card">
          <div class="title-eyebrow" style="color:#c93338">Conquest Ended · Run Chronicles</div>
          <h1 class="title-main" style="font-size:36px">Banished to Dust</h1>
          <p class="title-sub" style="margin:8px auto 12px">${e}</p>

          ${t.mode==="campaign"?`
                <div class="realm-progress-wrap">
                  <div class="realm-progress-head">
                    <span>Road to The Omniking · Realm Level ${t.realmLevel} / ${t.maxRealmLevels} (${t.difficulty==="easy"?"7-Tier Easy":"5-Tier Standard"})</span>
                    <span>${n}%</span>
                  </div>
                  <div class="realm-progress-track">
                    <div class="realm-progress-fill" style="width:${n}%"></div>
                  </div>
                </div>
              `:""}

          <div class="run-stats-grid">
            <div class="run-stat-box"><div class="run-stat-label">Realm Level</div><div class="run-stat-value">${t.mode==="campaign"?`${t.realmLevel} / ${t.maxRealmLevels}`:"Skirmish"}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Kings Slain</div><div class="run-stat-value">${t.kingsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Dragons Slain</div><div class="run-stat-value">${t.dragonsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Towns Conquered</div><div class="run-stat-value">${t.conqueredCount}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Defenders Slain</div><div class="run-stat-value">${di(t.totalKills)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Skeletons Raised</div><div class="run-stat-value">${di(t.corpsesRaised)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Damage Dealt</div><div class="run-stat-value">${di(t.totalDamageDealt)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Time Survived</div><div class="run-stat-value">${Oo(t.runTimeSeconds)}</div></div>
          </div>

          <div class="run-build-strip">
            <div>Spells: <strong>${i}</strong></div>
            <div>Spell Power: <strong>${Math.round(t.spellPower*100)}%</strong></div>
            <div>Skeleton Cap: <strong>${t.skeletonCap}</strong></div>
            <div>Sustain: <strong>+${t.soulSiphonHeal}/kill · +${t.hpRegen.toFixed(1)}/s</strong></div>
            <div>Golems: <strong>${t.golems.length}</strong></div>
            <div style="width:100%;font-size:11px;border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">
              Conquest Trail: <strong>${r}</strong>
            </div>
          </div>

          <div class="title-actions">
            <button class="gothic-btn necro" id="btn-retry-easy">7-Tier Easy</button>
            <button class="gothic-btn primary" id="btn-retry-campaign">5-Tier Standard</button>
            <button class="gothic-btn" id="btn-lose-title">Title Screen</button>
          </div>
        </div>
      </div>
    `,this.root.querySelector("#btn-retry-easy").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("easy")}),this.root.querySelector("#btn-retry-campaign").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("standard")}),this.root.querySelector("#btn-lose-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}}const Tl=document.getElementById("game-canvas"),_m=document.getElementById("floating-layer"),vm=document.getElementById("hud-root"),xm=document.getElementById("overlay-root"),bl=new cm(Tl),Ot=new Xl(bl,Tl);let Ze=_r("campaign");const ya=new mm(vm,{onSelectSpell:s=>_n.setActiveSpell(s),onToggleDebug:()=>_n.toggleDebug(),onToggleMute:()=>{bt.toggleMute()},onOpenMenu:()=>{Ot.resetAll(),_n.startBackgroundShowcase(),At.showTitle()},onScanGamepad:()=>{Ot.scanGamepads(),ya.showBanner(Ot.getDiagnosticsMessage(),3400)}}),_n=new pm(bl,Ot,_m,{onBanner:s=>ya.showBanner(s),onNodeVictory:s=>Mm(s),onDefeat:s=>{Ot.resetAll(),At.showDefeat(s,Ze)}}),At=new gm(xm,{onStartCampaign:s=>{Ot.resetAll(),Ze=_r("campaign",s),At.showWorldMap(Ze)},onStartSkirmish:()=>{Ot.resetAll(),Ze=_r("skirmish"),At.hide(),_n.startBattle(Ze,null)},onSelectNode:s=>{if(Ot.resetAll(),s.tier>0){const e=Ze.difficulty==="easy"?5:8;Ze.royalGold=Math.min(95,Ze.royalGold+e)}At.hide(),_n.startBattle(Ze,s)},onSelectRegion:s=>{Ot.resetAll(),Gl(Ze,s),At.showWorldMap(Ze)},onPickReward:(s,e)=>{Ot.resetAll(),s.apply(Ze),Ze.startingSkeletons=Math.min(Ze.skeletonCap,Math.max(Ze.startingSkeletons,Math.ceil(Ze.skeletonCap*.65))),e?At.showRegionMap(Ze):At.showWorldMap(Ze)},onReturnTitle:()=>{Ot.resetAll(),_n.startBackgroundShowcase(),At.showTitle()}});function Mm(s){if(!s)return;if(Ot.resetAll(),s.cleared=!0,Ze.currentNodeId=s.id,Ze.lastClearedTier=s.tier,Ze.conqueredCount++,s.type==="castle"){Ze.kingsSlain++;const t=Ze.regionAtlas.find(i=>i.id===Ze.currentRegionId);if(t){t.cleared=!0;const i=Rn[t.element];Ze.conqueredRegions.push(`Lvl ${t.level} ${t.name} (${i.icon})`)}if(s.kingElement==="omni"||Ze.realmLevel>=Ze.maxRealmLevels){At.showVictory(Ze);return}const n=Vl(Ze);At.showRewards(s,n,!0);return}const e=Wl(s,Ze);At.showRewards(s,e,!1)}_n.startBackgroundShowcase();At.showTitle();let Bo=performance.now();function wl(s){const e=(s-Bo)/1e3;if(Bo=s,At.isOpen){const t=Ot.pollMenuGamepad();At.handleMenuGamepad(t)}_n.update(e),ya.update(_n.getHudSnapshot()),requestAnimationFrame(wl)}requestAnimationFrame(wl);
