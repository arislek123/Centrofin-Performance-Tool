import {monitoringDefinitions} from './monitoring-limits.js?v=20261227-monitoring';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
const entries={
 pmax:[['measured','Corrected measured Pmax (bar)'],['reference','Corrected reference Pmax (bar)'],['referencePi','Reference Pi (bar)']],
 pcomp:[['measured','Measured Pcomp (bar gauge)'],['measuredScav','Measured Pscav (bar gauge)'],['measuredBaro','Measured barometric pressure (bar absolute)'],['reference','Clean reference Pcomp (bar gauge)'],['referenceScav','Clean reference Pscav (bar gauge)'],['referenceBaro','Reference barometric pressure (bar absolute)'],['referenceLoad','Clean reference load (%)']],
 egt:[['measured','Corrected measured mean E/G (°C)'],['reference','Corrected reference mean E/G (°C)'],['referenceLoad','Reference load (%)']],
 sfoc:[['measured','ISO/LCV-corrected measured SFOC (g/kWh)'],['reference','ISO/LCV-corrected reference SFOC (g/kWh)'],['referenceLoad','Reference load (%)']],
 scavPressure:[['measured','Corrected measured Pscav (bar gauge)'],['reference','Corrected reference Pscav (bar gauge)'],['referenceLoad','Reference load (%)']]
};
const confirmations={
 pmax:'Both values are corrected to the same basis; reference matches the report Pi and engine mode.',
 pcomp:'Pressures are comparable, with a clean reference at the report load and the same engine mode.',
 egt:'Both mean temperatures are corrected to the same basis and match the report load and engine mode.',
 sfoc:'Both SFOC values use the same ISO/LCV basis and match the report load and engine mode.',
 scavPressure:'Both pressures are corrected to the same basis and match the report load and engine mode.'
};
export function monitoringPanel(report){
 const saved=report?.context?.monitoring||{},disabled=!report?'disabled':'';
 const input=(id,[key,label])=>`<label>${label}<input type="number" step="any" min="0" ${key==='referenceLoad'?'max="100"':''} name="${id}.${key}" value="${esc(saved[id]?.[key]??'')}" placeholder="—" ${disabled}></label>`;
 const reported=report?`Report load ${Number(report.load).toFixed(2)}% · Pi ${report.values.pi===null?'—':Number(report.values.pi).toPrecision(12).replace(/\.?0+$/,'')} bar`:'Import a report to enter its comparison basis.';
 return `<details class="section-spacing settings-section" id="monitoringSettings"><summary>Monitoring comparison</summary><div class="settings-section-body"><p class="panel-sub">${reported}. Enter comparable values and their source. No automatic ISO correction.</p><form id="monitoringForm"><label class="verification-note">Comparison source<input name="monitoringEvidence" value="${esc(saved.evidence||'')}" placeholder="Corrected report / reference document and point" ${disabled}></label>${monitoringDefinitions.map(def=>`<fieldset class="reference-group"><legend>${def.label}</legend><p class="panel-sub">${def.rule}</p><div class="rule-grid">${entries[def.id].map(pair=>input(def.id,pair)).join('')}</div><label class="reference-check"><input type="checkbox" name="${def.id}.verified" ${saved[def.id]?.verified?'checked':''} ${disabled}> ${confirmations[def.id]}</label></fieldset>`).join('')}<button class="primary section-spacing" ${disabled}>Save monitoring basis</button></form></div></details>`;
}
export function readMonitoringForm(form){
 const data=new FormData(form),result={evidence:String(data.get('monitoringEvidence')||'').trim()};
 for(const [id,fields] of Object.entries(entries)){result[id]={verified:data.has(id+'.verified')};for(const [key] of fields)result[id][key]=number(data.get(id+'.'+key));}
 if(Object.values(result).some(c=>c?.verified)&&!result.evidence)throw Error('Enter the comparison source for the confirmed monitoring basis.');
 return result;
}
