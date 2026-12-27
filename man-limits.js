// Published MAN guidance is distinct from an installed vessel alarm setting.
export const ruleRevision='MAN-2026-12-27';
const manualMC='https://www.scribd.com/document/772561447/Vol-I-Operation-50-108MCC-Edditon-4-Rev1';
const manualME='https://www.scribd.com/document/940024047/ME-B-English';
const guide='https://www.easymanua.ls/man/bandw-s50me-b9-3-tii/manual';
export const manSources={
 balance:{kind:'MAN documented guidance',label:'MAN MC/MC-C M90901 pp.1–2; ME 6345-0310 §2.1: Pmax ±3 bar, Pi ±0.5 bar from cylinder mean',url:'https://pdfcoffee.com/s60mc-c-01-pdf-free.html'},
 compression:{kind:'MAN training guidance',label:'MAN Engine Performance, 07.06.2018, slide 48: Pcomp balancing ±3 bar',url:'https://www.scribd.com/document/934230086/01-Engine-Performance-Analysis'},
 exhaust:{kind:'MAN automation guidance',label:'MAN MC/MC-C 701-02 ed.0009 p.11: cylinder exhaust deviation ±50°C alarm; confirm installed settings',url:manualMC},
 riseMC:{kind:'MAN MC/MC-C guidance',label:'MAN MC/MC-C 706-02 §2.1.D: maximum pressure rise 35 bar',url:manualMC},
 riseME:{kind:'MAN ME guidance',label:'MAN 6345-0310-0002 §2.1.4: maximum pressure rise 40 bar; engine-specific instructions prevail',url:manualME},
 filter:{kind:'MAN maintenance guidance',label:'MAN 6345-0310 §3.1.3: air-filter pressure drop +50% at corresponding scavenge pressure',url:manualME},
 cooler:{kind:'MAN maintenance guidance',label:'MAN 6345-0310 §4.2: approximately 50% change from clean air-cooler reference at corresponding scavenge pressure',url:manualME},
 fuel:{kind:'MAN maintenance guidance',label:'MAN 6345-0310 §2.1.5: about +10% fuel index at corresponding Pi; fuel properties also affect index',url:manualME},
 scav:{kind:'MAN published alarm guidance',label:'MAN Influence of ambient temperature conditions p.19: scavenge receiver alarm 65°C; installed alarm takes precedence',url:'https://www.man-es.com/docs/default-source/marine/tools/5510-0074-03.pdf'},
 backPressure:{kind:'MAN project guidance',label:'MAN Project Guide §15.05: static back pressure <350 mmWC at SMCR; 300 mmWC is a design recommendation',url:guide+'?p=247'},
 oilMC:{kind:'MAN automation guidance',label:'MAN MC/MC-C 701-02 ed.0009 pp.3–4: model-specific inlet oil pressures; gauge 1.8 m above crankshaft centreline',url:manualMC},
 oilTemp:{kind:'MAN operating guidance',label:'MAN MC/MC-C 701-02 p.3 / S50ME-B9.3 Project Guide §8.05 p.179: inlet system oil 40–47°C',url:guide+'?p=179'},
 speed:{kind:'MAN conditional speed guidance',label:'MAN Project Guide §2.04 p.35: standard continuous ceiling 105% SMCR rpm; approved load diagram and barred ranges apply',url:guide+'?p=35'},
 water:{kind:'MAN cooling design reference',label:'MAN Project Guide §11.03 / §12.04: 36°C central FW / 32°C seawater; design conditions, not alarm limits',url:'https://studylib.net/doc/28432678/man-bandw-s50me-b9.3-tii-project-manual'},
 ambient:{kind:'MAN tropical design reference',label:'MAN Project Guide §12.04 p.214: ambient air 45°C; design reference, not an operating alarm',url:guide+'?p=214'},
 sfoc:{kind:'MAN conditional guarantee guidance',label:'MAN Project Guide §2.08 p.46: 5% / 6% / 7% at the applicable corrected contractual guarantee point',url:guide+'?p=46'},
 company:{kind:'Company reference',label:'Configured company monitoring reference; not a verified MAN acceptance limit'},
 vessel:{kind:'Vessel-supplied limit',label:'Installed manual / nameplate or alarm list supplied in report verification'}
};
export function engineGroup(profile){
 const family=String(profile?.family||'').toUpperCase();
 if(['S50MC-C','S70MC','S70MC-C'].includes(family))return 'MC';
 if(['S50ME-B','S60ME-C'].includes(family))return 'ME';
 return null;
}
export function policyRules(profile){
 const group=engineGroup(profile);if(!group)return {};
 return {cylPi:0.5,cylPmax:3,cylPcomp:3,cylEgt:50,cylFuelIndex:3,drop:150,fuelIndex:110,riseMax:group==='MC'?35:40,approachPercent:50,scavAlarmGuidance:65,bpMax:350};
}
export function migrateFleetRules(state,profiles){
 if(state.ruleRevision!==ruleRevision){
  for(const [id,p] of Object.entries(profiles))state.rules[id]={...(state.rules[id]||{}),...policyRules(p)};
  state.ruleRevision=ruleRevision;
 }
 return state;
}
export function oilGuidance(profile){
 return {S50MCC:[2.0,2.3,1.6],S70MC:[2.1,2.4,1.7],S70MCC:[2.2,2.5,1.8]}[String(profile.family).replace(/[^A-Z0-9]/g,'')]||null;
}
export function cylinderEvidence(profile,id){
 if(!engineGroup(profile))return manSources.company;
 return id==='pcomp'?manSources.compression:id==='fuelIndex'?{...manSources.company,label:'Company cylinder pump-index tolerance ±3 in the reported units'}:id==='egt'&&engineGroup(profile)==='ME'?{...manSources.company,label:'Company cylinder exhaust tolerance ±50°C from mean'}:id==='egt'?manSources.exhaust:engineGroup(profile)==='ME'?{...manSources.balance,label:'MAN 6345-0310-0002 §2.1.2 / §2.1.4: Pi ±0.5 bar and Pmax ±3 bar from cylinder mean',url:manualME}:manSources.balance;
}
const numeric=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
export function applyManLimits(rows,report,rules,referenceLoad){
 const p=report.profile,group=engineGroup(p);if(!group)return;
 const c=report.context||{},v=report.values,atReferenceLoad=Math.abs(report.load-referenceLoad)<=0.5;
 const comparable=atReferenceLoad&&c.referenceComparable===true;
 const row=id=>rows.find(x=>x.id===id);
 function set(id,source,details){const x=row(id);if(!x)return;Object.assign(x,details,{ruleBasis:source.kind,evidence:source});if(x.actual===null)x.status='Missing input';}
 function referenceOnly(id,source,summary){set(id,source,{status:'Reference only',limit:summary,guidanceSummary:summary});}
 // A nearest-load observation remains visible but is not a maker acceptance test.
 for(const id of ['pi','pmax','pcomp','egt']){const x=row(id);if(!x)continue;const unit=id==='egt'?'°C':'bar';set(id,manSources.company,{status:!comparable?'Reference only':x.reference===null?'Missing reference':Math.abs(x.actual-x.reference)>rules[id]+1e-9?'Warning':'Within reference',limit:`Company ±${rules[id]} ${unit} vs shop test`,guidanceSummary:`Company ±${rules[id]} ${unit} vs shop test${comparable?'':'; comparison basis pending'}.`});}
 const riseSource=group==='MC'?manSources.riseMC:manSources.riseME;
 const cylinderRises=(report.cylinders.pmax||[]).map((value,i)=>value===null||report.cylinders.pcomp?.[i]===null?null:value-report.cylinders.pcomp[i]).filter(Number.isFinite),maxRise=Math.max(v.rise??-Infinity,...cylinderRises);
 set('rise',riseSource,{status:maxRise>rules.riseMax+1e-9?'Warning':'Within guidance',limit:`≤ ${rules.riseMax} bar (${group} guidance)`,guidanceSummary:`MAN ${group}: ≤${rules.riseMax} bar${maxRise>rules.riseMax+1e-9?'; highest cylinder '+maxRise.toFixed(1)+' bar':''}.`,note:'Maximum pressure-rise guidance applies to individual cylinders as well as the displayed mean. Confirm installed engine instructions.'});
 const installedAlarm=numeric(c.scavAlarm),alarm=installedAlarm>0?installedAlarm:65;
 set('scavTemp',installedAlarm>0?manSources.vessel:manSources.scav,{status:v.scavTemp>=alarm?(installedAlarm>0?'Critical':'Warning'):'Within guidance',limit:`${installedAlarm>0?'Vessel':'MAN published'} alarm ≥${alarm}°C`,guidanceSummary:`${installedAlarm>0?'Vessel':'MAN published'} alarm: ${alarm}°C.`,note:installedAlarm>0?'Vessel-supplied alarm.':'Published MAN guidance; installed alarm not yet confirmed.'});
 for(let i=1;i<=(p.unitCount||1);i++){
  const s=i===1?'':'2';
  for(const [base,source] of [['filterDrop',manSources.filter],['coolerDrop',manSources.cooler]]){const x=row(base+s);if(!x)continue;set(base+s,source,{status:!comparable?'Review basis':!(x.reference>0)?'Missing reference':x.actual>x.reference*1.5+1e-9?'Warning':'Within guidance',limit:'≤150% of clean reference at corresponding scavenge pressure',guidanceSummary:`MAN: clean reference +50%${comparable?'':'; comparison basis pending'}.`});}
  const approach=row('approach'+s);if(approach){const baseline=numeric(c['cleanApproach'+s]),ready=c.coolerComparable===true&&baseline>0;set(approach.id,manSources.cooler,{status:!ready?'Review basis':approach.actual>baseline*1.5+1e-9?'Warning':'Within guidance',limit:'≤150% of clean approach at corresponding scavenge pressure',guidanceSummary:`MAN: clean approach +50%${ready?'':'; clean baseline pending'}.`});}
  const bp=row('backPressure'+s);if(bp){const ready=c.backPressureVerified===true&&Math.abs(report.load-100)<=0.5;set(bp.id,manSources.backPressure,{status:!ready?'Review basis':bp.actual>=350?'Warning':'Within guidance',limit:'<350 mmWC at SMCR, static after T/C',guidanceSummary:`MAN: <350 mmWC at SMCR${ready?'':'; measuring point / load pending'}.`});}
  referenceOnly('airOut'+s,manSources.cooler,'Use Air out − CW inlet; see air-cooler approach.');
  const circuit=c.coolingCircuit,waterReady=c.coolingCircuitVerified===true&&['central-fw','seawater'].includes(circuit),waterLimit=circuit==='central-fw'?36:32;
  set('cwIn'+s,manSources.water,{status:waterReady?(v['cwIn'+s]>waterLimit?'Warning':'Within design reference'):'Reference only',limit:waterReady?`Design inlet ${waterLimit}°C`:'Design inlet 36°C FW / 32°C SW; circuit pending',guidanceSummary:waterReady?`Design reference: ${waterLimit}°C; not an alarm.`:'Design: 36°C FW / 32°C SW; circuit pending.'});
  const cwOut=row('cwOut'+s),cwIn=row('cwIn'+s),waterRise=numeric(c['cleanWaterRise'+s]);
  if(cwOut){const actualRise=cwOut.actual===null||cwIn?.actual===null?null:cwOut.actual-cwIn.actual,ready=c.coolerComparable===true&&waterRise>0;set(cwOut.id,manSources.cooler,{status:actualRise===null?'Missing input':!ready?'Review basis':Math.abs(actualRise-waterRise)>waterRise*0.5+1e-9?'Warning':'Within guidance',limit:'Cooler water temperature rise: approximately ±50% of clean reference',guidanceSummary:ready?`Water rise ${actualRise?.toFixed(1)??'—'}°C; clean ${waterRise.toFixed(1)}°C; MAN ±50%.`:'Water-temperature rise: clean reference pending; no fixed outlet limit.'});}
  referenceOnly('airBefore'+s,manSources.ambient,'Tropical design reference: 45°C; not an alarm.');
 }
 const fuel=row('fuelIndex');if(fuel){const pi=row('pi'),ready=comparable&&pi?.actual!==null&&pi?.reference!==null;set('fuelIndex',manSources.fuel,{status:!ready?'Review basis':!(fuel.reference>0)?'Missing reference':fuel.actual>fuel.reference*1.1+1e-9?'Warning':'Within guidance',limit:'About +10% at corresponding Pi; check fuel properties',guidanceSummary:`MAN: about +10% at corresponding Pi${ready?'':'; comparison basis pending'}.`});}
 const oil=oilGuidance(p);
 if(oil){const [low,high,alarmOil]=oil,ready=c.systemOilPointVerified===true;set('lo',manSources.oilMC,{status:!ready?'Review basis':v.lo<=alarmOil?'Critical':v.lo<low||v.lo>high?'Warning':'Within guidance',limit:`Normal ${low.toFixed(1)}–${high.toFixed(1)} bar; low alarm ${alarmOil.toFixed(1)} bar`,guidanceSummary:`MAN: ${low.toFixed(1)}–${high.toFixed(1)} bar; low alarm ${alarmOil.toFixed(1)} bar${ready?'':'; point pending'}.`});}
 else referenceOnly('lo',manSources.vessel,'System-oil pressure limit requires the installed engine manual.');
 if(group==='MC'||p.family==='S50ME-B')set('loTemp',manSources.oilTemp,{status:v.loTemp<40||v.loTemp>47?'Warning':'Within guidance',limit:'40–47°C, system oil at engine inlet',guidanceSummary:'MAN inlet oil guidance: 40–47°C; not an alarm.'});
 const speed=numeric(c.smcrRpm),speedReady=speed>0&&c.standardSpeedLimitVerified===true;
 set('rpm',manSources.speed,{status:!speedReady?'Review basis':v.rpm>speed*1.05+1e-9?'Warning':'Within guidance',limit:speedReady?`≤${(speed*1.05).toFixed(2)} rpm (105% confirmed SMCR)`:'105% SMCR rpm; approved diagram required',guidanceSummary:speedReady?`Approved speed ceiling: ${(speed*1.05).toFixed(2)} rpm.`:'MAN standard: 105% SMCR rpm; diagram pending.'});
 const sfoc=row('sfoc');if(sfoc){sfoc.evidence=manSources.sfoc;sfoc.ruleBasis=manSources.sfoc.kind;}
 const normalized=x=>String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(!normalized(report.engine).includes(normalized(p.family)))for(const x of rows)if(x.evidence&&x.ruleBasis!=='Company reference'&&x.status!=='Missing input'){x.status='Review basis';x.guidanceSummary='Report engine differs from the selected reference; confirm limit applicability.';}
}
export function documentedLimits(profile){
 const group=engineGroup(profile);if(!group)return [];
 const oil=oilGuidance(profile);
 return [
  ['Cylinder Pi','±0.5 bar from mean',cylinderEvidence(profile,'pi')],['Cylinder Pmax','±3 bar from mean',cylinderEvidence(profile,'pmax')],['Cylinder Pcomp','±3 bar from mean',manSources.compression],
  ['Cylinder E/G temperature','±50°C from mean',cylinderEvidence(profile,'egt')],...(profile.rows.fuelIndex?[['Cylinder pump index','±3 index from mean',cylinderEvidence(profile,'fuelIndex')]]:[]),
  ['Pressure rise',`Maximum ${group==='MC'?35:40} bar`,group==='MC'?manSources.riseMC:manSources.riseME],['Scavenge receiver temperature','Published alarm 65°C; vessel alarm takes precedence',manSources.scav],
  ['Air-filter / cooler pressure drop','Clean reference +50%; corresponding scavenge pressure',manSources.filter],['Air-cooler approach','Clean reference +50%; corresponding scavenge pressure',manSources.cooler],['Fuel index','About +10% at corresponding Pi',manSources.fuel],
  ['Exhaust back pressure','<350 mmWC at SMCR; measuring point required',manSources.backPressure],['Engine speed','105% confirmed SMCR rpm; approved diagram required',manSources.speed],
  ...(oil?[['System oil inlet pressure',`Normal ${oil[0].toFixed(1)}–${oil[1].toFixed(1)} bar; low alarm ${oil[2].toFixed(1)} bar; measuring point required`,manSources.oilMC]]:[]),
  ['System oil inlet temperature','40–47°C where mapped and applicable',manSources.oilTemp],['Cooler water / ambient','36°C FW / 32°C SW / 45°C air: design references',manSources.water],['SFOC','5% / 6% / 7%: verified corrected guarantee point only',manSources.sfoc]
 ];
}
