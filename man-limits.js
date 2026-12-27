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
 reference:{kind:'Configured reference tolerance',label:'Tolerance selected in the tool for comparison with the nearest shop-test point; not a MAN guarantee'},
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
 if(!engineGroup(profile))return manSources.reference;
 return id==='pcomp'?manSources.compression:id==='fuelIndex'?{...manSources.reference,label:'Cylinder pump-index tolerance ±3 in the reported units'}:id==='egt'&&engineGroup(profile)==='ME'?{...manSources.reference,label:'Cylinder exhaust tolerance ±50°C from mean'}:id==='egt'?manSources.exhaust:engineGroup(profile)==='ME'?{...manSources.balance,label:'MAN 6345-0310-0002 §2.1.2 / §2.1.4: Pi ±0.5 bar and Pmax ±3 bar from cylinder mean',url:manualME}:manSources.balance;
}
const numeric=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
export function applyManLimits(rows,report,rules,referenceLoad){
 const p=report.profile,group=engineGroup(p);if(!group)return;
 const c=report.context||{},v=report.values,row=id=>rows.find(x=>x.id===id);
 const fmt=(n,d=1)=>Number(n).toFixed(d),positive=x=>numeric(x)>0;
 function set(id,source,details){const x=row(id);if(!x)return;Object.assign(x,details,{ruleBasis:source.kind,evidence:source});if(x.actual===null)x.status='Missing input';}
 function missing(id,message='No applicable limit.'){
  const x=row(id);if(!x)return;set(id,manSources.reference,{status:'Reference only',limit:message,guidanceSummary:message});
 }
 // These are as-reported reference comparisons, not corrected acceptance trials.
 for(const id of ['pi','pmax','pcomp','egt']){
  const x=row(id);if(!x)continue;const tolerance=numeric(rules[id]),unit=x.unit;
  if(!(tolerance>0)){missing(id,'No tolerance set.');continue;}
  const limit=`±${tolerance} ${unit} vs shop test`;
  set(id,manSources.reference,{status:x.reference===null?'Missing reference':Math.abs(x.actual-x.reference)>tolerance+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.'});
 }
 const riseSource=group==='MC'?manSources.riseMC:manSources.riseME;
 const cylinderRises=(report.cylinders.pmax||[]).map((value,i)=>value===null||report.cylinders.pcomp?.[i]===null?null:value-report.cylinders.pcomp[i]).filter(Number.isFinite),maxRise=Math.max(v.rise??-Infinity,...cylinderRises);
 set('rise',riseSource,{status:maxRise>rules.riseMax+1e-9?'Warning':'Within guidance',limit:`≤${rules.riseMax} bar`,guidanceSummary:`≤${rules.riseMax} bar${maxRise>rules.riseMax+1e-9?'; highest cylinder '+fmt(maxRise)+' bar':''}.`,note:'Maximum pressure-rise reference; engine-specific instructions prevail.'});
 const installedAlarm=numeric(c.scavAlarm),alarm=installedAlarm>0?installedAlarm:65;
 set('scavTemp',installedAlarm>0?manSources.vessel:manSources.scav,{status:v.scavTemp>=alarm?(installedAlarm>0?'Critical':'Warning'):'Within guidance',limit:`<${alarm}°C`,guidanceSummary:`<${alarm}°C.`});
 for(let i=1;i<=(p.unitCount||1);i++){
  const suffix=i===1?'':'2';
  for(const [base,source] of [['filterDrop',manSources.filter],['coolerDrop',manSources.cooler]]){
   const x=row(base+suffix);if(!x)continue;
   if(!(x.reference>0)){missing(x.id,'Shop-test reference missing.');continue;}
   const maximum=x.reference*1.5,limit=`≤150% of shop test (≤${fmt(maximum)} ${x.unit})`;
   set(x.id,source,{status:x.actual>maximum+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.',note:'Nearest shop-test point, as reported. Published MAN maintenance guidance uses corresponding scavenge pressure.'});
  }
  const air=row('airOut'+suffix),waterIn=row('cwIn'+suffix),waterOut=row('cwOut'+suffix),approach=row('approach'+suffix);
  const sourceApproach=air?.reference!==null&&waterIn?.reference!==null?air.reference-waterIn.reference:null;
  const baseline=positive(c['cleanApproach'+suffix])?Number(c['cleanApproach'+suffix]):sourceApproach;
  if(approach){
   approach.reference=baseline>0?baseline:null;approach.delta=approach.actual===null||approach.reference===null?null:approach.actual-approach.reference;
   if(baseline>0){const maximum=baseline*1.5,limit=`≤${fmt(maximum)}°C — reference approach +50%`;set(approach.id,manSources.cooler,{status:approach.actual>maximum+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.'});
    if(air&&waterIn?.actual!==null){const maximumAir=waterIn.actual+maximum,airLimit=`≤${fmt(maximumAir)}°C — CW inlet + ${fmt(maximum)}°C`;set(air.id,manSources.cooler,{status:air.actual>maximumAir+1e-9?'Warning':'Within reference',limit:airLimit,guidanceSummary:airLimit+'.'});}
    else missing('airOut'+suffix,'Cooling-water inlet missing.');
   }else{missing(approach.id,'Reference approach missing.');missing('airOut'+suffix,'Reference approach missing.');}
  }
  const bp=row('backPressure'+suffix);if(bp)set(bp.id,manSources.backPressure,{status:bp.actual>=350?'Warning':'Within reference',limit:'<350 mmWC',guidanceSummary:'<350 mmWC — static pressure after T/C.',note:'Reference ceiling from the SMCR design condition; not a corrected exhaust-system assessment.'});
  const circuit=c.coolingCircuit,waterLimit=circuit==='central-fw'?36:circuit==='seawater'?32:null;
  if(waterIn){
   const limit=waterLimit!==null?`≤${waterLimit}°C — design reference`:waterIn.actual<=32?'≤32°C — FW/SW design reference':waterIn.actual>36?'≤36°C — design reference':'Coolant circuit not specified.';
   set(waterIn.id,manSources.water,{status:waterLimit!==null?(waterIn.actual>waterLimit?'Warning':'Within design reference'):waterIn.actual<=32?'Within design reference':waterIn.actual>36?'Warning':'Reference only',limit,guidanceSummary:limit+'.'});
  }
  if(waterOut){
   const sourceRise=waterOut.reference!==null&&waterIn?.reference!==null?waterOut.reference-waterIn.reference:null;
   const cleanRise=positive(c['cleanWaterRise'+suffix])?Number(c['cleanWaterRise'+suffix]):sourceRise;
   if(cleanRise>0&&waterIn?.actual!==null){const low=waterIn.actual+cleanRise*0.5,high=waterIn.actual+cleanRise*1.5,limit=`${fmt(low)}–${fmt(high)}°C — reference water rise ±50%`;set(waterOut.id,manSources.cooler,{status:waterOut.actual<low-1e-9||waterOut.actual>high+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.'});}
   else missing(waterOut.id,'Reference water-temperature rise missing.');
  }
  const airBefore=row('airBefore'+suffix);if(airBefore)set(airBefore.id,manSources.ambient,{status:airBefore.actual>45?'Warning':'Within design reference',limit:'≤45°C — tropical design reference',guidanceSummary:'≤45°C — tropical design reference.'});
 }
 const fuel=row('fuelIndex');if(fuel){
  if(fuel.reference>0){const maximum=fuel.reference*1.1,limit=`≤110% of shop test (≤${fmt(maximum)} ${fuel.unit})`;set(fuel.id,manSources.fuel,{status:fuel.actual>maximum+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.',note:'As-reported reference comparison. MAN guidance evaluates fuel index at corresponding Pi and fuel properties.'});}
  else missing(fuel.id,'Shop-test reference missing.');
 }
 const pressure=row('scavPressure');if(pressure){
  const tolerance=numeric(rules.scavDeviation);
  if(pressure.reference>0&&tolerance>0){const low=pressure.reference*(1-tolerance/100),high=pressure.reference*(1+tolerance/100),limit=`${fmt(low,2)}–${fmt(high,2)} bar — shop test ±${tolerance}%`;set(pressure.id,manSources.reference,{status:pressure.actual<low-1e-9||pressure.actual>high+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.'});}
  else missing(pressure.id,'Scavenge-pressure reference or tolerance missing.');
 }
 const oil=oilGuidance(p);
 if(oil){const [low,high,alarmOil]=oil,limit=`${fmt(low)}–${fmt(high)} bar`;set('lo',manSources.oilMC,{status:v.lo<=alarmOil&&c.systemOilPointVerified===true?'Critical':v.lo<low||v.lo>high?'Warning':'Within reference',limit,guidanceSummary:limit+' — engine-inlet reference.',note:'Published engine-inlet reference range; installed measuring point and alarm settings govern operational decisions.'});}
 else missing('lo','Engine-inlet oil-pressure limit missing.');
 if(group==='MC'||p.family==='S50ME-B')set('loTemp',manSources.oilTemp,{status:v.loTemp<40||v.loTemp>47?'Warning':'Within reference',limit:'40–47°C',guidanceSummary:'40–47°C — engine-inlet oil.'});
 const enteredSpeed=numeric(c.smcrRpm),mcrSpeed=enteredSpeed>0?enteredSpeed:numeric(p.mcrRPM??p.referenceMcrRPM??p.shop?.[100]?.['Engine Speed']);
 if(mcrSpeed>0){const maximum=mcrSpeed*1.05,limit=`≤${fmt(maximum,2)} rpm — 105% ${enteredSpeed>0?'SMCR':'shop-test MCR rpm'}`;set('rpm',manSources.speed,{status:v.rpm>maximum+1e-9?'Warning':'Within reference',limit,guidanceSummary:limit+'.',note:'Reference speed ceiling only; approved torque/power envelope and barred speed ranges remain separate.'});}
 else missing('rpm','SMCR speed reference missing.');
 const sfoc=row('sfoc');if(sfoc){sfoc.evidence=manSources.sfoc;sfoc.ruleBasis=manSources.sfoc.kind;if(sfoc.status==='Review basis'){sfoc.limit='No verified corrected SFOC limit';sfoc.guidanceSummary='No verified corrected SFOC limit.';}}
 for(const id of ['tcSpeed','tcSpeed2']){const x=row(id);if(x)x.guidanceSummary=x.status==='Review basis'?'Maximum T/C speed missing.':x.limit+'.';}
 for(const id of ['airIn','airIn2','exhIn','exhIn2','exhOut','exhOut2','receiverPressure','tcOil','barometric'])if(row(id)&&row(id).status==='Reference only')missing(id,'No applicable limit.');
 const normalized=x=>String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(!normalized(report.engine).includes(normalized(p.family)))for(const x of rows)if(x.evidence&&x.ruleBasis!==manSources.reference.kind&&x.status!=='Missing input'){x.status='Review basis';x.guidanceSummary='Engine type does not match the reference.';}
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
