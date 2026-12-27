// Selected monitoring criteria; these are not manufacturer safety limits.
const num=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
const fmt=(n,d=1)=>Number(n).toFixed(d),same=(a,b)=>num(a)!==null&&num(b)!==null&&Math.abs(Number(a)-Number(b))<=1e-6;
export const monitoringCriteria=Object.freeze({pmaxPercent:5,pcompPercent:5,egtRise:50,sfocPercent:5,scavengeDrop:10});
export const monitoringEvidence={kind:'Selected monitoring criterion',basis:'Performance Tool — selected monitoring criteria, 27 December 2026; not manufacturer alarm limits',label:'Performance Tool — selected monitoring criteria, 27 December 2026'};
export const monitoringDefinitions=[
 {id:'pmax',label:'Average Pmax',rule:'Monitoring ±5% — corrected reference at matching Pi',pending:'corrected values at matching Pi required'},
 {id:'pcomp',label:'Average Pcomp',rule:'Monitoring ±5% — absolute Pcomp/Pscav ratio',pending:'comparable clean-reference pressures required'},
 {id:'egt',label:'Average exhaust temperature',rule:'Monitoring ≤reference +50°C',pending:'corrected values at matching load required'},
 {id:'sfoc',label:'SFOC',rule:'Monitoring ≤reference +5%',pending:'ISO/LCV-corrected values at matching load required'},
 {id:'scavPressure',label:'Scavenge pressure',rule:'Monitoring ≥90% of corrected reference (−10%)',pending:'corrected values at matching load required'}
];
export function applyMonitoringLimits(rows,report){
 const saved=report.context?.monitoring||{},source=String(saved.evidence||'').trim();
 for(const def of monitoringDefinitions){
  const row=rows.find(x=>x.id===def.id);if(!row)continue;
  let c=saved[def.id]||{},evidence=source;
  // Keep the separately verified contractual result; monitoring is a different check.
  if(def.id==='sfoc'&&!['Review basis','Missing input','Missing reference'].includes(row.status)){
   rows.push({...row,id:'sfocGuarantee',label:'SFOC contractual guarantee',evaluationMode:'Contractual guarantee'});
   if(!saved.sfoc){const old=report.context;c={measured:old.correctedSFOC,reference:old.correctedReference,referenceLoad:old.guaranteeLoad,verified:old.sfocVerified};evidence=String(old.evidence||'').trim();}
  }
  const original=row.documentedStatus||row.status;
  Object.assign(row,{documentedStatus:original,evaluationMode:'Selected monitoring',ruleBasis:monitoringEvidence.kind,evidence:{...monitoringEvidence},limit:def.rule,guidanceSummary:def.rule+'; '+def.pending,status:num(row.actual)===null?'Missing input':'Review basis',application:def.pending});
  if(num(row.actual)===null)continue;
  if(!(num(row.actual)>0)){row.guidanceSummary=def.rule+'; check the report reading';continue;}
  const measured=num(c.measured),reference=num(c.reference);
  if(c.verified!==true||!evidence||measured===null||reference===null)continue;
  let m=measured,r=reference,unit=row.unit,ready=m>0&&r>0,scope='';
  if(def.id==='pmax'){
   ready=ready&&num(report.values.pi)>0&&same(c.referencePi,report.values.pi);
   scope='corrected values at Pi '+fmt(report.values.pi,2)+' bar; matching engine mode';
  }else if(def.id==='pcomp'){
   const ms=num(c.measuredScav),mb=num(c.measuredBaro),rs=num(c.referenceScav),rb=num(c.referenceBaro);
   ready=ready&&ms!==null&&ms>=0&&mb>0&&rs!==null&&rs>=0&&rb>0&&same(c.referenceLoad,report.load);
   if(ready){m=(measured+mb)/(ms+mb);r=(reference+rb)/(rs+rb);}
   unit='ratio';scope='Kc = (Pcomp gauge + barometric)/(Pscav gauge + barometric); clean reference at matching load and engine mode';
  }else{
   ready=ready&&same(c.referenceLoad,report.load);
   scope=(def.id==='sfoc'?'ISO/LCV-corrected':'corrected')+' values at '+fmt(report.load,2)+'% load; matching engine mode';
  }
  if(!ready)continue;
  const deviation=(m/r-1)*100;
  const ok=def.id==='pmax'?Math.abs(deviation)<=monitoringCriteria.pmaxPercent+1e-9:
   def.id==='pcomp'?Math.abs(deviation)<=monitoringCriteria.pcompPercent+1e-9:
   def.id==='egt'?m<=r+monitoringCriteria.egtRise+1e-9:
   def.id==='sfoc'?deviation<=monitoringCriteria.sfocPercent+1e-9:
   deviation>=-monitoringCriteria.scavengeDrop-1e-9;
  const detail=def.id==='pcomp'?`Kc ${fmt(m,3)} / ${fmt(r,3)}`:`Corrected ${fmt(m)} / ${fmt(r)} ${unit}`;
  Object.assign(row,{status:ok?'Within monitoring':'Out of monitoring limit',guidanceSummary:def.rule+' · '+detail,application:scope,comparisonMeasured:m,comparisonReference:r,comparisonDeviationPercent:deviation,comparisonUnit:unit,comparisonSource:evidence,comparisonInputs:{...c},evidence:{...monitoringEvidence,basis:monitoringEvidence.basis+'; comparison source: '+evidence}});
 }
}
