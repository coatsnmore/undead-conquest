var Nl=Object.defineProperty;var Fl=(s,e,t)=>e in s?Nl(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var F=(s,e,t)=>Fl(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const tn={magic_missile:{id:"magic_missile",name:"Magic Missile",shortName:"Missile",icon:"✦",color:7921807,tierColors:[7921807,6088916,11075450],description:"Fast necrotic bolts fired toward your reticle.",tiers:[{tierName:"Magic Missile I",baseDamage:18,manaCost:9,cooldown:.38,bolts:1,summary:"1 necrotic bolt (18 dmg · 9 mana)"},{tierName:"Triple Soulbolts II",baseDamage:23,manaCost:13,cooldown:.42,bolts:3,summary:"3 spread arcane bolts (23 dmg each · 13 mana)"},{tierName:"Eldritch Barrage III",baseDamage:30,manaCost:17,cooldown:.44,bolts:5,summary:"5 piercing fan bolts (30 dmg each · 17 mana)"}]},firestorm:{id:"firestorm",name:"Firestorm",shortName:"Fire",icon:"🔥",color:15229228,tierColors:[15229228,16729368,16758832],description:"Calls down an infernal blast at the reticle.",tiers:[{tierName:"Firestorm I",baseDamage:42,manaCost:20,cooldown:2.2,aoeRadius:3.4,summary:"3.4m fire blast (42 dmg)"},{tierName:"Inferno Tempest II",baseDamage:76,manaCost:22,cooldown:2.05,aoeRadius:4.9,summary:"4.9m twin-pillar inferno (76 dmg)"},{tierName:"Cataclysm Meteor III",baseDamage:120,manaCost:24,cooldown:1.9,aoeRadius:6.5,summary:"6.5m solar cataclysm with flame spires (120 dmg)"}]},frost_nova:{id:"frost_nova",name:"Blizzard Nova",shortName:"Ice",icon:"❄",color:7260656,tierColors:[7260656,5103871,13104895],description:"Freezes a zone at the reticle, chilling and slowing defenders.",tiers:[{tierName:"Blizzard Nova I",baseDamage:26,manaCost:18,cooldown:2.5,aoeRadius:3.8,slowDuration:3.5,zoneDuration:0,freezeDuration:0,summary:"3.8m frost burst, 3.5s chill (26 dmg)"},{tierName:"Glacial Gale II",baseDamage:48,manaCost:20,cooldown:2.35,aoeRadius:5.4,slowDuration:6,zoneDuration:3.2,freezeDuration:.4,summary:"5.4m lingering blizzard (3.2s zone, 6s chill, 48 dmg)"},{tierName:"Absolute Zero III",baseDamage:76,manaCost:22,cooldown:2.2,aoeRadius:7.1,slowDuration:8.5,zoneDuration:4.8,freezeDuration:1.5,summary:"7.1m ice-spire tempest, 1.5s freeze & 4.8s blizzard (76 dmg)"}]},chain_lightning:{id:"chain_lightning",name:"Chain Lightning",shortName:"Volt",icon:"⚡",color:9105663,tierColors:[9105663,6080767,13011711],description:"Unleashes jagged lightning that jumps between clustered defenders.",tiers:[{tierName:"Chain Lightning I",baseDamage:32,manaCost:18,cooldown:1.85,maxBounces:4,bounceRange:5.5,summary:"Arcs to 4 foes within 5.5m (32 dmg)"},{tierName:"Storm Chain II",baseDamage:54,manaCost:20,cooldown:1.7,maxBounces:8,bounceRange:8.2,summary:"Forked arcs across 8 foes within 8.2m (54 dmg)"},{tierName:"Tempest Overcharge III",baseDamage:82,manaCost:22,cooldown:1.55,maxBounces:13,bounceRange:10.8,summary:"Split storm arcs across 13 foes within 10.8m (82 dmg)"}]}},nn=["magic_missile","firestorm","frost_nova","chain_lightning"],gn=["","I","II","III"];function _i(s,e){const t=Math.max(0,Math.min(2,Math.floor(e)-1));return tn[s].tiers[t]}function Bi(s,e,t){return Math.round(_i(s,e).baseDamage*t)}const va={necromancer:{maxHp:160,speed:6.6,radius:.55,damage:18,attackRange:15,attackCooldown:.25,armor:2,threatPriority:3,scale:1.08},skeleton:{maxHp:46,speed:5.6,radius:.44,damage:11,attackRange:1.15,attackCooldown:.82,armor:0,threatPriority:1,scale:.94},golem_clay:{maxHp:340,speed:4.2,radius:.85,damage:20,attackRange:1.65,attackCooldown:1.15,armor:5,threatPriority:5.5,scale:1.55},golem_stone:{maxHp:280,speed:4,radius:.85,damage:28,attackRange:1.8,attackCooldown:1.35,armor:6,threatPriority:3.8,scale:1.6},golem_blood:{maxHp:240,speed:5.2,radius:.78,damage:34,attackRange:1.6,attackCooldown:.85,armor:2,threatPriority:3.5,scale:1.48},militia:{maxHp:34,speed:4,radius:.44,damage:7,attackRange:1.15,attackCooldown:1.05,armor:0,threatPriority:1,scale:.96},knight:{maxHp:110,speed:3.1,radius:.56,damage:15,attackRange:1.35,attackCooldown:1.25,armor:5,threatPriority:1.25,scale:1.12},cleric:{maxHp:56,speed:3.4,radius:.46,damage:8,attackRange:8.5,attackCooldown:2.3,armor:1,threatPriority:4.6,scale:1.02},mage:{maxHp:48,speed:3.3,radius:.46,damage:19,attackRange:10.5,attackCooldown:2.7,armor:0,threatPriority:4.2,scale:1.02},champion:{maxHp:440,speed:3.7,radius:.88,damage:28,attackRange:2.1,attackCooldown:1.3,armor:5,threatPriority:3.2,scale:1.62},dragon_fire:{maxHp:620,speed:4,radius:1.25,damage:32,attackRange:2.8,attackCooldown:1.35,armor:6,threatPriority:4,scale:1.78},dragon_ice:{maxHp:660,speed:3.8,radius:1.25,damage:29,attackRange:2.8,attackCooldown:1.4,armor:7,threatPriority:4,scale:1.78},dragon_lightning:{maxHp:590,speed:4.4,radius:1.2,damage:34,attackRange:2.8,attackCooldown:1.25,armor:5,threatPriority:4,scale:1.75},king:{maxHp:960,speed:3.9,radius:1.02,damage:36,attackRange:2.5,attackCooldown:1.2,armor:7,threatPriority:3.8,scale:1.88},king_fire:{maxHp:980,speed:4,radius:1.04,damage:38,attackRange:2.55,attackCooldown:1.18,armor:7,threatPriority:4,scale:1.9},king_ice:{maxHp:1060,speed:3.7,radius:1.06,damage:34,attackRange:2.55,attackCooldown:1.25,armor:9,threatPriority:4,scale:1.92},king_lightning:{maxHp:940,speed:4.35,radius:1.02,damage:40,attackRange:2.55,attackCooldown:1.1,armor:6,threatPriority:4,scale:1.88},omniking:{maxHp:2200,speed:4.3,radius:1.25,damage:48,attackRange:3,attackCooldown:1.05,armor:10,threatPriority:4.5,scale:2.25}},Ir={graveyard:{label:"Graveyard Village",icon:"⚰",rewardSummary:"+Skeleton Cap / Upgrade"},shrine:{label:"Arcane Shrine",icon:"✦",rewardSummary:"Spell Upgrade / Regen"},foundry:{label:"Foundry Garrison",icon:"⚒",rewardSummary:"Forge Golem Lieutenant"},treasury:{label:"Royal Treasury",icon:"♛",rewardSummary:"-Royal Gold / Upgrade"},dragon_lair:{label:"Dragon Lair",icon:"🐉",rewardSummary:"Elemental Spell Tier Up"},castle:{label:"The King's Castle",icon:"⚔",rewardSummary:"Final Siege"}},sn={fire:{label:"Fire King",icon:"🔥",color:"#ff7b29",spellId:"firestorm",boonSummary:"Fire Crown Boon",regions:["Ashen Barony","Cinder Duchy","Scorched Marches","Pyrelands","Emberhold","Brimstone Reach","Vulcania","Charred Demesne"],kings:["King Ignar the Scorched","Pyre-Lord Malakor","Emperor Cinderhelm","King Solarius Ashborn","Sovereign Vaelor","King Branth of the Pyre"]},ice:{label:"Ice King",icon:"❄",color:"#6ec9f0",spellId:"frost_nova",boonSummary:"Frost Crown Boon",regions:["Frostmarch Reach","Winterfell Wastes","Glacial Principality","Rimecrown Basin","Permafrost Vale","Bleakspire North","Hoarfrost Crown","Shivering Coast"],kings:["King Boreas the Frozen","Glacial Monarch Rime","King Haldr Frostvein","Tsar Wintermaw","King Cyros the Pale","Sovereign Glacien"]},lightning:{label:"Storm King",icon:"⚡",color:"#c094ff",spellId:"chain_lightning",boonSummary:"Storm Crown Boon",regions:["Tempest Dominion","Thunderhead Peaks","Stormspire Realm","Fulminar Highlands","Arcbolt Coast","Cloudrend Sovereignty","Galewatch Empire","Skyfury Crags"],kings:["King Voltus Stormborn","Tempest Sovereign Kael","King Fulmar Skyrend","Arch-Monarch Zephron","King Thundarion","Lord-King Aetheris"]},omni:{label:"The Omniking",icon:"👑",color:"#ffe07a",boonSummary:"Final Boss · Level 20",regions:["The Eternal Throne"],kings:["Aurelius, The Omniking"]}},bs={fire:{label:"Fire Dragon Lair",icon:"🔥",spellId:"firestorm",rewardTag:"Upgrade Firestorm",bosses:["Ignis, the Cinder Wyrm","Pyreclaw the Scorched","Ashenmaw the Tyrant"],lairs:["Cinder Crater","Caldera of Ash","Emberpeak Roost"]},ice:{label:"Ice Dragon Lair",icon:"❄",spellId:"frost_nova",rewardTag:"Upgrade Blizzard",bosses:["Glacius, the Frost Wyrm","Rimefang the Pale","Wintermaw the Eternal"],lairs:["Glacier Hollow","Frostbite Spire","Permafrost Gorge"]},lightning:{label:"Storm Dragon Lair",icon:"⚡",spellId:"chain_lightning",rewardTag:"Upgrade Lightning",bosses:["Voltscale, Storm Wyrm","Tempestwing the Arc","Fulminar the Skyrend"],lairs:["Thunder Crag","Stormspire Summit","Tempest Aerie"]}},Ol={graveyard:["Ashhollow Parish","Mirebrook Crypts","Weeping Barrow","Blackroot Hamlet","Crowfen Ossuary","Duskwood Graves"],shrine:["Duskspire Shrine","Cathedral of Cinders","Obsidian Reliquary","Shattered Sanctum","Moonwell Cloister","Veilstone Chapel"],foundry:["Ironforge Garrison","Grimwall Bastion","Anvil Keep","Redstone Foundry","Smelter Gate","Vanguard Forge"],treasury:["Gilded Trade Post","Crown Mint","Tollbridge Vault","Sovereign Coffers","Goldway Customs","Royal Granary"],castle:["King's Citadel"]},Bl={graveyard:["Warden Malcor","Reeve Hawthorne","Gravedigger Vane","Bailiff Thorne","Overseer Graves"],shrine:["Arch-Inquisitor Solen","High Confessor Mirel","Magister Vex","Prelate Cinder","Templar Voss"],foundry:["Captain Ironhelm","Forgemaster Garrick","Sir Roderic the Steadfast","Marshal Blackiron","Warden Halstead"],treasury:["Lord Treasurer Valen","Guildmaster Thorne","Commander Aurelius","Exchequer Brandt","Tax-Lord Kael"],castle:["King Aldric the Sunlit"]},kl=["Rich Harvest: +25% raise speed","Cursed Fog: Tighter melee clashes","Reinforced Wall: More armored Knights","Arcane Leyline: Faster Mana recovery"];function _n(s,e){return s[e%s.length]}function zl(s=20){const e=Math.floor(Math.random()*1e3),t=["fire","ice","lightning"],n={fire:0,ice:0,lightning:0},i=[],a=[];for(let r=1;r<=s;r++){const o=[];if(r===1){const c=t[e%3],l=n[c]++,h=sn[c];o.push({id:"r1_0",level:1,lane:1,name:_n(h.regions,e+l),element:c,kingName:_n(h.kings,e+l),nextIds:[],cleared:!1})}else if(r===s){const c=sn.omni;o.push({id:`r${r}_0`,level:r,lane:1,name:c.regions[0],element:"omni",kingName:c.kings[0],nextIds:[],cleared:!1})}else(r%2===1&&r<s-1?[0,1,2]:[0,2]).forEach((h,f)=>{const u=t[(e+r+f)%3],m=n[u]++,_=sn[u];o.push({id:`r${r}_${f}`,level:r,lane:h,name:_n(_.regions,e+m),element:u,kingName:_n(_.kings,e+m),nextIds:[],cleared:!1})});i.push(o),a.push(...o)}for(let r=0;r<i.length-1;r++){const o=i[r],c=i[r+1];o.length===1?o[0].nextIds=c.map(l=>l.id):c.length===1?o.forEach(l=>{l.nextIds=[c[0].id]}):(o.forEach(l=>{const h=c.filter(f=>Math.abs(f.lane-l.lane)<=1);l.nextIds=(h.length>0?h:[c[0]]).map(f=>f.id)}),c.forEach(l=>{o.some(f=>f.nextIds.includes(l.id))||[...o].sort((u,m)=>Math.abs(u.lane-l.lane)-Math.abs(m.lane-l.lane))[0].nextIds.push(l.id)}))}return a}function Gl(s){const e=new Set,t=s.regionAtlas.find(n=>n.id===s.currentRegionId);if(!t){const n=s.regionAtlas.find(i=>i.level===1);return n&&e.add(n.id),e}for(const n of t.nextIds)e.add(n);return e}function Ho(s=5,e="fire",t="King Ignar the Scorched"){const n=Math.floor(Math.random()*1e3),i=[],o=s===7?[[{lane:1,type:"graveyard"}],[{lane:0,type:"dragon_lair",dragonElement:"fire"},{lane:2,type:"shrine"}],[{lane:0,type:"treasury"},{lane:1,type:"foundry"},{lane:2,type:"dragon_lair",dragonElement:"ice"}],[{lane:0,type:"graveyard"},{lane:1,type:"dragon_lair",dragonElement:"lightning"},{lane:2,type:"shrine"}],[{lane:0,type:"dragon_lair",dragonElement:"fire"},{lane:1,type:"foundry"},{lane:2,type:"treasury"}],[{lane:0,type:"dragon_lair",dragonElement:"ice"},{lane:2,type:"dragon_lair",dragonElement:"lightning"}],[{lane:1,type:"castle"}]]:[[{lane:1,type:"graveyard"}],[{lane:0,type:"dragon_lair",dragonElement:"fire"},{lane:2,type:"shrine"}],[{lane:0,type:"foundry"},{lane:1,type:"dragon_lair",dragonElement:"ice"},{lane:2,type:"treasury"}],[{lane:0,type:"dragon_lair",dragonElement:"lightning"},{lane:2,type:"foundry"}],[{lane:1,type:"castle"}]],c=o.length-1,l=[],h={graveyard:0,shrine:0,foundry:0,treasury:0,dragon_lair:0,castle:0},f={fire:0,ice:0,lightning:0};o.forEach((u,m)=>{const _=[];u.forEach((g,p)=>{const d=`t${m}_n${p}`;let b,T;if(g.type==="dragon_lair"){const C=g.dragonElement??"fire",w=f[C]++,E=bs[C];b=_n(E.lairs,n+w),T=_n(E.bosses,n+w)}else if(g.type==="castle")b=e==="omni"?"The Eternal Throne":"King's Citadel",T=t;else{const C=h[g.type]++;b=_n(Ol[g.type],n+C),T=_n(Bl[g.type],n+C)}const x={id:d,tier:m,lane:g.lane,type:g.type,dragonElement:g.dragonElement,kingElement:g.type==="castle"?e:void 0,name:b,nextIds:[],cleared:!1,modifier:m>0&&m<c&&g.type!=="dragon_lair"?_n(kl,n+m+p):void 0,bossName:T};_.push(x),i.push(x)}),l.push(_)});for(let u=0;u<l.length-1;u++){const m=l[u],_=l[u+1];m.length===1?m[0].nextIds=_.map(g=>g.id):_.length===1?m.forEach(g=>{g.nextIds=[_[0].id]}):(m.forEach(g=>{const p=_.filter(d=>Math.abs(d.lane-g.lane)<=1);g.nextIds=(p.length>0?p:[_[0]]).map(d=>d.id)}),_.forEach(g=>{m.some(d=>d.nextIds.includes(g.id))||[...m].sort((b,T)=>Math.abs(b.lane-g.lane)-Math.abs(T.lane-g.lane))[0].nextIds.push(g.id)}))}return i}function xa(s,e="standard"){const t=["magic_missile","firestorm","frost_nova","chain_lightning"],n={magic_missile:1,firestorm:1,frost_nova:1,chain_lightning:1};if(s==="skirmish")return{mode:"skirmish",difficulty:"standard",totalTiers:1,realmLevel:1,maxRealmLevels:20,regionAtlas:[],currentRegionId:null,activeRegionName:"Skirmish Arena",activeKingElement:"fire",activeKingName:"King Ignar",nodes:[],currentNodeId:null,lastClearedTier:-1,royalGold:0,skeletonCap:35,startingSkeletons:20,unlockedSpells:[...t],spellLevels:{...n},spellPower:1,maxHpBonus:20,manaRegenBonus:2,hpRegen:2,soulSiphonHeal:3,golems:[],conqueredCount:0,kingsSlain:0,dragonsSlain:0,totalKills:0,corpsesRaised:0,totalDamageDealt:0,runTimeSeconds:0,conqueredRegions:[]};const i=zl(20),a=i[0],r=e==="easy"?7:5,o=e==="easy";return{mode:"campaign",difficulty:e,totalTiers:r,realmLevel:1,maxRealmLevels:20,regionAtlas:i,currentRegionId:a.id,activeRegionName:a.name,activeKingElement:a.element,activeKingName:a.kingName,nodes:Ho(r,a.element,a.kingName),currentNodeId:null,lastClearedTier:-1,royalGold:o?4:8,skeletonCap:o?18:14,startingSkeletons:o?10:6,unlockedSpells:[...t],spellLevels:{...n},spellPower:o?1.05:1,maxHpBonus:o?30:0,manaRegenBonus:o?2:0,hpRegen:o?2:.5,soulSiphonHeal:o?4:3,golems:[],conqueredCount:0,kingsSlain:0,dragonsSlain:0,totalKills:0,corpsesRaised:0,totalDamageDealt:0,runTimeSeconds:0,conqueredRegions:[]}}function Hl(s,e){s.currentRegionId=e.id,s.realmLevel=e.level,s.activeRegionName=e.name,s.activeKingElement=e.element,s.activeKingName=e.kingName,s.currentNodeId=null,s.lastClearedTier=-1,s.royalGold=s.difficulty==="easy"?4:8,s.golems.forEach(n=>{n.hp=n.maxHp}),s.startingSkeletons=Math.min(s.skeletonCap,Math.max(s.startingSkeletons,Math.ceil(s.skeletonCap*.75)));const t=s.totalTiers===7?7:5;s.nodes=Ho(t,e.element,e.kingName)}function Vl(s){const e=new Set;if(s.lastClearedTier<0){const n=s.nodes.find(i=>i.tier===0);return n&&e.add(n.id),e}const t=s.nodes.find(n=>n.id===s.currentNodeId);if(t)for(const n of t.nextIds)e.add(n);return e}function Vn(s,e,t){const n=tn[s],i=e.spellLevels[s]??1;if(i>=3)return{id:`mastery_${s}`,icon:n.icon,title:`${n.name} Mastery (+25% Power)`,description:`${n.name} is already Tier III! Empower all spells with +25% Spell Power and +4 Mana/sec regeneration.`,tag:t??"Max Tier Mastery",apply:l=>{l.spellPower+=.25,l.manaRegenBonus+=4}};const a=i+1,r=Bi(s,i,e.spellPower),o=_i(s,a),c=Bi(s,a,e.spellPower);return{id:`upgrade_${s}_t${a}`,icon:n.icon,title:`${o.tierName} (Tier ${gn[i]} → ${gn[a]})`,description:`Power ${r} → ${c}. ${o.summary}.`,tag:t??`Upgrade ${n.shortName} · Tier ${gn[a]}`,apply:l=>{l.spellLevels[s]=Math.min(3,(l.spellLevels[s]??1)+1)}}}function Os(s,e){const t={clay:"Forge Clay Golem",stone:"Forge Stone Golem",blood:"Forge Blood Golem"},n={clay:"🗿",stone:"⛰",blood:"🩸"},i={clay:`Bind ${e}'s essence into a massive Clay Golem (340 HP). Periodically taunts nearby defenders off your skeletons.`,stone:`Bind ${e}'s essence into a Stone Golem (280 HP). Unleashes seismic AoE slams that stun surrounding enemies.`,blood:`Bind ${e}'s essence into a Blood Golem (240 HP). High melee DPS with vampiric life-leech on every strike.`},a=s==="clay"?"golem_clay":s==="stone"?"golem_stone":"golem_blood";return{id:`golem_${s}`,icon:n[s],title:t[s],description:i[s],tag:"Persistent Lieutenant",apply:r=>{const o=va[a].maxHp;r.golems.push({id:`golem_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,variant:s,name:s==="clay"?"Clay Colossus":s==="stone"?"Stone Monolith":"Blood Reaver",hp:o,maxHp:o,infusion:e})}}}function Bs(){return{id:"undying_regen",icon:"💚",title:"Undying Regeneration",description:"City passive upgrade: +3.5 HP/sec regeneration for your Necromancer & Golems (+1.5 HP/sec to Skeletons), +2 HP to Soul Siphon on kill, and +25 Max HP.",tag:"Passive Regeneration",apply:s=>{s.hpRegen+=3.5,s.soulSiphonHeal+=2,s.maxHpBonus+=25}}}function Yi(s,e){return nn.filter(t=>t!==e&&(s.spellLevels[t]??1)<3)}function Wl(s){const e=sn[s.activeKingElement],t=e.spellId??"firestorm",n=Vn(t,s,`${e.icon} Sovereign Crown Boon`),i=n.apply;return n.apply=a=>{i(a),a.spellPower+=.2,a.maxHpBonus+=35},n.description+=" Also grants +20% Spell Power and +35 Max HP.",[n,{id:"king_legion",icon:"💀",title:"Royal Ossuary (+14 Skeleton Cap)",description:"Claim the fallen King’s catacombs: +14 Max Skeleton Cap, +8 starting skeletons, and +25% Spell Power.",tag:"Sovereign Legion",apply:a=>{a.skeletonCap+=14,a.startingSkeletons=Math.min(a.skeletonCap,a.startingSkeletons+8),a.spellPower+=.25}},{id:"king_immortality",icon:"👑",title:"Crown of Undying Life",description:"+5.0 HP/sec passive regeneration, +4 HP Soul Siphon on kill, +60 Max HP, and +5 Mana/sec.",tag:"Sovereign Vitality",apply:a=>{a.hpRegen+=5,a.soulSiphonHeal+=4,a.maxHpBonus+=60,a.manaRegenBonus+=5}}]}function Xl(s,e){const t=[];if(s.type==="dragon_lair"){const n=s.dragonElement??"fire",i=bs[n],a=i.spellId,r=Vn(a,e,`Dragon Boon · ${i.icon}`),o=r.apply;r.apply=l=>{o(l),l.spellPower+=.1},r.description+=" Also grants +10% global Spell Power from Dragon Essence.",t.push(r);const c=Yi(e,a);c.length>0?t.push(Vn(c[s.tier%c.length],e)):t.push({id:"dragon_arcane_hoard",icon:"🔮",title:"Draconic Spellpower (+30%)",description:"+30% Spell Power across all spells and +6 Mana/sec regeneration.",tag:"Dragon Hoard",apply:l=>{l.spellPower+=.3,l.manaRegenBonus+=6}}),t.push({id:"dragon_vitality",icon:"🐉",title:"Dragonblood Regeneration",description:"+4.0 HP/sec passive regeneration, +3 Soul Siphon heal on kill, +40 Max HP, and -10% Royal Gold.",tag:"Draconic Sustain",apply:l=>{l.hpRegen+=4,l.soulSiphonHeal+=3,l.maxHpBonus+=40,l.royalGold=Math.max(0,l.royalGold-10)}})}else if(s.type==="graveyard"){t.push({id:"grave_cap",icon:"💀",title:"Expand Ossuary (+10 Cap)",description:"Claim the village graveyard. +10 Max Skeleton Cap and begin every battle with +6 raised skeletons.",tag:"Horde Growth",apply:i=>{i.skeletonCap+=10,i.startingSkeletons=Math.min(i.skeletonCap,i.startingSkeletons+6)}});const n=Yi(e);t.push(Vn(n[0]??"magic_missile",e)),t.push(Bs())}else if(s.type==="shrine"){const n=Yi(e),i=n[0]??"firestorm",a=n[1]??(i==="chain_lightning"?"frost_nova":"chain_lightning");t.push(Vn(i,e)),t.push(Vn(a,e)),t.push(Bs())}else if(s.type==="foundry")t.push(Os("clay",s.bossName)),t.push(Os("stone",s.bossName)),t.push(Os("blood",s.bossName));else if(s.type==="treasury"){t.push({id:"heist_royal",icon:"👑",title:"Raid Royal Coffers (-24% Gold)",description:"Burn the tax ledgers and haul away the Crown’s war chest. Reduces the Royal Gold Pool by 24%!",tag:"Major Economic Strike",apply:i=>{i.royalGold=Math.max(0,i.royalGold-24)}});const n=Yi(e);t.push(Vn(n[s.tier%Math.max(1,n.length)]??"magic_missile",e)),t.push(Bs())}return t.slice(0,3)}class ql{constructor(){F(this,"ctx",null);F(this,"muted",!1);F(this,"musicMuted",!1);F(this,"musicGain",null);F(this,"musicTimer",null);F(this,"musicMood","title");F(this,"musicStep",0);F(this,"musicStarted",!1);F(this,"chords",[{bass:73.42,notes:[146.83,174.61,220,293.66,220,174.61]},{bass:58.27,notes:[116.54,146.83,174.61,233.08,174.61,146.83]},{bass:65.41,notes:[130.81,155.56,196,261.63,196,155.56]},{bass:55,notes:[110,138.59,164.81,220,164.81,138.59]}])}ensureContext(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}unlockAndStartMusic(){const e=this.ensureContext();e&&(this.musicGain||(this.musicGain=e.createGain(),this.musicGain.gain.value=this.muted||this.musicMuted?0:.24,this.musicGain.connect(e.destination)),this.musicStarted||(this.musicStarted=!0,this.scheduleMusicLoop()))}setMusicMood(e){this.musicMood=e}toggleMute(){return this.muted=!this.muted,this.updateMusicGain(),this.muted}toggleMusic(){return this.musicMuted=!this.musicMuted,this.updateMusicGain(),this.musicMuted}updateMusicGain(){if(this.musicGain&&this.ctx){const e=this.muted||this.musicMuted?0:.24;this.musicGain.gain.setTargetAtTime(e,this.ctx.currentTime,.08)}}scheduleMusicLoop(){if(this.musicTimer!==null)return;const e=()=>{this.ctx&&this.musicGain&&!this.muted&&!this.musicMuted&&this.ctx.state==="running"&&this.playMusicBeat(this.ctx,this.musicGain);const t=this.musicMood==="boss"?310:this.musicMood==="battle"?400:520;this.musicTimer=window.setTimeout(e,t)};e()}playMusicBeat(e,t){const n=e.currentTime,i=this.musicStep++,a=Math.floor(i/6)%this.chords.length,r=this.chords[a],o=i%6;if(o===0){const m=this.musicMood==="boss"?1.9:2.6,_=e.createOscillator(),g=e.createOscillator(),p=e.createBiquadFilter(),d=e.createGain();_.type="sawtooth",g.type="triangle",_.frequency.setValueAtTime(r.bass,n),g.frequency.setValueAtTime(r.bass*1.5,n),p.type="lowpass",p.frequency.setValueAtTime(this.musicMood==="boss"?420:280,n),d.gain.setValueAtTime(.001,n),d.gain.linearRampToValueAtTime(.22,n+.35),d.gain.exponentialRampToValueAtTime(.001,n+m),_.connect(p),g.connect(p),p.connect(d).connect(t),_.start(n),g.start(n),_.stop(n+m+.05),g.stop(n+m+.05)}const c=r.notes[o%r.notes.length],l=this.musicMood==="boss"&&o===3?2:1,h=e.createOscillator(),f=e.createBiquadFilter(),u=e.createGain();if(h.type="triangle",h.frequency.setValueAtTime(c*l,n),f.type="lowpass",f.frequency.setValueAtTime(1150,n),f.frequency.exponentialRampToValueAtTime(320,n+.5),u.gain.setValueAtTime(.001,n),u.gain.linearRampToValueAtTime(this.musicMood==="title"?.14:.16,n+.015),u.gain.exponentialRampToValueAtTime(.001,n+.55),h.connect(f).connect(u).connect(t),h.start(n),h.stop(n+.58),this.musicMood!=="title"&&(o===0||o===3||this.musicMood==="boss"&&o===5)){const m=e.createOscillator(),_=e.createGain();m.type="sine",m.frequency.setValueAtTime(o===0?92:76,n),m.frequency.exponentialRampToValueAtTime(34,n+.16);const g=this.musicMood==="boss"?.32:.2;_.gain.setValueAtTime(g,n),_.gain.exponentialRampToValueAtTime(.001,n+.18),m.connect(_).connect(t),m.start(n),m.stop(n+.2)}}playMissile(){const e=this.ensureContext();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(480,t),n.frequency.exponentialRampToValueAtTime(175,t+.13),i.gain.setValueAtTime(.08,t),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.15)}playTeleport(){const e=this.ensureContext();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(760,t+.12),n.frequency.exponentialRampToValueAtTime(180,t+.22),i.gain.setValueAtTime(.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.25)}playAscension(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,1.1,650,.12);const t=e.currentTime;[146.83,220,293.66,369.99,440,587.33].forEach((n,i)=>{const a=e.createOscillator(),r=e.createGain();a.type="sawtooth";const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1100,a.frequency.setValueAtTime(n,t+i*.14),r.gain.setValueAtTime(.001,t+i*.14),r.gain.linearRampToValueAtTime(.065,t+i*.14+.08),r.gain.exponentialRampToValueAtTime(.001,t+i*.14+1.15),a.connect(o).connect(r).connect(e.destination),a.start(t+i*.14),a.stop(t+i*.14+1.2)})}playFirestorm(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,.36,380,.16);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(38,t+.35),i.gain.setValueAtTime(.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.38)}playFrostNova(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[880,1180,1480].forEach((n,i)=>{const a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(n,t+i*.03),a.frequency.exponentialRampToValueAtTime(n*.65,t+.3+i*.03),r.gain.setValueAtTime(.05,t+i*.03),r.gain.exponentialRampToValueAtTime(.001,t+.32+i*.03),a.connect(r).connect(e.destination),a.start(t+i*.03),a.stop(t+.34+i*.03)})}playLightning(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,.18,2200,.11);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="square",n.frequency.setValueAtTime(920,t),n.frequency.exponentialRampToValueAtTime(220,t+.16),i.gain.setValueAtTime(.06,t),i.gain.exponentialRampToValueAtTime(.001,t+.17),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.18)}playBoneShield(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[220,330,440].forEach((n,i)=>{const a=e.createOscillator(),r=e.createGain();a.type="triangle",a.frequency.setValueAtTime(n,t+i*.04),r.gain.setValueAtTime(.07,t+i*.04),r.gain.exponentialRampToValueAtTime(.001,t+.25+i*.04),a.connect(r).connect(e.destination),a.start(t+i*.04),a.stop(t+.27+i*.04)})}playRaiseSkeleton(){const e=this.ensureContext();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sine",n.frequency.setValueAtTime(165,t),n.frequency.exponentialRampToValueAtTime(340,t+.18),i.gain.setValueAtTime(.055,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.21)}playCorpseExplosion(){const e=this.ensureContext();if(!e)return;this.noiseBurst(e,.28,500,.17);const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(180,t),n.frequency.exponentialRampToValueAtTime(42,t+.25),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.26),n.connect(i).connect(e.destination),n.start(t),n.stop(t+.28)}playHit(e=!1){const t=this.ensureContext();if(!t)return;const n=t.currentTime,i=t.createOscillator(),a=t.createGain();i.type=e?"sawtooth":"triangle",i.frequency.setValueAtTime(e?120:210,n),i.frequency.exponentialRampToValueAtTime(55,n+.07),a.gain.setValueAtTime(e?.07:.035,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),i.connect(a).connect(t.destination),i.start(n),i.stop(n+.09)}playBossHorn(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[110,165].forEach(n=>{const i=e.createOscillator(),a=e.createGain();i.type="sawtooth",i.frequency.setValueAtTime(n,t),i.frequency.linearRampToValueAtTime(n*.92,t+.85),a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.08,t+.12),a.gain.exponentialRampToValueAtTime(.001,t+.9),i.connect(a).connect(e.destination),i.start(t),i.stop(t+.92)})}playVictory(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[220,277.18,329.63,440].forEach((n,i)=>{const a=e.createOscillator(),r=e.createGain();a.type="triangle",a.frequency.setValueAtTime(n,t+i*.11),r.gain.setValueAtTime(.08,t+i*.11),r.gain.exponentialRampToValueAtTime(.001,t+i*.11+.45),a.connect(r).connect(e.destination),a.start(t+i*.11),a.stop(t+i*.11+.48)})}noiseBurst(e,t,n,i){const a=Math.floor(e.sampleRate*t),r=e.createBuffer(1,a,e.sampleRate),o=r.getChannelData(0);for(let u=0;u<a;u++)o[u]=(Math.random()*2-1)*(1-u/a);const c=e.createBufferSource();c.buffer=r;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=n;const h=e.createGain(),f=e.currentTime;h.gain.setValueAtTime(i,f),h.gain.exponentialRampToValueAtTime(.001,f+t),c.connect(l).connect(h).connect(e.destination),c.start(f)}}const Ne=new ql,Ur=Math.SQRT1_2;class $l{constructor(e,t){F(this,"keys",new Set);F(this,"mouseClientX",window.innerWidth*.55);F(this,"mouseClientY",window.innerHeight*.5);F(this,"mouseLeftDown",!1);F(this,"mouseMovedRecently",!1);F(this,"teleportQueued",!1);F(this,"shieldQueued",!1);F(this,"explosionQueued",!1);F(this,"recallQueued",!1);F(this,"stanceQueued",!1);F(this,"debugQueued",!1);F(this,"skipQueued",!1);F(this,"cycleDelta",0);F(this,"directSpellIndex",null);F(this,"onPauseToggle",null);F(this,"activePadIndex",null);F(this,"prevButtons",[]);F(this,"prevStickNav",0);F(this,"stickAimOffset",{x:4.5,z:-4.5});F(this,"usingGamepad",!1);F(this,"gamepadConnected",!1);F(this,"gamepadName","");F(this,"resetAll",()=>{this.keys.clear(),this.mouseLeftDown=!1,this.teleportQueued=!1,this.shieldQueued=!1,this.explosionQueued=!1,this.recallQueued=!1,this.stanceQueued=!1,this.debugQueued=!1,this.skipQueued=!1,this.cycleDelta=0,this.directSpellIndex=null});F(this,"onKeyDown",e=>{Ne.unlockAndStartMusic();const t=e.code;if(t==="Escape"){e.preventDefault(),!e.repeat&&this.onPauseToggle&&this.onPauseToggle();return}if(t==="MetaLeft"||t==="MetaRight"||t==="AltLeft"||t==="AltRight"){this.keys.clear();return}["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&e.preventDefault();const n=this.keys.has(t);this.keys.add(t),this.usingGamepad=!1,!n&&((t==="Space"||t==="Enter")&&(this.skipQueued=!0),(t==="ShiftLeft"||t==="ShiftRight")&&(this.shieldQueued=!0),t==="Space"&&(this.explosionQueued=!0),t==="KeyR"&&(this.recallQueued=!0),(t==="Tab"||t==="KeyG"||t==="KeyF")&&(this.stanceQueued=!0),t==="KeyQ"&&(this.cycleDelta-=1),t==="KeyE"&&(this.cycleDelta+=1),t==="Digit1"&&(this.directSpellIndex=0),t==="Digit2"&&(this.directSpellIndex=1),t==="Digit3"&&(this.directSpellIndex=2),t==="Digit4"&&(this.directSpellIndex=3),t==="KeyH"&&(this.debugQueued=!0))});F(this,"onKeyUp",e=>{this.keys.delete(e.code)});F(this,"onMouseMove",e=>{const t=Math.hypot(e.clientX-this.mouseClientX,e.clientY-this.mouseClientY);this.mouseClientX=e.clientX,this.mouseClientY=e.clientY,t>8&&(this.mouseMovedRecently=!0,this.usingGamepad=!1)});F(this,"onWindowMouseDown",()=>{Ne.unlockAndStartMusic()});F(this,"onMouseDown",e=>{Ne.unlockAndStartMusic(),this.usingGamepad=!1,this.mouseMovedRecently=!0,e.button===0?(this.mouseLeftDown=!0,this.skipQueued=!0):e.button===1?(e.preventDefault(),this.shieldQueued=!0):e.button===2&&(e.preventDefault(),this.teleportQueued=!0)});F(this,"onMouseUp",e=>{e.button===0&&(this.mouseLeftDown=!1)});F(this,"onWheel",e=>{Math.abs(e.deltaY)>4&&(this.cycleDelta+=e.deltaY>0?1:-1)});this.scene=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.resetAll),document.addEventListener("visibilitychange",()=>{document.hidden&&this.resetAll()}),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mousedown",this.onWindowMouseDown),window.addEventListener("mouseup",this.onMouseUp),t.addEventListener("auxclick",n=>{n.button===1&&n.preventDefault()}),t.addEventListener("contextmenu",n=>{n.preventDefault(),this.mouseLeftDown=!1}),t.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("gamepadconnected",n=>{this.activePadIndex=n.gamepad.index,this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(n.gamepad.id),this.usingGamepad=!0,this.mouseMovedRecently=!1}),window.addEventListener("gamepaddisconnected",n=>{this.activePadIndex===n.gamepad.index&&(this.activePadIndex=null,this.prevButtons=[]),this.scanGamepads()})}cleanPadName(e){return e.replace(/\s*\([^)]*Vendor:[^)]*\)/gi,"").trim().slice(0,34)||"Gamepad"}getValidGamepads(){if(!navigator.getGamepads)return[];const e=navigator.getGamepads(),t=[];for(let n=0;n<e.length;n++){const i=e[n];i&&i.connected&&(i.buttons.length>0||i.axes.length>0)&&t.push(i)}return t}hasActivePadInput(e){for(let t=0;t<e.buttons.length;t++){const n=e.buttons[t];if(n&&(n.pressed||n.value>.25))return!0}for(let t=0;t<Math.min(4,e.axes.length);t++)if(Math.abs(e.axes[t])>.28)return!0;return!1}scanGamepads(){const e=this.getValidGamepads();if(e.length===0)return this.gamepadConnected=!1,this.gamepadName="",this.activePadIndex=null,null;const t=e.find(i=>this.hasActivePadInput(i));if(t)return this.activePadIndex!==t.index&&(this.activePadIndex=t.index,this.prevButtons=[]),this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(t.id),t;if(this.activePadIndex!==null){const i=e.find(a=>a.index===this.activePadIndex);if(i)return this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(i.id),i}const n=e.find(i=>i.mapping==="standard"&&i.buttons.length>=12&&i.axes.length>=4)??e.find(i=>i.buttons.length>=8)??e[0];return this.activePadIndex=n.index,this.gamepadConnected=!0,this.gamepadName=this.cleanPadName(n.id),n}getDiagnosticsMessage(){if(!navigator.getGamepads)return"Browser does not support the Web Gamepad API.";if(this.getValidGamepads().length===0)return"No controller detected yet — wake controller & press A/B/Trigger while focused in this window.";const t=this.scanGamepads();return`Connected: ${this.cleanPadName(t.id)} (${t.mapping||"raw"} · ${t.buttons.length} btns, ${t.axes.length} axes)`}screenVecToIsoWorld(e,t){return{x:(e+t)*Ur,z:(t-e)*Ur}}readPadButtons(e){return e.buttons.map(t=>!!(t&&(t.pressed||t.value>.25)))}pollMenuGamepad(){const e=this.scanGamepads();if(!e)return{navDelta:0,confirm:!1,cancel:!1,pauseToggle:!1,connected:!1,gamepadName:""};const t=this.readPadButtons(e),n=f=>!!(t[f]&&!this.prevButtons[f]);let i=0;(n(12)||n(14)||n(4))&&(i=-1),(n(13)||n(15)||n(5))&&(i=1);const a=e.axes[0]??0,r=e.axes[1]??0,o=a>.55||r>.55?1:a<-.55||r<-.55?-1:0;o!==0&&this.prevStickNav===0&&(i=o),this.prevStickNav=o;const c=n(0),l=n(1),h=n(9);return(i!==0||c||l||h)&&(Ne.unlockAndStartMusic(),this.usingGamepad=!0,this.mouseMovedRecently=!1),this.prevButtons=t,{navDelta:i,confirm:c,cancel:l,pauseToggle:h,connected:!0,gamepadName:this.gamepadName}}poll(e,t){let n=0,i=0;(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i-=1);let a=n,r=i,o=this.mouseLeftDown,c=this.teleportQueued,l=this.shieldQueued,h=this.explosionQueued,f=this.recallQueued,u=this.stanceQueued,m=this.cycleDelta;const _=this.directSpellIndex,g=this.debugQueued;let p=this.skipQueued;this.teleportQueued=!1,this.shieldQueued=!1,this.explosionQueued=!1,this.recallQueued=!1,this.stanceQueued=!1,this.debugQueued=!1,this.skipQueued=!1,this.cycleDelta=0,this.directSpellIndex=null;const d=this.scanGamepads();if(d){const E=d.axes[0]??0,R=d.axes[1]??0,y=Math.hypot(E,R);if(y>.16){const j=(y-.16)/.84;a=E/y*Math.min(1,j),r=R/y*Math.min(1,j),this.usingGamepad=!0}const M=d.axes[2]??0,P=d.axes[3]??0,V=Math.hypot(M,P);if(V>.18){const j=this.screenVecToIsoWorld(M/V,P/V),W=3.5+Math.min(1,V)*11.5;this.stickAimOffset.x=j.x*W,this.stickAimOffset.z=j.z*W,this.usingGamepad=!0,this.mouseMovedRecently=!1}else if(this.usingGamepad&&y>.35&&Math.hypot(this.stickAimOffset.x,this.stickAimOffset.z)<.5){const j=this.screenVecToIsoWorld(E/y,R/y);this.stickAimOffset.x=j.x*5.5,this.stickAimOffset.z=j.z*5.5}const G=this.readPadButtons(d),q=j=>!!(G[j]&&!this.prevButtons[j]),Z=d.mapping!=="standard"&&d.axes.length>=6&&d.axes[5]>.3,$=d.mapping!=="standard"&&d.axes.length>=5&&d.axes[4]>.3;(G[7]||Z)&&(o=!0,this.usingGamepad=!0,this.mouseMovedRecently=!1),(q(6)||$&&!this.prevButtons[6])&&(l=!0,this.usingGamepad=!0),q(5)&&(c=!0,this.usingGamepad=!0),q(4)&&(m+=1,this.usingGamepad=!0),q(3)&&(m-=1,this.usingGamepad=!0),(q(0)||q(2))&&(h=!0,p=!0,this.usingGamepad=!0),q(1)&&(f=!0,this.usingGamepad=!0),(q(12)||q(13)||q(14)||q(15))&&(u=!0,this.usingGamepad=!0),q(9)&&this.onPauseToggle?(this.prevButtons=G,this.onPauseToggle()):this.prevButtons=G}const b=Math.hypot(a,r);let T=0,x=0;if(b>.01){const E=Math.min(1,b),R=this.screenVecToIsoWorld(a/b*E,r/b*E);T=R.x,x=R.z}let C=e+this.stickAimOffset.x,w=t+this.stickAimOffset.z;if(!this.usingGamepad||this.mouseMovedRecently){const E=this.scene.screenToGround(this.mouseClientX,this.mouseClientY);Number.isFinite(E.x)&&Number.isFinite(E.z)&&(C=E.x,w=E.z)}return{moveX:T,moveZ:x,aimX:C,aimZ:w,castPrimary:o,teleportPressed:c,boneShieldPressed:l,corpseExplosionPressed:h,recallHordePressed:f,cycleSpellDelta:m,directSpellIndex:_,toggleStancePressed:u,toggleDebugPressed:g,skipCutscenePressed:p,gamepadConnected:this.gamepadConnected,gamepadName:this.gamepadName,usingGamepad:this.usingGamepad}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lr="172",Yl=0,Nr=1,Kl=2,Vo=1,Wo=2,mn=3,Dn=0,Ut=1,it=2,Pn=0,pi=1,Fr=2,Or=3,Br=4,jl=5,Xn=100,Zl=101,Jl=102,Ql=103,ec=104,tc=200,nc=201,ic=202,sc=203,Ma=204,Sa=205,ac=206,rc=207,oc=208,lc=209,cc=210,hc=211,dc=212,uc=213,fc=214,ya=0,Ea=1,Ta=2,vi=3,ba=4,wa=5,Aa=6,Ra=7,Xo=0,pc=1,mc=2,Ln=0,gc=1,_c=2,vc=3,qo=4,xc=5,Mc=6,Sc=7,$o=300,xi=301,Mi=302,Ca=303,Pa=304,Ds=306,ki=1e3,$n=1001,La=1002,Xt=1003,yc=1004,Ki=1005,an=1006,ks=1007,Yn=1008,Ec=1008,Sn=1009,Yo=1010,Ko=1011,zi=1012,cr=1013,Kn=1014,vn=1015,Gi=1016,hr=1017,dr=1018,Si=1020,jo=35902,Zo=1021,Jo=1022,Jt=1023,Qo=1024,el=1025,mi=1026,yi=1027,tl=1028,ur=1029,nl=1030,fr=1031,pr=1033,xs=33776,Ms=33777,Ss=33778,ys=33779,Da=35840,Ia=35841,Ua=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,ka=37808,za=37809,Ga=37810,Ha=37811,Va=37812,Wa=37813,Xa=37814,qa=37815,$a=37816,Ya=37817,Ka=37818,ja=37819,Za=37820,Ja=37821,Es=36492,Qa=36494,er=36495,il=36283,tr=36284,nr=36285,ir=36286,Tc=3200,bc=3201,sl=0,wc=1,Cn="",Vt="srgb",Ei="srgb-linear",ws="linear",nt="srgb",Jn=7680,kr=519,Ac=512,Rc=513,Cc=514,al=515,Pc=516,Lc=517,Dc=518,Ic=519,zr=35044,Gr="300 es",xn=2e3,As=2001;class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zs=Math.PI/180,sr=180/Math.PI;function Hi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[s&255]+Tt[s>>8&255]+Tt[s>>16&255]+Tt[s>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function ze(s,e,t){return Math.max(e,Math.min(t,s))}function Uc(s,e){return(s%e+e)%e}function Gs(s,e,t){return(1-t)*s+t*e}function Pi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,i,a,r,o,c,l){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,c,l)}set(e,t,n,i,a,r,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],_=n[8],g=i[0],p=i[3],d=i[6],b=i[1],T=i[4],x=i[7],C=i[2],w=i[5],E=i[8];return a[0]=r*g+o*b+c*C,a[3]=r*p+o*T+c*w,a[6]=r*d+o*x+c*E,a[1]=l*g+h*b+f*C,a[4]=l*p+h*T+f*w,a[7]=l*d+h*x+f*E,a[2]=u*g+m*b+_*C,a[5]=u*p+m*T+_*w,a[8]=u*d+m*x+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*a*h+n*o*c+i*a*l-i*r*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*r-o*l,u=o*c-h*a,m=l*a-r*c,_=t*f+n*u+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*r)*g,e[3]=u*g,e[4]=(h*t-i*c)*g,e[5]=(i*a-o*t)*g,e[6]=m*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hs.makeScale(e,t)),this}rotate(e){return this.premultiply(Hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hs=new De;function rl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nc(){const s=Rs("canvas");return s.style.display="block",s}const Hr={};function ui(s){s in Hr||(Hr[s]=!0,console.warn(s))}function Fc(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Oc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Vr=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wr=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kc(){const s={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===nt&&(i.r=Mn(i.r),i.g=Mn(i.g),i.b=Mn(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b))),i},fromWorkingColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},toWorkingColorSpace:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?ws:this.spaces[i].transfer},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ei]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:Vr,fromXYZ:Wr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Vr,fromXYZ:Wr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}const Ke=kc();function Mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Qn;class zc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qn===void 0&&(Qn=Rs("canvas")),Qn.width=e.width,Qn.height=e.height;const n=Qn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Mn(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mn(t[n]/255)*255):t[n]=Mn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gc=0;class ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Vs(i[r].image)):a.push(Vs(i[r]))}else a=Vs(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function Vs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hc=0;class Pt extends wi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=$n,i=$n,a=an,r=Yn,o=Jt,c=Sn,l=Pt.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Hi(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$o)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=$o;Pt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,i=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],_=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,x=(m+1)/2,C=(d+1)/2,w=(h+u)/4,E=(f+g)/4,R=(_+p)/4;return T>x&&T>C?T<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(T),i=w/n,a=E/n):x>C?x<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),n=w/i,a=R/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=E/a,i=R/a),this.set(n,i,a,t),this}let b=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-_)/b,this.y=(f-g)/b,this.z=(u-h)/b,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vc extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ll extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wc extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const u=a[r+0],m=a[r+1],_=a[r+2],g=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(f!==g||c!==u||l!==m||h!==_){let p=1-o;const d=c*u+l*m+h*_+f*g,b=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){const C=Math.sqrt(T),w=Math.atan2(C,d*b);p=Math.sin(p*w)/C,o=Math.sin(o*w)/C}const x=o*b;if(c=c*p+u*x,l=l*p+m*x,h=h*p+_*x,f=f*p+g*x,p===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=a[r],u=a[r+1],m=a[r+2],_=a[r+3];return e[t]=o*_+h*f+c*m-l*u,e[t+1]=c*_+h*u+l*f-o*m,e[t+2]=l*_+h*m+o*u-c*f,e[t+3]=h*_-o*f-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(a/2),u=c(n/2),m=c(i/2),_=c(a/2);switch(r){case"XYZ":this._x=u*h*f+l*m*_,this._y=l*m*f-u*h*_,this._z=l*h*_+u*m*f,this._w=l*h*f-u*m*_;break;case"YXZ":this._x=u*h*f+l*m*_,this._y=l*m*f-u*h*_,this._z=l*h*_-u*m*f,this._w=l*h*f+u*m*_;break;case"ZXY":this._x=u*h*f-l*m*_,this._y=l*m*f+u*h*_,this._z=l*h*_+u*m*f,this._w=l*h*f-u*m*_;break;case"ZYX":this._x=u*h*f-l*m*_,this._y=l*m*f+u*h*_,this._z=l*h*_-u*m*f,this._w=l*h*f+u*m*_;break;case"YZX":this._x=u*h*f+l*m*_,this._y=l*m*f+u*h*_,this._z=l*h*_-u*m*f,this._w=l*h*f-u*m*_;break;case"XZY":this._x=u*h*f-l*m*_,this._y=l*m*f-u*h*_,this._z=l*h*_+u*m*f,this._w=l*h*f+u*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(a-l)*m,this._z=(r-i)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(i+r)/m,this._z=(a+l)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(a-l)/m,this._x=(i+r)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(r-i)/m,this._x=(a+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+i*l-a*c,this._y=i*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*r+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=a*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xr.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),h=2*(o*t-a*i),f=2*(a*n-r*t);return this.x=t+c*l+r*f-o*h,this.y=n+c*h+o*l-a*f,this.z=i+c*f+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-a*o,this.y=a*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ws.copy(this).projectOnVector(e),this.sub(Ws)}reflect(e){return this.sub(Ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ws=new N,Xr=new Vi;class Wi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Yt):Yt.fromBufferAttribute(a,r),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ji.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ji.copy(n.boundingBox)),ji.applyMatrix4(e.matrixWorld),this.union(ji)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),Zi.subVectors(this.max,Li),ei.subVectors(e.a,Li),ti.subVectors(e.b,Li),ni.subVectors(e.c,Li),yn.subVectors(ti,ei),En.subVectors(ni,ti),On.subVectors(ei,ni);let t=[0,-yn.z,yn.y,0,-En.z,En.y,0,-On.z,On.y,yn.z,0,-yn.x,En.z,0,-En.x,On.z,0,-On.x,-yn.y,yn.x,0,-En.y,En.x,0,-On.y,On.x,0];return!Xs(t,ei,ti,ni,Zi)||(t=[1,0,0,0,1,0,0,0,1],!Xs(t,ei,ti,ni,Zi))?!1:(Ji.crossVectors(yn,En),t=[Ji.x,Ji.y,Ji.z],Xs(t,ei,ti,ni,Zi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const cn=[new N,new N,new N,new N,new N,new N,new N,new N],Yt=new N,ji=new Wi,ei=new N,ti=new N,ni=new N,yn=new N,En=new N,On=new N,Li=new N,Zi=new N,Ji=new N,Bn=new N;function Xs(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Bn.fromArray(s,a);const o=i.x*Math.abs(Bn.x)+i.y*Math.abs(Bn.y)+i.z*Math.abs(Bn.z),c=e.dot(Bn),l=t.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Xc=new Wi,Di=new N,qs=new N;class Is{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xc.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Di.subVectors(e,this.center);const t=Di.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Di,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Di.copy(e.center).add(qs)),this.expandByPoint(Di.copy(e.center).sub(qs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new N,$s=new N,Qi=new N,Tn=new N,Ys=new N,es=new N,Ks=new N;class mr{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$s.copy(e).add(t).multiplyScalar(.5),Qi.copy(t).sub(e).normalize(),Tn.copy(this.origin).sub($s);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Qi),o=Tn.dot(this.direction),c=-Tn.dot(Qi),l=Tn.lengthSq(),h=Math.abs(1-r*r);let f,u,m,_;if(h>0)if(f=r*c-o,u=r*o-c,_=a*h,f>=0)if(u>=-_)if(u<=_){const g=1/h;f*=g,u*=g,m=f*(f+r*u+2*o)+u*(r*f+u+2*c)+l}else u=a,f=Math.max(0,-(r*u+o)),m=-f*f+u*(u+2*c)+l;else u=-a,f=Math.max(0,-(r*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-_?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-c),a),m=-f*f+u*(u+2*c)+l):u<=_?(f=0,u=Math.min(Math.max(-a,-c),a),m=u*(u+2*c)+l):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-c),a),m=-f*f+u*(u+2*c)+l);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy($s).addScaledVector(Qi,u),m}intersectSphere(e,t){hn.subVectors(e.center,this.origin);const n=hn.dot(this.direction),i=hn.dot(hn)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,i,a){Ys.subVectors(t,e),es.subVectors(n,e),Ks.crossVectors(Ys,es);let r=this.direction.dot(Ks),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Tn.subVectors(this.origin,e);const c=o*this.direction.dot(es.crossVectors(Tn,es));if(c<0)return null;const l=o*this.direction.dot(Ys.cross(Tn));if(l<0||c+l>r)return null;const h=-o*Tn.dot(Ks);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,i,a,r,o,c,l,h,f,u,m,_,g,p){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,c,l,h,f,u,m,_,g,p)}set(e,t,n,i,a,r,o,c,l,h,f,u,m,_,g,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=a,d[5]=r,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ii.setFromMatrixColumn(e,0).length(),a=1/ii.setFromMatrixColumn(e,1).length(),r=1/ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const u=r*h,m=r*f,_=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+_*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=_+m*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*h,m=c*f,_=l*h,g=l*f;t[0]=u+g*o,t[4]=_*o-m,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-o,t[2]=m*o-_,t[6]=g+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*h,m=c*f,_=l*h,g=l*f;t[0]=u-g*o,t[4]=-r*f,t[8]=_+m*o,t[1]=m+_*o,t[5]=r*h,t[9]=g-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*h,m=r*f,_=o*h,g=o*f;t[0]=c*h,t[4]=_*l-m,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,m=r*l,_=o*c,g=o*l;t[0]=c*h,t[4]=g-u*f,t[8]=_*f+m,t[1]=f,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*f+_,t[10]=u-g*f}else if(e.order==="XZY"){const u=r*c,m=r*l,_=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=r*h,t[9]=m*f-_,t[2]=_*f-m,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qc,e,$c)}lookAt(e,t,n){const i=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),bn.crossVectors(n,Ot),bn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),bn.crossVectors(n,Ot)),bn.normalize(),ts.crossVectors(Ot,bn),i[0]=bn.x,i[4]=ts.x,i[8]=Ot.x,i[1]=bn.y,i[5]=ts.y,i[9]=Ot.y,i[2]=bn.z,i[6]=ts.z,i[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],_=n[2],g=n[6],p=n[10],d=n[14],b=n[3],T=n[7],x=n[11],C=n[15],w=i[0],E=i[4],R=i[8],y=i[12],M=i[1],P=i[5],V=i[9],G=i[13],q=i[2],Z=i[6],$=i[10],j=i[14],W=i[3],oe=i[7],fe=i[11],Se=i[15];return a[0]=r*w+o*M+c*q+l*W,a[4]=r*E+o*P+c*Z+l*oe,a[8]=r*R+o*V+c*$+l*fe,a[12]=r*y+o*G+c*j+l*Se,a[1]=h*w+f*M+u*q+m*W,a[5]=h*E+f*P+u*Z+m*oe,a[9]=h*R+f*V+u*$+m*fe,a[13]=h*y+f*G+u*j+m*Se,a[2]=_*w+g*M+p*q+d*W,a[6]=_*E+g*P+p*Z+d*oe,a[10]=_*R+g*V+p*$+d*fe,a[14]=_*y+g*G+p*j+d*Se,a[3]=b*w+T*M+x*q+C*W,a[7]=b*E+T*P+x*Z+C*oe,a[11]=b*R+T*V+x*$+C*fe,a[15]=b*y+T*G+x*j+C*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],m=e[14],_=e[3],g=e[7],p=e[11],d=e[15];return _*(+a*c*f-i*l*f-a*o*u+n*l*u+i*o*m-n*c*m)+g*(+t*c*m-t*l*u+a*r*u-i*r*m+i*l*h-a*c*h)+p*(+t*l*f-t*o*m-a*r*f+n*r*m+a*o*h-n*l*h)+d*(-i*o*h-t*c*f+t*o*u+i*r*f-n*r*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],_=e[12],g=e[13],p=e[14],d=e[15],b=f*p*l-g*u*l+g*c*m-o*p*m-f*c*d+o*u*d,T=_*u*l-h*p*l-_*c*m+r*p*m+h*c*d-r*u*d,x=h*g*l-_*f*l+_*o*m-r*g*m-h*o*d+r*f*d,C=_*f*c-h*g*c-_*o*u+r*g*u+h*o*p-r*f*p,w=t*b+n*T+i*x+a*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=b*E,e[1]=(g*u*a-f*p*a-g*i*m+n*p*m+f*i*d-n*u*d)*E,e[2]=(o*p*a-g*c*a+g*i*l-n*p*l-o*i*d+n*c*d)*E,e[3]=(f*c*a-o*u*a-f*i*l+n*u*l+o*i*m-n*c*m)*E,e[4]=T*E,e[5]=(h*p*a-_*u*a+_*i*m-t*p*m-h*i*d+t*u*d)*E,e[6]=(_*c*a-r*p*a-_*i*l+t*p*l+r*i*d-t*c*d)*E,e[7]=(r*u*a-h*c*a+h*i*l-t*u*l-r*i*m+t*c*m)*E,e[8]=x*E,e[9]=(_*f*a-h*g*a-_*n*m+t*g*m+h*n*d-t*f*d)*E,e[10]=(r*g*a-_*o*a+_*n*l-t*g*l-r*n*d+t*o*d)*E,e[11]=(h*o*a-r*f*a-h*n*l+t*f*l+r*n*m-t*o*m)*E,e[12]=C*E,e[13]=(h*g*i-_*f*i+_*n*u-t*g*u-h*n*p+t*f*p)*E,e[14]=(_*o*i-r*g*i-_*n*c+t*g*c+r*n*p-t*o*p)*E,e[15]=(r*f*i-h*o*i+h*n*c-t*f*c-r*n*u+t*o*u)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,f=o+o,u=a*l,m=a*h,_=a*f,g=r*h,p=r*f,d=o*f,b=c*l,T=c*h,x=c*f,C=n.x,w=n.y,E=n.z;return i[0]=(1-(g+d))*C,i[1]=(m+x)*C,i[2]=(_-T)*C,i[3]=0,i[4]=(m-x)*w,i[5]=(1-(u+d))*w,i[6]=(p+b)*w,i[7]=0,i[8]=(_+T)*E,i[9]=(p-b)*E,i[10]=(1-(u+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=ii.set(i[0],i[1],i[2]).length();const r=ii.set(i[4],i[5],i[6]).length(),o=ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Kt.copy(this);const l=1/a,h=1/r,f=1/o;return Kt.elements[0]*=l,Kt.elements[1]*=l,Kt.elements[2]*=l,Kt.elements[4]*=h,Kt.elements[5]*=h,Kt.elements[6]*=h,Kt.elements[8]*=f,Kt.elements[9]*=f,Kt.elements[10]*=f,t.setFromRotationMatrix(Kt),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,i,a,r,o=xn){const c=this.elements,l=2*a/(t-e),h=2*a/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i);let m,_;if(o===xn)m=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===As)m=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=xn){const c=this.elements,l=1/(t-e),h=1/(n-i),f=1/(r-a),u=(t+e)*l,m=(n+i)*h;let _,g;if(o===xn)_=(r+a)*f,g=-2*f;else if(o===As)_=a*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ii=new N,Kt=new lt,qc=new N(0,0,0),$c=new N(1,1,1),bn=new N,ts=new N,Ot=new N,qr=new lt,$r=new Vi;class on{constructor(e=0,t=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $r.setFromEuler(this),this.setFromQuaternion($r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class gr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yc=0;const Yr=new N,si=new Vi,dn=new lt,ns=new N,Ii=new N,Kc=new N,jc=new Vi,Kr=new N(1,0,0),jr=new N(0,1,0),Zr=new N(0,0,1),Jr={type:"added"},Zc={type:"removed"},ai={type:"childadded",child:null},js={type:"childremoved",child:null};class St extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new N,t=new on,n=new Vi,i=new N(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new De}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(Kr,e)}rotateY(e){return this.rotateOnAxis(jr,e)}rotateZ(e){return this.rotateOnAxis(Zr,e)}translateOnAxis(e,t){return Yr.copy(e).applyQuaternion(this.quaternion),this.position.add(Yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kr,e)}translateY(e){return this.translateOnAxis(jr,e)}translateZ(e){return this.translateOnAxis(Zr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ns.copy(e):ns.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Ii,ns,this.up):dn.lookAt(ns,Ii,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),si.setFromRotationMatrix(dn),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jr),ai.child=e,this.dispatchEvent(ai),ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zc),js.child=e,this.dispatchEvent(js),js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jr),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,e,Kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),m=r(e.animations),_=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}St.DEFAULT_UP=new N(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jt=new N,un=new N,Zs=new N,fn=new N,ri=new N,oi=new N,Qr=new N,Js=new N,Qs=new N,ea=new N,ta=new st,na=new st,ia=new st;class Zt{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jt.subVectors(e,t),i.cross(jt);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){jt.subVectors(i,t),un.subVectors(n,t),Zs.subVectors(e,t);const r=jt.dot(jt),o=jt.dot(un),c=jt.dot(Zs),l=un.dot(un),h=un.dot(Zs),f=r*l-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,m=(l*c-o*h)*u,_=(r*h-o*c)*u;return a.set(1-m-_,_,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(e,t,n,i,a,r,o,c){return this.getBarycoord(e,t,n,i,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,fn.x),c.addScaledVector(r,fn.y),c.addScaledVector(o,fn.z),c)}static getInterpolatedAttribute(e,t,n,i,a,r){return ta.setScalar(0),na.setScalar(0),ia.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ta,a.x),r.addScaledVector(na,a.y),r.addScaledVector(ia,a.z),r}static isFrontFacing(e,t,n,i){return jt.subVectors(n,t),un.subVectors(e,t),jt.cross(un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),un.subVectors(this.a,this.b),jt.cross(un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return Zt.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Zt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;ri.subVectors(i,n),oi.subVectors(a,n),Js.subVectors(e,n);const c=ri.dot(Js),l=oi.dot(Js);if(c<=0&&l<=0)return t.copy(n);Qs.subVectors(e,i);const h=ri.dot(Qs),f=oi.dot(Qs);if(h>=0&&f<=h)return t.copy(i);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(ri,r);ea.subVectors(e,a);const m=ri.dot(ea),_=oi.dot(ea);if(_>=0&&m<=_)return t.copy(a);const g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(oi,o);const p=h*_-m*f;if(p<=0&&f-h>=0&&m-_>=0)return Qr.subVectors(a,i),o=(f-h)/(f-h+(m-_)),t.copy(i).addScaledVector(Qr,o);const d=1/(p+g+u);return r=g*d,o=u*d,t.copy(n).addScaledVector(ri,r).addScaledVector(oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},is={h:0,s:0,l:0};function sa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Uc(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=sa(r,a,e+1/3),this.g=sa(r,a,e),this.b=sa(r,a,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Vt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=cl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ke.fromWorkingColorSpace(bt.copy(this),e),Math.round(ze(bt.r*255,0,255))*65536+Math.round(ze(bt.g*255,0,255))*256+Math.round(ze(bt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(bt.copy(this),t);const n=bt.r,i=bt.g,a=bt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const f=r-o;switch(l=h<=.5?f/(r+o):f/(2-r-o),r){case n:c=(i-a)/f+(i<a?6:0);break;case i:c=(a-n)/f+2;break;case a:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Vt){Ke.fromWorkingColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,i=bt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(is);const n=Gs(wn.h,is.h,t),i=Gs(wn.s,is.s,t),a=Gs(wn.l,is.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new Oe;Oe.NAMES=cl;let Jc=0;class Ai extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=pi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tt extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new N,ss=new Ge;class rn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zr,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zr&&(e.usage=this.usage),e}}class hl extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dl extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qc=0;const Ht=new lt,aa=new St,li=new N,Bt=new Wi,Ui=new Wi,xt=new N;class Nt extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rl(e)?dl:hl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new De().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(li).negate(),this.translate(li.x,li.y,li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];Bt.setFromBufferAttribute(a),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Bt.min,Ui.min),Bt.expandByPoint(xt),xt.addVectors(Bt.max,Ui.max),Bt.expandByPoint(xt)):(Bt.expandByPoint(Ui.min),Bt.expandByPoint(Ui.max))}Bt.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)xt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(xt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xt.fromBufferAttribute(o,l),c&&(li.fromBufferAttribute(e,l),xt.add(li)),i=Math.max(i,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new N,c[R]=new N;const l=new N,h=new N,f=new N,u=new Ge,m=new Ge,_=new Ge,g=new N,p=new N;function d(R,y,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,M),u.fromBufferAttribute(a,R),m.fromBufferAttribute(a,y),_.fromBufferAttribute(a,M),h.sub(l),f.sub(l),m.sub(u),_.sub(u);const P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(P),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(P),o[R].add(g),o[y].add(g),o[M].add(g),c[R].add(p),c[y].add(p),c[M].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,y=b.length;R<y;++R){const M=b[R],P=M.start,V=M.count;for(let G=P,q=P+V;G<q;G+=3)d(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const T=new N,x=new N,C=new N,w=new N;function E(R){C.fromBufferAttribute(i,R),w.copy(C);const y=o[R];T.copy(y),T.sub(C.multiplyScalar(C.dot(y))).normalize(),x.crossVectors(w,y);const P=x.dot(c[R])<0?-1:1;r.setXYZW(R,T.x,T.y,T.z,P)}for(let R=0,y=b.length;R<y;++R){const M=b[R],P=M.start,V=M.count;for(let G=P,q=P+V;G<q;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const i=new N,a=new N,r=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let u=0,m=e.count;u<m;u+=3){const _=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,p),h.subVectors(r,a),f.subVectors(i,a),h.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),f.subVectors(i,a),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let m=0,_=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*h;for(let d=0;d<h;d++)u[_++]=l[m++]}return new rn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const a=e.morphAttributes;for(const l in a){const h=[],f=a[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eo=new lt,kn=new mr,as=new Is,to=new N,rs=new N,os=new N,ls=new N,ra=new N,cs=new N,no=new N,hs=new N;class Fe extends St{constructor(e=new Nt,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){cs.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],f=a[c];h!==0&&(ra.fromBufferAttribute(f,e),r?cs.addScaledVector(ra,h):cs.addScaledVector(ra.sub(t),h))}t.add(cs)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(a),kn.copy(e.ray).recast(e.near),!(as.containsPoint(kn.origin)===!1&&(kn.intersectSphere(as,to)===null||kn.origin.distanceToSquared(to)>(e.far-e.near)**2))&&(eo.copy(a).invert(),kn.copy(e.ray).applyMatrix4(eo),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,g=u.length;_<g;_++){const p=u[_],d=r[p.materialIndex],b=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,C=T;x<C;x+=3){const w=o.getX(x),E=o.getX(x+1),R=o.getX(x+2);i=ds(this,d,e,n,l,h,f,w,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const b=o.getX(p),T=o.getX(p+1),x=o.getX(p+2);i=ds(this,r,e,n,l,h,f,b,T,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,g=u.length;_<g;_++){const p=u[_],d=r[p.materialIndex],b=Math.max(p.start,m.start),T=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,C=T;x<C;x+=3){const w=x,E=x+1,R=x+2;i=ds(this,d,e,n,l,h,f,w,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const b=p,T=p+1,x=p+2;i=ds(this,r,e,n,l,h,f,b,T,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function eh(s,e,t,n,i,a,r,o){let c;if(e.side===Ut?c=n.intersectTriangle(r,a,i,!0,o):c=n.intersectTriangle(i,a,r,e.side===Dn,o),c===null)return null;hs.copy(o),hs.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(hs);return l<t.near||l>t.far?null:{distance:l,point:hs.clone(),object:s}}function ds(s,e,t,n,i,a,r,o,c,l){s.getVertexPosition(o,rs),s.getVertexPosition(c,os),s.getVertexPosition(l,ls);const h=eh(s,e,t,n,rs,os,ls,no);if(h){const f=new N;Zt.getBarycoord(no,rs,os,ls,f),i&&(h.uv=Zt.getInterpolatedAttribute(i,o,c,l,f,new Ge)),a&&(h.uv1=Zt.getInterpolatedAttribute(a,o,c,l,f,new Ge)),r&&(h.normal=Zt.getInterpolatedAttribute(r,o,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new N,materialIndex:0};Zt.getNormal(rs,os,ls,u.normal),h.face=u,h.barycoord=f}return h}class Qt extends Nt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],f=[];let u=0,m=0;_("z","y","x",-1,-1,n,t,e,r,a,0),_("z","y","x",1,-1,n,t,-e,r,a,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,a,4),_("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function _(g,p,d,b,T,x,C,w,E,R,y){const M=x/E,P=C/R,V=x/2,G=C/2,q=w/2,Z=E+1,$=R+1;let j=0,W=0;const oe=new N;for(let fe=0;fe<$;fe++){const Se=fe*P-G;for(let Be=0;Be<Z;Be++){const at=Be*M-V;oe[g]=at*b,oe[p]=Se*T,oe[d]=q,l.push(oe.x,oe.y,oe.z),oe[g]=0,oe[p]=0,oe[d]=w>0?1:-1,h.push(oe.x,oe.y,oe.z),f.push(Be/E),f.push(1-fe/R),j+=1}}for(let fe=0;fe<R;fe++)for(let Se=0;Se<E;Se++){const Be=u+Se+Z*fe,at=u+Se+Z*(fe+1),K=u+(Se+1)+Z*(fe+1),ie=u+(Se+1)+Z*fe;c.push(Be,at,ie),c.push(at,K,ie),W+=6}o.addGroup(m,W,y),m+=W,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ti(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function At(s){const e={};for(let t=0;t<s.length;t++){const n=Ti(s[t]);for(const i in n)e[i]=n[i]}return e}function th(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ul(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const nh={clone:Ti,merge:At};var ih=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ih,this.fragmentShader=sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=th(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fl extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const An=new N,io=new Ge,so=new Ge;class Wt extends fl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(An.x,An.y).multiplyScalar(-e/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(An.x,An.y).multiplyScalar(-e/An.z)}getViewSize(e,t){return this.getViewBounds(e,io,so),t.subVectors(so,io)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ci=-90,hi=1;class ah extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Wt(ci,hi,e,t);i.layers=this.layers,this.add(i);const a=new Wt(ci,hi,e,t);a.layers=this.layers,this.add(a);const r=new Wt(ci,hi,e,t);r.layers=this.layers,this.add(r);const o=new Wt(ci,hi,e,t);o.layers=this.layers,this.add(o);const c=new Wt(ci,hi,e,t);c.layers=this.layers,this.add(c);const l=new Wt(ci,hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class pl extends Pt{constructor(e,t,n,i,a,r,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:xi,super(e,t,n,i,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rh extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qt(5,5,5),a=new In({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Pn});a.uniforms.tEquirect.value=t;const r=new Fe(i,a),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=an),new ah(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}class _r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new _r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oh extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const oa=new N,lh=new N,ch=new De;class Rn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=oa.subVectors(n,t).cross(lh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ch.getNormalMatrix(e),i=this.coplanarPoint(oa).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zn=new Is,us=new N;class vr{constructor(e=new Rn,t=new Rn,n=new Rn,i=new Rn,a=new Rn,r=new Rn){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn){const n=this.planes,i=e.elements,a=i[0],r=i[1],o=i[2],c=i[3],l=i[4],h=i[5],f=i[6],u=i[7],m=i[8],_=i[9],g=i[10],p=i[11],d=i[12],b=i[13],T=i[14],x=i[15];if(n[0].setComponents(c-a,u-l,p-m,x-d).normalize(),n[1].setComponents(c+a,u+l,p+m,x+d).normalize(),n[2].setComponents(c+r,u+h,p+_,x+b).normalize(),n[3].setComponents(c-r,u-h,p-_,x-b).normalize(),n[4].setComponents(c-o,u-f,p-g,x-T).normalize(),t===xn)n[5].setComponents(c+o,u+f,p+g,x+T).normalize();else if(t===As)n[5].setComponents(o,f,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(e){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(us.x=i.normal.x>0?e.max.x:e.min.x,us.y=i.normal.y>0?e.max.y:e.min.y,us.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(us)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cs extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ps=new N,Ls=new N,ao=new lt,Ni=new mr,fs=new Is,la=new N,ro=new N;class ml extends St{constructor(e=new Nt,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Ps.fromBufferAttribute(t,i-1),Ls.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ps.distanceTo(Ls);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),fs.radius+=a,e.ray.intersectsSphere(fs)===!1)return;ao.copy(i).invert(),Ni.copy(e.ray).applyMatrix4(ao);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const m=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let g=m,p=_-1;g<p;g+=l){const d=h.getX(g),b=h.getX(g+1),T=ps(this,e,Ni,c,d,b);T&&t.push(T)}if(this.isLineLoop){const g=h.getX(_-1),p=h.getX(m),d=ps(this,e,Ni,c,g,p);d&&t.push(d)}}else{const m=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let g=m,p=_-1;g<p;g+=l){const d=ps(this,e,Ni,c,g,g+1);d&&t.push(d)}if(this.isLineLoop){const g=ps(this,e,Ni,c,_-1,m);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ps(s,e,t,n,i,a){const r=s.geometry.attributes.position;if(Ps.fromBufferAttribute(r,i),Ls.fromBufferAttribute(r,a),t.distanceSqToSegment(Ps,Ls,la,ro)>n)return;la.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(la);if(!(c<e.near||c>e.far))return{distance:c,point:ro.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const oo=new N,lo=new N;class gl extends ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)oo.fromBufferAttribute(t,i),lo.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+oo.distanceTo(lo);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ze extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}class hh extends Pt{constructor(e,t,n,i,a,r,o,c,l){super(e,t,n,i,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _l extends Pt{constructor(e,t,n,i,a,r,o,c,l,h=mi){if(h!==mi&&h!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mi&&(n=Kn),n===void 0&&h===yi&&(n=Si),super(null,i,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=c!==void 0?c:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bi extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const a=[],r=[],o=[],c=[],l=new N,h=new Ge;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xi extends Nt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),a=Math.floor(a);const h=[],f=[],u=[],m=[];let _=0;const g=[],p=n/2;let d=0;b(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(m,2));function b(){const x=new N,C=new N;let w=0;const E=(t-e)/n;for(let R=0;R<=a;R++){const y=[],M=R/a,P=M*(t-e)+e;for(let V=0;V<=i;V++){const G=V/i,q=G*c+o,Z=Math.sin(q),$=Math.cos(q);C.x=P*Z,C.y=-M*n+p,C.z=P*$,f.push(C.x,C.y,C.z),x.set(Z,E,$).normalize(),u.push(x.x,x.y,x.z),m.push(G,1-M),y.push(_++)}g.push(y)}for(let R=0;R<i;R++)for(let y=0;y<a;y++){const M=g[y][R],P=g[y+1][R],V=g[y+1][R+1],G=g[y][R+1];(e>0||y!==0)&&(h.push(M,P,G),w+=3),(t>0||y!==a-1)&&(h.push(P,V,G),w+=3)}l.addGroup(d,w,0),d+=w}function T(x){const C=_,w=new Ge,E=new N;let R=0;const y=x===!0?e:t,M=x===!0?1:-1;for(let V=1;V<=i;V++)f.push(0,p*M,0),u.push(0,M,0),m.push(.5,.5),_++;const P=_;for(let V=0;V<=i;V++){const q=V/i*c+o,Z=Math.cos(q),$=Math.sin(q);E.x=y*$,E.y=p*M,E.z=y*Z,f.push(E.x,E.y,E.z),u.push(0,M,0),w.x=Z*.5+.5,w.y=$*.5*M+.5,m.push(w.x,w.y),_++}for(let V=0;V<i;V++){const G=C+V,q=P+V;x===!0?h.push(q,q+1,G):h.push(q+1,q,G),R+=3}l.addGroup(d,R,x===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xr extends Xi{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new xr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Un extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=e/o,u=t/c,m=[],_=[],g=[],p=[];for(let d=0;d<h;d++){const b=d*u-r;for(let T=0;T<l;T++){const x=T*f-a;_.push(x,-b,0),g.push(0,0,1),p.push(T/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){const T=b+l*d,x=b+l*(d+1),C=b+1+l*(d+1),w=b+1+l*d;m.push(T,x,w),m.push(x,C,w)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ct extends Nt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let f=e;const u=(t-e)/i,m=new N,_=new Ge;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){const d=a+p/n*r;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,h.push(_.x,_.y)}f+=u}for(let g=0;g<i;g++){const p=g*(n+1);for(let d=0;d<n;d++){const b=d+p,T=b,x=b+n+1,C=b+n+2,w=b+1;o.push(T,x,w),o.push(x,C,w)}}this.setIndex(o),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ar extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dh extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uh extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mr extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fh extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ca=new lt,co=new N,ho=new N;class vl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;co.setFromMatrixPosition(e.matrixWorld),t.position.copy(co),ho.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ho),t.updateMatrixWorld(),ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uo=new lt,Fi=new N,ha=new N;class ph extends vl{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Fi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fi),ha.copy(n.position),ha.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ha),n.updateMatrixWorld(),i.makeTranslation(-Fi.x,-Fi.y,-Fi.z),uo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo)}}class Sr extends Mr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yr extends fl{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mh extends vl{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fo extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class gh extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const po=new lt;class _h{constructor(e,t,n=0,i=1/0){this.ray=new mr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return po.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(po),this}intersectObject(e,t=!0,n=[]){return rr(e,this,n,t),n.sort(mo),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)rr(e[i],this,n,t);return n.sort(mo),n}}function mo(s,e){return s.distance-e.distance}function rr(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)rr(a[r],e,t,!0)}}class vh extends gl{constructor(e=10,t=10,n=4473924,i=8947848){n=new Oe(n),i=new Oe(i);const a=t/2,r=e/t,o=e/2,c=[],l=[];for(let u=0,m=0,_=-o;u<=t;u++,_+=r){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const g=u===a?n:i;g.toArray(l,m),m+=3,g.toArray(l,m),m+=3,g.toArray(l,m),m+=3,g.toArray(l,m),m+=3}const h=new Nt;h.setAttribute("position",new pt(c,3)),h.setAttribute("color",new pt(l,3));const f=new Cs({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function go(s,e,t,n){const i=xh(n);switch(t){case Zo:return s*e;case Qo:return s*e;case el:return s*e*2;case tl:return s*e/i.components*i.byteLength;case ur:return s*e/i.components*i.byteLength;case nl:return s*e*2/i.components*i.byteLength;case fr:return s*e*2/i.components*i.byteLength;case Jo:return s*e*3/i.components*i.byteLength;case Jt:return s*e*4/i.components*i.byteLength;case pr:return s*e*4/i.components*i.byteLength;case xs:case Ms:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ss:case ys:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Na:return Math.max(s,16)*Math.max(e,8)/4;case Da:case Ua:return Math.max(s,8)*Math.max(e,8)/2;case Fa:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Es:case Qa:case er:return Math.ceil(s/4)*Math.ceil(e/4)*16;case il:case tr:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nr:case ir:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xh(s){switch(s){case Sn:case Yo:return{byteLength:1,components:1};case zi:case Ko:case Gi:return{byteLength:2,components:1};case hr:case dr:return{byteLength:2,components:4};case Kn:case cr:case vn:return{byteLength:4,components:1};case jo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xl(){let s=null,e=!1,t=null,n=null;function i(a,r){t(a,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Mh(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,o),f.length===0)s.bufferSubData(l,0,h);else{f.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<f.length;m++){const _=f[u],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,_=f.length;m<_;m++){const g=f[m];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:r}}var Sh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yh=`#ifdef USE_ALPHAHASH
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
#endif`,Eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ah=`#ifdef USE_AOMAP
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
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ch=`#ifdef USE_BATCHING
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
#endif`,Ph=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ih=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uh=`#ifdef USE_IRIDESCENCE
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
#endif`,Nh=`#ifdef USE_BUMPMAP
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wh=`#define PI 3.141592653589793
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
} // validated`,Xh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qh=`vec3 transformedNormal = objectNormal;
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
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qh=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ld=`#ifdef USE_GRADIENTMAP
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
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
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
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vd=`PhysicalMaterial material;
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
#endif`,xd=`struct PhysicalMaterial {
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
}`,Md=`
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ud=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,su=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,au=`float getShadowMask() {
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
}`,ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,lu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cu=`#ifdef USE_SKINNING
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
#endif`,hu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pu=`#ifdef USE_TRANSMISSION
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
#endif`,mu=`#ifdef USE_TRANSMISSION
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Su=`uniform sampler2D t2D;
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
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wu=`#include <common>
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
}`,Au=`#if DEPTH_PACKING == 3200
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
}`,Ru=`#define DISTANCE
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
}`,Cu=`#define DISTANCE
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
}`,Pu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Du=`uniform float scale;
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Uu=`#include <common>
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Fu=`#define LAMBERT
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
}`,Ou=`#define LAMBERT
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
}`,Bu=`#define MATCAP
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
}`,ku=`#define MATCAP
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
}`,zu=`#define NORMAL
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
}`,Gu=`#define NORMAL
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
}`,Hu=`#define PHONG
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
}`,Vu=`#define PHONG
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
}`,Wu=`#define STANDARD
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
}`,Xu=`#define STANDARD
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
}`,qu=`#define TOON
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
}`,$u=`#define TOON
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
}`,Yu=`uniform float size;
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
}`,Ku=`uniform vec3 diffuse;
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
}`,ju=`#include <common>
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
}`,Zu=`uniform vec3 color;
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
}`,Ju=`uniform float rotation;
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
}`,Qu=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Sh,alphahash_pars_fragment:yh,alphamap_fragment:Eh,alphamap_pars_fragment:Th,alphatest_fragment:bh,alphatest_pars_fragment:wh,aomap_fragment:Ah,aomap_pars_fragment:Rh,batching_pars_vertex:Ch,batching_vertex:Ph,begin_vertex:Lh,beginnormal_vertex:Dh,bsdfs:Ih,iridescence_fragment:Uh,bumpmap_pars_fragment:Nh,clipping_planes_fragment:Fh,clipping_planes_pars_fragment:Oh,clipping_planes_pars_vertex:Bh,clipping_planes_vertex:kh,color_fragment:zh,color_pars_fragment:Gh,color_pars_vertex:Hh,color_vertex:Vh,common:Wh,cube_uv_reflection_fragment:Xh,defaultnormal_vertex:qh,displacementmap_pars_vertex:$h,displacementmap_vertex:Yh,emissivemap_fragment:Kh,emissivemap_pars_fragment:jh,colorspace_fragment:Zh,colorspace_pars_fragment:Jh,envmap_fragment:Qh,envmap_common_pars_fragment:ed,envmap_pars_fragment:td,envmap_pars_vertex:nd,envmap_physical_pars_fragment:fd,envmap_vertex:id,fog_vertex:sd,fog_pars_vertex:ad,fog_fragment:rd,fog_pars_fragment:od,gradientmap_pars_fragment:ld,lightmap_pars_fragment:cd,lights_lambert_fragment:hd,lights_lambert_pars_fragment:dd,lights_pars_begin:ud,lights_toon_fragment:pd,lights_toon_pars_fragment:md,lights_phong_fragment:gd,lights_phong_pars_fragment:_d,lights_physical_fragment:vd,lights_physical_pars_fragment:xd,lights_fragment_begin:Md,lights_fragment_maps:Sd,lights_fragment_end:yd,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:bd,logdepthbuf_vertex:wd,map_fragment:Ad,map_pars_fragment:Rd,map_particle_fragment:Cd,map_particle_pars_fragment:Pd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Dd,morphinstance_vertex:Id,morphcolor_vertex:Ud,morphnormal_vertex:Nd,morphtarget_pars_vertex:Fd,morphtarget_vertex:Od,normal_fragment_begin:Bd,normal_fragment_maps:kd,normal_pars_fragment:zd,normal_pars_vertex:Gd,normal_vertex:Hd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Wd,clearcoat_normal_fragment_maps:Xd,clearcoat_pars_fragment:qd,iridescence_pars_fragment:$d,opaque_fragment:Yd,packing:Kd,premultiplied_alpha_fragment:jd,project_vertex:Zd,dithering_fragment:Jd,dithering_pars_fragment:Qd,roughnessmap_fragment:eu,roughnessmap_pars_fragment:tu,shadowmap_pars_fragment:nu,shadowmap_pars_vertex:iu,shadowmap_vertex:su,shadowmask_pars_fragment:au,skinbase_vertex:ru,skinning_pars_vertex:ou,skinning_vertex:lu,skinnormal_vertex:cu,specularmap_fragment:hu,specularmap_pars_fragment:du,tonemapping_fragment:uu,tonemapping_pars_fragment:fu,transmission_fragment:pu,transmission_pars_fragment:mu,uv_pars_fragment:gu,uv_pars_vertex:_u,uv_vertex:vu,worldpos_vertex:xu,background_vert:Mu,background_frag:Su,backgroundCube_vert:yu,backgroundCube_frag:Eu,cube_vert:Tu,cube_frag:bu,depth_vert:wu,depth_frag:Au,distanceRGBA_vert:Ru,distanceRGBA_frag:Cu,equirect_vert:Pu,equirect_frag:Lu,linedashed_vert:Du,linedashed_frag:Iu,meshbasic_vert:Uu,meshbasic_frag:Nu,meshlambert_vert:Fu,meshlambert_frag:Ou,meshmatcap_vert:Bu,meshmatcap_frag:ku,meshnormal_vert:zu,meshnormal_frag:Gu,meshphong_vert:Hu,meshphong_frag:Vu,meshphysical_vert:Wu,meshphysical_frag:Xu,meshtoon_vert:qu,meshtoon_frag:$u,points_vert:Yu,points_frag:Ku,shadow_vert:ju,shadow_frag:Zu,sprite_vert:Ju,sprite_frag:Qu},se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},en={basic:{uniforms:At([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:At([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:At([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:At([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:At([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:At([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:At([se.points,se.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:At([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:At([se.common,se.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:At([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:At([se.sprite,se.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:At([se.common,se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:At([se.lights,se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};en.physical={uniforms:At([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const ms={r:0,b:0,g:0},Gn=new on,ef=new lt;function tf(s,e,t,n,i,a,r){const o=new Oe(0);let c=a===!0?0:1,l,h,f=null,u=0,m=null;function _(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function g(T){let x=!1;const C=_(T);C===null?d(o,c):C&&C.isColor&&(d(C,1),x=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(T,x){const C=_(x);C&&(C.isCubeTexture||C.mapping===Ds)?(h===void 0&&(h=new Fe(new Qt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ti(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gn.copy(x.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(Gn)),h.material.toneMapped=Ke.getTransfer(C.colorSpace)!==nt,(f!==C||u!==C.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,f=C,u=C.version,m=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Fe(new Un(2,2),new In({name:"BackgroundMaterial",uniforms:Ti(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(C.colorSpace)!==nt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||u!==C.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=C,u=C.version,m=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,x){T.getRGB(ms,ul(s)),n.buffers.color.setClear(ms.r,ms.g,ms.b,x,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,x=1){o.set(T),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(o,c)},render:g,addToRenderList:p,dispose:b}}function nf(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(M,P,V,G,q){let Z=!1;const $=f(G,V,P);a!==$&&(a=$,l(a.object)),Z=m(M,G,V,q),Z&&_(M,G,V,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,x(M,P,V,G),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function f(M,P,V){const G=V.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[P.id];Z===void 0&&(Z={},q[P.id]=Z);let $=Z[G];return $===void 0&&($=u(c()),Z[G]=$),$}function u(M){const P=[],V=[],G=[];for(let q=0;q<t;q++)P[q]=0,V[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:G,object:M,attributes:{},index:null}}function m(M,P,V,G){const q=a.attributes,Z=P.attributes;let $=0;const j=V.getAttributes();for(const W in j)if(j[W].location>=0){const fe=q[W];let Se=Z[W];if(Se===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;$++}return a.attributesNum!==$||a.index!==G}function _(M,P,V,G){const q={},Z=P.attributes;let $=0;const j=V.getAttributes();for(const W in j)if(j[W].location>=0){let fe=Z[W];fe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),q[W]=Se,$++}a.attributes=q,a.attributesNum=$,a.index=G}function g(){const M=a.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function p(M){d(M,0)}function d(M,P){const V=a.newAttributes,G=a.enabledAttributes,q=a.attributeDivisors;V[M]=1,G[M]===0&&(s.enableVertexAttribArray(M),G[M]=1),q[M]!==P&&(s.vertexAttribDivisor(M,P),q[M]=P)}function b(){const M=a.newAttributes,P=a.enabledAttributes;for(let V=0,G=P.length;V<G;V++)P[V]!==M[V]&&(s.disableVertexAttribArray(V),P[V]=0)}function T(M,P,V,G,q,Z,$){$===!0?s.vertexAttribIPointer(M,P,V,q,Z):s.vertexAttribPointer(M,P,V,G,q,Z)}function x(M,P,V,G){g();const q=G.attributes,Z=V.getAttributes(),$=P.defaultAttributeValues;for(const j in Z){const W=Z[j];if(W.location>=0){let oe=q[j];if(oe===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){const fe=oe.normalized,Se=oe.itemSize,Be=e.get(oe);if(Be===void 0)continue;const at=Be.buffer,K=Be.type,ie=Be.bytesPerElement,ve=K===s.INT||K===s.UNSIGNED_INT||oe.gpuType===cr;if(oe.isInterleavedBufferAttribute){const le=oe.data,we=le.stride,Ce=oe.offset;if(le.isInstancedInterleavedBuffer){for(let ke=0;ke<W.locationSize;ke++)d(W.location+ke,le.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke);s.bindBuffer(s.ARRAY_BUFFER,at);for(let ke=0;ke<W.locationSize;ke++)T(W.location+ke,Se/W.locationSize,K,fe,we*ie,(Ce+Se/W.locationSize*ke)*ie,ve)}else{if(oe.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)d(W.location+le,oe.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<W.locationSize;le++)p(W.location+le);s.bindBuffer(s.ARRAY_BUFFER,at);for(let le=0;le<W.locationSize;le++)T(W.location+le,Se/W.locationSize,K,fe,Se*ie,Se/W.locationSize*le*ie,ve)}}else if($!==void 0){const fe=$[j];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(W.location,fe);break;case 3:s.vertexAttrib3fv(W.location,fe);break;case 4:s.vertexAttrib4fv(W.location,fe);break;default:s.vertexAttrib1fv(W.location,fe)}}}}b()}function C(){R();for(const M in n){const P=n[M];for(const V in P){const G=P[V];for(const q in G)h(G[q].object),delete G[q];delete P[V]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const V in P){const G=P[V];for(const q in G)h(G[q].object),delete G[q];delete P[V]}delete n[M.id]}function E(M){for(const P in n){const V=n[P];if(V[M.id]===void 0)continue;const G=V[M.id];for(const q in G)h(G[q].object),delete G[q];delete V[M.id]}}function R(){y(),r=!0,a!==i&&(a=i,l(a.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:b}}function sf(s,e,t){let n;function i(l){n=l}function a(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];t.update(m,n,1)}function c(l,h,f,u){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)r(l[_],h[_],u[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g]*u[g];t.update(_,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function af(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==Jt&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Sn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:C,maxSamples:w}}function rf(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new Rn,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||i;return i=u,n=f.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){const _=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,d=s.get(f);if(!i||_===null||_.length===0||a&&!p)a?h(null):l();else{const b=a?0:n,T=b*4;let x=d.clippingState||null;c.value=x,x=h(_,u,T,m);for(let C=0;C!==T;++C)x[C]=t[C];d.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,_){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=c.value,_!==!0||p===null){const d=m+g*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,x=m;T!==g;++T,x+=4)r.copy(f[T]).applyMatrix4(b,o),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function of(s){let e=new WeakMap;function t(r,o){return o===Ca?r.mapping=xi:o===Pa&&(r.mapping=Mi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ca||o===Pa)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new rh(c.height);return l.fromEquirectangularTexture(s,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const fi=4,_o=[.125,.215,.35,.446,.526,.582],qn=20,da=new yr,vo=new Oe;let ua=null,fa=0,pa=0,ma=!1;const Wn=(1+Math.sqrt(5))/2,di=1/Wn,xo=[new N(-Wn,di,0),new N(Wn,di,0),new N(-di,0,Wn),new N(di,0,Wn),new N(0,Wn,-di),new N(0,Wn,di),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Mo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ua,fa,pa),this._renderer.xr.enabled=ma,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xi||e.mapping===Mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Gi,format:Jt,colorSpace:Ei,depthBuffer:!1},i=So(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=So(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lf(a)),this._blurMaterial=cf(a,e,t)}return i}_compileMaterial(e){const t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,n,i){const o=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(vo),h.toneMapping=Ln,h.autoClear=!1;const m=new tt({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),_=new Fe(new Qt,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(vo),g=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):b===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const T=this._cubeSize;gs(i,b*T,d>2?T:0,T,T),h.setRenderTarget(i),g&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===xi||e.mapping===Mi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yo());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new Fe(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;gs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,da)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=xo[(i-a-1)%xo.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",a),this._halfBlur(r,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Fe(this._lodPlanes[i],l),u=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*qn-1),g=a/_,p=isFinite(a)?1+Math.floor(h*g):qn;p>qn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qn}`);const d=[];let b=0;for(let E=0;E<qn;++E){const R=E/g,y=Math.exp(-R*R/2);d.push(y),E===0?b+=y:E<p&&(b+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/b;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:T}=this;u.dTheta.value=_,u.mipInt.value=T-n;const x=this._sizeLods[i],C=3*x*(i>T-fi?i-T+fi:0),w=4*(this._cubeSize-x);gs(t,C,w,3*x,2*x),c.setRenderTarget(t),c.render(f,da)}}function lf(s){const e=[],t=[],n=[];let i=s;const a=s-fi+1+_o.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let c=1/o;r>s-fi?c=_o[r-s+fi-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,g=3,p=2,d=1,b=new Float32Array(g*_*m),T=new Float32Array(p*_*m),x=new Float32Array(d*_*m);for(let w=0;w<m;w++){const E=w%3*2/3-1,R=w>2?0:-1,y=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];b.set(y,g*_*w),T.set(u,p*_*w);const M=[w,w,w,w,w,w];x.set(M,d*_*w)}const C=new Nt;C.setAttribute("position",new rn(b,g)),C.setAttribute("uv",new rn(T,p)),C.setAttribute("faceIndex",new rn(x,d)),e.push(C),i>fi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function So(s,e,t){const n=new jn(s,e,t);return n.texture.mapping=Ds,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function cf(s,e,t){const n=new Float32Array(qn),i=new N(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Er(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function yo(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Er(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Eo(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Er(){return`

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
	`}function hf(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ca||c===Pa,h=c===xi||c===Mi;if(l||h){let f=e.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Mo(s)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return l&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new Mo(s)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function df(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function uf(s,e,t,n){const i={},a=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",r),delete i[u.id];const m=a.get(u);m&&(e.remove(m),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function c(f){const u=f.attributes;for(const m in u)e.update(u[m],s.ARRAY_BUFFER)}function l(f){const u=[],m=f.index,_=f.attributes.position;let g=0;if(m!==null){const b=m.array;g=m.version;for(let T=0,x=b.length;T<x;T+=3){const C=b[T+0],w=b[T+1],E=b[T+2];u.push(C,w,w,E,E,C)}}else if(_!==void 0){const b=_.array;g=_.version;for(let T=0,x=b.length/3-1;T<x;T+=3){const C=T+0,w=T+1,E=T+2;u.push(C,w,w,E,E,C)}}else return;const p=new(rl(u)?dl:hl)(u,1);p.version=g;const d=a.get(f);d&&e.remove(d),a.set(f,p)}function h(f){const u=a.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function ff(s,e,t){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,m){s.drawElements(n,m,a,u*r),t.update(m,n,1)}function l(u,m,_){_!==0&&(s.drawElementsInstanced(n,m,a,u*r,_),t.update(m,n,_))}function h(u,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,u,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];t.update(p,n,1)}function f(u,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)l(u[d]/r,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,a,u,0,g,0,_);let d=0;for(let b=0;b<_;b++)d+=m[b]*g[b];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function pf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mf(s,e,t){const n=new WeakMap,i=new st;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),p===!0&&(x=3);let C=o.attributes.position.count*x,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const E=new Float32Array(C*w*4*f),R=new ll(E,C,w,f);R.type=vn,R.needsUpdate=!0;const y=x*4;for(let P=0;P<f;P++){const V=d[P],G=b[P],q=T[P],Z=C*w*4*P;for(let $=0;$<V.count;$++){const j=$*y;_===!0&&(i.fromBufferAttribute(V,$),E[Z+j+0]=i.x,E[Z+j+1]=i.y,E[Z+j+2]=i.z,E[Z+j+3]=0),g===!0&&(i.fromBufferAttribute(G,$),E[Z+j+4]=i.x,E[Z+j+5]=i.y,E[Z+j+6]=i.z,E[Z+j+7]=0),p===!0&&(i.fromBufferAttribute(q,$),E[Z+j+8]=i.x,E[Z+j+9]=i.y,E[Z+j+10]=i.z,E[Z+j+11]=q.itemSize===4?i.w:1)}}u={count:f,texture:R,size:new Ge(C,w)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let _=0;for(let p=0;p<l.length;p++)_+=l[p];const g=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function gf(s,e,t,n){let i=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,f=e.get(c,h);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return f}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}const Ml=new Pt,To=new _l(1,1),Sl=new ll,yl=new Wc,El=new pl,bo=[],wo=[],Ao=new Float32Array(16),Ro=new Float32Array(9),Co=new Float32Array(4);function Ri(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=bo[i];if(a===void 0&&(a=new Float32Array(i),bo[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function _t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Us(s,e){let t=wo[e];t===void 0&&(t=new Int32Array(e),wo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _f(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2fv(this.addr,e),vt(t,e)}}function xf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;s.uniform3fv(this.addr,e),vt(t,e)}}function Mf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4fv(this.addr,e),vt(t,e)}}function Sf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Co.set(n),s.uniformMatrix2fv(this.addr,!1,Co),vt(t,n)}}function yf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Ro.set(n),s.uniformMatrix3fv(this.addr,!1,Ro),vt(t,n)}}function Ef(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Ao.set(n),s.uniformMatrix4fv(this.addr,!1,Ao),vt(t,n)}}function Tf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2iv(this.addr,e),vt(t,e)}}function wf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;s.uniform3iv(this.addr,e),vt(t,e)}}function Af(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4iv(this.addr,e),vt(t,e)}}function Rf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2uiv(this.addr,e),vt(t,e)}}function Pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;s.uniform3uiv(this.addr,e),vt(t,e)}}function Lf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4uiv(this.addr,e),vt(t,e)}}function Df(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(To.compareFunction=al,a=To):a=Ml,t.setTexture2D(e||a,i)}function If(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yl,i)}function Uf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||El,i)}function Nf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sl,i)}function Ff(s){switch(s){case 5126:return _f;case 35664:return vf;case 35665:return xf;case 35666:return Mf;case 35674:return Sf;case 35675:return yf;case 35676:return Ef;case 5124:case 35670:return Tf;case 35667:case 35671:return bf;case 35668:case 35672:return wf;case 35669:case 35673:return Af;case 5125:return Rf;case 36294:return Cf;case 36295:return Pf;case 36296:return Lf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Uf;case 36289:case 36303:case 36311:case 36292:return Nf}}function Of(s,e){s.uniform1fv(this.addr,e)}function Bf(s,e){const t=Ri(e,this.size,2);s.uniform2fv(this.addr,t)}function kf(s,e){const t=Ri(e,this.size,3);s.uniform3fv(this.addr,t)}function zf(s,e){const t=Ri(e,this.size,4);s.uniform4fv(this.addr,t)}function Gf(s,e){const t=Ri(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Hf(s,e){const t=Ri(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Vf(s,e){const t=Ri(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wf(s,e){s.uniform1iv(this.addr,e)}function Xf(s,e){s.uniform2iv(this.addr,e)}function qf(s,e){s.uniform3iv(this.addr,e)}function $f(s,e){s.uniform4iv(this.addr,e)}function Yf(s,e){s.uniform1uiv(this.addr,e)}function Kf(s,e){s.uniform2uiv(this.addr,e)}function jf(s,e){s.uniform3uiv(this.addr,e)}function Zf(s,e){s.uniform4uiv(this.addr,e)}function Jf(s,e,t){const n=this.cache,i=e.length,a=Us(t,i);_t(n,a)||(s.uniform1iv(this.addr,a),vt(n,a));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Ml,a[r])}function Qf(s,e,t){const n=this.cache,i=e.length,a=Us(t,i);_t(n,a)||(s.uniform1iv(this.addr,a),vt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||yl,a[r])}function ep(s,e,t){const n=this.cache,i=e.length,a=Us(t,i);_t(n,a)||(s.uniform1iv(this.addr,a),vt(n,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||El,a[r])}function tp(s,e,t){const n=this.cache,i=e.length,a=Us(t,i);_t(n,a)||(s.uniform1iv(this.addr,a),vt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Sl,a[r])}function np(s){switch(s){case 5126:return Of;case 35664:return Bf;case 35665:return kf;case 35666:return zf;case 35674:return Gf;case 35675:return Hf;case 35676:return Vf;case 5124:case 35670:return Wf;case 35667:case 35671:return Xf;case 35668:case 35672:return qf;case 35669:case 35673:return $f;case 5125:return Yf;case 36294:return Kf;case 36295:return jf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return Qf;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return tp}}class ip{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ff(t.type)}}class sp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=np(t.type)}}class ap{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function Po(s,e){s.seq.push(e),s.map[e.id]=e}function rp(s,e,t){const n=s.name,i=n.length;for(ga.lastIndex=0;;){const a=ga.exec(n),r=ga.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){Po(t,l===void 0?new ip(o,s,e):new sp(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new ap(o),Po(t,f)),t=f}}}class Ts{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),r=e.getUniformLocation(t,a.name);rp(a,r,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Lo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const op=37297;let lp=0;function cp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Do=new De;function hp(s){Ke._getMatrix(Do,Ke.workingColorSpace,s);const e=`mat3( ${Do.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case ws:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Io(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+cp(s.getShaderSource(e),r)}else return i}function dp(s,e){const t=hp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function up(s,e){let t;switch(e){case gc:t="Linear";break;case _c:t="Reinhard";break;case vc:t="Cineon";break;case qo:t="ACESFilmic";break;case Mc:t="AgX";break;case Sc:t="Neutral";break;case xc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _s=new N;function fp(){Ke.getLuminanceCoefficients(_s);const s=_s.x.toFixed(4),e=_s.y.toFixed(4),t=_s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oi).join(`
`)}function mp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Oi(s){return s!==""}function Uo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function No(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _p=/^[ \t]*#include +<([\w\d./]+)>/gm;function or(s){return s.replace(_p,xp)}const vp=new Map;function xp(s,e){let t=Ue[e];if(t===void 0){const n=vp.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return or(t)}const Mp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fo(s){return s.replace(Mp,Sp)}function Sp(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Oo(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function yp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ep(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xi:case Mi:e="ENVMAP_TYPE_CUBE";break;case Ds:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Mi:e="ENVMAP_MODE_REFRACTION";break}return e}function bp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xo:e="ENVMAP_BLENDING_MULTIPLY";break;case pc:e="ENVMAP_BLENDING_MIX";break;case mc:e="ENVMAP_BLENDING_ADD";break}return e}function wp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ap(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=yp(t),l=Ep(t),h=Tp(t),f=bp(t),u=wp(t),m=pp(t),_=mp(a),g=i.createProgram();let p,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oi).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oi).join(`
`),d.length>0&&(d+=`
`)):(p=[Oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),d=[Oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Ln?up("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,dp("linearToOutputTexel",t.outputColorSpace),fp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),r=or(r),r=Uo(r,t),r=No(r,t),o=or(o),o=Uo(o,t),o=No(o,t),r=Fo(r),o=Fo(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Gr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=b+p+r,x=b+d+o,C=Lo(i,i.VERTEX_SHADER,T),w=Lo(i,i.FRAGMENT_SHADER,x);i.attachShader(g,C),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(P){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(g).trim(),G=i.getShaderInfoLog(C).trim(),q=i.getShaderInfoLog(w).trim();let Z=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,C,w);else{const j=Io(i,C,"vertex"),W=Io(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+j+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||q==="")&&($=!1);$&&(P.diagnostics={runnable:Z,programLog:V,vertexShader:{log:G,prefix:p},fragmentShader:{log:q,prefix:d}})}i.deleteShader(C),i.deleteShader(w),R=new Ts(i,g),y=gp(i,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,op)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=w,this}let Rp=0;class Cp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Pp(e),t.set(e,n)),n}}class Pp{constructor(e){this.id=Rp++,this.code=e,this.usedTimes=0}}function Lp(s,e,t,n,i,a,r){const o=new gr,c=new Cp,l=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,P,V,G){const q=V.fog,Z=G.geometry,$=y.isMeshStandardMaterial?V.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),W=j&&j.mapping===Ds?j.image.height:null,oe=_[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Se=fe!==void 0?fe.length:0;let Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let at,K,ie,ve;if(oe){const et=en[oe];at=et.vertexShader,K=et.fragmentShader}else at=y.vertexShader,K=y.fragmentShader,c.update(y),ie=c.getVertexShaderID(y),ve=c.getFragmentShaderID(y);const le=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Ce=G.isInstancedMesh===!0,ke=G.isBatchedMesh===!0,ht=!!y.map,Xe=!!y.matcap,ft=!!j,L=!!y.aoMap,kt=!!y.lightMap,He=!!y.bumpMap,Ve=!!y.normalMap,ye=!!y.displacementMap,ot=!!y.emissiveMap,Me=!!y.metalnessMap,A=!!y.roughnessMap,v=y.anisotropy>0,k=y.clearcoat>0,J=y.dispersion>0,ee=y.iridescence>0,Y=y.sheen>0,xe=y.transmission>0,ce=v&&!!y.anisotropyMap,pe=k&&!!y.clearcoatMap,qe=k&&!!y.clearcoatNormalMap,ne=k&&!!y.clearcoatRoughnessMap,me=ee&&!!y.iridescenceMap,be=ee&&!!y.iridescenceThicknessMap,Ae=Y&&!!y.sheenColorMap,ge=Y&&!!y.sheenRoughnessMap,We=!!y.specularMap,Ie=!!y.specularColorMap,rt=!!y.specularIntensityMap,D=xe&&!!y.transmissionMap,ae=xe&&!!y.thicknessMap,X=!!y.gradientMap,Q=!!y.alphaMap,de=y.alphaTest>0,he=!!y.alphaHash,Le=!!y.extensions;let dt=Ln;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(dt=s.toneMapping);const Et={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:K,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:ke,batchingColor:ke&&G._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&G.instanceColor!==null,instancingMorph:Ce&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ei,alphaToCoverage:!!y.alphaToCoverage,map:ht,matcap:Xe,envMap:ft,envMapMode:ft&&j.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:kt,bumpMap:He,normalMap:Ve,displacementMap:u&&ye,emissiveMap:ot,normalMapObjectSpace:Ve&&y.normalMapType===wc,normalMapTangentSpace:Ve&&y.normalMapType===sl,metalnessMap:Me,roughnessMap:A,anisotropy:v,anisotropyMap:ce,clearcoat:k,clearcoatMap:pe,clearcoatNormalMap:qe,clearcoatRoughnessMap:ne,dispersion:J,iridescence:ee,iridescenceMap:me,iridescenceThicknessMap:be,sheen:Y,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:We,specularColorMap:Ie,specularIntensityMap:rt,transmission:xe,transmissionMap:D,thicknessMap:ae,gradientMap:X,opaque:y.transparent===!1&&y.blending===pi&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:de,alphaHash:he,combine:y.combine,mapUv:ht&&g(y.map.channel),aoMapUv:L&&g(y.aoMap.channel),lightMapUv:kt&&g(y.lightMap.channel),bumpMapUv:He&&g(y.bumpMap.channel),normalMapUv:Ve&&g(y.normalMap.channel),displacementMapUv:ye&&g(y.displacementMap.channel),emissiveMapUv:ot&&g(y.emissiveMap.channel),metalnessMapUv:Me&&g(y.metalnessMap.channel),roughnessMapUv:A&&g(y.roughnessMap.channel),anisotropyMapUv:ce&&g(y.anisotropyMap.channel),clearcoatMapUv:pe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:qe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(y.sheenRoughnessMap.channel),specularMapUv:We&&g(y.specularMap.channel),specularColorMapUv:Ie&&g(y.specularColorMap.channel),specularIntensityMapUv:rt&&g(y.specularIntensityMap.channel),transmissionMapUv:D&&g(y.transmissionMap.channel),thicknessMapUv:ae&&g(y.thicknessMap.channel),alphaMapUv:Q&&g(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ve||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(ht||Q),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:ht&&y.map.isVideoTexture===!0&&Ke.getTransfer(y.map.colorSpace)===nt,decodeVideoTextureEmissive:ot&&y.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(y.emissiveMap.colorSpace)===nt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===it,flipSided:y.side===Ut,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(b(M,y),T(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function T(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const M=_[y.type];let P;if(M){const V=en[M];P=nh.clone(V.uniforms)}else P=y.uniforms;return P}function C(y,M){let P;for(let V=0,G=h.length;V<G;V++){const q=h[V];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Ap(s,M,y,a),h.push(P)),P}function w(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function Dp(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function Ip(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Bo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ko(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(f,u,m,_,g,p){let d=s[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},s[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=g,d.group=p),e++,d}function o(f,u,m,_,g,p){const d=r(f,u,m,_,g,p);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):t.push(d)}function c(f,u,m,_,g,p){const d=r(f,u,m,_,g,p);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||Ip),n.length>1&&n.sort(u||Bo),i.length>1&&i.sort(u||Bo)}function h(){for(let f=e,u=s.length;f<u;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:h,sort:l}}function Up(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new ko,s.set(n,[r])):i>=a.length?(r=new ko,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function Np(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Oe};break;case"SpotLight":t={position:new N,direction:new N,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Fp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Op=0;function Bp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function kp(s){const e=new Np,t=Fp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,a=new lt,r=new lt;function o(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,b=0,T=0,x=0,C=0,w=0,E=0;l.sort(Bp);for(let y=0,M=l.length;y<M;y++){const P=l[y],V=P.color,G=P.intensity,q=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*G,f+=V.g*G,u+=V.b*G;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],G);E++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,W=t.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=$,m++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(G),$.distance=q,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[g]=$;const j=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,j.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[g]=j.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=Z,x++}g++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(V).multiplyScalar(G),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=$,p++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const j=P.shadow,W=t.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=P.shadow.matrix,T++}n.point[_]=$,_++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(G),$.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[d]=$,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==b||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=m,R.pointLength=_,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=b,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=C,R.numLightProbes=E,n.version=Op++)}function c(l,h){let f=0,u=0,m=0,_=0,g=0;const p=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const T=l[d];if(T.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(T.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),_++}else if(T.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(p),u++}else if(T.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function zo(s){const e=new kp(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function zp(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new zo(s),e.set(i,[o])):a>=r.length?(o=new zo(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Gp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hp=`uniform sampler2D shadow_pass;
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
}`;function Vp(s,e,t){let n=new vr;const i=new Ge,a=new Ge,r=new st,o=new dh({depthPacking:bc}),c=new uh,l={},h=t.maxTextureSize,f={[Dn]:Ut,[Ut]:Dn,[it]:it},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Gp,fragmentShader:Hp}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const _=new Nt;_.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Fe(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let d=this.type;this.render=function(w,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const y=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Pn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const G=d!==mn&&this.type===mn,q=d===mn&&this.type!==mn;for(let Z=0,$=w.length;Z<$;Z++){const j=w[Z],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const oe=W.getFrameExtents();if(i.multiply(oe),a.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/oe.x),i.x=a.x*oe.x,W.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/oe.y),i.y=a.y*oe.y,W.mapSize.y=a.y)),W.map===null||G===!0||q===!0){const Se=this.type!==mn?{minFilter:Xt,magFilter:Xt}:{};W.map!==null&&W.map.dispose(),W.map=new jn(i.x,i.y,Se),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const fe=W.getViewportCount();for(let Se=0;Se<fe;Se++){const Be=W.getViewport(Se);r.set(a.x*Be.x,a.y*Be.y,a.x*Be.z,a.y*Be.w),V.viewport(r),W.updateMatrices(j,Se),n=W.getFrustum(),x(E,R,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===mn&&b(W,R),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(y,M,P)};function b(w,E){const R=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new jn(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,R,u,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,R,m,g,null)}function T(w,E,R,y){let M=null;const P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const V=M.uuid,G=E.uuid;let q=l[V];q===void 0&&(q={},l[V]=q);let Z=q[G];Z===void 0&&(Z=M.clone(),q[G]=Z,E.addEventListener("dispose",C)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,y===mn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=s.properties.get(M);V.light=R}return M}function x(w,E,R,y,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===mn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const G=e.update(w),q=w.material;if(Array.isArray(q)){const Z=G.groups;for(let $=0,j=Z.length;$<j;$++){const W=Z[$],oe=q[W.materialIndex];if(oe&&oe.visible){const fe=T(w,oe,y,M);w.onBeforeShadow(s,w,E,R,G,fe,W),s.renderBufferDirect(R,null,G,fe,w,W),w.onAfterShadow(s,w,E,R,G,fe,W)}}}else if(q.visible){const Z=T(w,q,y,M);w.onBeforeShadow(s,w,E,R,G,Z,null),s.renderBufferDirect(R,null,G,Z,w,null),w.onAfterShadow(s,w,E,R,G,Z,null)}}const V=w.children;for(let G=0,q=V.length;G<q;G++)x(V[G],E,R,y,M)}function C(w){w.target.removeEventListener("dispose",C);for(const R in l){const y=l[R],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Wp={[ya]:Ea,[Ta]:Aa,[ba]:Ra,[vi]:wa,[Ea]:ya,[Aa]:Ta,[Ra]:ba,[wa]:vi};function Xp(s,e){function t(){let D=!1;const ae=new st;let X=null;const Q=new st(0,0,0,0);return{setMask:function(de){X!==de&&!D&&(s.colorMask(de,de,de,de),X=de)},setLocked:function(de){D=de},setClear:function(de,he,Le,dt,Et){Et===!0&&(de*=dt,he*=dt,Le*=dt),ae.set(de,he,Le,dt),Q.equals(ae)===!1&&(s.clearColor(de,he,Le,dt),Q.copy(ae))},reset:function(){D=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,ae=!1,X=null,Q=null,de=null;return{setReversed:function(he){if(ae!==he){const Le=e.get("EXT_clip_control");ae?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const dt=de;de=null,this.setClear(dt)}ae=he},getReversed:function(){return ae},setTest:function(he){he?le(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(he){X!==he&&!D&&(s.depthMask(he),X=he)},setFunc:function(he){if(ae&&(he=Wp[he]),Q!==he){switch(he){case ya:s.depthFunc(s.NEVER);break;case Ea:s.depthFunc(s.ALWAYS);break;case Ta:s.depthFunc(s.LESS);break;case vi:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case wa:s.depthFunc(s.GEQUAL);break;case Aa:s.depthFunc(s.GREATER);break;case Ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=he}},setLocked:function(he){D=he},setClear:function(he){de!==he&&(ae&&(he=1-he),s.clearDepth(he),de=he)},reset:function(){D=!1,X=null,Q=null,de=null,ae=!1}}}function i(){let D=!1,ae=null,X=null,Q=null,de=null,he=null,Le=null,dt=null,Et=null;return{setTest:function(et){D||(et?le(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(et){ae!==et&&!D&&(s.stencilMask(et),ae=et)},setFunc:function(et,qt,ln){(X!==et||Q!==qt||de!==ln)&&(s.stencilFunc(et,qt,ln),X=et,Q=qt,de=ln)},setOp:function(et,qt,ln){(he!==et||Le!==qt||dt!==ln)&&(s.stencilOp(et,qt,ln),he=et,Le=qt,dt=ln)},setLocked:function(et){D=et},setClear:function(et){Et!==et&&(s.clearStencil(et),Et=et)},reset:function(){D=!1,ae=null,X=null,Q=null,de=null,he=null,Le=null,dt=null,Et=null}}}const a=new t,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,m=[],_=null,g=!1,p=null,d=null,b=null,T=null,x=null,C=null,w=null,E=new Oe(0,0,0),R=0,y=!1,M=null,P=null,V=null,G=null,q=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,j=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=j>=2);let oe=null,fe={};const Se=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),at=new st().fromArray(Se),K=new st().fromArray(Be);function ie(D,ae,X,Q){const de=new Uint8Array(4),he=s.createTexture();s.bindTexture(D,he),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<X;Le++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ae+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return he}const ve={};ve[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),le(s.DEPTH_TEST),r.setFunc(vi),He(!1),Ve(Nr),le(s.CULL_FACE),L(Pn);function le(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ce(D,ae){return f[D]!==ae?(s.bindFramebuffer(D,ae),f[D]=ae,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ae),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function ke(D,ae){let X=m,Q=!1;if(D){X=u.get(ae),X===void 0&&(X=[],u.set(ae,X));const de=D.textures;if(X.length!==de.length||X[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Le=de.length;he<Le;he++)X[he]=s.COLOR_ATTACHMENT0+he;X.length=de.length,Q=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Q=!0);Q&&s.drawBuffers(X)}function ht(D){return _!==D?(s.useProgram(D),_=D,!0):!1}const Xe={[Xn]:s.FUNC_ADD,[Zl]:s.FUNC_SUBTRACT,[Jl]:s.FUNC_REVERSE_SUBTRACT};Xe[Ql]=s.MIN,Xe[ec]=s.MAX;const ft={[tc]:s.ZERO,[nc]:s.ONE,[ic]:s.SRC_COLOR,[Ma]:s.SRC_ALPHA,[cc]:s.SRC_ALPHA_SATURATE,[oc]:s.DST_COLOR,[ac]:s.DST_ALPHA,[sc]:s.ONE_MINUS_SRC_COLOR,[Sa]:s.ONE_MINUS_SRC_ALPHA,[lc]:s.ONE_MINUS_DST_COLOR,[rc]:s.ONE_MINUS_DST_ALPHA,[hc]:s.CONSTANT_COLOR,[dc]:s.ONE_MINUS_CONSTANT_COLOR,[uc]:s.CONSTANT_ALPHA,[fc]:s.ONE_MINUS_CONSTANT_ALPHA};function L(D,ae,X,Q,de,he,Le,dt,Et,et){if(D===Pn){g===!0&&(we(s.BLEND),g=!1);return}if(g===!1&&(le(s.BLEND),g=!0),D!==jl){if(D!==p||et!==y){if((d!==Xn||x!==Xn)&&(s.blendEquation(s.FUNC_ADD),d=Xn,x=Xn),et)switch(D){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fr:s.blendFunc(s.ONE,s.ONE);break;case Or:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Br:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Or:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Br:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,T=null,C=null,w=null,E.set(0,0,0),R=0,p=D,y=et}return}de=de||ae,he=he||X,Le=Le||Q,(ae!==d||de!==x)&&(s.blendEquationSeparate(Xe[ae],Xe[de]),d=ae,x=de),(X!==b||Q!==T||he!==C||Le!==w)&&(s.blendFuncSeparate(ft[X],ft[Q],ft[he],ft[Le]),b=X,T=Q,C=he,w=Le),(dt.equals(E)===!1||Et!==R)&&(s.blendColor(dt.r,dt.g,dt.b,Et),E.copy(dt),R=Et),p=D,y=!1}function kt(D,ae){D.side===it?we(s.CULL_FACE):le(s.CULL_FACE);let X=D.side===Ut;ae&&(X=!X),He(X),D.blending===pi&&D.transparent===!1?L(Pn):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function He(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function Ve(D){D!==Yl?(le(s.CULL_FACE),D!==P&&(D===Nr?s.cullFace(s.BACK):D===Kl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),P=D}function ye(D){D!==V&&($&&s.lineWidth(D),V=D)}function ot(D,ae,X){D?(le(s.POLYGON_OFFSET_FILL),(G!==ae||q!==X)&&(s.polygonOffset(ae,X),G=ae,q=X)):we(s.POLYGON_OFFSET_FILL)}function Me(D){D?le(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+Z-1),oe!==D&&(s.activeTexture(D),oe=D)}function v(D,ae,X){X===void 0&&(oe===null?X=s.TEXTURE0+Z-1:X=oe);let Q=fe[X];Q===void 0&&(Q={type:void 0,texture:void 0},fe[X]=Q),(Q.type!==D||Q.texture!==ae)&&(oe!==X&&(s.activeTexture(X),oe=X),s.bindTexture(D,ae||ve[D]),Q.type=D,Q.texture=ae)}function k(){const D=fe[oe];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(D){at.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function ge(D){K.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function We(D,ae){let X=l.get(ae);X===void 0&&(X=new WeakMap,l.set(ae,X));let Q=X.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(ae,D.name),X.set(D,Q))}function Ie(D,ae){const Q=l.get(ae).get(D);c.get(ae)!==Q&&(s.uniformBlockBinding(ae,Q,D.__bindingPointIndex),c.set(ae,Q))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,fe={},f={},u=new WeakMap,m=[],_=null,g=!1,p=null,d=null,b=null,T=null,x=null,C=null,w=null,E=new Oe(0,0,0),R=0,y=!1,M=null,P=null,V=null,G=null,q=null,at.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:le,disable:we,bindFramebuffer:Ce,drawBuffers:ke,useProgram:ht,setBlending:L,setMaterial:kt,setFlipSided:He,setCullFace:Ve,setLineWidth:ye,setPolygonOffset:ot,setScissorTest:Me,activeTexture:A,bindTexture:v,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:me,texImage3D:be,updateUBOMapping:We,uniformBlockBinding:Ie,texStorage2D:qe,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Ae,viewport:ge,reset:rt}}function qp(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,h=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return m?new OffscreenCanvas(A,v):Rs("canvas")}function g(A,v,k){let J=1;const ee=Me(A);if((ee.width>k||ee.height>k)&&(J=k/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(J*ee.width),xe=Math.floor(J*ee.height);f===void 0&&(f=_(Y,xe));const ce=v?_(Y,xe):f;return ce.width=Y,ce.height=xe,ce.getContext("2d").drawImage(A,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+xe+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function p(A){return A.generateMipmaps}function d(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,v,k,J,ee=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=v;if(v===s.RED&&(k===s.FLOAT&&(Y=s.R32F),k===s.HALF_FLOAT&&(Y=s.R16F),k===s.UNSIGNED_BYTE&&(Y=s.R8)),v===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.R8UI),k===s.UNSIGNED_SHORT&&(Y=s.R16UI),k===s.UNSIGNED_INT&&(Y=s.R32UI),k===s.BYTE&&(Y=s.R8I),k===s.SHORT&&(Y=s.R16I),k===s.INT&&(Y=s.R32I)),v===s.RG&&(k===s.FLOAT&&(Y=s.RG32F),k===s.HALF_FLOAT&&(Y=s.RG16F),k===s.UNSIGNED_BYTE&&(Y=s.RG8)),v===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RG8UI),k===s.UNSIGNED_SHORT&&(Y=s.RG16UI),k===s.UNSIGNED_INT&&(Y=s.RG32UI),k===s.BYTE&&(Y=s.RG8I),k===s.SHORT&&(Y=s.RG16I),k===s.INT&&(Y=s.RG32I)),v===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),k===s.UNSIGNED_INT&&(Y=s.RGB32UI),k===s.BYTE&&(Y=s.RGB8I),k===s.SHORT&&(Y=s.RGB16I),k===s.INT&&(Y=s.RGB32I)),v===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),k===s.UNSIGNED_INT&&(Y=s.RGBA32UI),k===s.BYTE&&(Y=s.RGBA8I),k===s.SHORT&&(Y=s.RGBA16I),k===s.INT&&(Y=s.RGBA32I)),v===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),v===s.RGBA){const xe=ee?ws:Ke.getTransfer(J);k===s.FLOAT&&(Y=s.RGBA32F),k===s.HALF_FLOAT&&(Y=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Y=xe===nt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(A,v){let k;return A?v===null||v===Kn||v===Si?k=s.DEPTH24_STENCIL8:v===vn?k=s.DEPTH32F_STENCIL8:v===zi&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===Si?k=s.DEPTH_COMPONENT24:v===vn?k=s.DEPTH_COMPONENT32F:v===zi&&(k=s.DEPTH_COMPONENT16),k}function C(A,v){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Xt&&A.minFilter!==an?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function w(A){const v=A.target;v.removeEventListener("dispose",w),R(v),v.isVideoTexture&&h.delete(v)}function E(A){const v=A.target;v.removeEventListener("dispose",E),M(v)}function R(A){const v=n.get(A);if(v.__webglInit===void 0)return;const k=A.source,J=u.get(k);if(J){const ee=J[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(A),Object.keys(J).length===0&&u.delete(k)}n.remove(A)}function y(A){const v=n.get(A);s.deleteTexture(v.__webglTexture);const k=A.source,J=u.get(k);delete J[v.__cacheKey],r.memory.textures--}function M(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ee=0;ee<v.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(v.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)s.deleteFramebuffer(v.__webglFramebuffer[J]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=A.textures;for(let J=0,ee=k.length;J<ee;J++){const Y=n.get(k[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(k[J])}n.remove(A)}let P=0;function V(){P=0}function G(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function q(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Z(A,v){const k=n.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,A,v);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+v)}function $(A,v){const k=n.get(A);if(A.version>0&&k.__version!==A.version){K(k,A,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+v)}function j(A,v){const k=n.get(A);if(A.version>0&&k.__version!==A.version){K(k,A,v);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+v)}function W(A,v){const k=n.get(A);if(A.version>0&&k.__version!==A.version){ie(k,A,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+v)}const oe={[ki]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[La]:s.MIRRORED_REPEAT},fe={[Xt]:s.NEAREST,[yc]:s.NEAREST_MIPMAP_NEAREST,[Ki]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[ks]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},Se={[Ac]:s.NEVER,[Ic]:s.ALWAYS,[Rc]:s.LESS,[al]:s.LEQUAL,[Cc]:s.EQUAL,[Dc]:s.GEQUAL,[Pc]:s.GREATER,[Lc]:s.NOTEQUAL};function Be(A,v){if(v.type===vn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===an||v.magFilter===ks||v.magFilter===Ki||v.magFilter===Yn||v.minFilter===an||v.minFilter===ks||v.minFilter===Ki||v.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,oe[v.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,oe[v.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,oe[v.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,fe[v.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==Ki&&v.minFilter!==Yn||v.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function at(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",w));const J=v.source;let ee=u.get(J);ee===void 0&&(ee={},u.set(J,ee));const Y=q(v);if(Y!==A.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ee[Y].usedTimes++;const xe=ee[A.__cacheKey];xe!==void 0&&(ee[A.__cacheKey].usedTimes--,xe.usedTimes===0&&y(v)),A.__cacheKey=Y,A.__webglTexture=ee[Y].texture}return k}function K(A,v,k){let J=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=s.TEXTURE_3D);const ee=at(A,v),Y=v.source;t.bindTexture(J,A.__webglTexture,s.TEXTURE0+k);const xe=n.get(Y);if(Y.version!==xe.__version||ee===!0){t.activeTexture(s.TEXTURE0+k);const ce=Ke.getPrimaries(Ke.workingColorSpace),pe=v.colorSpace===Cn?null:Ke.getPrimaries(v.colorSpace),qe=v.colorSpace===Cn||ce===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ne=g(v.image,!1,i.maxTextureSize);ne=ot(v,ne);const me=a.convert(v.format,v.colorSpace),be=a.convert(v.type);let Ae=T(v.internalFormat,me,be,v.colorSpace,v.isVideoTexture);Be(J,v);let ge;const We=v.mipmaps,Ie=v.isVideoTexture!==!0,rt=xe.__version===void 0||ee===!0,D=Y.dataReady,ae=C(v,ne);if(v.isDepthTexture)Ae=x(v.format===yi,v.type),rt&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ne.width,ne.height,0,me,be,null));else if(v.isDataTexture)if(We.length>0){Ie&&rt&&t.texStorage2D(s.TEXTURE_2D,ae,Ae,We[0].width,We[0].height);for(let X=0,Q=We.length;X<Q;X++)ge=We[X],Ie?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ge.width,ge.height,me,be,ge.data):t.texImage2D(s.TEXTURE_2D,X,Ae,ge.width,ge.height,0,me,be,ge.data);v.generateMipmaps=!1}else Ie?(rt&&t.texStorage2D(s.TEXTURE_2D,ae,Ae,ne.width,ne.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,me,be,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Ae,ne.width,ne.height,0,me,be,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ie&&rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Ae,We[0].width,We[0].height,ne.depth);for(let X=0,Q=We.length;X<Q;X++)if(ge=We[X],v.format!==Jt)if(me!==null)if(Ie){if(D)if(v.layerUpdates.size>0){const de=go(ge.width,ge.height,v.format,v.type);for(const he of v.layerUpdates){const Le=ge.data.subarray(he*de/ge.data.BYTES_PER_ELEMENT,(he+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,he,ge.width,ge.height,1,me,Le)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Ae,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,me,be,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Ae,ge.width,ge.height,ne.depth,0,me,be,ge.data)}else{Ie&&rt&&t.texStorage2D(s.TEXTURE_2D,ae,Ae,We[0].width,We[0].height);for(let X=0,Q=We.length;X<Q;X++)ge=We[X],v.format!==Jt?me!==null?Ie?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Ae,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ge.width,ge.height,me,be,ge.data):t.texImage2D(s.TEXTURE_2D,X,Ae,ge.width,ge.height,0,me,be,ge.data)}else if(v.isDataArrayTexture)if(Ie){if(rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Ae,ne.width,ne.height,ne.depth),D)if(v.layerUpdates.size>0){const X=go(ne.width,ne.height,v.format,v.type);for(const Q of v.layerUpdates){const de=ne.data.subarray(Q*X/ne.data.BYTES_PER_ELEMENT,(Q+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,me,be,de)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,be,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,me,be,ne.data);else if(v.isData3DTexture)Ie?(rt&&t.texStorage3D(s.TEXTURE_3D,ae,Ae,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,be,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,me,be,ne.data);else if(v.isFramebufferTexture){if(rt)if(Ie)t.texStorage2D(s.TEXTURE_2D,ae,Ae,ne.width,ne.height);else{let X=ne.width,Q=ne.height;for(let de=0;de<ae;de++)t.texImage2D(s.TEXTURE_2D,de,Ae,X,Q,0,me,be,null),X>>=1,Q>>=1}}else if(We.length>0){if(Ie&&rt){const X=Me(We[0]);t.texStorage2D(s.TEXTURE_2D,ae,Ae,X.width,X.height)}for(let X=0,Q=We.length;X<Q;X++)ge=We[X],Ie?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,me,be,ge):t.texImage2D(s.TEXTURE_2D,X,Ae,me,be,ge);v.generateMipmaps=!1}else if(Ie){if(rt){const X=Me(ne);t.texStorage2D(s.TEXTURE_2D,ae,Ae,X.width,X.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,be,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ae,me,be,ne);p(v)&&d(J),xe.__version=Y.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ie(A,v,k){if(v.image.length!==6)return;const J=at(A,v),ee=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const Y=n.get(ee);if(ee.version!==Y.__version||J===!0){t.activeTexture(s.TEXTURE0+k);const xe=Ke.getPrimaries(Ke.workingColorSpace),ce=v.colorSpace===Cn?null:Ke.getPrimaries(v.colorSpace),pe=v.colorSpace===Cn||xe===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const qe=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,me=[];for(let Q=0;Q<6;Q++)!qe&&!ne?me[Q]=g(v.image[Q],!0,i.maxCubemapSize):me[Q]=ne?v.image[Q].image:v.image[Q],me[Q]=ot(v,me[Q]);const be=me[0],Ae=a.convert(v.format,v.colorSpace),ge=a.convert(v.type),We=T(v.internalFormat,Ae,ge,v.colorSpace),Ie=v.isVideoTexture!==!0,rt=Y.__version===void 0||J===!0,D=ee.dataReady;let ae=C(v,be);Be(s.TEXTURE_CUBE_MAP,v);let X;if(qe){Ie&&rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,We,be.width,be.height);for(let Q=0;Q<6;Q++){X=me[Q].mipmaps;for(let de=0;de<X.length;de++){const he=X[de];v.format!==Jt?Ae!==null?Ie?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,he.width,he.height,Ae,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,We,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,he.width,he.height,Ae,ge,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,We,he.width,he.height,0,Ae,ge,he.data)}}}else{if(X=v.mipmaps,Ie&&rt){X.length>0&&ae++;const Q=Me(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,We,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,me[Q].width,me[Q].height,Ae,ge,me[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,me[Q].width,me[Q].height,0,Ae,ge,me[Q].data);for(let de=0;de<X.length;de++){const Le=X[de].image[Q].image;Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Le.width,Le.height,Ae,ge,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,We,Le.width,Le.height,0,Ae,ge,Le.data)}}else{Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ae,ge,me[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Ae,ge,me[Q]);for(let de=0;de<X.length;de++){const he=X[de];Ie?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Ae,ge,he.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,We,Ae,ge,he.image[Q])}}}p(v)&&d(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ve(A,v,k,J,ee,Y){const xe=a.convert(k.format,k.colorSpace),ce=a.convert(k.type),pe=T(k.internalFormat,xe,ce,k.colorSpace),qe=n.get(v),ne=n.get(k);if(ne.__renderTarget=v,!qe.__hasExternalTextures){const me=Math.max(1,v.width>>Y),be=Math.max(1,v.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,pe,me,be,v.depth,0,xe,ce,null):t.texImage2D(ee,Y,pe,me,be,0,xe,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,ne.__webglTexture,0,He(v)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,ne.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(A,v,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),v.depthBuffer){const J=v.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Y=x(v.stencilBuffer,ee),xe=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=He(v);Ve(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,Y,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,Y,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Y,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,A)}else{const J=v.textures;for(let ee=0;ee<J.length;ee++){const Y=J[ee],xe=a.convert(Y.format,Y.colorSpace),ce=a.convert(Y.type),pe=T(Y.internalFormat,xe,ce,Y.colorSpace),qe=He(v);k&&Ve(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,pe,v.width,v.height):Ve(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,pe,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,pe,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const ee=J.__webglTexture,Y=He(v);if(v.depthTexture.format===mi)Ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(v.depthTexture.format===yi)Ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ce(A){const v=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=J}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");we(v.__webglFramebuffer,A)}else if(k){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=s.createRenderbuffer(),le(v.__webglDepthbuffer[J],A,!1);else{const ee=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),le(v.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(A,v,k){const J=n.get(A);v!==void 0&&ve(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ce(A)}function ht(A){const v=A.texture,k=n.get(A),J=n.get(v);A.addEventListener("dispose",E);const ee=A.textures,Y=A.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=v.version,r.memory.textures++),Y){k.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ce]=[];for(let pe=0;pe<v.mipmaps.length;pe++)k.__webglFramebuffer[ce][pe]=s.createFramebuffer()}else k.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)k.__webglFramebuffer[ce]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ce=0,pe=ee.length;ce<pe;ce++){const qe=n.get(ee[ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&Ve(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){const pe=ee[ce];k.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ce]);const qe=a.convert(pe.format,pe.colorSpace),ne=a.convert(pe.type),me=T(pe.internalFormat,qe,ne,pe.colorSpace,A.isXRRenderTarget===!0),be=He(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,be,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,k.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),le(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Be(s.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)ve(k.__webglFramebuffer[ce][pe],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else ve(k.__webglFramebuffer[ce],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(v)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ce=0,pe=ee.length;ce<pe;ce++){const qe=ee[ce],ne=n.get(qe);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),Be(s.TEXTURE_2D,qe),ve(k.__webglFramebuffer,A,qe,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),p(qe)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,J.__webglTexture),Be(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)ve(k.__webglFramebuffer[pe],A,v,s.COLOR_ATTACHMENT0,ce,pe);else ve(k.__webglFramebuffer,A,v,s.COLOR_ATTACHMENT0,ce,0);p(v)&&d(ce),t.unbindTexture()}A.depthBuffer&&Ce(A)}function Xe(A){const v=A.textures;for(let k=0,J=v.length;k<J;k++){const ee=v[k];if(p(ee)){const Y=b(A),xe=n.get(ee).__webglTexture;t.bindTexture(Y,xe),d(Y),t.unbindTexture()}}}const ft=[],L=[];function kt(A){if(A.samples>0){if(Ve(A)===!1){const v=A.textures,k=A.width,J=A.height;let ee=s.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(A),ce=v.length>1;if(ce)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const qe=n.get(v[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,k,J,0,0,k,J,ee,s.NEAREST),c===!0&&(ft.length=0,L.length=0,ft.push(s.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ft.push(Y),L.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const qe=n.get(v[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const v=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function He(A){return Math.min(i.maxSamples,A.samples)}function Ve(A){const v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ye(A){const v=r.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function ot(A,v){const k=A.colorSpace,J=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ei&&k!==Cn&&(Ke.getTransfer(k)===nt?(J!==Jt||ee!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function Me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=ke,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ve}function $p(s,e){function t(n,i=Cn){let a;const r=Ke.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===hr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===dr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jo)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yo)return s.BYTE;if(n===Ko)return s.SHORT;if(n===zi)return s.UNSIGNED_SHORT;if(n===cr)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Gi)return s.HALF_FLOAT;if(n===Zo)return s.ALPHA;if(n===Jo)return s.RGB;if(n===Jt)return s.RGBA;if(n===Qo)return s.LUMINANCE;if(n===el)return s.LUMINANCE_ALPHA;if(n===mi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===tl)return s.RED;if(n===ur)return s.RED_INTEGER;if(n===nl)return s.RG;if(n===fr)return s.RG_INTEGER;if(n===pr)return s.RGBA_INTEGER;if(n===xs||n===Ms||n===Ss||n===ys)if(r===nt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ms)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ss)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ms)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ss)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ys)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ia||n===Ua||n===Na)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Da)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Fa||n===Oa)return r===nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ba)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===za||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Ka||n===ja||n===Za||n===Ja)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ka)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return r===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Es||n===Qa||n===er)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Es)return r===nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===er)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===tr||n===nr||n===ir)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Es)return a.COMPRESSED_RED_RGTC1_EXT;if(n===tr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ir)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Yp={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,_=.005;l.inputState.pinching&&u>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Kp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jp=`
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

}`;class Zp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Pt,a=e.properties.get(i);a.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new In({vertexShader:Kp,fragmentShader:jp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jp extends wi{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,_=null;const g=new Zp,p=t.getContextAttributes();let d=null,b=null;const T=[],x=[],C=new Ge;let w=null;const E=new Wt;E.viewport=new st;const R=new Wt;R.viewport=new st;const y=[E,R],M=new gh;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=T[K];return ie===void 0&&(ie=new _a,T[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=T[K];return ie===void 0&&(ie=new _a,T[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=T[K];return ie===void 0&&(ie=new _a,T[K]=ie),ie.getHandSpace()};function G(K){const ie=x.indexOf(K.inputSource);if(ie===-1)return;const ve=T[ie];ve!==void 0&&(ve.update(K.inputSource,K.frame,l||r),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){const ie=x[K];ie!==null&&(x[K]=null,T[K].disconnect(ie))}P=null,V=null,g.reset(),e.setRenderTarget(d),m=null,u=null,f=null,i=null,b=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",q),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ve=null,le=null,we=null;p.depth&&(we=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?yi:mi,le=p.stencil?Si:Kn);const Ce={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};f=new XRWebGLBinding(i,t),u=f.createProjectionLayer(Ce),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new jn(u.textureWidth,u.textureHeight,{format:Jt,type:Sn,depthTexture:new _l(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new jn(m.framebufferWidth,m.framebufferHeight,{format:Jt,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let ie=0;ie<K.removed.length;ie++){const ve=K.removed[ie],le=x.indexOf(ve);le>=0&&(x[le]=null,T[le].disconnect(ve))}for(let ie=0;ie<K.added.length;ie++){const ve=K.added[ie];let le=x.indexOf(ve);if(le===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=x.length){x.push(ve),le=Ce;break}else if(x[Ce]===null){x[Ce]=ve,le=Ce;break}if(le===-1)break}const we=T[le];we&&we.connect(ve)}}const $=new N,j=new N;function W(K,ie,ve){$.setFromMatrixPosition(ie.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);const le=$.distanceTo(j),we=ie.projectionMatrix.elements,Ce=ve.projectionMatrix.elements,ke=we[14]/(we[10]-1),ht=we[14]/(we[10]+1),Xe=(we[9]+1)/we[5],ft=(we[9]-1)/we[5],L=(we[8]-1)/we[0],kt=(Ce[8]+1)/Ce[0],He=ke*L,Ve=ke*kt,ye=le/(-L+kt),ot=ye*-L;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ot),K.translateZ(ye),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),we[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Me=ke+ye,A=ht+ye,v=He-ot,k=Ve+(le-ot),J=Xe*ht/A*Me,ee=ft*ht/A*Me;K.projectionMatrix.makePerspective(v,k,J,ee,Me,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function oe(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ie=K.near,ve=K.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),M.near=R.near=E.near=ie,M.far=R.far=E.far=ve,(P!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),E.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;const le=K.parent,we=M.cameras;oe(M,le);for(let Ce=0;Ce<we.length;Ce++)oe(we[Ce],le);we.length===2?W(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),fe(K,M,le)};function fe(K,ie,ve){ve===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let Se=null;function Be(K,ie){if(h=ie.getViewerPose(l||r),_=ie,h!==null){const ve=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let le=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Ce=0;Ce<ve.length;Ce++){const ke=ve[Ce];let ht=null;if(m!==null)ht=m.getViewport(ke);else{const ft=f.getViewSubImage(u,ke);ht=ft.viewport,Ce===0&&(e.setRenderTargetTextures(b,ft.colorTexture,u.ignoreDepthValues?void 0:ft.depthStencilTexture),e.setRenderTarget(b))}let Xe=y[Ce];Xe===void 0&&(Xe=new Wt,Xe.layers.enable(Ce),Xe.viewport=new st,y[Ce]=Xe),Xe.matrix.fromArray(ke.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ke.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ht.x,ht.y,ht.width,ht.height),Ce===0&&(M.matrix.copy(Xe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(Xe)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){const Ce=f.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(e,Ce,i.renderState)}}for(let ve=0;ve<T.length;ve++){const le=x[ve],we=T[ve];le!==null&&we!==void 0&&we.update(le,ie,l||r)}Se&&Se(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}const at=new xl;at.setAnimationLoop(Be),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}}const Hn=new on,Qp=new lt;function em(s,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,ul(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,b,T,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(p,d):d.isMeshToonMaterial?(a(p,d),f(p,d)):d.isMeshPhongMaterial?(a(p,d),h(p,d)):d.isMeshStandardMaterial?(a(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(a(p,d),_(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),g(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,b,T):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ut&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ut&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const b=e.get(d),T=b.envMap,x=b.envMapRotation;T&&(p.envMap.value=T,Hn.copy(x),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),p.envMapRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(Hn)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,b,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=T*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ut&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const b=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tm(s,e,t,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){const x=T.program;n.uniformBlockBinding(b,x)}function l(b,T){let x=i[b.id];x===void 0&&(_(b),x=h(b),i[b.id]=x,b.addEventListener("dispose",p));const C=T.program;n.updateUBOMapping(b,C);const w=e.render.frame;a[b.id]!==w&&(u(b),a[b.id]=w)}function h(b){const T=f();b.__bindingPointIndex=T;const x=s.createBuffer(),C=b.__size,w=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,x),x}function f(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const T=i[b.id],x=b.uniforms,C=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,E=x.length;w<E;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,M=R.length;y<M;y++){const P=R[y];if(m(P,w,y,C)===!0){const V=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let Z=0;Z<G.length;Z++){const $=G[Z],j=g($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,V+q,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(b,T,x,C){const w=b.value,E=T+"_"+x;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{const R=C[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function _(b){const T=b.uniforms;let x=0;const C=16;for(let E=0,R=T.length;E<R;E++){const y=Array.isArray(T[E])?T[E]:[T[E]];for(let M=0,P=y.length;M<P;M++){const V=y[M],G=Array.isArray(V.value)?V.value:[V.value];for(let q=0,Z=G.length;q<Z;q++){const $=G[q],j=g($),W=x%C,oe=W%j.boundary,fe=W+oe;x+=oe,fe!==0&&C-fe<j.storage&&(x+=C-fe),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=j.storage}}}const w=x%C;return w>0&&(x+=C-w),b.__size=x,b.__cache={},this}function g(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function p(b){const T=b.target;T.removeEventListener("dispose",p);const x=r.indexOf(T.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete a[T.id]}function d(){for(const b in i)s.deleteBuffer(i[b]);r=[],i={},a={}}return{bind:c,update:l,dispose:d}}class nm{constructor(e={}){const{canvas:t=Nc(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=Ln,this.toneMappingExposure=1;const x=this;let C=!1,w=0,E=0,R=null,y=-1,M=null;const P=new st,V=new st;let G=null;const q=new Oe(0);let Z=0,$=t.width,j=t.height,W=1,oe=null,fe=null;const Se=new st(0,0,$,j),Be=new st(0,0,$,j);let at=!1;const K=new vr;let ie=!1,ve=!1;this.transmissionResolutionScale=1;const le=new lt,we=new lt,Ce=new N,ke=new st,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function ft(){return R===null?W:1}let L=n;function kt(S,I){return t.getContext(S,I)}try{const S={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lr}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){const I="webgl2";if(L=kt(I,S),L===null)throw kt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let He,Ve,ye,ot,Me,A,v,k,J,ee,Y,xe,ce,pe,qe,ne,me,be,Ae,ge,We,Ie,rt,D;function ae(){He=new df(L),He.init(),Ie=new $p(L,He),Ve=new af(L,He,e,Ie),ye=new Xp(L,He),Ve.reverseDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),ot=new pf(L),Me=new Dp,A=new qp(L,He,ye,Me,Ve,Ie,ot),v=new of(x),k=new hf(x),J=new Mh(L),rt=new nf(L,J),ee=new uf(L,J,ot,rt),Y=new gf(L,ee,J,ot),Ae=new mf(L,Ve,A),ne=new rf(Me),xe=new Lp(x,v,k,He,Ve,rt,ne),ce=new em(x,Me),pe=new Up,qe=new zp(He),be=new tf(x,v,k,ye,Y,m,c),me=new Vp(x,Y,Ve),D=new tm(L,ot,Ve,ye),ge=new sf(L,He,ot),We=new ff(L,He,ot),ot.programs=xe.programs,x.capabilities=Ve,x.extensions=He,x.properties=Me,x.renderLists=pe,x.shadowMap=me,x.state=ye,x.info=ot}ae();const X=new Jp(x,L);this.xr=X,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=He.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=He.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize($,j,!1))},this.getSize=function(S){return S.set($,j)},this.setSize=function(S,I,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,j=I,t.width=Math.floor(S*W),t.height=Math.floor(I*W),z===!0&&(t.style.width=S+"px",t.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set($*W,j*W).floor()},this.setDrawingBufferSize=function(S,I,z){$=S,j=I,W=z,t.width=Math.floor(S*z),t.height=Math.floor(I*z),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,I,z,H){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,I,z,H),ye.viewport(P.copy(Se).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Be)},this.setScissor=function(S,I,z,H){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,I,z,H),ye.scissor(V.copy(Be).multiplyScalar(W).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(S){ye.setScissorTest(at=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(S=!0,I=!0,z=!0){let H=0;if(S){let U=!1;if(R!==null){const te=R.texture.format;U=te===pr||te===fr||te===ur}if(U){const te=R.texture.type,re=te===Sn||te===Kn||te===zi||te===Si||te===hr||te===dr,ue=be.getClearColor(),_e=be.getClearAlpha(),Re=ue.r,Pe=ue.g,Ee=ue.b;re?(_[0]=Re,_[1]=Pe,_[2]=Ee,_[3]=_e,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Re,g[1]=Pe,g[2]=Ee,g[3]=_e,L.clearBufferiv(L.COLOR,0,g))}else H|=L.COLOR_BUFFER_BIT}I&&(H|=L.DEPTH_BUFFER_BIT),z&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),be.dispose(),pe.dispose(),qe.dispose(),Me.dispose(),v.dispose(),k.dispose(),Y.dispose(),rt.dispose(),D.dispose(),xe.dispose(),X.dispose(),X.removeEventListener("sessionstart",wr),X.removeEventListener("sessionend",Ar),Nn.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=ot.autoReset,I=me.enabled,z=me.autoUpdate,H=me.needsUpdate,U=me.type;ae(),ot.autoReset=S,me.enabled=I,me.autoUpdate=z,me.needsUpdate=H,me.type=U}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Le(S){const I=S.target;I.removeEventListener("dispose",Le),dt(I)}function dt(S){Et(S),Me.remove(S)}function Et(S){const I=Me.get(S).programs;I!==void 0&&(I.forEach(function(z){xe.releaseProgram(z)}),S.isShaderMaterial&&xe.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,z,H,U,te){I===null&&(I=ht);const re=U.isMesh&&U.matrixWorld.determinant()<0,ue=Cl(S,I,z,H,U);ye.setMaterial(H,re);let _e=z.index,Re=1;if(H.wireframe===!0){if(_e=ee.getWireframeAttribute(z),_e===void 0)return;Re=2}const Pe=z.drawRange,Ee=z.attributes.position;let $e=Pe.start*Re,Je=(Pe.start+Pe.count)*Re;te!==null&&($e=Math.max($e,te.start*Re),Je=Math.min(Je,(te.start+te.count)*Re)),_e!==null?($e=Math.max($e,0),Je=Math.min(Je,_e.count)):Ee!=null&&($e=Math.max($e,0),Je=Math.min(Je,Ee.count));const mt=Je-$e;if(mt<0||mt===1/0)return;rt.setup(U,H,ue,z,_e);let ut,Ye=ge;if(_e!==null&&(ut=J.get(_e),Ye=We,Ye.setIndex(ut)),U.isMesh)H.wireframe===!0?(ye.setLineWidth(H.wireframeLinewidth*ft()),Ye.setMode(L.LINES)):Ye.setMode(L.TRIANGLES);else if(U.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),ye.setLineWidth(Te*ft()),U.isLineSegments?Ye.setMode(L.LINES):U.isLineLoop?Ye.setMode(L.LINE_LOOP):Ye.setMode(L.LINE_STRIP)}else U.isPoints?Ye.setMode(L.POINTS):U.isSprite&&Ye.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ye.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))Ye.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Te=U._multiDrawStarts,yt=U._multiDrawCounts,Qe=U._multiDrawCount,$t=_e?J.get(_e).bytesPerElement:1,Zn=Me.get(H).currentProgram.getUniforms();for(let Ft=0;Ft<Qe;Ft++)Zn.setValue(L,"_gl_DrawID",Ft),Ye.render(Te[Ft]/$t,yt[Ft])}else if(U.isInstancedMesh)Ye.renderInstances($e,mt,U.count);else if(z.isInstancedBufferGeometry){const Te=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,yt=Math.min(z.instanceCount,Te);Ye.renderInstances($e,mt,yt)}else Ye.render($e,mt)};function et(S,I,z){S.transparent===!0&&S.side===it&&S.forceSinglePass===!1?(S.side=Ut,S.needsUpdate=!0,$i(S,I,z),S.side=Dn,S.needsUpdate=!0,$i(S,I,z),S.side=it):$i(S,I,z)}this.compile=function(S,I,z=null){z===null&&(z=S),d=qe.get(z),d.init(I),T.push(d),z.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),S!==z&&S.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();const H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let re=0;re<te.length;re++){const ue=te[re];et(ue,z,U),H.add(ue)}else et(te,z,U),H.add(te)}),T.pop(),d=null,H},this.compileAsync=function(S,I,z=null){const H=this.compile(S,I,z);return new Promise(U=>{function te(){if(H.forEach(function(re){Me.get(re).currentProgram.isReady()&&H.delete(re)}),H.size===0){U(S);return}setTimeout(te,10)}He.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let qt=null;function ln(S){qt&&qt(S)}function wr(){Nn.stop()}function Ar(){Nn.start()}const Nn=new xl;Nn.setAnimationLoop(ln),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(S){qt=S,X.setAnimationLoop(S),S===null?Nn.stop():Nn.start()},X.addEventListener("sessionstart",wr),X.addEventListener("sessionend",Ar),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,I,R),d=qe.get(S,T.length),d.init(I),T.push(d),we.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(we),ve=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,ve),p=pe.get(S,b.length),p.init(),b.push(p),X.enabled===!0&&X.isPresenting===!0){const te=x.xr.getDepthSensingMesh();te!==null&&Ns(te,I,-1/0,x.sortObjects)}Ns(S,I,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(oe,fe),Xe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Xe&&be.addToRenderList(p,S),this.info.render.frame++,ie===!0&&ne.beginShadows();const z=d.state.shadowsArray;me.render(z,S,I),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,U=p.transmissive;if(d.setupLights(),I.isArrayCamera){const te=I.cameras;if(U.length>0)for(let re=0,ue=te.length;re<ue;re++){const _e=te[re];Cr(H,U,S,_e)}Xe&&be.render(S);for(let re=0,ue=te.length;re<ue;re++){const _e=te[re];Rr(p,S,_e,_e.viewport)}}else U.length>0&&Cr(H,U,S,I),Xe&&be.render(S),Rr(p,S,I);R!==null&&E===0&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,I),rt.resetDefaultState(),y=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],ie===!0&&ne.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Ns(S,I,z,H){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){H&&ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);const re=Y.update(S),ue=S.material;ue.visible&&p.push(S,re,ue,z,ke.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){const re=Y.update(S),ue=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ke.copy(S.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),ke.copy(re.boundingSphere.center)),ke.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(ue)){const _e=re.groups;for(let Re=0,Pe=_e.length;Re<Pe;Re++){const Ee=_e[Re],$e=ue[Ee.materialIndex];$e&&$e.visible&&p.push(S,re,$e,z,ke.z,Ee)}}else ue.visible&&p.push(S,re,ue,z,ke.z,null)}}const te=S.children;for(let re=0,ue=te.length;re<ue;re++)Ns(te[re],I,z,H)}function Rr(S,I,z,H){const U=S.opaque,te=S.transmissive,re=S.transparent;d.setupLightsView(z),ie===!0&&ne.setGlobalState(x.clippingPlanes,z),H&&ye.viewport(P.copy(H)),U.length>0&&qi(U,I,z),te.length>0&&qi(te,I,z),re.length>0&&qi(re,I,z),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Cr(S,I,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new jn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Gi:Sn,minFilter:Yn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const te=d.state.transmissionRenderTarget[H.id],re=H.viewport||P;te.setSize(re.z*x.transmissionResolutionScale,re.w*x.transmissionResolutionScale);const ue=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(q),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&be.render(z);const _e=x.toneMapping;x.toneMapping=Ln;const Re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),ie===!0&&ne.setGlobalState(x.clippingPlanes,H),qi(S,z,H),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),He.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ee=0,$e=I.length;Ee<$e;Ee++){const Je=I[Ee],mt=Je.object,ut=Je.geometry,Ye=Je.material,Te=Je.group;if(Ye.side===it&&mt.layers.test(H.layers)){const yt=Ye.side;Ye.side=Ut,Ye.needsUpdate=!0,Pr(mt,z,H,ut,Ye,Te),Ye.side=yt,Ye.needsUpdate=!0,Pe=!0}}Pe===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}x.setRenderTarget(ue),x.setClearColor(q,Z),Re!==void 0&&(H.viewport=Re),x.toneMapping=_e}function qi(S,I,z){const H=I.isScene===!0?I.overrideMaterial:null;for(let U=0,te=S.length;U<te;U++){const re=S[U],ue=re.object,_e=re.geometry,Re=H===null?re.material:H,Pe=re.group;ue.layers.test(z.layers)&&Pr(ue,I,z,_e,Re,Pe)}}function Pr(S,I,z,H,U,te){S.onBeforeRender(x,I,z,H,U,te),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,I,z,H,S,te),U.transparent===!0&&U.side===it&&U.forceSinglePass===!1?(U.side=Ut,U.needsUpdate=!0,x.renderBufferDirect(z,I,H,U,S,te),U.side=Dn,U.needsUpdate=!0,x.renderBufferDirect(z,I,H,U,S,te),U.side=it):x.renderBufferDirect(z,I,H,U,S,te),S.onAfterRender(x,I,z,H,U,te)}function $i(S,I,z){I.isScene!==!0&&(I=ht);const H=Me.get(S),U=d.state.lights,te=d.state.shadowsArray,re=U.state.version,ue=xe.getParameters(S,U.state,te,I,z),_e=xe.getProgramCacheKey(ue);let Re=H.programs;H.environment=S.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(S.isMeshStandardMaterial?k:v).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",Le),Re=new Map,H.programs=Re);let Pe=Re.get(_e);if(Pe!==void 0){if(H.currentProgram===Pe&&H.lightsStateVersion===re)return Dr(S,ue),Pe}else ue.uniforms=xe.getUniforms(S),S.onBeforeCompile(ue,x),Pe=xe.acquireProgram(ue,_e),Re.set(_e,Pe),H.uniforms=ue.uniforms;const Ee=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),Dr(S,ue),H.needsLights=Ll(S),H.lightsStateVersion=re,H.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Pe,H.uniformsList=null,Pe}function Lr(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Ts.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Dr(S,I){const z=Me.get(S);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function Cl(S,I,z,H,U){I.isScene!==!0&&(I=ht),A.resetTextureUnits();const te=I.fog,re=H.isMeshStandardMaterial?I.environment:null,ue=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ei,_e=(H.isMeshStandardMaterial?k:v).get(H.envMap||re),Re=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Pe=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!z.morphAttributes.position,$e=!!z.morphAttributes.normal,Je=!!z.morphAttributes.color;let mt=Ln;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(mt=x.toneMapping);const ut=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ye=ut!==void 0?ut.length:0,Te=Me.get(H),yt=d.state.lights;if(ie===!0&&(ve===!0||S!==M)){const wt=S===M&&H.id===y;ne.setState(H,S,wt)}let Qe=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==yt.state.version||Te.outputColorSpace!==ue||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==_e||H.fog===!0&&Te.fog!==te||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Re||Te.vertexTangents!==Pe||Te.morphTargets!==Ee||Te.morphNormals!==$e||Te.morphColors!==Je||Te.toneMapping!==mt||Te.morphTargetsCount!==Ye)&&(Qe=!0):(Qe=!0,Te.__version=H.version);let $t=Te.currentProgram;Qe===!0&&($t=$i(H,I,U));let Zn=!1,Ft=!1,Ci=!1;const ct=$t.getUniforms(),zt=Te.uniforms;if(ye.useProgram($t.program)&&(Zn=!0,Ft=!0,Ci=!0),H.id!==y&&(y=H.id,Ft=!0),Zn||M!==S){ye.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),Oc(le),Bc(le),ct.setValue(L,"projectionMatrix",le)):ct.setValue(L,"projectionMatrix",S.projectionMatrix),ct.setValue(L,"viewMatrix",S.matrixWorldInverse);const Lt=ct.map.cameraPosition;Lt!==void 0&&Lt.setValue(L,Ce.setFromMatrixPosition(S.matrixWorld)),Ve.logarithmicDepthBuffer&&ct.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ft=!0,Ci=!0)}if(U.isSkinnedMesh){ct.setOptional(L,U,"bindMatrix"),ct.setOptional(L,U,"bindMatrixInverse");const wt=U.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ct.setValue(L,"boneTexture",wt.boneTexture,A))}U.isBatchedMesh&&(ct.setOptional(L,U,"batchingTexture"),ct.setValue(L,"batchingTexture",U._matricesTexture,A),ct.setOptional(L,U,"batchingIdTexture"),ct.setValue(L,"batchingIdTexture",U._indirectTexture,A),ct.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&ct.setValue(L,"batchingColorTexture",U._colorsTexture,A));const Gt=z.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&Ae.update(U,z,$t),(Ft||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,ct.setValue(L,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(zt.envMap.value=_e,zt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(zt.envMapIntensity.value=I.environmentIntensity),Ft&&(ct.setValue(L,"toneMappingExposure",x.toneMappingExposure),Te.needsLights&&Pl(zt,Ci),te&&H.fog===!0&&ce.refreshFogUniforms(zt,te),ce.refreshMaterialUniforms(zt,H,W,j,d.state.transmissionRenderTarget[S.id]),Ts.upload(L,Lr(Te),zt,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ts.upload(L,Lr(Te),zt,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(L,"center",U.center),ct.setValue(L,"modelViewMatrix",U.modelViewMatrix),ct.setValue(L,"normalMatrix",U.normalMatrix),ct.setValue(L,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const wt=H.uniformsGroups;for(let Lt=0,Fs=wt.length;Lt<Fs;Lt++){const Fn=wt[Lt];D.update(Fn,$t),D.bind(Fn,$t)}}return $t}function Pl(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Ll(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,I,z){Me.get(S.texture).__webglTexture=I,Me.get(S.depthTexture).__webglTexture=z;const H=Me.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const z=Me.get(S);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0};const Dl=L.createFramebuffer();this.setRenderTarget=function(S,I=0,z=0){R=S,w=I,E=z;let H=!0,U=null,te=!1,re=!1;if(S){const _e=Me.get(S);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(_e.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(_e.__hasExternalTextures)A.rebindTextures(S,Me.get(S.texture).__webglTexture,Me.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ee=S.depthTexture;if(_e.__boundDepthTexture!==Ee){if(Ee!==null&&Me.has(Ee)&&(S.width!==Ee.image.width||S.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(re=!0);const Pe=Me.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[I])?U=Pe[I][z]:U=Pe[I],te=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?U=Me.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?U=Pe[z]:U=Pe,P.copy(S.viewport),V.copy(S.scissor),G=S.scissorTest}else P.copy(Se).multiplyScalar(W).floor(),V.copy(Be).multiplyScalar(W).floor(),G=at;if(z!==0&&(U=Dl),ye.bindFramebuffer(L.FRAMEBUFFER,U)&&H&&ye.drawBuffers(S,U),ye.viewport(P),ye.scissor(V),ye.setScissorTest(G),te){const _e=Me.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,z)}else if(re){const _e=Me.get(S.texture),Re=I;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.__webglTexture,z,Re)}else if(S!==null&&z!==0){const _e=Me.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,z)}y=-1},this.readRenderTargetPixels=function(S,I,z,H,U,te,re){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&re!==void 0&&(ue=ue[re]),ue){ye.bindFramebuffer(L.FRAMEBUFFER,ue);try{const _e=S.texture,Re=_e.format,Pe=_e.type;if(!Ve.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-H&&z>=0&&z<=S.height-U&&L.readPixels(I,z,H,U,Ie.convert(Re),Ie.convert(Pe),te)}finally{const _e=R!==null?Me.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(S,I,z,H,U,te,re){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&re!==void 0&&(ue=ue[re]),ue){const _e=S.texture,Re=_e.format,Pe=_e.type;if(!Ve.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-H&&z>=0&&z<=S.height-U){ye.bindFramebuffer(L.FRAMEBUFFER,ue);const Ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ee),L.bufferData(L.PIXEL_PACK_BUFFER,te.byteLength,L.STREAM_READ),L.readPixels(I,z,H,U,Ie.convert(Re),Ie.convert(Pe),0);const $e=R!==null?Me.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,$e);const Je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Fc(L,Je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,te),L.deleteBuffer(Ee),L.deleteSync(Je),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,z=0){S.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-z),U=Math.floor(S.image.width*H),te=Math.floor(S.image.height*H),re=I!==null?I.x:0,ue=I!==null?I.y:0;A.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,re,ue,U,te),ye.unbindTexture()};const Il=L.createFramebuffer(),Ul=L.createFramebuffer();this.copyTextureToTexture=function(S,I,z=null,H=null,U=0,te=null){S.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],I=arguments[2],te=arguments[3]||0,z=null),te===null&&(U!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let re,ue,_e,Re,Pe,Ee,$e,Je,mt;const ut=S.isCompressedTexture?S.mipmaps[te]:S.image;if(z!==null)re=z.max.x-z.min.x,ue=z.max.y-z.min.y,_e=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,Pe=z.min.y,Ee=z.isBox3?z.min.z:0;else{const Gt=Math.pow(2,-U);re=Math.floor(ut.width*Gt),ue=Math.floor(ut.height*Gt),S.isDataArrayTexture?_e=ut.depth:S.isData3DTexture?_e=Math.floor(ut.depth*Gt):_e=1,Re=0,Pe=0,Ee=0}H!==null?($e=H.x,Je=H.y,mt=H.z):($e=0,Je=0,mt=0);const Ye=Ie.convert(I.format),Te=Ie.convert(I.type);let yt;I.isData3DTexture?(A.setTexture3D(I,0),yt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(A.setTexture2DArray(I,0),yt=L.TEXTURE_2D_ARRAY):(A.setTexture2D(I,0),yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);const Qe=L.getParameter(L.UNPACK_ROW_LENGTH),$t=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ft=L.getParameter(L.UNPACK_SKIP_ROWS),Ci=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ee);const ct=S.isDataArrayTexture||S.isData3DTexture,zt=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const Gt=Me.get(S),wt=Me.get(I),Lt=Me.get(Gt.__renderTarget),Fs=Me.get(wt.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Lt.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let Fn=0;Fn<_e;Fn++)ct&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(S).__webglTexture,U,Ee+Fn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(I).__webglTexture,te,mt+Fn)),L.blitFramebuffer(Re,Pe,re,ue,$e,Je,re,ue,L.DEPTH_BUFFER_BIT,L.NEAREST);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||S.isRenderTargetTexture||Me.has(S)){const Gt=Me.get(S),wt=Me.get(I);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Il),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ul);for(let Lt=0;Lt<_e;Lt++)ct?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.__webglTexture,U,Ee+Lt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gt.__webglTexture,U),zt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.__webglTexture,te,mt+Lt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wt.__webglTexture,te),U!==0?L.blitFramebuffer(Re,Pe,re,ue,$e,Je,re,ue,L.COLOR_BUFFER_BIT,L.NEAREST):zt?L.copyTexSubImage3D(yt,te,$e,Je,mt+Lt,Re,Pe,re,ue):L.copyTexSubImage2D(yt,te,$e,Je,Re,Pe,re,ue);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zt?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(yt,te,$e,Je,mt,re,ue,_e,Ye,Te,ut.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,te,$e,Je,mt,re,ue,_e,Ye,ut.data):L.texSubImage3D(yt,te,$e,Je,mt,re,ue,_e,Ye,Te,ut):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,te,$e,Je,re,ue,Ye,Te,ut.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,te,$e,Je,ut.width,ut.height,Ye,ut.data):L.texSubImage2D(L.TEXTURE_2D,te,$e,Je,re,ue,Ye,Te,ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ci),te===0&&I.generateMipmaps&&L.generateMipmap(yt),ye.unbindTexture()},this.copyTextureToTexture3D=function(S,I,z=null,H=null,U=0){return S.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,S=arguments[2],I=arguments[3],U=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,z,H,U)},this.initRenderTarget=function(S){Me.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,ye.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const O={stoneLight:4933711,stoneDark:2960176,woodDark:3877922,woodMuted:5390128,ironDark:3948101,steel:7370114,steelBright:10133677,cloakBlack:1972772,cloakTrim:4857124,bone:14274488,boneDark:10918788,necroGlow:6481544,rustIron:6112828,clayBase:7229237,clayDark:4862753,clayGlow:14261059,stoneGolem:6053992,stoneGolemMoss:3953212,stoneGlow:7592168,bloodBase:6887452,bloodDark:4001040,bloodGlow:15087942,militiaTunic:6049601,militiaPants:3682860,skinMuted:12754560,knightSteel:6712698,knightTrim:12096066,knightPlume:9380904,clericRobe:13090473,clericTrim:13212732,clericGlow:16768890,mageRobe:3482957,mageTrim:8207218,mageGlow:13196543,championArmor:8159887,championCape:8002080,kingGold:14264382,kingCape:9181216,dragonFireScale:6167320,dragonFireBelly:2823960,dragonFireGlow:16740132,dragonIceScale:3889264,dragonIceBelly:2175554,dragonIceGlow:8186111,dragonVoltScale:2959693,dragonVoltBelly:1972787,dragonVoltGlow:10285311,roofSlate:2894132,roofRed:4924452,plasterMuted:5853512,windowWarm:14259778},Tl=new Qt(1,1,1);function bl(s,e=0,t=0){return new ar({color:s,roughness:.86,metalness:.14,flatShading:!0,emissive:e,emissiveIntensity:t})}function B(s,e,t,n,i,a,r,o,c,l=0,h=0){const f=new Fe(Tl,bl(o,l,h));return f.scale.set(e,t,n),f.position.set(i,a,r),f.castShadow=!0,f.receiveShadow=!0,s.add(f),c&&l===0&&(c.meshes.push(f),c.colors.push(o)),f}function im(s,e,t,n){const i=new Un(t,.13),a=new tt({color:920333,side:it,depthTest:!1}),r=new Fe(i,a);r.position.set(0,e,0),r.renderOrder=20,r.visible=!1;const o=new Un(t-.04,.08),c=new tt({color:n?5424242:13186363,side:it,depthTest:!1}),l=new Fe(o,c);return l.position.set(0,0,.005),l.renderOrder=21,r.add(l),s.add(r),{hpBarBg:r,hpBarFill:l}}function sm(s,e=1){const t=new Ze,n=new Ze,i=new Ze,a=new Ze,r=new Ze;let o,c;t.add(n),n.add(a),n.add(r),n.add(i);const l={meshes:[],colors:[]},h=new Fe(new Ct(.01,.44,12),new tt({color:328710,transparent:!0,opacity:.45,depthWrite:!1}));switch(h.rotation.x=-Math.PI/2,h.position.y=.02,t.add(h),s){case"necromancer":{const _=new Fe(new Ct(.5,.64,18),new tt({color:O.necroGlow,transparent:!0,opacity:.45,side:it,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.03,t.add(_),B(a,.18,.34,.2,-.14,.17,0,O.cloakBlack,l),B(r,.18,.34,.2,.14,.17,0,O.cloakBlack,l),B(n,.52,.64,.36,0,.64,0,O.cloakBlack,l),B(n,.56,.18,.4,0,.86,0,O.cloakTrim,l),B(n,.14,.52,.38,0,.6,.02,O.boneDark,l),B(n,.22,.18,.26,-.34,.92,0,O.bone,l),B(n,.22,.18,.26,.34,.92,0,O.bone,l),B(n,.4,.38,.4,0,1.18,-.02,O.cloakBlack,l),B(n,.28,.26,.24,0,1.15,.1,O.boneDark,l),B(n,.06,.05,.06,-.07,1.17,.22,O.necroGlow,void 0,O.necroGlow,2.2),B(n,.06,.05,.06,.07,1.17,.22,O.necroGlow,void 0,O.necroGlow,2.2),i.position.set(.36,.78,.14),B(i,.09,1.38,.09,0,.12,.12,O.boneDark,l),B(i,.24,.1,.16,0,.76,.12,O.bone,l),B(i,.16,.22,.16,0,.94,.12,O.necroGlow,void 0,O.necroGlow,2);break}case"skeleton":{B(a,.11,.36,.11,-.11,.18,0,O.boneDark,l),B(r,.11,.36,.11,.11,.18,0,O.boneDark,l),B(n,.36,.46,.22,0,.6,0,O.bone,l),B(n,.4,.08,.25,0,.72,0,O.boneDark,l),B(n,.36,.08,.25,0,.56,0,O.boneDark,l),B(n,.3,.28,.28,0,1,0,O.bone,l),B(n,.06,.05,.04,-.06,1,.14,O.necroGlow,void 0,O.necroGlow,1.4),B(n,.06,.05,.04,.06,1,.14,O.necroGlow,void 0,O.necroGlow,1.4),B(n,.08,.32,.28,-.26,.62,.1,O.rustIron,l),i.position.set(.24,.68,.08),B(i,.07,.54,.1,0,.22,.18,O.steel,l),B(i,.18,.06,.08,0,-.02,.18,O.rustIron,l);break}case"golem_clay":case"golem_stone":case"golem_blood":{const _=s==="golem_clay"?O.clayBase:s==="golem_stone"?O.stoneGolem:O.bloodBase,g=s==="golem_clay"?O.clayDark:s==="golem_stone"?O.stoneGolemMoss:O.bloodDark,p=s==="golem_clay"?O.clayGlow:s==="golem_stone"?O.stoneGlow:O.bloodGlow;B(a,.28,.42,.3,-.22,.21,0,g,l),B(r,.28,.42,.3,.22,.21,0,g,l),B(n,.78,.72,.54,0,.78,0,_,l),B(n,.34,.36,.42,-.5,.96,0,g,l),B(n,.34,.36,.42,.5,.96,0,g,l),B(n,.24,.24,.12,0,.82,.26,p,void 0,p,2.2),B(n,.38,.34,.36,0,1.28,.04,_,l),B(n,.2,.06,.06,0,1.3,.22,p,void 0,p,2),B(n,.26,.6,.28,-.52,.54,.14,_,l),i.position.set(.52,.76,.14),B(i,.28,.66,.32,0,-.22,.12,_,l),B(i,.32,.22,.34,0,-.46,.16,g,l);break}case"militia":{B(a,.13,.34,.14,-.11,.17,0,O.militiaPants,l),B(r,.13,.34,.14,.11,.17,0,O.militiaPants,l),B(n,.42,.5,.28,0,.6,0,O.militiaTunic,l),B(n,.28,.28,.28,0,1,0,O.skinMuted,l),B(n,.32,.12,.32,0,1.16,0,O.woodDark,l),i.position.set(.28,.68,.1),B(i,.06,1.05,.06,0,.22,.16,O.woodMuted,l),B(i,.22,.18,.06,0,.74,.16,O.steel,l);break}case"knight":{B(a,.17,.36,.18,-.13,.18,0,O.ironDark,l),B(r,.17,.36,.18,.13,.18,0,O.ironDark,l),B(n,.5,.56,.36,0,.64,0,O.knightSteel,l),B(n,.18,.18,.38,0,.66,.02,O.knightTrim,l),B(n,.2,.2,.26,-.32,.84,0,O.steelBright,l),B(n,.2,.2,.26,.32,.84,0,O.steelBright,l),B(n,.32,.32,.32,0,1.08,0,O.knightSteel,l),B(n,.24,.05,.06,0,1.08,.16,1052692,l),B(n,.08,.2,.24,0,1.28,-.04,O.knightPlume,l),B(n,.1,.52,.38,-.34,.64,.14,O.knightSteel,l),B(n,.12,.34,.14,-.35,.64,.14,O.knightTrim,l),i.position.set(.32,.72,.1),B(i,.08,.76,.12,0,.3,.18,O.steelBright,l),B(i,.24,.07,.1,0,-.02,.18,O.knightTrim,l);break}case"cleric":{B(a,.14,.3,.16,-.1,.15,0,O.woodDark,l),B(r,.14,.3,.16,.1,.15,0,O.woodDark,l),B(n,.46,.64,.34,0,.58,0,O.clericRobe,l),B(n,.16,.62,.37,0,.58,.01,O.clericTrim,l),B(n,.32,.32,.32,0,1.06,0,O.clericRobe,l),B(n,.22,.22,.16,0,1.04,.12,O.skinMuted,l),B(n,.28,.06,.06,0,1.36,0,O.clericGlow,void 0,O.clericGlow,2),i.position.set(.3,.72,.1),B(i,.07,1.24,.07,0,.14,.12,O.clericTrim,l),B(i,.2,.2,.2,0,.82,.12,O.clericGlow,void 0,O.clericGlow,2.2);break}case"mage":{B(a,.14,.3,.16,-.1,.15,0,O.cloakBlack,l),B(r,.14,.3,.16,.1,.15,0,O.cloakBlack,l),B(n,.46,.64,.34,0,.58,0,O.mageRobe,l),B(n,.48,.14,.36,0,.82,0,O.mageTrim,l),B(n,.28,.26,.26,0,1.02,0,O.skinMuted,l),B(n,.48,.07,.48,0,1.16,0,O.mageRobe,l),B(n,.28,.2,.28,0,1.28,-.02,O.mageRobe,l),B(n,.14,.18,.14,0,1.44,-.05,O.mageTrim,l),i.position.set(.3,.72,.1),B(i,.07,1.26,.07,0,.16,.12,O.woodDark,l),B(i,.2,.22,.2,0,.86,.12,O.mageGlow,void 0,O.mageGlow,2.3);break}case"dragon_fire":case"dragon_ice":case"dragon_lightning":{const _=s==="dragon_fire"?O.dragonFireScale:s==="dragon_ice"?O.dragonIceScale:O.dragonVoltScale,g=s==="dragon_fire"?O.dragonFireBelly:s==="dragon_ice"?O.dragonIceBelly:O.dragonVoltBelly,p=s==="dragon_fire"?O.dragonFireGlow:s==="dragon_ice"?O.dragonIceGlow:O.dragonVoltGlow,d=new Fe(new Ct(.65,.85,22),new tt({color:p,transparent:!0,opacity:.42,side:it,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.03,t.add(d),B(a,.24,.44,.28,-.34,.22,.1,g,l),B(r,.24,.44,.28,.34,.22,.1,g,l),B(n,.72,.56,1.05,0,.68,-.05,_,l),B(n,.54,.18,.9,0,.42,-.02,g,l),B(n,.12,.22,.18,0,1.04,.15,p,void 0,p,2),B(n,.12,.24,.18,0,1.02,-.15,p,void 0,p,2),B(n,.1,.18,.18,0,.94,-.45,p,void 0,p,1.8),B(n,.32,.26,.62,0,.54,-.78,_,l),B(n,.2,.18,.55,0,.46,-1.24,g,l),B(n,.14,.18,.24,0,.5,-1.56,p,void 0,p,1.8),i.position.set(0,.94,.44),B(i,.34,.46,.34,0,.18,.08,_,l),B(i,.46,.36,.54,0,.46,.28,_,l),B(i,.34,.16,.42,0,.3,.42,g,l),B(i,.09,.08,.08,-.16,.52,.5,p,void 0,p,2.4),B(i,.09,.08,.08,.16,.52,.5,p,void 0,p,2.4),B(i,.09,.12,.38,-.2,.68,.04,O.bone,l),B(i,.09,.12,.38,.2,.68,.04,O.bone,l);const b=new Ze;b.position.set(-.36,.88,.05),B(b,.85,.1,.55,-.45,.14,-.05,_,l),B(b,.72,.08,.44,-1.08,.24,-.18,g,l),B(b,.95,.1,.1,-.46,.18,.22,p,void 0,p,1.4),n.add(b),o=b;const T=new Ze;T.position.set(.36,.88,.05),B(T,.85,.1,.55,.45,.14,-.05,_,l),B(T,.72,.08,.44,1.08,.24,-.18,g,l),B(T,.95,.1,.1,.46,.18,.22,p,void 0,p,1.4),n.add(T),c=T;break}case"champion":case"king":case"king_fire":case"king_ice":case"king_lightning":case"omniking":{const _=s==="omniking",g=s!=="champion",p=s==="king_fire"?8135965:s==="king_ice"?5207700:s==="king_lightning"?4734840:_?1906980:g?O.kingGold:O.championArmor,d=s==="king_fire"?16743209:s==="king_ice"?8186111:s==="king_lightning"?13011711:_?15909198:g?O.kingCape:O.knightTrim,b=s==="king_fire"?9379092:s==="king_ice"?2507870:s==="king_lightning"?2760525:_?6033700:g?O.kingCape:O.championCape,T=s==="king_fire"?16739108:s==="king_ice"?8122111:s==="king_lightning"?12029183:_?16770180:O.kingGold;if(g){const x=new Fe(new Ct(.62,.82,24),new tt({color:T,transparent:!0,opacity:_?.65:.45,side:it,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.03,t.add(x)}B(a,.2,.4,.22,-.15,.2,0,O.ironDark,l),B(r,.2,.4,.22,.15,.2,0,O.ironDark,l),B(n,.6,.64,.42,0,.7,0,p,l),B(n,.24,.24,.34,-.4,.94,0,d,l),B(n,.24,.24,.34,.4,.94,0,d,l),B(n,.56,.86,.1,0,.62,-.26,b,l),B(n,.36,.36,.36,0,1.2,0,p,l),B(n,.42,.12,.42,0,1.42,0,T,void 0,T,1.3),g&&(B(n,.1,.18,.1,-.14,1.54,.14,T,void 0,T,1.6),B(n,.1,.24,.1,0,1.58,.14,T,void 0,T,1.8),B(n,.1,.18,.1,.14,1.54,.14,T,void 0,T,1.6)),_&&(B(n,.18,.24,.18,-.64,1.48,.05,16739108,void 0,16739108,2.5),B(n,.18,.24,.18,.64,1.48,.05,8122111,void 0,8122111,2.5),B(n,.2,.28,.2,0,1.92,-.05,13011711,void 0,13011711,2.6)),i.position.set(.42,.78,.12),B(i,.13,_?1.5:1.28,.16,0,.52,.22,g?T:O.steelBright,g?void 0:l,g?T:0,g?1.3:0),B(i,.4,.1,.14,0,-.04,.22,O.kingGold,l);break}}t.scale.setScalar(e);const f=s==="necromancer"||s==="skeleton"||s==="golem_clay"||s==="golem_stone"||s==="golem_blood";let u,m;if(s!=="necromancer"&&s!=="champion"&&s!=="king"&&s!=="king_fire"&&s!=="king_ice"&&s!=="king_lightning"&&s!=="omniking"&&s!=="dragon_fire"&&s!=="dragon_ice"&&s!=="dragon_lightning"){const _=im(t,1.65,.9,f);u=_.hpBarBg,m=_.hpBarFill}return{root:t,body:n,weaponPivot:i,leftLeg:a,rightLeg:r,leftWing:o,rightWing:c,hpBarBg:u,hpBarFill:m,hitFlashMeshes:l.meshes,originalColors:l.colors}}function am(){const s=new Ze;B(s,.56,.14,.34,0,.08,0,3878701),B(s,.24,.16,.24,.3,.09,.04,O.boneDark);const e=new Fe(new bi(.46,10),new tt({color:5050388,transparent:!0,opacity:.75,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.025,s.add(e);const t=new Fe(new Ct(.48,.62,20),new tt({color:O.necroGlow,transparent:!0,opacity:.85,side:it,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.04,s.add(t),{mesh:s,ringMesh:t}}function rm(s){const e=new Ze,t=3.2+s%3*.7,n=2.6+s%2*.8,i=2.8+(s+1)%2*.6,a=s%2===0?O.roofSlate:O.roofRed;return B(e,t+.25,.6,i+.25,0,.3,0,O.stoneDark),B(e,t,n,i,0,.6+n/2,0,O.plasterMuted),B(e,.18,n,i+.08,-t/2+.1,.6+n/2,0,O.woodDark),B(e,.18,n,i+.08,t/2-.1,.6+n/2,0,O.woodDark),B(e,t+.08,.18,i+.08,0,.6+n*.55,0,O.woodDark),B(e,t+.5,.45,i+.5,0,.6+n+.22,0,a),B(e,t*.78,.45,i+.45,0,.6+n+.66,0,a),B(e,t*.45,.45,i+.4,0,.6+n+1.1,0,a),B(e,.55,1.4,.55,t*.28,.6+n+1.2,-i*.2,O.stoneLight),B(e,.48,.58,.1,-t*.22,.6+n*.52,i/2+.04,O.windowWarm,void 0,O.windowWarm,1.1),B(e,.48,.58,.1,t*.22,.6+n*.52,i/2+.04,O.windowWarm,void 0,O.windowWarm,1.1),B(e,.68,1.25,.12,0,.95,i/2+.04,O.woodDark),e}function om(s){const e=new Ze,t=5.4+s%2*1.4;B(e,2.8,.8,2.8,0,.4,0,O.stoneDark),B(e,2.3,t,2.3,0,.8+t/2,0,O.stoneLight),B(e,2.8,.45,2.8,0,.8+t+.2,0,O.stoneDark);const n=.8+t+.68;for(const i of[-1.1,1.1])for(const a of[-1.1,1.1])B(e,.52,.58,.52,i,n,a,O.stoneLight);return B(e,.18,.85,.1,0,.8+t*.68,1.16,1052180),B(e,.72,1.55,.08,0,.8+t*.45,1.2,O.championCape),e}function lm(){const s=new Ze;return B(s,3.6,.4,3.8,0,.2,0,O.stoneDark),B(s,3,2.5,3.2,0,1.65,0,O.stoneLight),B(s,3.4,.35,3.6,0,3.05,0,O.stoneDark),B(s,2.3,.5,2.6,0,3.45,0,O.stoneLight),B(s,1.05,1.7,.2,0,1.25,1.56,791568),B(s,.45,.9,.08,0,1.1,1.66,O.necroGlow,void 0,O.necroGlow,.85),B(s,.36,2.4,.36,-1.15,1.6,1.62,O.stoneDark),B(s,.36,2.4,.36,1.15,1.6,1.62,O.stoneDark),s}function cm(){const s=new Ze;return B(s,.8,3,.8,-1.5,1.5,0,O.stoneLight),B(s,.8,3,.8,1.5,1.5,0,O.stoneLight),B(s,4,.65,.85,0,3.2,0,O.stoneDark),B(s,1.2,.45,.7,-1.1,3.75,0,O.stoneLight),s}function hm(s){const e=new Ze,t=[],n=44;for(let a=0;a<n;a++){const r=a/n*Math.PI*2,o=s+1.8+a%3*.95,c=Math.cos(r)*o,l=Math.sin(r)*o;if(a%5===0){const h=new Ze;h.position.set(c,0,l),B(h,1.15,.5,1.15,0,.25,0,O.stoneDark),B(h,.8,2.3,.8,0,1.55,0,O.stoneLight),B(h,1.05,.28,1.05,0,2.8,0,O.ironDark),B(h,.5,.44,.5,0,3.1,0,15232044,void 0,15232044,2.6);const f=new Sr(15236410,18,18,1.7);f.position.set(0,3.5,0),h.add(f),t.push(f),e.add(h)}else if(a%4===1){const h=new Ze;h.position.set(c,0,l),h.rotation.y=a*1.3,B(h,.6,2.7,.6,0,1.35,0,O.woodDark),B(h,1.7,.3,.3,.55,2.45,0,O.woodDark),B(h,.3,.3,1.5,-.35,2.8,.4,O.woodDark),B(h,1.2,.25,.25,-.55,2,-.1,O.woodDark),e.add(h)}else if(a%4===2){const h=new Ze;h.position.set(c,0,l),h.lookAt(0,0,0),B(h,3,1.15,.55,0,.58,0,O.stoneDark);for(let f=-1.1;f<=1.1;f+=.55)B(h,.08,1.05,.08,f,1.65,0,O.ironDark);B(h,2.6,.08,.1,0,1.9,0,O.ironDark),e.add(h)}else{const h=new Ze;h.position.set(c,0,l),h.rotation.y=r+Math.PI/2,B(h,.85,1.2,.26,0,.6,0,O.stoneLight),B(h,.56,.26,.26,0,1.32,0,O.stoneLight),B(h,.5,.72,.2,1.05,.36,.2,O.stoneDark),e.add(h)}}const i=28;for(let a=0;a<i;a++){const r=a/i*Math.PI*2+.11,o=s+7.5+a%3*3.4,c=Math.cos(r)*o,l=Math.sin(r)*o;let h;a%7===0?h=om(a):a%5===2?h=lm():a%4===3?h=cm():h=rm(a),h.position.set(c,0,l),h.lookAt(0,0,0),h.rotation.y+=(a%3-1)*.18,e.add(h)}for(let a=0;a<22;a++){const r=a/22*Math.PI*2+.2,o=s*(.45+a%4*.12),c=new Fe(Tl,bl(a%2===0?2499626:2170660));c.scale.set(1.8+a%2*.8,.06,1.4+(a+1)%2*.6),c.position.set(Math.cos(r)*o,.02,Math.sin(r)*o),c.rotation.y=a*.7%Math.PI,c.receiveShadow=!0,e.add(c)}return{group:e,braziers:t}}class dm{constructor(e){F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"arenaRadius",32);F(this,"camOffset",new N(26,31,26));F(this,"camTarget",new N(0,0,0));F(this,"frustumSize",25.5);F(this,"targetFrustumSize",25.5);F(this,"shakeIntensity",0);F(this,"spotlightGroup");F(this,"spotlightBeam");F(this,"spotlightRing");F(this,"spotlightLight");F(this,"reticleGroup");F(this,"reticleRing");F(this,"reticleAoeRing");F(this,"shieldGroup");F(this,"debugGroup");F(this,"debugEnabled",!1);F(this,"braziers");F(this,"elapsed",0);F(this,"handleResize",()=>{const e=window.innerWidth/window.innerHeight;this.camera.left=-this.frustumSize*e/2,this.camera.right=this.frustumSize*e/2,this.camera.top=this.frustumSize/2,this.camera.bottom=-this.frustumSize/2,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)});this.renderer=new nm({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wo,this.renderer.toneMapping=qo,this.renderer.toneMappingExposure=1.08,this.scene=new oh,this.scene.background=new Oe(789263),this.scene.fog=new _r(789263,.0082);const t=window.innerWidth/window.innerHeight;this.camera=new yr(-this.frustumSize*t/2,this.frustumSize*t/2,this.frustumSize/2,-this.frustumSize/2,.1,165),this.camera.position.copy(this.camOffset),this.camera.lookAt(this.camTarget);const n=new fh(7240857,1774872,.75);this.scene.add(n);const i=new fo(12767472,1.55);i.position.set(22,42,16),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.camera.near=2,i.shadow.camera.far=120;const a=46;i.shadow.camera.left=-a,i.shadow.camera.right=a,i.shadow.camera.top=a,i.shadow.camera.bottom=-a,i.shadow.bias=-8e-4,this.scene.add(i);const r=new fo(10112059,.65);r.position.set(-28,18,-24),this.scene.add(r);const o=this.createStoneTileTexture();o.wrapS=ki,o.wrapT=ki,o.repeat.set(42,42);const c=new Un(180,180),l=new ar({map:o,roughness:.95,metalness:.05}),h=new Fe(c,l);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,this.scene.add(h);const f=new Fe(new Ct(this.arenaRadius-.22,this.arenaRadius+.14,80),new tt({color:6043180,transparent:!0,opacity:.52,side:it}));f.rotation.x=-Math.PI/2,f.position.y=.03,this.scene.add(f);const u=new vh(this.arenaRadius*2,26,3353899,2236194);u.position.y=.015,(Array.isArray(u.material)?u.material:[u.material]).forEach(T=>{T.transparent=!0,T.opacity=.25}),this.scene.add(u);const _=hm(this.arenaRadius);this.scene.add(_.group),this.braziers=_.braziers,this.reticleGroup=new Ze,this.reticleRing=new Fe(new Ct(.45,.62,24),new tt({color:O.necroGlow,transparent:!0,opacity:.9,side:it,depthWrite:!1})),this.reticleRing.rotation.x=-Math.PI/2,this.reticleRing.position.y=.06,this.reticleGroup.add(this.reticleRing);const g=new Fe(new bi(.14,12),new tt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.07,this.reticleGroup.add(g),this.reticleAoeRing=new Fe(new Ct(.92,1,32),new tt({color:O.necroGlow,transparent:!0,opacity:.38,side:it,depthWrite:!1})),this.reticleAoeRing.rotation.x=-Math.PI/2,this.reticleAoeRing.position.y=.05,this.reticleAoeRing.visible=!1,this.reticleGroup.add(this.reticleAoeRing),this.scene.add(this.reticleGroup),this.shieldGroup=new Ze,this.shieldGroup.visible=!1;const p=new Qt(.16,.56,.12),d=new ar({color:O.bone,emissive:3894872,emissiveIntensity:.9,flatShading:!0});for(let T=0;T<6;T++){const x=T/6*Math.PI*2,C=new Fe(p,d);C.position.set(Math.cos(x)*1.15,.95,Math.sin(x)*1.15),C.rotation.y=-x,C.rotation.z=.25,this.shieldGroup.add(C)}const b=new Fe(new Ct(.95,1.15,24),new tt({color:8120516,transparent:!0,opacity:.45,side:it,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.y=.08,this.shieldGroup.add(b),this.scene.add(this.shieldGroup),this.debugGroup=new Ze,this.scene.add(this.debugGroup),this.spotlightGroup=new Ze,this.spotlightGroup.visible=!1,this.spotlightBeam=new Fe(new Xi(1.4,2.2,16,16,1,!0),new tt({color:16765286,transparent:!0,opacity:.22,side:it,depthWrite:!1})),this.spotlightBeam.position.y=8,this.spotlightGroup.add(this.spotlightBeam),this.spotlightRing=new Fe(new Ct(1.75,2.35,32),new tt({color:16765286,transparent:!0,opacity:.85,side:it,depthWrite:!1})),this.spotlightRing.rotation.x=-Math.PI/2,this.spotlightRing.position.y=.08,this.spotlightGroup.add(this.spotlightRing),this.spotlightLight=new Sr(16765286,36,22,1.5),this.spotlightLight.position.set(0,4.5,0),this.spotlightGroup.add(this.spotlightLight),this.scene.add(this.spotlightGroup),window.addEventListener("resize",this.handleResize)}createStoneTileTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.fillStyle="#18161a",n.fillRect(0,0,128,128);const i=[[2,2,60,60,"#201e23"],[66,2,60,60,"#1d1b20"],[2,66,60,60,"#1c1a1f"],[66,66,60,60,"#222025"]];for(const[r,o,c,l,h]of i)n.fillStyle=h,n.fillRect(r,o,c,l),n.strokeStyle="#110f13",n.lineWidth=2,n.strokeRect(r,o,c,l),n.fillStyle="rgba(255,245,220,0.035)",n.fillRect(r+6,o+8,12,6),n.fillStyle="rgba(0,0,0,0.14)",n.fillRect(r+34,o+38,14,10);const a=new hh(t);return a.magFilter=Xt,a.minFilter=Ec,a}addShake(e){this.shakeIntensity=Math.min(.85,Math.max(this.shakeIntensity,e))}setReticle(e,t,n,i){this.reticleGroup.position.set(e,0,t),this.reticleRing.material.color.setHex(n),i&&i>0?(this.reticleAoeRing.visible=!0,this.reticleAoeRing.scale.set(i,i,1),this.reticleAoeRing.material.color.setHex(n)):this.reticleAoeRing.visible=!1}setTargetZoom(e){this.targetFrustumSize=e}setSpotlight(e,t=0,n=0,i=16765286){this.spotlightGroup.visible=e,e&&(this.spotlightGroup.position.set(t,0,n),this.spotlightBeam.material.color.setHex(i),this.spotlightRing.material.color.setHex(i),this.spotlightLight.color.setHex(i))}updateCamera(e,t,n,i=0){this.elapsed+=n;const a=1-Math.exp(-7.5*n);if(this.camTarget.x+=(e-this.camTarget.x)*a,this.camTarget.y+=(i-this.camTarget.y)*a,this.camTarget.z+=(t-this.camTarget.z)*a,Math.abs(this.frustumSize-this.targetFrustumSize)>.02){this.frustumSize+=(this.targetFrustumSize-this.frustumSize)*(1-Math.exp(-6*n));const c=window.innerWidth/window.innerHeight;this.camera.left=-this.frustumSize*c/2,this.camera.right=this.frustumSize*c/2,this.camera.top=this.frustumSize/2,this.camera.bottom=-this.frustumSize/2,this.camera.updateProjectionMatrix()}this.spotlightGroup.visible&&(this.spotlightRing.rotation.z=this.elapsed*2.2,this.spotlightBeam.rotation.y=this.elapsed*1.1);let r=0,o=0;this.shakeIntensity>.005?(r=(Math.random()-.5)*this.shakeIntensity,o=(Math.random()-.5)*this.shakeIntensity,this.shakeIntensity*=Math.exp(-10*n)):this.shakeIntensity=0,this.camera.position.set(this.camTarget.x+this.camOffset.x+r,this.camTarget.y+this.camOffset.y+o,this.camTarget.z+this.camOffset.z),this.camera.lookAt(this.camTarget.x,this.camTarget.y,this.camTarget.z);for(let c=0;c<this.braziers.length;c++)this.braziers[c].intensity=15+Math.sin(this.elapsed*7.3+c*2.1)*2.8;this.reticleRing.rotation.z=this.elapsed*1.4}worldToScreen(e,t,n){const i=new N(e,t,n);return i.project(this.camera),{sx:(i.x*.5+.5)*window.innerWidth,sy:(-i.y*.5+.5)*window.innerHeight}}screenToGround(e,t){const n=e/window.innerWidth*2-1,i=-(t/window.innerHeight)*2+1,a=new _h;a.setFromCamera(new Ge(n,i),this.camera);const r=new Rn(new N(0,1,0),0),o=new N;return a.ray.intersectPlane(r,o),{x:o.x,z:o.z}}render(){this.renderer.render(this.scene,this.camera)}}class um{constructor(e=2.5){F(this,"cellSize");F(this,"invCellSize");F(this,"cells",new Map);F(this,"pool",[]);this.cellSize=e,this.invCellSize=1/e}hashKey(e,t){return e+32768<<16^t+32768}clear(){for(const e of this.cells.values())e.length=0,this.pool.push(e);this.cells.clear()}insert(e){const t=Math.floor(e.x*this.invCellSize),n=Math.floor(e.z*this.invCellSize),i=this.hashKey(t,n);let a=this.cells.get(i);a||(a=this.pool.pop()??[],this.cells.set(i,a)),a.push(e)}queryRadius(e,t,n,i=[]){i.length=0;const a=Math.floor((e-n)*this.invCellSize),r=Math.floor((e+n)*this.invCellSize),o=Math.floor((t-n)*this.invCellSize),c=Math.floor((t+n)*this.invCellSize),l=n*n;for(let h=a;h<=r;h++)for(let f=o;f<=c;f++){const u=this.cells.get(this.hashKey(h,f));if(u)for(let m=0;m<u.length;m++){const _=u[m];if(_.dead)continue;const g=_.x-e,p=_.z-t;g*g+p*p<=l&&i.push(_)}}return i}getOccupiedCells(){const e=[];for(const[t,n]of this.cells.entries()){if(n.length===0)continue;const i=n[0],a=Math.floor(i.x*this.invCellSize),r=Math.floor(i.z*this.invCellSize);e.push({cx:a,cz:r,count:n.length})}return e}}const fm=new Qt(.16,.16,.16),pm=new Qt(.28,.24,.56);class mm{constructor(e,t,n,i){F(this,"units",[]);F(this,"unitMap",new Map);F(this,"corpses",[]);F(this,"projectiles",[]);F(this,"lingeringZones",[]);F(this,"telegraphs",[]);F(this,"particles",[]);F(this,"transients",[]);F(this,"floatingTexts",[]);F(this,"grid",new um(2.5));F(this,"neighborScratch",[]);F(this,"targetScratch",[]);F(this,"nextId",1);F(this,"player",null);F(this,"activeBoss",null);F(this,"running",!1);F(this,"paused",!0);F(this,"campaignState");F(this,"activeNode",null);F(this,"mana",100);F(this,"maxMana",100);F(this,"activeSpell","magic_missile");F(this,"spellCooldowns",{magic_missile:0,firestorm:0,frost_nova:0,chain_lightning:0});F(this,"shieldActiveTimer",0);F(this,"shieldHp",0);F(this,"shieldCooldown",0);F(this,"teleportCooldown",0);F(this,"teleportInvulnTimer",0);F(this,"explosionCooldown",0);F(this,"recallTimer",0);F(this,"stance","aggressive");F(this,"cutsceneMode","none");F(this,"cutsceneTimer",0);F(this,"cutsceneDuration",3.5);F(this,"cutsceneBanner",{mode:"none",speaker:"",role:"",quote:"",accentColor:"#f6d48a"});F(this,"ascensionFlameTimer",0);F(this,"pendingVictoryNode",null);F(this,"battleElapsed",0);F(this,"waveIndex",0);F(this,"totalWaves",3);F(this,"waveTimer",0);F(this,"bossSpawned",!1);F(this,"bossReinforceTimer",10);F(this,"skirmishWaveTimer",0);F(this,"skirmishWaveNum",1);F(this,"battleEnded",!1);F(this,"lowManaToastTimer",0);F(this,"regenTickDisplayTimer",0);F(this,"siphonHealAccum",0);F(this,"siphonToastTimer",0);F(this,"debugLines",null);F(this,"debugCellsGroup",new Ze);F(this,"titleFireActive",!1);F(this,"titleFireGroup",new Ze);F(this,"titleFireLight",null);F(this,"titleEmberTimer",0);F(this,"omniCycleIdx",0);F(this,"lastGamepadConnected",!1);this.arena=e,this.input=t,this.floatingLayer=n,this.callbacks=i,this.arena.debugGroup.add(this.debugCellsGroup),this.arena.scene.add(this.titleFireGroup)}setActiveSpell(e){this.campaignState&&this.campaignState.unlockedSpells.includes(e)&&(this.activeSpell=e)}toggleDebug(){return this.arena.debugEnabled=!this.arena.debugEnabled,this.arena.debugGroup.visible=this.arena.debugEnabled,this.arena.debugEnabled}skipCutscene(){this.cutsceneMode==="none"||this.cutsceneDuration-this.cutsceneTimer<.5||this.finishCutscene()}finishCutscene(){const e=this.cutsceneMode;if(this.cutsceneMode="none",this.cutsceneTimer=0,this.cutsceneBanner={mode:"none",speaker:"",role:"",quote:"",accentColor:"#f6d48a"},this.arena.setSpotlight(!1),this.arena.setTargetZoom(25.5),this.input.resetAll(),this.player&&(this.player.rig.root.position.y=0),e==="ascension"){const t=this.pendingVictoryNode;this.pendingVictoryNode=null,this.battleEnded=!0,this.paused=!0,Ne.setMusicMood("title"),Ne.playVictory(),this.callbacks.onNodeVictory(t)}}startBackgroundShowcase(){this.clearArena(),this.running=!0,this.paused=!0,this.titleFireActive=!0,this.titleEmberTimer=0,this.player=this.spawnUnit("necromancer","player",0,0);for(let t=0;t<8;t++){const n=t/8*Math.PI*2;this.spawnUnit("skeleton","player",Math.cos(n)*3.8,Math.sin(n)*3.8)}for(let t=0;t<10;t++){const n=t/10*Math.PI*2+.3,i=t%4===0?"mage":t%3===0?"knight":"militia";this.spawnUnit(i,"enemy",Math.cos(n)*11.5,Math.sin(n)*11.5)}const e=[16731412,16743204,16758832];for(let t=0;t<12;t++){const n=t/12*Math.PI*2,i=t%2===0?7.2:14.5,a=Math.cos(n)*i,r=Math.sin(n)*i,o=new Ze;o.position.set(a,0,r),o.userData.phase=t*1.1;const c=new Fe(new Qt(.95,2.2,.95),new tt({color:e[t%3],transparent:!0,opacity:.78}));c.position.y=1.1,o.add(c);const l=new Fe(new Qt(.5,1.45,.5),new tt({color:16769658,transparent:!0,opacity:.9}));l.position.y=.75,o.add(l),this.titleFireGroup.add(o)}this.titleFireLight=new Sr(16739108,48,38,1.4),this.titleFireLight.position.set(0,5.5,0),this.titleFireGroup.add(this.titleFireLight)}startBattle(e,t){this.input.resetAll(),this.clearArena(),this.campaignState=e,this.activeNode=t,this.running=!0,this.paused=!1,this.battleEnded=!1,this.battleElapsed=0,this.waveIndex=0,this.bossSpawned=!1,this.bossReinforceTimer=10,this.activeBoss=null,this.skirmishWaveNum=1,this.skirmishWaveTimer=14,this.stance="aggressive",this.recallTimer=0,this.lowManaToastTimer=0,this.regenTickDisplayTimer=0,this.siphonHealAccum=0,this.siphonToastTimer=0,this.maxMana=100+e.manaRegenBonus*4,this.mana=this.maxMana,this.activeSpell=e.unlockedSpells[0]??"magic_missile",this.spellCooldowns={magic_missile:0,firestorm:0,frost_nova:0,chain_lightning:0},this.shieldActiveTimer=0,this.shieldHp=0,this.shieldCooldown=0,this.teleportCooldown=0,this.teleportInvulnTimer=0,this.explosionCooldown=0,this.cutsceneMode="none",this.cutsceneTimer=0,this.pendingVictoryNode=null,this.cutsceneBanner={mode:"none",speaker:"",role:"",quote:"",accentColor:"#f6d48a"},this.arena.setSpotlight(!1),this.arena.setTargetZoom(25.5),Ne.setMusicMood("battle"),this.player=this.spawnUnit("necromancer","player",0,0),this.player.maxHp=va.necromancer.maxHp+e.maxHpBonus,this.player.hp=this.player.maxHp,e.golems.forEach((i,a)=>{const r=a/Math.max(1,e.golems.length)*Math.PI*2+.5,o=i.variant==="clay"?"golem_clay":i.variant==="stone"?"golem_stone":"golem_blood",c=this.spawnUnit(o,"player",Math.cos(r)*2.8,Math.sin(r)*2.8);c.maxHp=i.maxHp,c.hp=Math.min(i.maxHp,Math.max(40,i.hp)),c.golemVariant=i.variant,c.golemInfusion=i.infusion});const n=Math.min(e.skeletonCap,e.startingSkeletons);for(let i=0;i<n;i++){const a=i/Math.max(1,n)*Math.PI*2,r=2+i%3*.9;this.spawnUnit("skeleton","player",Math.cos(a)*r,Math.sin(a)*r)}e.mode==="skirmish"?(this.totalWaves=999,this.spawnDefenderRing(18,4,3,5,13.5),this.callbacks.onBanner("MILESTONE 1 SKIRMISH — 20 SKELETONS VS 30 DEFENDERS")):t&&(this.totalWaves=t.type==="castle"?3:2+Math.min(2,Math.floor(t.tier/2)),this.waveTimer=.6,this.callbacks.onBanner(`INVADING ${t.name.toUpperCase()}`))}clearArena(){for(const e of this.units)this.arena.scene.remove(e.rig.root);this.units.length=0,this.unitMap.clear();for(const e of this.corpses)this.arena.scene.remove(e.mesh);this.corpses.length=0;for(const e of this.projectiles)this.arena.scene.remove(e.mesh);this.projectiles.length=0;for(const e of this.lingeringZones)this.arena.scene.remove(e.mesh);this.lingeringZones.length=0;for(const e of this.telegraphs)this.arena.scene.remove(e.mesh);this.telegraphs.length=0;for(const e of this.particles)this.arena.scene.remove(e.mesh);this.particles.length=0;for(const e of this.transients)this.arena.scene.remove(e.mesh);this.transients.length=0;for(const e of this.floatingTexts)e.el.remove();for(this.floatingTexts.length=0;this.titleFireGroup.children.length>0;)this.titleFireGroup.remove(this.titleFireGroup.children[0]);this.titleFireLight=null,this.titleFireActive=!1,this.arena.shieldGroup.visible=!1,this.arena.setSpotlight(!1),this.arena.setTargetZoom(25.5),this.cutsceneMode="none",this.grid.clear()}spawnUnit(e,t,n,i){var m,_;const a=va[e],r=sm(e,a.scale);r.root.position.set(n,0,i),this.arena.scene.add(r.root);const o=((m=this.campaignState)==null?void 0:m.difficulty)==="easy"?.1:.14,c=Math.max(1,((_=this.campaignState)==null?void 0:_.realmLevel)??1),l=t==="enemy"&&this.activeNode?1+this.activeNode.tier*o:1,h=t==="enemy"?1+(c-1)*.24:1,f=t==="enemy"?1+(c-1)*.16:1,u={id:this.nextId++,kind:e,faction:t,x:n,z:i,vx:0,vz:0,facing:0,hp:Math.round(a.maxHp*l*h),maxHp:Math.round(a.maxHp*l*h),radius:a.radius,speed:a.speed,damage:Math.round(a.damage*(1+(l-1)*.65)*f),attackRange:a.attackRange,attackCooldown:a.attackCooldown,attackTimer:Math.random()*.35,armor:a.armor,threatPriority:a.threatPriority,targetId:null,assignedAttackers:0,hitFlash:0,swingAnim:0,walkPhase:Math.random()*Math.PI*2,slowTimer:0,stunTimer:0,specialTimer:2.5+Math.random()*2,dead:!1,rig:r};return this.units.push(u),this.unitMap.set(u.id,u),u}spawnDefenderRing(e,t,n,i,a=18){const r=[];for(let l=0;l<e;l++)r.push("militia");for(let l=0;l<t;l++)r.push("knight");for(let l=0;l<n;l++)r.push("cleric");for(let l=0;l<i;l++)r.push("mage");const o=r.length,c=Math.random()*Math.PI*2;for(let l=0;l<o;l++){const h=r[l],f=c+l/o*Math.PI*2+(Math.random()-.5)*.18,u=h==="mage"||h==="cleric"?2.4:h==="knight"?-.6:.4,m=Math.min(this.arena.arenaRadius-1.5,a+u);this.spawnUnit(h,"enemy",Math.cos(f)*m,Math.sin(f)*m)}}spawnNextCampaignWave(){var c;if(!this.activeNode)return;this.waveIndex++;const e=this.activeNode.tier,t=this.waveIndex,n=Math.floor((Math.max(1,((c=this.campaignState)==null?void 0:c.realmLevel)??1)-1)/3),i=8+e*2+t*2+Math.min(6,n*2),a=(e>=1||t>=2?1+e+Math.floor(t/2):0)+Math.min(4,n),r=(e>=1?1+Math.floor((e+t)/2):t>=2?1:0)+Math.min(2,Math.floor(n/2)),o=1+Math.floor((e+t)/2)+Math.min(3,Math.floor(n/2));this.spawnDefenderRing(i,a,r,o,24.5),this.callbacks.onBanner(`WAVE ${this.waveIndex} / ${this.totalWaves}`)}getBossDialogue(e,t){switch(e){case"dragon_fire":return{role:"Fire Dragon Boss",quote:`"Kneel before ${t}, little bone-mage — your legion shall be cinders before dawn!"`,colorHex:16739108,colorCss:"#ff8a47"};case"dragon_ice":return{role:"Ice Dragon Boss",quote:'"Centuries of frost sleep beneath my wings. Let your dead bones shatter in eternal winter!"',colorHex:7260656,colorCss:"#7ce8ff"};case"dragon_lightning":return{role:"Storm Dragon Boss",quote:'"The sky obeys my voice, necromancer! Come taste the wrath of a thousand storms!"',colorHex:12621055,colorCss:"#cfa6ff"};case"king_fire":return{role:"Fire Sovereign",quote:'"My crown was forged in hellfire! I shall burn every last skeleton back into ash!"',colorHex:16734756,colorCss:"#ff7b47"};case"king_ice":return{role:"Frost Sovereign",quote:'"No grave-born rabble breaches my frozen citadel. Witness the stillness of absolute cold!"',colorHex:7260656,colorCss:"#7ce8ff"};case"king_lightning":return{role:"Storm Sovereign",quote:'"You dare challenge the Storm Throne? My thunder will unmake your dark craft!"',colorHex:12029183,colorCss:"#cfa6ff"};case"omniking":return{role:"Final Boss · Level 20",quote:'"Twenty realms have burned, yet Fire, Ice, and Storm all bow to ME. Face the Omniking!"',colorHex:16769146,colorCss:"#ffe07a"};default:return{role:"Town Champion",quote:`"This town will not fall to the dead! By steel and oath, ${t} ends your march here!"`,colorHex:15909198,colorCss:"#f2c14e"}}}startBossIntroCutscene(e){const t=this.getBossDialogue(e.kind,e.bossName??"Champion");this.cutsceneMode="boss_intro",this.cutsceneDuration=3.8,this.cutsceneTimer=this.cutsceneDuration,this.cutsceneBanner={mode:"boss_intro",speaker:e.bossName??"Champion",role:t.role,quote:t.quote,accentColor:t.colorCss},this.input.resetAll(),this.arena.setTargetZoom(13.5),this.arena.setSpotlight(!0,e.x,e.z,t.colorHex),Ne.setMusicMood("boss")}startAscensionCutscene(e){this.cutsceneMode="ascension",this.cutsceneDuration=3.4,this.cutsceneTimer=this.cutsceneDuration,this.ascensionFlameTimer=0,this.pendingVictoryNode=e,this.cutsceneBanner={mode:"ascension",speaker:"Necromancer Ascension",role:(e==null?void 0:e.kingElement)==="omni"?"Eternal Dominion":"Sovereign Slain",quote:(e==null?void 0:e.kingElement)==="omni"?`"The Omniking's tri-elemental crown ignites within me. All twenty realms belong to the dead!"`:`"The fallen monarch's essence burns within me. Rise, flames of undeath — another realm awaits!"`,accentColor:"#ff9642"},this.input.resetAll(),this.arena.addShake(.55),this.arena.setTargetZoom(14),this.player&&(this.arena.setSpotlight(!0,this.player.x,this.player.z,16739108),this.spawnFirePillarVfx(this.player.x,this.player.z,2.2,16734751,7.5),this.spawnRingVfx(this.player.x,this.player.z,6.5,16758832,.9)),Ne.playAscension()}spawnNodeBoss(){if(!this.activeNode)return;this.bossSpawned=!0;const e=this.activeNode.type==="castle",t=this.activeNode.type==="dragon_lair";let n="champion";if(e){const o=this.activeNode.kingElement??this.campaignState.activeKingElement;n=o==="omni"?"omniking":o==="ice"?"king_ice":o==="lightning"?"king_lightning":"king_fire"}else t&&(n=this.activeNode.dragonElement==="ice"?"dragon_ice":this.activeNode.dragonElement==="lightning"?"dragon_lightning":"dragon_fire");const i=Math.random()*Math.PI*2,a=21,r=this.spawnUnit(n,"enemy",Math.cos(i)*a,Math.sin(i)*a);r.isBoss=!0,r.bossName=this.activeNode.bossName,this.activeBoss=r,this.spawnDefenderRing(e?8:5,e?4:2,e?2:1,e?3:2,23.5),Ne.playBossHorn(),this.arena.addShake(n==="omniking"?.85:t?.65:.45),this.startBossIntroCutscene(r)}update(e){var i,a;const t=Math.min(.05,e);if(!this.running){this.arena.render();return}if(this.paused){if(this.battleElapsed+=t,this.titleFireActive){this.titleFireLight&&(this.titleFireLight.intensity=44+Math.sin(this.battleElapsed*9.5)*10);for(const c of this.titleFireGroup.children)if(c instanceof Ze){const l=c.userData.phase??0,h=.8+Math.sin(this.battleElapsed*8+l)*.3;c.scale.set(1,h,1),c.rotation.y+=t*1.2}if(this.titleEmberTimer-=t,this.titleEmberTimer<=0){this.titleEmberTimer=.09;const c=Math.random()*Math.PI*2,l=4+Math.random()*12;this.spawnBurstParticles(Math.cos(c)*l,.8,Math.sin(c)*l,Math.random()>.4?16743204:16765286,2,2.4)}this.updateParticles(t)}const r=Math.cos(this.battleElapsed*.22)*3,o=Math.sin(this.battleElapsed*.22)*3;this.arena.updateCamera(r,o,t),this.arena.render();return}if(this.cutsceneMode!=="none"){this.cutsceneTimer-=t;const r=this.cutsceneDuration-this.cutsceneTimer,o=this.player,c=this.input.poll((o==null?void 0:o.x)??0,(o==null?void 0:o.z)??0);if(this.lastGamepadConnected=c.gamepadConnected,c.skipCutscenePressed&&r>=.55){this.finishCutscene(),this.arena.render();return}if(this.cutsceneMode==="boss_intro"&&this.activeBoss){const l=this.activeBoss;if(o&&(l.facing=Math.atan2(o.x-l.x,o.z-l.z),l.rig.body.rotation.y=l.facing),l.rig.leftWing&&l.rig.rightWing){const h=Math.sin(r*6.5)*.48;l.rig.leftWing.rotation.z=h,l.rig.rightWing.rotation.z=-h}this.arena.setSpotlight(!0,l.x,l.z,this.getBossDialogue(l.kind,l.bossName??"").colorHex),this.arena.updateCamera(l.x,l.z,t,1.1)}else if(this.cutsceneMode==="ascension"&&o){const l=Math.min(1,r/this.cutsceneDuration),h=Math.sin(l*Math.PI*.5)*3.6;if(o.rig.root.position.set(o.x,h,o.z),o.rig.body.rotation.y+=t*2.4,o.rig.weaponPivot.rotation.x=-.85,this.ascensionFlameTimer-=t,this.ascensionFlameTimer<=0){this.ascensionFlameTimer=.08;const f=r*6.5,u=1.45;this.spawnBurstParticles(o.x+Math.cos(f)*u,h+.4,o.z+Math.sin(f)*u,Math.random()>.35?16739108:16769658,4,3.8),Math.random()<.28&&this.spawnFirePillarVfx(o.x+(Math.random()-.5)*2.2,o.z+(Math.random()-.5)*2.2,.75,Math.random()>.5?16731412:16758832,4.2+h),Math.random()<.16&&this.spawnRingVfx(o.x,o.z,3.8+l*4.5,16749622,.55)}this.arena.updateCamera(o.x,o.z,t,h*.65)}this.updateParticles(t),this.updateTransients(t),this.arena.render(),this.cutsceneTimer<=0&&this.finishCutscene();return}this.battleElapsed+=t,this.campaignState&&(this.campaignState.runTimeSeconds+=t),this.grid.clear();for(let r=0;r<this.units.length;r++){const o=this.units[r];o.dead||(o.assignedAttackers=0,this.grid.insert(o))}const n=this.player;if(n&&!n.dead){this.lowManaToastTimer>0&&(this.lowManaToastTimer=Math.max(0,this.lowManaToastTimer-t));const r=this.campaignState.hpRegen;if(r>0){if(n.hp<n.maxHp){const x=n.hp;n.hp=Math.min(n.maxHp,n.hp+r*t),this.regenTickDisplayTimer+=t,this.regenTickDisplayTimer>=2.2&&n.hp>x&&(this.regenTickDisplayTimer=0,this.spawnFloatText(n.x,2,n.z,`+${Math.max(1,Math.round(r*2))}`,"#62e688"))}for(let x=0;x<this.units.length;x++){const C=this.units[x];if(!(C.dead||C.faction!=="player"||C.kind==="necromancer")&&C.hp<C.maxHp){const w=C.golemVariant?.85:.45;C.hp=Math.min(C.maxHp,C.hp+r*w*t)}}}this.siphonHealAccum>0&&(this.siphonToastTimer-=t,this.siphonToastTimer<=0&&(this.spawnFloatText(n.x+.35,2.15,n.z,`+${Math.round(this.siphonHealAccum)} SIPHON`,"#78e08f"),this.siphonHealAccum=0,this.siphonToastTimer=.55));const o=this.input.poll(n.x,n.z);if(this.lastGamepadConnected=o.gamepadConnected,o.toggleDebugPressed&&this.toggleDebug(),o.toggleStancePressed&&(this.stance=this.stance==="aggressive"?"defensive":"aggressive",this.callbacks.onBanner(this.stance==="aggressive"?"HORDE STANCE: AGGRESSIVE SWARM":"HORDE STANCE: DEFENSIVE GUARD")),o.recallHordePressed&&(this.recallTimer=2.6,this.spawnRingVfx(n.x,n.z,5.2,O.necroGlow,.45),this.callbacks.onBanner("RECALLING UNDEAD HORDE!"),Ne.playRaiseSkeleton()),o.directSpellIndex!==null){const x=nn[o.directSpellIndex];x&&this.campaignState.unlockedSpells.includes(x)&&(this.activeSpell=x)}else if(o.cycleSpellDelta!==0&&this.campaignState.unlockedSpells.length>1){const x=this.campaignState.unlockedSpells,w=(Math.max(0,x.indexOf(this.activeSpell))+o.cycleSpellDelta+x.length)%x.length;this.activeSpell=x[w]}n.vx=o.moveX*n.speed,n.vz=o.moveZ*n.speed,n.x+=n.vx*t,n.z+=n.vz*t,this.clampToArena(n);const c=o.aimX-n.x,l=o.aimZ-n.z,h=Math.hypot(c,l),f=22;let u=o.aimX,m=o.aimZ;h>f&&(u=n.x+c/h*f,m=n.z+l/h*f),n.facing=Math.atan2(u-n.x,m-n.z);const _=tn[this.activeSpell],g=this.campaignState.spellLevels[this.activeSpell]??1,p=_i(this.activeSpell,g),d=_.tierColors[Math.min(2,g-1)];this.arena.setReticle(u,m,d,p.aoeRadius);const b=(a=(i=this.activeNode)==null?void 0:i.modifier)!=null&&a.includes("Arcane Leyline")?4.5:0,T=11+this.campaignState.manaRegenBonus+b;this.mana=Math.min(this.maxMana,this.mana+T*t);for(const x of nn)this.spellCooldowns[x]>0&&(this.spellCooldowns[x]=Math.max(0,this.spellCooldowns[x]-t));this.teleportCooldown>0&&(this.teleportCooldown=Math.max(0,this.teleportCooldown-t)),this.teleportInvulnTimer>0&&(this.teleportInvulnTimer=Math.max(0,this.teleportInvulnTimer-t)),this.shieldCooldown>0&&(this.shieldCooldown=Math.max(0,this.shieldCooldown-t)),this.explosionCooldown>0&&(this.explosionCooldown=Math.max(0,this.explosionCooldown-t)),this.recallTimer>0&&(this.recallTimer=Math.max(0,this.recallTimer-t)),this.shieldActiveTimer>0?(this.shieldActiveTimer=Math.max(0,this.shieldActiveTimer-t),this.arena.shieldGroup.visible=this.shieldActiveTimer>0&&this.shieldHp>0,this.arena.shieldGroup.position.set(n.x,0,n.z),this.arena.shieldGroup.rotation.y+=t*3.8,this.shieldActiveTimer<=0&&(this.shieldHp=0)):this.arena.shieldGroup.visible=!1,o.teleportPressed&&this.teleportCooldown<=0&&(this.mana>=14?this.performTeleport(n,u,m):this.lowManaToastTimer<=0&&(this.lowManaToastTimer=.85,this.spawnFloatText(n.x,2.2,n.z,"LOW MANA","#5aa8ff"))),o.boneShieldPressed&&this.shieldCooldown<=0&&this.mana>=20&&(this.mana-=20,this.shieldActiveTimer=4.2,this.shieldHp=85+this.campaignState.maxHpBonus*.4,this.shieldCooldown=6.5,this.arena.shieldGroup.visible=!0,Ne.playBoneShield(),this.spawnFloatText(n.x,2.2,n.z,"BONE SHIELD","#7be8c4")),o.corpseExplosionPressed&&this.explosionCooldown<=0&&this.mana>=12&&this.tryCorpseExplosion(u,m),o.castPrimary&&this.tryCastActiveSpell(n,u,m),this.arena.updateCamera(n.x,n.z,t)}if(this.updateWaveAndEconomy(t),this.battleEnded||this.paused){this.arena.render();return}if(this.updateUnitsAI(t),this.battleEnded||this.paused){this.arena.render();return}this.updateCorpses(t),this.updateProjectiles(t),this.updateLingeringZones(t),this.updateTelegraphs(t),this.updateParticles(t),this.updateTransients(t),this.updateFloatingTexts(t),this.updateVisualsAndCleanup(t),this.arena.debugEnabled&&this.renderDebugOverlay(),this.arena.render()}updateWaveAndEconomy(e){var i;if(this.battleEnded)return;const t=this.countFaction("enemy");if(this.campaignState.mode==="skirmish"){if(this.skirmishWaveTimer-=e,this.skirmishWaveTimer<=0||t<=6){this.skirmishWaveNum++,this.skirmishWaveTimer=18;const a=this.skirmishWaveNum;this.spawnDefenderRing(10+Math.min(12,a*2),2+Math.min(5,Math.floor(a/2)),1+Math.min(3,Math.floor(a/2)),2+Math.min(5,Math.floor(a/2)),19),this.callbacks.onBanner(`SKIRMISH REINFORCEMENTS — WAVE ${a}`)}return}const n=this.campaignState.difficulty==="easy"?.14:.24;if(this.campaignState.royalGold=Math.min(100,this.campaignState.royalGold+e*n),this.campaignState.royalGold>=100){this.battleEnded=!0,this.paused=!0,this.input.resetAll(),this.callbacks.onDefeat("The Royal Gold Pool reached 100%. The Crown funded an unstoppable Crusade that overwhelmed your army.");return}this.bossSpawned?this.activeBoss&&!this.activeBoss.dead?(this.bossReinforceTimer-=e,this.bossReinforceTimer<=0&&t<=7&&(this.bossReinforceTimer=11.5,this.spawnDefenderRing(5,1,0,1,24.5))):this.activeBoss&&this.activeBoss.dead&&t<=2&&(this.syncPersistentGolems(),((i=this.activeNode)==null?void 0:i.type)==="castle"?this.startAscensionCutscene(this.activeNode):(this.battleEnded=!0,this.paused=!0,this.input.resetAll(),Ne.setMusicMood("title"),Ne.playVictory(),this.callbacks.onNodeVictory(this.activeNode))):(this.waveTimer-=e,this.waveIndex<this.totalWaves&&(this.waveTimer<=0||this.waveIndex>0&&t<=3)?(this.spawnNextCampaignWave(),this.waveTimer=15.5):this.waveIndex>=this.totalWaves&&(t<=4||this.waveTimer<=0)&&(this.spawnNodeBoss(),this.bossReinforceTimer=10.5))}syncPersistentGolems(){const e=this.units.filter(n=>!n.dead&&n.faction==="player"&&n.golemVariant!==void 0),t=this.campaignState.hpRegen>=4?.6:.4;this.campaignState.golems=e.map((n,i)=>({id:`g_${i}_${Date.now()}`,variant:n.golemVariant,name:n.golemVariant==="clay"?"Clay Colossus":n.golemVariant==="stone"?"Stone Monolith":"Blood Reaver",hp:Math.min(n.maxHp,Math.round(n.hp+n.maxHp*t)),maxHp:n.maxHp,infusion:n.golemInfusion}))}performTeleport(e,t,n){this.mana-=14,this.teleportCooldown=2.4,this.teleportInvulnTimer=.35,this.spawnRingVfx(e.x,e.z,1.9,9264383,.38),this.spawnBurstParticles(e.x,.9,e.z,7921807,12,4.5);const i=t-e.x,a=n-e.z,r=Math.hypot(i,a),o=11.5;if(r>.25){const c=Math.min(o,r);e.x+=i/r*c,e.z+=a/r*c,this.clampToArena(e)}this.spawnRingVfx(e.x,e.z,2.3,7921807,.42),this.spawnBurstParticles(e.x,.9,e.z,11568383,14,5.2),this.spawnFloatText(e.x,2.1,e.z,"BLINK","#b994ff"),Ne.playTeleport()}tryCastActiveSpell(e,t,n){const i=tn[this.activeSpell],a=Math.max(1,Math.min(3,this.campaignState.spellLevels[this.activeSpell]??1)),r=_i(this.activeSpell,a),o=i.tierColors[a-1];if(this.spellCooldowns[this.activeSpell]>0)return;if(this.mana<r.manaCost){this.lowManaToastTimer<=0&&(this.lowManaToastTimer=.85,this.spawnFloatText(e.x,2.2,e.z,"LOW MANA","#5aa8ff"));return}this.mana-=r.manaCost,this.spellCooldowns[this.activeSpell]=r.cooldown,e.swingAnim=1;const c=Bi(this.activeSpell,a,this.campaignState.spellPower);if(this.activeSpell==="magic_missile"){const l=t-e.x,h=n-e.z,f=Math.atan2(h,l),u=18.5+(a-1)*1.5,m=r.bolts??1,_=a===2?.13:.11,g=a>=3?1:0;for(let p=0;p<m;p++){const d=(p-(m-1)/2)*_,b=f+d;this.spawnProjectile(e.x+Math.cos(b)*.75,e.z+Math.sin(b)*.75,Math.cos(b)*u,Math.sin(b)*u,c,"player",o,.52+(a-1)*.08,g,1+(a-1)*.28)}Ne.playMissile()}else if(this.activeSpell==="firestorm"){const l=r.aoeRadius??3.4;if(this.spawnRingVfx(t,n,l,o,.58+a*.08),this.spawnFirePillarVfx(t,n,l*.48,o,4.2+a*1.1),a>=2&&(this.spawnRingVfx(t,n,l*.65,16755251,.45),this.spawnFirePillarVfx(t,n,l*.25,16768358,6)),a>=3){for(let f=0;f<4;f++){const u=f/4*Math.PI*2+Math.random()*.5,m=l*.6;this.spawnFirePillarVfx(t+Math.cos(u)*m,n+Math.sin(u)*m,1.15,16729368,5.2)}this.spawnRingVfx(t,n,l*1.06,16770180,.85)}this.spawnBurstParticles(t,.5,n,o,20+a*12,6.2+a*1.4),this.arena.addShake(.24+a*.14),Ne.playFirestorm();const h=this.grid.queryRadius(t,n,l+1.5,[]);for(const f of h)f.faction==="enemy"&&!f.dead&&Math.hypot(f.x-t,f.z-n)<=l+f.radius&&this.damageUnit(f,c,a>=3?"#ffd05c":"#ff8647")}else if(this.activeSpell==="frost_nova"){const l=r.aoeRadius??3.8,h=r.slowDuration??3.5,f=r.freezeDuration??0,u=r.zoneDuration??0;this.spawnRingVfx(t,n,l,o,.65+a*.12),this.spawnBurstParticles(t,.45,n,o,18+a*10,5+a*1),a>=2&&this.spawnRingVfx(t,n,l*.6,16777215,.55),a>=3&&(this.spawnIceSpiresVfx(t,n,l*.78,8),this.arena.addShake(.32)),u>0&&this.spawnLingeringBlizzard(t,n,l,u,Math.max(8,Math.round(c*.24)),h,o),Ne.playFrostNova();const m=this.grid.queryRadius(t,n,l+1.5,[]);for(const _ of m)_.faction==="enemy"&&!_.dead&&Math.hypot(_.x-t,_.z-n)<=l+_.radius&&(_.slowTimer=Math.max(_.slowTimer,h),f>0&&!_.isBoss&&(_.stunTimer=Math.max(_.stunTimer,f)),this.damageUnit(_,c,a>=3?"#d6f8ff":"#80dcff"))}else if(this.activeSpell==="chain_lightning"){const l=r.bounceRange??5.5,h=r.maxBounces??4,f=this.grid.queryRadius(t,n,l+1.5,[]).filter(p=>p.faction==="enemy"&&!p.dead);if(f.length===0){this.mana=Math.min(this.maxMana,this.mana+r.manaCost*.5),this.spawnRingVfx(t,n,1.8,o,.25),Ne.playLightning();return}f.sort((p,d)=>Math.hypot(p.x-t,p.z-n)-Math.hypot(d.x-t,d.z-n));const u=new Set,m=[{fromX:e.x,fromZ:e.z,target:f[0],depth:0}];u.add(f[0].id),Ne.playLightning(),this.arena.addShake(.16+a*.08);let _=0;const g=a>=3?2:1;for(;m.length>0&&_<h;){const p=m.shift(),d=p.target;if(d.dead)continue;_++,this.spawnLightningArc(p.fromX,p.fromZ,d.x,d.z,o,a>=2),a>=2&&this.spawnRingVfx(d.x,d.z,a>=3?2.1:1.4,o,.28);const b=Math.max(Math.round(c*.55),Math.round(c*(1-p.depth*.06)));this.damageUnit(d,b,a>=3?"#d4a6ff":"#8af0ff"),this.spawnBurstParticles(d.x,.9,d.z,o,5+a*2,3.6+a*.6);const T=this.grid.queryRadius(d.x,d.z,l,[]).filter(x=>x.faction==="enemy"&&!x.dead&&!u.has(x.id)).sort((x,C)=>Math.hypot(x.x-d.x,x.z-d.z)-Math.hypot(C.x-d.x,C.z-d.z));for(let x=0;x<Math.min(g,T.length);x++){const C=T[x];u.add(C.id),m.push({fromX:d.x,fromZ:d.z,target:C,depth:p.depth+1})}}}}tryCorpseExplosion(e,t){const a=this.corpses.filter(o=>!o.raised&&!o.exploded&&Math.hypot(o.x-e,o.z-t)<=10.5).sort((o,c)=>Math.hypot(o.x-e,o.z-t)-Math.hypot(c.x-e,c.z-t));if(a.length===0){this.spawnFloatText(e,1,t,"NO CORPSES NEAR RETICLE","#938a7a");return}this.mana-=12,this.explosionCooldown=1.3;const r=this.campaignState.spellPower;Ne.playCorpseExplosion(),this.arena.addShake(.48);for(const o of a.slice(0,5)){o.exploded=!0,this.spawnRingVfx(o.x,o.z,6.4,14236466,.62),this.spawnRingVfx(o.x,o.z,6.4*.6,16743209,.45),this.spawnBurstParticles(o.x,.35,o.z,14698546,24,8.2),this.spawnBurstParticles(o.x,.35,o.z,O.bone,10,6.4);const c=this.grid.queryRadius(o.x,o.z,6.4+1.5,[]);for(const l of c)l.faction==="enemy"&&!l.dead&&Math.hypot(l.x-o.x,l.z-o.z)<=6.4+l.radius&&this.damageUnit(l,Math.round(64*r),"#ff5544")}}updateUnitsAI(e){var n;const t=this.player;for(let i=0;i<this.units.length;i++){const a=this.units[i];if(a.dead||a.kind==="necromancer")continue;if(a.slowTimer>0&&(a.slowTimer=Math.max(0,a.slowTimer-e)),a.stunTimer>0){a.stunTimer=Math.max(0,a.stunTimer-e),a.vx*=.8,a.vz*=.8;continue}a.attackTimer>0&&(a.attackTimer=Math.max(0,a.attackTimer-e)),a.specialTimer>0&&(a.specialTimer=Math.max(0,a.specialTimer-e));const r=a.faction==="player"?"enemy":"player";if(a.kind==="cleric"&&a.attackTimer<=0){const w=this.grid.queryRadius(a.x,a.z,7.5,this.targetScratch);let E=null,R=.88;for(const y of w)if(y.faction==="enemy"&&!y.dead){const M=y.hp/y.maxHp;M<R&&(R=M,E=y)}if(E){const y=Math.round(22+(((n=this.activeNode)==null?void 0:n.tier)??0)*5);E.hp=Math.min(E.maxHp,E.hp+y),a.attackTimer=a.attackCooldown,a.swingAnim=1,this.spawnRingVfx(E.x,E.z,1.3,O.clericGlow,.45),this.spawnFloatText(E.x,1.9,E.z,`+${y}`,"#ffe380")}}if(a.kind==="golem_clay"&&a.specialTimer<=0){a.specialTimer=5.5,this.spawnRingVfx(a.x,a.z,5.5,O.clayGlow,.55);const w=this.grid.queryRadius(a.x,a.z,5.5,this.targetScratch);for(const E of w)E.faction==="enemy"&&(E.targetId=a.id);this.spawnFloatText(a.x,2.3,a.z,"TAUNT","#e6b25e")}if(a.kind==="golem_stone"&&a.specialTimer<=0){const E=this.grid.queryRadius(a.x,a.z,3.6,this.targetScratch).filter(R=>R.faction==="enemy");if(E.length>=2){a.specialTimer=5,a.swingAnim=1,this.spawnRingVfx(a.x,a.z,3.6,O.stoneGlow,.5),this.arena.addShake(.25),Ne.playHit(!0);for(const R of E)R.stunTimer=Math.max(R.stunTimer,1.4),this.damageUnit(R,26,"#87e5f5")}}if((a.kind==="champion"||a.kind==="king"||a.kind==="king_fire"||a.kind==="king_ice"||a.kind==="king_lightning"||a.kind==="omniking")&&a.specialTimer<=0){const w=t&&!t.dead?t:a;if(a.swingAnim=1,a.kind==="king_fire"){a.specialTimer=4.6;for(let E=0;E<3;E++){const R=E/3*Math.PI*2+this.battleElapsed;this.spawnTelegraphAoE(w.x+Math.cos(R)*3.2,w.z+Math.sin(R)*3.2,3.4,1.1,a.damage,"enemy",16739108)}}else if(a.kind==="king_ice")a.specialTimer=5,this.spawnTelegraphAoE(w.x,w.z,5.2,1.25,a.damage,"enemy",7260656);else if(a.kind==="king_lightning"){a.specialTimer=4.1;for(let E=0;E<4;E++)this.spawnTelegraphAoE(w.x+(Math.random()-.5)*9,w.z+(Math.random()-.5)*9,2.6,.95,a.damage,"enemy",12621055)}else if(a.kind==="omniking"){a.specialTimer=3.8;const E=this.omniCycleIdx++%3;if(E===0)for(let R=0;R<4;R++){const y=R/4*Math.PI*2+this.battleElapsed;this.spawnTelegraphAoE(w.x+Math.cos(y)*3.8,w.z+Math.sin(y)*3.8,3.6,1.1,a.damage,"enemy",16739108)}else if(E===1)this.spawnTelegraphAoE(w.x,w.z,5.8,1.2,a.damage,"enemy",7260656);else for(let R=0;R<5;R++)this.spawnTelegraphAoE(w.x+(Math.random()-.5)*10,w.z+(Math.random()-.5)*10,2.7,.9,a.damage,"enemy",12621055)}else a.specialTimer=a.kind==="king"?4.8:6.2,this.spawnTelegraphAoE(w.x,w.z,a.kind==="king"?4.2:3.2,1.15,a.kind==="king"?38:26,"enemy",14236466)}if((a.kind==="dragon_fire"||a.kind==="dragon_ice"||a.kind==="dragon_lightning")&&a.specialTimer<=0){const w=t&&!t.dead?t:a;if(a.swingAnim=1,a.kind==="dragon_fire"){a.specialTimer=5;const E=w.x-a.x,R=w.z-a.z,y=Math.atan2(R,E);for(let M=-1;M<=1;M++){const P=y+M*.36,V=5.5+(M===0?1.5:0);this.spawnTelegraphAoE(a.x+Math.cos(P)*V,a.z+Math.sin(P)*V,3.2,1.1,30,"enemy",16739108)}}else if(a.kind==="dragon_ice")a.specialTimer=5.4,this.spawnTelegraphAoE(w.x,w.z,4.8,1.25,28,"enemy",7260656);else{a.specialTimer=4.4;for(let E=0;E<3;E++){const R=(Math.random()-.5)*8,y=(Math.random()-.5)*8;this.spawnTelegraphAoE(w.x+R,w.z+y,2.5,.95,28,"enemy",12029183)}}}const o=a.faction==="player"?this.stance==="defensive"?9:18:22,c=this.grid.queryRadius(a.x,a.z,o,this.targetScratch);let l=null,h=-1;if(a.faction==="enemy"&&a.targetId!==null){const w=this.unitMap.get(a.targetId);w&&!w.dead&&w.kind==="golem_clay"&&Math.hypot(w.x-a.x,w.z-a.z)<6.5&&(l=w)}if(!l)for(let w=0;w<c.length;w++){const E=c[w];if(E.faction!==r||E.dead)continue;const R=E.x-a.x,y=E.z-a.z,M=Math.max(.65,R*R+y*y);let P=E.threatPriority/(M*(1+E.assignedAttackers));E.id===a.targetId&&(P*=1.18),P>h&&(h=P,l=E)}if(!l&&(a.faction==="enemy"||this.stance==="aggressive"))for(let w=0;w<this.units.length;w++){const E=this.units[w];if(E.faction!==r||E.dead)continue;const R=E.x-a.x,y=E.z-a.z,M=Math.max(1,R*R+y*y),P=E.threatPriority/(M*(1+E.assignedAttackers));P>h&&(h=P,l=E)}l?(a.targetId=l.id,l.assignedAttackers++):a.targetId=null;let f=0,u=0;const m=a.radius*2.55,_=this.grid.queryRadius(a.x,a.z,m,this.neighborScratch);for(let w=0;w<_.length;w++){const E=_[w];if(E.id===a.id||E.dead)continue;const R=a.x-E.x,y=a.z-E.z,M=Math.hypot(R,y),P=a.radius+E.radius+.14;if(M<P){const V=(P-M)/Math.max(.05,P);M>.001?(f+=R/M*V*4.4,u+=y/M*V*4.4):(f+=(Math.random()-.5)*3,u+=(Math.random()-.5)*3)}}if(a.faction==="player"&&t&&!t.dead){const w=t.x-a.x,E=t.z-a.z,R=Math.hypot(w,E);this.recallTimer>0?R>2.2&&(f+=w/R*3.8,u+=E/R*3.8):this.stance==="defensive"?R>4.2&&(f+=w/R*2.2,u+=E/R*2.2):R>13&&(f+=w/R*1.1,u+=E/R*1.1)}let g=!1;if(l&&!(a.faction==="player"&&this.recallTimer>0)){const w=l.x-a.x,E=l.z-a.z,R=Math.hypot(w,E),y=a.attackRange+l.radius;R<=y?(g=!0,a.facing=Math.atan2(w,E),(a.kind==="mage"||a.kind==="cleric")&&R<4.2&&(f-=w/Math.max(.1,R)*1.1,u-=E/Math.max(.1,R)*1.1),a.attackTimer<=0&&this.performUnitAttack(a,l)):(f+=w/R*1.9,u+=E/R*1.9)}const p=a.slowTimer>0?.5:1,d=a.speed*p*(this.recallTimer>0&&a.faction==="player"?1.45:1),b=Math.hypot(f,u);let T=0,x=0;if(b>.05){const w=Math.min(g?.45:1,b);T=f/b*d*w,x=u/b*d*w}const C=1-Math.exp(-10*e);a.vx+=(T-a.vx)*C,a.vz+=(x-a.vz)*C,a.x+=a.vx*e,a.z+=a.vz*e,this.clampToArena(a),!g&&Math.hypot(a.vx,a.vz)>.3&&(a.facing=Math.atan2(a.vx,a.vz))}}performUnitAttack(e,t){if(e.attackTimer=e.attackCooldown,e.swingAnim=1,e.kind==="mage"){this.spawnTelegraphAoE(t.x,t.z,2.3,1.05,e.damage,"enemy",O.mageGlow);return}if(e.kind==="cleric"){const n=t.x-e.x,i=t.z-e.z,a=Math.max(.01,Math.hypot(n,i));this.spawnProjectile(e.x,e.z,n/a*13,i/a*13,e.damage,"enemy",O.clericGlow,.4);return}if(this.damageUnit(t,e.damage),e.kind==="golem_blood"){const n=Math.round(e.damage*.35);e.hp=Math.min(e.maxHp,e.hp+n),this.spawnBurstParticles(e.x,1.1,e.z,O.bloodGlow,4,2.4)}if(e.kind==="champion"||e.kind==="king"||e.kind==="king_fire"||e.kind==="king_ice"||e.kind==="king_lightning"||e.kind==="omniking"){const n=this.grid.queryRadius(t.x,t.z,e.kind==="omniking"?3.2:2.3,[]);for(const i of n)i.faction==="player"&&i.id!==t.id&&this.damageUnit(i,Math.round(e.damage*.55));this.arena.addShake(e.kind==="omniking"?.24:.14)}}damageUnit(e,t,n){if(e.dead||this.battleEnded||e.kind==="necromancer"&&this.teleportInvulnTimer>0)return;if(e.kind==="necromancer"&&this.shieldActiveTimer>0&&this.shieldHp>0){const a=Math.min(this.shieldHp,t);if(this.shieldHp-=a,t-=a,this.spawnFloatText(e.x,2,e.z,"BLOCKED","#7be8c4"),this.shieldHp<=0&&(this.shieldActiveTimer=0,this.arena.shieldGroup.visible=!1),t<=0)return}const i=Math.max(1,Math.round(t-e.armor*.55));if(e.hp-=i,e.hitFlash=.14,e.faction==="enemy"&&this.campaignState&&(this.campaignState.totalDamageDealt+=i),e.faction==="enemy"||e.kind==="necromancer"){const a=n??(e.kind==="necromancer"?"#ff4d4d":"#f0e2c6");this.spawnFloatText(e.x+(Math.random()-.5)*.4,1.6*e.rig.root.scale.y,e.z,`${i}`,a)}e.hp<=0&&this.killUnit(e)}killUnit(e){var t,n,i;if(!e.dead){if(e.dead=!0,e.kind==="necromancer"){this.spawnBurstParticles(e.x,.8,e.z,O.necroGlow,24,6),this.battleEnded=!0,this.paused=!0,this.input.resetAll(),this.callbacks.onDefeat("Your Necromancer has fallen in battle. The horde crumbles to dust.");return}if(e.faction==="enemy"){if(this.campaignState.totalKills++,this.spawnBurstParticles(e.x,.6,e.z,9379105,9,4.2),this.player&&!this.player.dead){const c=this.campaignState.soulSiphonHeal*(e.isBoss?3:1);if(this.player.hp<this.player.maxHp){const l=Math.min(this.player.maxHp-this.player.hp,c);this.player.hp+=l,this.siphonHealAccum+=l,this.siphonToastTimer<=0&&(this.siphonToastTimer=.22)}this.mana=Math.min(this.maxMana,this.mana+2)}const a=(n=(t=this.activeNode)==null?void 0:t.modifier)!=null&&n.includes("Rich Harvest")?.8:1,{mesh:r,ringMesh:o}=am();r.position.set(e.x,0,e.z),this.arena.scene.add(r),this.corpses.push({id:this.nextId++,x:e.x,z:e.z,age:0,raiseDuration:1.5*a,maxAge:28,raised:!1,exploded:!1,mesh:r,ringMesh:o}),e.isBoss&&((e.kind==="dragon_fire"||e.kind==="dragon_ice"||e.kind==="dragon_lightning")&&this.campaignState.dragonsSlain++,this.arena.addShake(.5),this.spawnBurstParticles(e.x,1.2,e.z,O.kingGold,28,7.5),this.callbacks.onBanner(`${((i=e.bossName)==null?void 0:i.toUpperCase())??"CHAMPION"} VANQUISHED!`))}else this.spawnBurstParticles(e.x,.7,e.z,O.bone,10,4.2)}}updateCorpses(e){let t=this.countKind("skeleton");for(let n=this.corpses.length-1;n>=0;n--){const i=this.corpses[n];if(i.age+=e,i.exploded){this.arena.scene.remove(i.mesh),this.corpses.splice(n,1);continue}const a=Math.min(1,i.age/i.raiseDuration),r=t<this.campaignState.skeletonCap,o=.55+a*.55;if(i.ringMesh.scale.set(o,o,1),i.ringMesh.material.color.setHex(r?O.necroGlow:8019018),i.ringMesh.material.opacity=r?.4+a*.55:.25,r&&i.age>=i.raiseDuration){i.raised=!0,t++,this.campaignState&&this.campaignState.corpsesRaised++,this.spawnUnit("skeleton","player",i.x,i.z),this.spawnRingVfx(i.x,i.z,1.25,O.necroGlow,.35),this.spawnBurstParticles(i.x,.3,i.z,O.necroGlow,7,3.2),Ne.playRaiseSkeleton(),this.arena.scene.remove(i.mesh),this.corpses.splice(n,1);continue}i.age>=i.maxAge&&(this.arena.scene.remove(i.mesh),this.corpses.splice(n,1))}}spawnProjectile(e,t,n,i,a,r,o,c,l=0,h=1){const f=new tt({color:o}),u=new Fe(pm,f);u.position.set(e,.85,t),u.rotation.y=Math.atan2(n,i),u.scale.setScalar(h),this.arena.scene.add(u),this.projectiles.push({x:e,z:t,vx:n,vz:i,radius:c,damage:a,faction:r,life:1.5,color:o,pierceLeft:l,hitIds:new Set,mesh:u})}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const n=this.projectiles[t];n.x+=n.vx*e,n.z+=n.vz*e,n.life-=e,n.mesh.position.set(n.x,.85,n.z);let i=!1;const a=this.grid.queryRadius(n.x,n.z,n.radius+1.2,this.neighborScratch);for(const r of a)if(r.faction!==n.faction&&!r.dead&&!n.hitIds.has(r.id)&&Math.hypot(r.x-n.x,r.z-n.z)<=r.radius+n.radius)if(n.hitIds.add(r.id),this.damageUnit(r,n.damage),this.spawnBurstParticles(n.x,.85,n.z,n.color,6,3.8),Ne.playHit(!1),n.pierceLeft>0)n.pierceLeft--;else{i=!0;break}(i||n.life<=0)&&(this.arena.scene.remove(n.mesh),this.projectiles.splice(t,1))}}spawnLingeringBlizzard(e,t,n,i,a,r,o){const c=new Ze;c.position.set(e,.05,t);const l=new Fe(new bi(n,32),new tt({color:o,transparent:!0,opacity:.2,side:it,depthWrite:!1}));l.rotation.x=-Math.PI/2,c.add(l);const h=new Fe(new Ct(n-.2,n,32),new tt({color:14219519,transparent:!0,opacity:.65,side:it,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.02,c.add(h),this.arena.scene.add(c),this.lingeringZones.push({x:e,z:t,radius:n,life:i,maxLife:i,tickTimer:.65,damagePerTick:a,slowDuration:r,color:o,mesh:c})}updateLingeringZones(e){for(let t=this.lingeringZones.length-1;t>=0;t--){const n=this.lingeringZones[t];if(n.life-=e,n.tickTimer-=e,n.mesh.rotation.y+=e*1.4,n.tickTimer<=0){n.tickTimer=.7,this.spawnBurstParticles(n.x+(Math.random()-.5)*n.radius,.35,n.z+(Math.random()-.5)*n.radius,n.color,6,2.6);const i=this.grid.queryRadius(n.x,n.z,n.radius+1.2,[]);for(const a of i)a.faction==="enemy"&&!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<=n.radius+a.radius&&(a.slowTimer=Math.max(a.slowTimer,n.slowDuration*.6),this.damageUnit(a,n.damagePerTick,"#9ee8ff"))}n.life<=0&&(this.arena.scene.remove(n.mesh),this.lingeringZones.splice(t,1))}}spawnTelegraphAoE(e,t,n,i,a,r,o){const c=new Ze;c.position.set(e,.05,t);const l=new Fe(new Ct(n-.14,n,28),new tt({color:o,transparent:!0,opacity:.85,side:it,depthWrite:!1}));l.rotation.x=-Math.PI/2,c.add(l);const h=new Fe(new bi(n,28),new tt({color:o,transparent:!0,opacity:.25,side:it,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.scale.setScalar(.05),c.add(h),this.arena.scene.add(c),this.telegraphs.push({x:e,z:t,radius:n,delay:i,age:0,damage:a,faction:r,color:o,mesh:c,fillMesh:h})}updateTelegraphs(e){for(let t=this.telegraphs.length-1;t>=0;t--){const n=this.telegraphs[t];n.age+=e;const i=Math.min(1,n.age/n.delay);if(n.fillMesh.scale.setScalar(.05+i*.95),n.age>=n.delay){this.spawnRingVfx(n.x,n.z,n.radius,n.color,.35),this.spawnBurstParticles(n.x,.4,n.z,n.color,14,5.2);const a=this.grid.queryRadius(n.x,n.z,n.radius,[]);for(const r of a)r.faction!==n.faction&&this.damageUnit(r,n.damage);this.arena.scene.remove(n.mesh),this.telegraphs.splice(t,1)}}}spawnBurstParticles(e,t,n,i,a,r){const o=new tt({color:i});for(let c=0;c<a;c++){const l=Math.random()*Math.PI*2,h=(.35+Math.random()*.65)*r,f=new Fe(fm,o);f.position.set(e,t,n),this.arena.scene.add(f);const u=.28+Math.random()*.28;this.particles.push({x:e,y:t,z:n,vx:Math.cos(l)*h,vy:1.8+Math.random()*3.8,vz:Math.sin(l)*h,life:u,maxLife:u,mesh:f})}}updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];n.life-=e,n.vy-=14*e,n.x+=n.vx*e,n.y=Math.max(.08,n.y+n.vy*e),n.z+=n.vz*e,n.mesh.position.set(n.x,n.y,n.z);const i=Math.max(.01,n.life/n.maxLife);n.mesh.scale.setScalar(i),n.life<=0&&(this.arena.scene.remove(n.mesh),this.particles.splice(t,1))}}spawnRingVfx(e,t,n,i,a){const r=new Fe(new Ct(n*.72,n,28),new tt({color:i,transparent:!0,opacity:.82,side:it,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,.08,t),r.scale.setScalar(.25),this.arena.scene.add(r),this.transients.push({mesh:r,life:a,maxLife:a,expandRate:1})}spawnFirePillarVfx(e,t,n,i=16739108,a=4.2){const r=new Fe(new Xi(n*.55,n,a,8,1,!0),new tt({color:i,transparent:!0,opacity:.72,side:it,depthWrite:!1}));r.position.set(e,a/2,t),this.arena.scene.add(r),this.transients.push({mesh:r,life:.4,maxLife:.4})}spawnIceSpiresVfx(e,t,n,i){const a=new xr(.45,2.6,5);for(let r=0;r<i;r++){const o=r/i*Math.PI*2,c=new Fe(a,new tt({color:12514559,transparent:!0,opacity:.85}));c.position.set(e+Math.cos(o)*n,1.25,t+Math.sin(o)*n),c.rotation.z=(Math.random()-.5)*.25,this.arena.scene.add(c),this.transients.push({mesh:c,life:.95,maxLife:.95})}}spawnLightningArc(e,t,n,i,a=9105663,r=!1){const o=r?2:1;for(let c=0;c<o;c++){const l=[],h=r?7:6;for(let _=0;_<=h;_++){const g=_/h,p=_===0||_===h?0:c===0?.45:.78;l.push(new N(e+(n-e)*g+(Math.random()-.5)*p,.95+(Math.random()-.5)*.3,t+(i-t)*g+(Math.random()-.5)*p))}const f=new Nt().setFromPoints(l),u=new Cs({color:c===0?a:16777215,transparent:!0,opacity:1}),m=new ml(f,u);this.arena.scene.add(m),this.transients.push({mesh:m,life:.26,maxLife:.26})}}updateTransients(e){for(let t=this.transients.length-1;t>=0;t--){const n=this.transients[t];n.life-=e;const i=1-Math.max(0,n.life/n.maxLife);if(n.expandRate){const r=.25+i*.85;n.mesh.scale.set(r,r,1)}const a=n.mesh.material;a&&"opacity"in a&&(a.opacity=Math.max(0,1-i)),n.life<=0&&(this.arena.scene.remove(n.mesh),this.transients.splice(t,1))}}spawnFloatText(e,t,n,i,a){if(this.floatingTexts.length>42)return;const r=document.createElement("div");r.className="float-text",r.textContent=i,r.style.color=a,this.floatingLayer.appendChild(r),this.floatingTexts.push({x:e,y:t,z:n,life:.72,maxLife:.72,el:r})}updateFloatingTexts(e){for(let t=this.floatingTexts.length-1;t>=0;t--){const n=this.floatingTexts[t];n.life-=e,n.y+=e*1.45;const{sx:i,sy:a}=this.arena.worldToScreen(n.x,n.y,n.z);n.el.style.left=`${i}px`,n.el.style.top=`${a}px`,n.el.style.opacity=`${Math.max(0,n.life/n.maxLife)}`,n.life<=0&&(n.el.remove(),this.floatingTexts.splice(t,1))}}updateVisualsAndCleanup(e){const t=this.arena.camera.quaternion;for(let n=this.units.length-1;n>=0;n--){const i=this.units[n];if(i.dead){this.arena.scene.remove(i.rig.root),this.unitMap.delete(i.id),this.units.splice(n,1);continue}const{rig:a}=i;a.root.position.set(i.x,0,i.z),a.body.rotation.y=i.facing;const r=Math.hypot(i.vx,i.vz);if(r>.25?(i.walkPhase+=e*(7.5+r*1.1),a.body.position.y=Math.abs(Math.sin(i.walkPhase))*.1,a.leftLeg.rotation.x=Math.sin(i.walkPhase)*.55,a.rightLeg.rotation.x=-Math.sin(i.walkPhase)*.55):(a.body.position.y*=.85,a.leftLeg.rotation.x*=.8,a.rightLeg.rotation.x*=.8),i.swingAnim>0?(i.swingAnim=Math.max(0,i.swingAnim-e*4.5),a.weaponPivot.rotation.x=Math.sin(i.swingAnim*Math.PI)*1.15):a.weaponPivot.rotation.x=0,a.leftWing&&a.rightWing){const o=Math.sin(this.battleElapsed*5.2+i.id)*.42;a.leftWing.rotation.z=o,a.rightWing.rotation.z=-o}if(i.hitFlash>0){i.hitFlash=Math.max(0,i.hitFlash-e);for(let o=0;o<a.hitFlashMeshes.length;o++)a.hitFlashMeshes[o].material.color.setHex(16777215)}else if(i.slowTimer>0)for(let o=0;o<a.hitFlashMeshes.length;o++)a.hitFlashMeshes[o].material.color.setHex(a.originalColors[o]).lerp(new Oe(6211829),.55);else for(let o=0;o<a.hitFlashMeshes.length;o++)a.hitFlashMeshes[o].material.color.setHex(a.originalColors[o]);if(a.hpBarBg&&a.hpBarFill){const o=i.hp<i.maxHp;if(a.hpBarBg.visible=o,o){a.hpBarBg.quaternion.copy(t);const c=Math.max(.01,i.hp/i.maxHp);a.hpBarFill.scale.x=c,a.hpBarFill.position.x=-(1-c)*.43}}}}renderDebugOverlay(){for(this.debugLines&&(this.arena.debugGroup.remove(this.debugLines),this.debugLines.geometry.dispose(),this.debugLines=null);this.debugCellsGroup.children.length>0;)this.debugCellsGroup.remove(this.debugCellsGroup.children[0]);const e=this.grid.cellSize,t=new Un(e-.08,e-.08),n=new tt({color:5424242,transparent:!0,opacity:.14,side:it,depthWrite:!1});for(const a of this.grid.getOccupiedCells()){const r=new Fe(t,n);r.rotation.x=-Math.PI/2,r.position.set((a.cx+.5)*e,.04,(a.cz+.5)*e),this.debugCellsGroup.add(r)}const i=[];for(const a of this.units){if(a.dead||a.faction!=="player"||a.kind==="necromancer"||a.targetId===null)continue;const r=this.unitMap.get(a.targetId);!r||r.dead||i.push(a.x,.45,a.z,r.x,.45,r.z)}if(i.length>0){const a=new Nt;a.setAttribute("position",new pt(i,3));const r=new Cs({color:7921807,transparent:!0,opacity:.65});this.debugLines=new gl(a,r),this.arena.debugGroup.add(this.debugLines)}}clampToArena(e){const t=this.arena.arenaRadius-e.radius-.35,n=Math.hypot(e.x,e.z);n>t&&(e.x=e.x/n*t,e.z=e.z/n*t)}countFaction(e){let t=0;for(let n=0;n<this.units.length;n++)!this.units[n].dead&&this.units[n].faction===e&&t++;return t}countKind(e){let t=0;for(let n=0;n<this.units.length;n++)!this.units[n].dead&&this.units[n].kind===e&&t++;return t}getHudSnapshot(){var r,o,c,l,h,f,u,m,_,g,p,d,b,T,x,C,w;const e=this.player,t=this.units.filter(E=>!E.dead&&E.faction==="player"&&E.golemVariant!==void 0).map(E=>({name:E.golemVariant==="clay"?"Clay Colossus":E.golemVariant==="stone"?"Stone Monolith":"Blood Reaver",hp:E.hp,maxHp:E.maxHp,variant:E.golemVariant})),n=((r=this.campaignState)==null?void 0:r.mode)==="skirmish",i=n?"Milestone 1 Skirmish Arena":`Realm ${((o=this.campaignState)==null?void 0:o.realmLevel)??1}/${((c=this.campaignState)==null?void 0:c.maxRealmLevels)??20} · ${((l=this.activeNode)==null?void 0:l.name)??"Undead Conquest"}`,a=n?`Endless Wave ${this.skirmishWaveNum} • Spatial Hash & Boid Frontline Test`:this.bossSpawned?`Boss Climax • Slay ${((h=this.activeNode)==null?void 0:h.bossName)??"Champion"}`:`Tier ${(((f=this.activeNode)==null?void 0:f.tier)??0)+1} • Wave ${Math.max(1,this.waveIndex)} / ${this.totalWaves}${(u=this.activeNode)!=null&&u.modifier?` • ${this.activeNode.modifier}`:""}`;return{visible:this.running&&!this.paused,mode:((m=this.campaignState)==null?void 0:m.mode)??"campaign",nodeTitle:i,nodeSubtitle:a,royalGold:((_=this.campaignState)==null?void 0:_.royalGold)??0,hp:(e==null?void 0:e.hp)??0,maxHp:(e==null?void 0:e.maxHp)??160,mana:this.mana,maxMana:this.maxMana,skeletonCount:this.countKind("skeleton"),skeletonCap:((g=this.campaignState)==null?void 0:g.skeletonCap)??20,corpseCount:this.corpses.length,enemyCount:this.countFaction("enemy"),stance:this.stance,unlockedSpells:((p=this.campaignState)==null?void 0:p.unlockedSpells)??["magic_missile","firestorm","frost_nova","chain_lightning"],spellLevels:((d=this.campaignState)==null?void 0:d.spellLevels)??{magic_missile:1,firestorm:1,frost_nova:1,chain_lightning:1},spellPower:((b=this.campaignState)==null?void 0:b.spellPower)??1,activeSpell:this.activeSpell,spellCooldowns:{...this.spellCooldowns},teleportCooldown:this.teleportCooldown,shieldCooldown:this.shieldCooldown,shieldActiveTimer:this.shieldActiveTimer,explosionCooldown:this.explosionCooldown,bossName:this.activeBoss&&!this.activeBoss.dead?this.activeBoss.bossName??"Champion":null,bossHp:((T=this.activeBoss)==null?void 0:T.hp)??0,bossMaxHp:((x=this.activeBoss)==null?void 0:x.maxHp)??1,golems:t,gamepadConnected:this.lastGamepadConnected,debugEnabled:this.arena.debugEnabled,muted:Ne.muted,musicMuted:Ne.musicMuted,hpRegen:((C=this.campaignState)==null?void 0:C.hpRegen)??0,soulSiphonHeal:((w=this.campaignState)==null?void 0:w.soulSiphonHeal)??3,cutscene:this.cutsceneBanner}}}class gm{constructor(e,t){F(this,"root");F(this,"toastEl");F(this,"toastTimeout",null);F(this,"nodeTitleEl");F(this,"nodeSubEl");F(this,"purseWrapEl");F(this,"purseValEl");F(this,"purseFillEl");F(this,"bossWrapEl");F(this,"bossNameEl");F(this,"bossFillEl");F(this,"hpFillEl");F(this,"hpValEl");F(this,"manaFillEl");F(this,"manaValEl");F(this,"skelValEl");F(this,"corpseValEl");F(this,"enemyValEl");F(this,"sustainValEl");F(this,"stanceEl");F(this,"gamepadPillEl");F(this,"debugPillEl");F(this,"musicPillEl");F(this,"mutePillEl");F(this,"golemRosterEl");F(this,"controlsHintEl");F(this,"spellDetailEl");F(this,"cutsceneEl");F(this,"cutsceneSpeakerEl");F(this,"cutsceneRoleEl");F(this,"cutsceneQuoteEl");F(this,"spellSlots",new Map);F(this,"teleportCdEl");F(this,"teleportKeyEl");F(this,"shieldCdEl");F(this,"shieldSlotEl");F(this,"shieldKeyEl");F(this,"explosionCdEl");F(this,"explosionKeyEl");this.callbacks=t,this.root=e,this.root.innerHTML=`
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
            <button class="hud-pill" id="hud-music-pill" tabindex="-1" title="Toggle Background Music">Music: On</button>
            <button class="hud-pill" id="hud-mute-pill" tabindex="-1" title="Toggle All Audio">Audio: On</button>
            <button class="hud-pill" id="hud-pause-pill" tabindex="-1" title="Pause & View Progress Map (Esc)">Pause [Esc]</button>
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

      <div class="gothic-panel cutscene-bar" id="hud-cutscene-bar">
        <div class="cutscene-head">
          <div class="cutscene-speaker" id="hud-cutscene-speaker">Boss</div>
          <div class="cutscene-role" id="hud-cutscene-role">Champion</div>
        </div>
        <div class="cutscene-quote" id="hud-cutscene-quote">"..."</div>
        <div class="cutscene-skip">Press Space / Click / A to continue</div>
      </div>

      <div class="gothic-panel controls-hint" id="hud-controls-hint">
        <b>WASD</b> Move • <b>LMB</b> Cast • <b>RMB</b> Teleport<br/>
        <b>MMB / Shift</b> Bone Shield • <b>Space</b> Explode<br/>
        <b>1-4 / Q-E</b> Spells • <b>R</b> Recall • <b>Esc</b> Pause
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
    `,this.nodeTitleEl=e.querySelector("#hud-node-title"),this.nodeSubEl=e.querySelector("#hud-node-sub"),this.purseWrapEl=e.querySelector("#hud-purse-wrap"),this.purseValEl=e.querySelector("#hud-purse-val"),this.purseFillEl=e.querySelector("#hud-purse-fill"),this.bossWrapEl=e.querySelector("#hud-boss-wrap"),this.bossNameEl=e.querySelector("#hud-boss-name"),this.bossFillEl=e.querySelector("#hud-boss-fill"),this.hpFillEl=e.querySelector("#hud-hp-fill"),this.hpValEl=e.querySelector("#hud-hp-val"),this.manaFillEl=e.querySelector("#hud-mana-fill"),this.manaValEl=e.querySelector("#hud-mana-val"),this.skelValEl=e.querySelector("#hud-skel-val"),this.corpseValEl=e.querySelector("#hud-corpse-val"),this.enemyValEl=e.querySelector("#hud-enemy-val"),this.sustainValEl=e.querySelector("#hud-sustain-val"),this.stanceEl=e.querySelector("#hud-stance"),this.gamepadPillEl=e.querySelector("#hud-gamepad-pill"),this.debugPillEl=e.querySelector("#hud-debug-pill"),this.musicPillEl=e.querySelector("#hud-music-pill"),this.mutePillEl=e.querySelector("#hud-mute-pill"),this.golemRosterEl=e.querySelector("#hud-golem-roster"),this.controlsHintEl=e.querySelector("#hud-controls-hint"),this.spellDetailEl=e.querySelector("#hud-spell-detail"),this.cutsceneEl=e.querySelector("#hud-cutscene-bar"),this.cutsceneSpeakerEl=e.querySelector("#hud-cutscene-speaker"),this.cutsceneRoleEl=e.querySelector("#hud-cutscene-role"),this.cutsceneQuoteEl=e.querySelector("#hud-cutscene-quote"),this.toastEl=e.querySelector("#hud-banner-toast"),this.cutsceneEl.addEventListener("click",()=>this.callbacks.onSkipCutscene()),this.gamepadPillEl.addEventListener("click",o=>{o.currentTarget.blur(),this.callbacks.onScanGamepad()}),this.debugPillEl.addEventListener("click",o=>{o.currentTarget.blur(),this.callbacks.onToggleDebug()}),this.musicPillEl.addEventListener("click",o=>{o.currentTarget.blur(),this.callbacks.onToggleMusic()}),this.mutePillEl.addEventListener("click",o=>{o.currentTarget.blur(),this.callbacks.onToggleMute()}),e.querySelector("#hud-pause-pill").addEventListener("click",o=>{o.currentTarget.blur(),this.callbacks.onPause()});const n=e.querySelector("#hud-spell-bar");nn.forEach((o,c)=>{const l=tn[o],h=l.tiers[0],f=document.createElement("div");f.className="spell-slot tier-1",f.title=`${l.name} — ${l.description}`,f.innerHTML=`
        <span class="spell-key">${c+1}</span>
        <span class="spell-cost">${h.manaCost}</span>
        <span class="spell-icon">${l.icon}</span>
        <span class="spell-name">${l.shortName}</span>
        <span class="spell-power">${h.baseDamage}</span>
        <span class="spell-tier-pip">I</span>
        <div class="spell-cd-overlay" style="display: none"></div>
      `,f.addEventListener("click",()=>this.callbacks.onSelectSpell(o)),n.appendChild(f),this.spellSlots.set(o,{el:f,cdEl:f.querySelector(".spell-cd-overlay"),powerEl:f.querySelector(".spell-power"),tierEl:f.querySelector(".spell-tier-pip"),costEl:f.querySelector(".spell-cost")})});const i=document.createElement("div");i.className="spell-slot utility",i.title="Shadow Teleport (RMB / RB) — Blink toward your reticle",i.innerHTML=`
      <span class="spell-key" id="hud-tp-key">RMB</span>
      <span class="spell-cost">14</span>
      <span class="spell-icon">🌀</span>
      <span class="spell-name">Blink</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `,n.appendChild(i),this.teleportKeyEl=i.querySelector("#hud-tp-key"),this.teleportCdEl=i.querySelector(".spell-cd-overlay");const a=document.createElement("div");a.className="spell-slot utility",a.title="Bone Shield (MMB / Shift / LT) — Absorbs incoming hits for 4s",a.innerHTML=`
      <span class="spell-key" id="hud-shield-key">MMB</span>
      <span class="spell-cost">20</span>
      <span class="spell-icon">🦴</span>
      <span class="spell-name">Shield</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `,n.appendChild(a),this.shieldSlotEl=a,this.shieldKeyEl=a.querySelector("#hud-shield-key"),this.shieldCdEl=a.querySelector(".spell-cd-overlay");const r=document.createElement("div");r.className="spell-slot utility",r.title="Corpse Explosion (A / Space) — Detonate corpses near reticle for burst AoE",r.innerHTML=`
      <span class="spell-key" id="hud-explode-key">SPC</span>
      <span class="spell-cost">12</span>
      <span class="spell-icon">💥</span>
      <span class="spell-name">Explode</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `,n.appendChild(r),this.explosionKeyEl=r.querySelector("#hud-explode-key"),this.explosionCdEl=r.querySelector(".spell-cd-overlay")}showBanner(e,t=2600){this.toastEl.textContent=e,this.toastEl.classList.add("show"),this.toastTimeout&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("show")},t)}update(e){if(this.root.style.display=e.visible?"block":"none",!e.visible)return;if(this.nodeTitleEl.textContent=e.nodeTitle,this.nodeSubEl.textContent=e.nodeSubtitle,e.mode==="campaign"){this.purseWrapEl.style.display="block";const o=Math.min(100,Math.max(0,e.royalGold));this.purseValEl.textContent=`${Math.floor(o)}%`,this.purseFillEl.style.width=`${o.toFixed(1)}%`,this.purseFillEl.classList.toggle("danger",o>=75)}else this.purseWrapEl.style.display="none";if(e.bossName){this.bossWrapEl.classList.add("visible"),this.bossNameEl.textContent=e.bossName;const o=Math.max(0,e.bossHp/Math.max(1,e.bossMaxHp)*100);this.bossFillEl.style.width=`${o.toFixed(1)}%`}else this.bossWrapEl.classList.remove("visible");this.hpValEl.textContent=`${Math.ceil(e.hp)}`,this.hpFillEl.style.height=`${Math.max(0,e.hp/Math.max(1,e.maxHp)*100)}%`,this.manaValEl.textContent=`${Math.floor(e.mana)}`,this.manaFillEl.style.height=`${Math.max(0,e.mana/Math.max(1,e.maxMana)*100)}%`,this.skelValEl.textContent=`${e.skeletonCount} / ${e.skeletonCap}`,this.corpseValEl.textContent=`${e.corpseCount}`,this.enemyValEl.textContent=`${e.enemyCount}`,this.sustainValEl.textContent=e.hpRegen>0?`Siphon +${e.soulSiphonHeal} · Regen +${e.hpRegen.toFixed(1)}/s`:`Siphon +${e.soulSiphonHeal}/kill`,this.stanceEl.textContent=e.stance==="aggressive"?"Aggressive Swarm":"Defensive Guard",this.stanceEl.className=`stance-badge ${e.stance}`;for(const o of nn){const c=this.spellSlots.get(o),l=e.unlockedSpells.includes(o),h=e.spellLevels[o]??1,f=_i(o,h),u=Bi(o,h,e.spellPower);c.el.classList.toggle("locked",!l),c.el.classList.toggle("selected",l&&e.activeSpell===o),c.el.classList.toggle("tier-1",h===1),c.el.classList.toggle("tier-2",h===2),c.el.classList.toggle("tier-3",h>=3),c.powerEl.textContent=`${u} DMG`,c.tierEl.textContent=gn[h]??"I",c.costEl.textContent=`${f.manaCost}`,c.el.title=`${f.tierName} · Base Power: ${u} · ${f.summary}`;const m=e.spellCooldowns[o]??0;l&&m>.05?(c.cdEl.style.display="flex",c.cdEl.textContent=m.toFixed(1)):c.cdEl.style.display="none"}const t=e.spellLevels[e.activeSpell]??1,n=_i(e.activeSpell,t),i=Bi(e.activeSpell,t,e.spellPower);this.spellDetailEl.innerHTML=`<strong>${n.tierName}</strong> · Base Power: <strong>${i}</strong> · ${n.summary}`,e.teleportCooldown>.05?(this.teleportCdEl.style.display="flex",this.teleportCdEl.textContent=e.teleportCooldown.toFixed(1)):this.teleportCdEl.style.display="none",this.shieldSlotEl.classList.toggle("selected",e.shieldActiveTimer>0),e.shieldCooldown>.05?(this.shieldCdEl.style.display="flex",this.shieldCdEl.textContent=e.shieldCooldown.toFixed(1)):this.shieldCdEl.style.display="none",e.explosionCooldown>.05?(this.explosionCdEl.style.display="flex",this.explosionCdEl.textContent=e.explosionCooldown.toFixed(1)):this.explosionCdEl.style.display="none";const a=e.cutscene.mode!=="none";this.cutsceneEl.classList.toggle("visible",a),a&&(this.cutsceneEl.style.borderColor=e.cutscene.accentColor,this.cutsceneSpeakerEl.textContent=e.cutscene.speaker,this.cutsceneSpeakerEl.style.color=e.cutscene.accentColor,this.cutsceneRoleEl.textContent=e.cutscene.role,this.cutsceneQuoteEl.textContent=e.cutscene.quote);const r=this.root.querySelector(".hud-bottom");r&&(r.style.opacity=a?"0.08":"1"),e.golems.length>0?(this.golemRosterEl.style.display="block",this.golemRosterEl.innerHTML='<div class="golem-roster-title">Golem Lieutenants</div>'+e.golems.map(o=>{const c=Math.max(0,o.hp/Math.max(1,o.maxHp)*100),l=o.variant==="clay"?"#b37a42":o.variant==="stone"?"#67b7cc":"#c93338";return`
              <div class="golem-item">
                <div class="golem-item-head">
                  <span>${o.name}</span>
                  <span>${Math.ceil(o.hp)}/${o.maxHp}</span>
                </div>
                <div class="golem-hp-bar">
                  <div class="golem-hp-fill" style="width:${c.toFixed(0)}%;background:${l}"></div>
                </div>
              </div>
            `}).join("")):this.golemRosterEl.style.display="none",this.gamepadPillEl.textContent=e.gamepadConnected?"Gamepad Ready":"KB + Mouse",this.gamepadPillEl.classList.toggle("gamepad-on",e.gamepadConnected),this.debugPillEl.classList.toggle("active",e.debugEnabled),this.musicPillEl.textContent=e.musicMuted?"Music: Off":"Music: On",this.mutePillEl.textContent=e.muted?"Audio: Off":"Audio: On",e.gamepadConnected?(this.teleportKeyEl.textContent="RB",this.shieldKeyEl.textContent="LT",this.explosionKeyEl.textContent="A",this.controlsHintEl.innerHTML=`
        <b>L-Stick</b> Move • <b>R-Stick</b> Aim • <b>RT</b> Cast<br/>
        <b>RB</b> Teleport • <b>LT</b> Shield • <b>LB/Y</b> Spells<br/>
        <b>A</b> Explode • <b>B</b> Recall • <b>Start</b> Pause
      `):(this.teleportKeyEl.textContent="RMB",this.shieldKeyEl.textContent="MMB",this.explosionKeyEl.textContent="SPC",this.controlsHintEl.innerHTML=`
        <b>WASD</b> Move • <b>LMB</b> Cast • <b>RMB</b> Teleport<br/>
        <b>MMB / Shift</b> Bone Shield • <b>Space</b> Explode<br/>
        <b>1-4 / Q-E</b> Spells • <b>R</b> Recall • <b>Esc</b> Pause
      `)}}function vs(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),n=e%60;return`${t}:${n.toString().padStart(2,"0")}`}function pn(s){return s>=1e6?`${(s/1e6).toFixed(1)}M`:s>=1e4?`${(s/1e3).toFixed(1)}k`:`${Math.round(s).toLocaleString()}`}class _m{constructor(e,t){F(this,"isOpen",!1);F(this,"isPauseOpen",!1);F(this,"openedAt",0);F(this,"focusIndex",0);F(this,"padStatusEl",null);this.root=e,this.callbacks=t}canInteract(){return performance.now()-this.openedAt>=350}markOpened(e=!1){this.isOpen=!0,this.isPauseOpen=e,this.openedAt=performance.now(),this.focusIndex=0,this.root.classList.add("active")}hide(){this.isOpen=!1,this.isPauseOpen=!1,this.padStatusEl=null,this.root.innerHTML="",this.root.classList.remove("active")}getFocusableButtons(){return Array.from(this.root.querySelectorAll("button")).filter(e=>!e.disabled)}applyGamepadHighlight(e){this.getFocusableButtons().forEach((n,i)=>{n.classList.toggle("gamepad-focus",e&&i===this.focusIndex)})}handleMenuGamepad(e){var n;if(!this.isOpen||(this.padStatusEl&&(e.connected?(this.padStatusEl.textContent=`🎮 Controller Connected: ${e.gamepadName} (D-Pad/Stick to select, A to confirm)`,this.padStatusEl.className="title-pad-status connected"):(this.padStatusEl.textContent="No gamepad active — connect a controller and press any button (A / Trigger) to wake it",this.padStatusEl.className="title-pad-status")),!e.connected))return;const t=this.getFocusableButtons();if(t.length!==0){if(this.focusIndex>=t.length&&(this.focusIndex=0),e.pauseToggle&&this.isPauseOpen&&this.canInteract()){this.callbacks.onResumePause();return}e.navDelta!==0?(this.focusIndex=(this.focusIndex+e.navDelta+t.length)%t.length,this.applyGamepadHighlight(!0)):e.confirm&&this.canInteract()?(this.applyGamepadHighlight(!0),(n=t[this.focusIndex])==null||n.click()):this.applyGamepadHighlight(!0)}}showPauseMenu(e,t,n,i){this.markOpened(!0),this.padStatusEl=null;const a=e.totalTiers===7,r=Math.min(100,Math.round(e.realmLevel/e.maxRealmLevels*100)),o=nn.map(m=>`${tn[m].icon}${gn[e.spellLevels[m]??1]}`).join(" · "),c=sn[e.activeKingElement];let l="";if(e.mode==="campaign"&&e.nodes.length>0){const m=p=>{const d=a?8:11,b=a?84:78,T=Math.max(1,e.totalTiers-1);return{x:d+p.tier/T*b,y:[21,50,79][p.lane]??50}},_=new Map(e.nodes.map(p=>[p.id,p])),g=[];for(const p of e.nodes){const d=m(p);for(const b of p.nextIds){const T=_.get(b);if(!T)continue;const x=m(T),C=p.cleared?"#4fa866":"#4a413b";g.push(`<line x1="${d.x}%" y1="${d.y}%" x2="${x.x}%" y2="${x.y}%" stroke="${C}" stroke-width="2" stroke-dasharray="5,5" />`)}}l=`
        <div class="realm-progress-wrap" style="margin:0">
          <div class="realm-progress-head">
            <span>Realm ${e.realmLevel} / ${e.maxRealmLevels} · ${e.activeRegionName} (${c.icon} ${e.activeKingName})</span>
            <span>${r}% to Omniking</span>
          </div>
          <div class="realm-progress-track">
            <div class="realm-progress-fill" style="width:${r}%"></div>
          </div>
        </div>
        <div class="map-canvas-wrap" id="pause-map-stage" style="height:290px">
          <svg class="map-svg">${g.join("")}</svg>
        </div>
      `}else l=`
        <div class="run-build-strip" style="margin:6px 0">
          <div>Mode: <strong>Endless Skirmish (Milestone 1)</strong></div>
          <div>Defenders Slain: <strong>${pn(e.totalKills)}</strong></div>
          <div>Skeletons Raised: <strong>${pn(e.corpsesRaised)}</strong></div>
          <div>Time: <strong>${vs(e.runTimeSeconds)}</strong></div>
        </div>
      `;this.root.innerHTML=`
      <div class="overlay-backdrop">
        <div class="gothic-panel pause-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Game Paused · Run Progress</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                Press <strong>Escape</strong> to resume battle.
              </div>
            </div>
            <div class="map-stats">
              <div>Kings Slain: <strong style="color:#ffd166">${e.kingsSlain}</strong></div>
              <div>Dragons: <strong>${e.dragonsSlain}</strong></div>
              <div>Kills: <strong>${pn(e.totalKills)}</strong></div>
              <div>Spells: <strong>${o}</strong></div>
              <div>Time: <strong>${vs(e.runTimeSeconds)}</strong></div>
            </div>
          </div>

          ${l}

          <div class="pause-actions">
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="gothic-btn primary" id="btn-pause-resume">Resume Battle [Esc]</button>
              <button class="gothic-btn" id="btn-pause-music">Music: ${n?"Off":"On"}</button>
              <button class="gothic-btn" id="btn-pause-mute">All Audio: ${i?"Off":"On"}</button>
            </div>
            <button class="gothic-btn" id="btn-pause-title">Abandon Run (Title)</button>
          </div>
        </div>
      </div>
    `;const h=this.root.querySelector("#pause-map-stage");if(h&&e.mode==="campaign"){const m=_=>{const g=a?8:11,p=a?84:78,d=Math.max(1,e.totalTiers-1);return{x:g+_.tier/d*p,y:[21,50,79][_.lane]??50}};for(const _ of e.nodes){const g=m(_),p=Ir[_.type],d=_.type==="dragon_lair"&&_.dragonElement?bs[_.dragonElement]:null,b=_.type==="castle"&&_.kingElement?sn[_.kingElement]:null,T=(t==null?void 0:t.id)===_.id,x=document.createElement("div");x.className=`map-node-btn compact ${T?"current-battle":_.cleared?"cleared":"locked"}`,x.style.left=`${g.x}%`,x.style.top=`${g.y}%`,x.style.cursor="default",x.innerHTML=`
          <div class="node-icon">${d?`${d.icon}🐉`:b?`${b.icon}👑`:p.icon}</div>
          <div class="node-name">${_.name}</div>
          <div class="node-reward-tag">${T?"⚔ IN BATTLE":_.cleared?"✓ Cleared":d?d.label:p.label}</div>
        `,h.appendChild(x)}}this.root.querySelector("#btn-pause-resume").addEventListener("click",()=>{this.callbacks.onResumePause()});const f=this.root.querySelector("#btn-pause-music");f.addEventListener("click",()=>{const m=this.callbacks.onToggleMusic();f.textContent=`Music: ${m?"Off":"On"}`});const u=this.root.querySelector("#btn-pause-mute");u.addEventListener("click",()=>{const m=this.callbacks.onToggleMute();u.textContent=`All Audio: ${m?"Off":"On"}`}),this.root.querySelector("#btn-pause-title").addEventListener("click",()=>{this.callbacks.onReturnTitle()})}buildTitleEmbersHtml(){const e=[];for(let t=0;t<28;t++){const n=t*37%98+1,i=3+t%4*2,a=3.2+t%6*.85,r=-(t*.63%a),o=(t%2===0?1:-1)*(16+t%5*14);e.push(`<span class="fire-ember" style="left:${n}%;width:${i}px;height:${i}px;animation-duration:${a.toFixed(2)}s;animation-delay:${r.toFixed(2)}s;--drift:${o}px;"></span>`)}return`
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
    `,this.padStatusEl=this.root.querySelector("#title-pad-status"),this.root.querySelector("#btn-start-easy").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("easy")}),this.root.querySelector("#btn-start-campaign").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("standard")}),this.root.querySelector("#btn-start-skirmish").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartSkirmish()})}showWorldMap(e){this.markOpened(),this.padStatusEl=null;const t=Vl(e),n=e.totalTiers===7,i=sn[e.activeKingElement],a=Math.round((e.realmLevel-1)*24),r=u=>{const m=n?8:11,_=n?84:78,g=Math.max(1,e.totalTiers-1);return{x:m+u.tier/g*_,y:[21,50,79][u.lane]??50}},o=n?["I · Outskirts","II · Hamlets","III · Borders","IV · Provinces","V · Heartland","VI · Bastion","VII · Capital"]:["Tier I · Outskirts","Tier II · Borderlands","Tier III · Provinces","Tier IV · Heartland","Tier V · Capital"],c=new Map(e.nodes.map(u=>[u.id,u])),l=[];for(const u of e.nodes){const m=r(u);for(const _ of u.nextIds){const g=c.get(_);if(!g)continue;const p=r(g),d=u.cleared&&t.has(g.id)||u.id===e.currentNodeId&&t.has(g.id),b=d?"#d4a644":u.cleared?"#4fa866":"#4a413b",T=d?"":'stroke-dasharray="5,5"';l.push(`<line x1="${m.x}%" y1="${m.y}%" x2="${p.x}%" y2="${p.y}%" stroke="${b}" stroke-width="${d?3:2}" ${T} />`)}}const h=nn.map(u=>`${tn[u].icon}${gn[e.spellLevels[u]??1]}`).join(" ");this.root.innerHTML=`
      <div class="overlay-backdrop">
        <div class="gothic-panel map-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Realm ${e.realmLevel} / ${e.maxRealmLevels} · ${e.activeRegionName}</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                Ruler: <strong style="color:${i.color}">${i.icon} ${e.activeKingName} (${i.label})</strong>
                ${a>0?` · Enemy Scaling: <strong style="color:#e6765c">+${a}% HP</strong>`:""}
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
            ${o.map(u=>`<div>${u}</div>`).join("")}
          </div>

          <div class="map-canvas-wrap" id="map-nodes-stage">
            <svg class="map-svg">${l.join("")}</svg>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              ${e.golems.length>0?`Active Golems: ${e.golems.map(u=>`${u.name} (${u.hp}/${u.maxHp})`).join(" · ")}`:"Conquer a Foundry Garrison to forge a persistent Golem, or slay Dragons to upgrade elemental spells."}
            </div>
            <button class="gothic-btn" id="btn-map-title">Abandon Run</button>
          </div>
        </div>
      </div>
    `;const f=this.root.querySelector("#map-nodes-stage");for(const u of e.nodes){const m=r(u),_=Ir[u.type],g=u.type==="dragon_lair"&&u.dragonElement?bs[u.dragonElement]:null,p=u.type==="castle"&&u.kingElement?sn[u.kingElement]:null,d=t.has(u.id),b=document.createElement("button"),T=g?`dragon-${u.dragonElement}`:"",x=p&&u.kingElement==="omni"?"omni-node":p?`dragon-${u.kingElement}`:"";b.className=`map-node-btn ${n?"compact":""} ${u.type==="castle"?"boss":""} ${T} ${x} ${u.cleared?"cleared":d?"available":"locked"}`,b.style.left=`${m.x}%`,b.style.top=`${m.y}%`,b.disabled=!d,b.innerHTML=`
        <div class="node-icon">${g?`${g.icon}🐉`:p?`${p.icon}👑`:_.icon}</div>
        <div class="node-name">${u.name}</div>
        <div class="node-type">${g?g.label:p?p.label:_.label}</div>
        <div class="node-reward-tag">${u.cleared?"Conquered":g?g.rewardTag:p?p.boonSummary:_.rewardSummary}</div>
      `,d&&b.addEventListener("click",()=>{this.canInteract()&&this.callbacks.onSelectNode(u)}),f.appendChild(b)}this.root.querySelector("#btn-map-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}showRegionMap(e){this.markOpened(),this.padStatusEl=null;const t=Gl(e),n=152,i=88,a=i*2+(e.maxRealmLevels-1)*n,r=[22,54,83],o=g=>({x:i+(g.level-1)*n,yPct:r[g.lane]??54}),c=new Map(e.regionAtlas.map(g=>[g.id,g])),l=[];for(const g of e.regionAtlas){const p=o(g);for(const d of g.nextIds){const b=c.get(d);if(!b)continue;const T=o(b),x=g.id===e.currentRegionId&&t.has(b.id),C=x?"#ffd166":g.cleared&&b.cleared?"#4fa866":"#4a413b",w=x?"":'stroke-dasharray="6,5"';l.push(`<line x1="${p.x}" y1="${p.yPct}%" x2="${T.x}" y2="${T.yPct}%" stroke="${C}" stroke-width="${x?3.5:2}" ${w} />`)}}const h=[],f=Math.min(e.maxRealmLevels,e.realmLevel+1);for(let g=1;g<=e.maxRealmLevels;g++){const p=i+(g-1)*n,d=g===e.maxRealmLevels?"omni":g===f?"current":"";h.push(`<div class="atlas-level-tag ${d}" style="left:${p}px">${g===e.maxRealmLevels?"LVL 20 · OMNIKING":`REALM ${g}`}</div>`)}const u=nn.map(g=>`${tn[g].icon}${gn[e.spellLevels[g]??1]}`).join(" ");this.root.innerHTML=`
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
              <div>Spells: <strong>${u}</strong></div>
            </div>
          </div>

          <div class="atlas-scroll-wrap" id="atlas-scroll">
            <div class="atlas-inner" id="atlas-stage" style="width:${a}px">
              <svg class="map-svg" width="${a}" height="365">${l.join("")}</svg>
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
    `;const m=this.root.querySelector("#atlas-stage");for(const g of e.regionAtlas){const p=o(g),d=sn[g.element],b=t.has(g.id),T=g.id===e.currentRegionId,x=document.createElement("button"),C=g.element==="omni"?"omni-node":`dragon-${g.element}`;x.className=`map-node-btn compact ${C} ${g.cleared?"cleared":b?"available":"locked"}`,x.style.left=`${p.x}px`,x.style.top=`${p.yPct}%`,x.disabled=!b,x.innerHTML=`
        <div class="node-icon">${d.icon}</div>
        <div class="node-name">${g.name}</div>
        <div class="node-type" style="color:${b||T?d.color:""}">${d.label}</div>
        <div class="node-reward-tag">${g.cleared?"Conquered":g.element==="omni"?"Final Boss":`+${(g.level-1)*24}% HP`}</div>
      `,b&&x.addEventListener("click",()=>{this.canInteract()&&this.callbacks.onSelectRegion(g)}),m.appendChild(x)}const _=this.root.querySelector("#atlas-scroll");if(_){const g=i+(f-1)*n-_.clientWidth*.42;_.scrollLeft=Math.max(0,g)}this.root.querySelector("#btn-atlas-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}showRewards(e,t,n=!1){this.markOpened(),this.padStatusEl=null,this.root.innerHTML=`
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
    `;const i=this.root.querySelector("#reward-cards");t.forEach(a=>{const r=document.createElement("button");r.className="reward-card",r.innerHTML=`
        <div class="reward-card-icon">${a.icon}</div>
        <div class="reward-card-title">${a.title}</div>
        <div class="reward-card-desc">${a.description}</div>
        <div class="reward-card-tag">${a.tag}</div>
      `,r.addEventListener("click",()=>{this.canInteract()&&this.callbacks.onPickReward(a,n)}),i.appendChild(r)})}showVictory(e){this.markOpened(),this.padStatusEl=null;const t=nn.map(n=>`${tn[n].icon} ${gn[e.spellLevels[n]??1]}`).join(" · ");this.root.innerHTML=`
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
            <div class="run-stat-box"><div class="run-stat-label">Time</div><div class="run-stat-value">${vs(e.runTimeSeconds)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Towns Conquered</div><div class="run-stat-value">${e.conqueredCount}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Defenders Slain</div><div class="run-stat-value">${pn(e.totalKills)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Skeletons Raised</div><div class="run-stat-value">${pn(e.corpsesRaised)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Damage Dealt</div><div class="run-stat-value">${pn(e.totalDamageDealt)}</div></div>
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
    `,this.root.querySelector("#btn-win-again").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign(e.difficulty)}),this.root.querySelector("#btn-win-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}showDefeat(e,t){this.markOpened(),this.padStatusEl=null;const n=Math.min(100,Math.round(t.realmLevel/t.maxRealmLevels*100)),i=nn.map(r=>`${tn[r].icon} ${gn[t.spellLevels[r]??1]}`).join(" · "),a=t.conqueredRegions.length>0?t.conqueredRegions.slice(-5).join(" → "):`${t.activeRegionName} (Realm ${t.realmLevel})`;this.root.innerHTML=`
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
            <div class="run-stat-box"><div class="run-stat-label">Defenders Slain</div><div class="run-stat-value">${pn(t.totalKills)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Skeletons Raised</div><div class="run-stat-value">${pn(t.corpsesRaised)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Damage Dealt</div><div class="run-stat-value">${pn(t.totalDamageDealt)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Time Survived</div><div class="run-stat-value">${vs(t.runTimeSeconds)}</div></div>
          </div>

          <div class="run-build-strip">
            <div>Spells: <strong>${i}</strong></div>
            <div>Spell Power: <strong>${Math.round(t.spellPower*100)}%</strong></div>
            <div>Skeleton Cap: <strong>${t.skeletonCap}</strong></div>
            <div>Sustain: <strong>+${t.soulSiphonHeal}/kill · +${t.hpRegen.toFixed(1)}/s</strong></div>
            <div>Golems: <strong>${t.golems.length}</strong></div>
            <div style="width:100%;font-size:11px;border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">
              Conquest Trail: <strong>${a}</strong>
            </div>
          </div>

          <div class="title-actions">
            <button class="gothic-btn necro" id="btn-retry-easy">7-Tier Easy</button>
            <button class="gothic-btn primary" id="btn-retry-campaign">5-Tier Standard</button>
            <button class="gothic-btn" id="btn-lose-title">Title Screen</button>
          </div>
        </div>
      </div>
    `,this.root.querySelector("#btn-retry-easy").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("easy")}),this.root.querySelector("#btn-retry-campaign").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onStartCampaign("standard")}),this.root.querySelector("#btn-lose-title").addEventListener("click",()=>{this.canInteract()&&this.callbacks.onReturnTitle()})}}const wl=document.getElementById("game-canvas"),vm=document.getElementById("floating-layer"),xm=document.getElementById("hud-root"),Mm=document.getElementById("overlay-root"),Al=new dm(wl),Rt=new $l(Al,wl);let je=xa("campaign");function Tr(){if(It.running){if(Mt.isPauseOpen){Rt.resetAll(),Mt.hide(),It.paused=!1;return}!Mt.isOpen&&!It.paused&&(Rt.resetAll(),It.paused=!0,Mt.showPauseMenu(je,It.activeNode,Ne.musicMuted,Ne.muted))}}Rt.onPauseToggle=Tr;const br=new gm(xm,{onSelectSpell:s=>It.setActiveSpell(s),onToggleDebug:()=>It.toggleDebug(),onToggleMute:()=>{Ne.toggleMute()},onToggleMusic:()=>{Ne.unlockAndStartMusic(),Ne.toggleMusic()},onPause:()=>Tr(),onScanGamepad:()=>{Rt.scanGamepads(),br.showBanner(Rt.getDiagnosticsMessage(),3400)},onSkipCutscene:()=>It.skipCutscene()}),It=new mm(Al,Rt,vm,{onBanner:s=>br.showBanner(s),onNodeVictory:s=>Sm(s),onDefeat:s=>{Rt.resetAll(),Ne.setMusicMood("title"),Mt.showDefeat(s,je)}}),Mt=new _m(Mm,{onStartCampaign:s=>{Rt.resetAll(),Ne.unlockAndStartMusic(),Ne.setMusicMood("title"),je=xa("campaign",s),Mt.showWorldMap(je)},onStartSkirmish:()=>{Rt.resetAll(),Ne.unlockAndStartMusic(),je=xa("skirmish"),Mt.hide(),It.startBattle(je,null)},onSelectNode:s=>{if(Rt.resetAll(),Ne.unlockAndStartMusic(),s.tier>0){const e=je.difficulty==="easy"?5:8;je.royalGold=Math.min(95,je.royalGold+e)}Mt.hide(),It.startBattle(je,s)},onSelectRegion:s=>{Rt.resetAll(),Hl(je,s),Mt.showWorldMap(je)},onPickReward:(s,e)=>{Rt.resetAll(),s.apply(je),je.startingSkeletons=Math.min(je.skeletonCap,Math.max(je.startingSkeletons,Math.ceil(je.skeletonCap*.65))),e?Mt.showRegionMap(je):Mt.showWorldMap(je)},onResumePause:()=>Tr(),onToggleMusic:()=>(Ne.unlockAndStartMusic(),Ne.toggleMusic()),onToggleMute:()=>Ne.toggleMute(),onReturnTitle:()=>{Rt.resetAll(),Ne.setMusicMood("title"),It.startBackgroundShowcase(),Mt.showTitle()}});function Sm(s){if(!s)return;if(Rt.resetAll(),s.cleared=!0,je.currentNodeId=s.id,je.lastClearedTier=s.tier,je.conqueredCount++,s.type==="castle"){je.kingsSlain++;const t=je.regionAtlas.find(i=>i.id===je.currentRegionId);if(t){t.cleared=!0;const i=sn[t.element];je.conqueredRegions.push(`Lvl ${t.level} ${t.name} (${i.icon})`)}if(s.kingElement==="omni"||je.realmLevel>=je.maxRealmLevels){Mt.showVictory(je);return}const n=Wl(je);Mt.showRewards(s,n,!0);return}const e=Xl(s,je);Mt.showRewards(s,e,!1)}It.startBackgroundShowcase();Mt.showTitle();let Go=performance.now();function Rl(s){const e=(s-Go)/1e3;if(Go=s,Mt.isOpen){const t=Rt.pollMenuGamepad();Mt.handleMenuGamepad(t)}It.update(e),br.update(It.getHudSnapshot()),requestAnimationFrame(Rl)}requestAnimationFrame(Rl);
