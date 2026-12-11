// Browser-local demonstration ledger. These snapshots are descriptive, not tamper-proof.
export const AUDIT_REVISION=1;
export const checkException=result=>['Unknown','Expired','Flagged'].includes(result);
export const eventCategory=e=>e.referenceType==='Verification check'||e.kind==='verification'||e.title.startsWith('Verification:')?'Verification':({transfer:'Custody & sales',batch:'Manufacturing',drug:'Drug registry',licence:'Licensing',counterfeit:'Compliance alert',partner:'Organisations',team:'Team & access',info:'Workspace'}[e.kind]||'Other');
export const ledgerSearch=(row,q)=>JSON.stringify(row).toLowerCase().includes(q.trim().toLowerCase());
export const ledgerTime=at=>at?new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC',timeZoneName:'short'}).format(new Date(at)):'Not recorded';
export const latestLedger=rows=>[...rows].sort((a,b)=>b.at.localeCompare(a.at));
export function makeEvent({id,actor,title,detail,kind='info',organisations=[],unitIds=[],at,source='Demo action',...meta}){
 return {id,actor:actor.name,actorRole:actor.role||'Not recorded',actorOrganisation:actor.organisation||null,title,detail,kind,at,source,organisations:[...new Set([...organisations,actor.organisation].filter(Boolean))],unitIds:[...new Set(unitIds)],...meta};
}
export const licenceSnapshot=l=>({status:l.status||'Issued',validFrom:l.validFrom||null,expiry:l.expiry,holder:l.holder});
export const drugReference=d=>({referenceType:'Drug type',referenceId:d.id,drugId:d.id,medicine:`${d.name} ${d.strength}`});
export const drugLicenceReference=l=>({referenceType:'Drug manufacturing licence',referenceId:l.number,licenceNumber:l.number,drugId:l.drugId,medicine:l.drugName});
export const batchReference=b=>({referenceType:'Production batch',referenceId:b.id,batchId:b.id,batch:b.batch,medicine:b.name,drugId:b.drugId,licenceNumber:b.licenceNumber,quantity:b.units});
export function transferReference(t,m,phase){
 const sale=phase==='sale',issued=phase==='issued',rejected=phase==='rejected';
 return {referenceType:sale?'Consumer sale':'Ownership transfer',referenceId:t.id,transferId:t.id,batchId:t.batchId,batch:t.batch,medicine:t.medicine,drugId:m?.drugId,licenceNumber:m?.licenceNumber,quantity:t.units,from:t.from,to:t.to,note:t.note||'',outcome:sale?'Sold':issued?'Pending receipt':rejected?'Rejected':'Completed',before:{custodian:t.from,unitStatus:issued||sale?'In stock':'In transit',transferStatus:issued||sale?'Not created':(['Awaiting receipt','In transit'].includes(t.status)?t.status:'Awaiting receipt')},after:{custodian:issued||rejected?t.from:t.to,unitStatus:sale?'Dispensed':issued?'In transit':'In stock',transferStatus:sale?'Completed':issued?(['Awaiting receipt','In transit'].includes(t.status)?t.status:'Awaiting receipt'):rejected?'Rejected':'Completed'}};
}
export function verificationReference(check){return {referenceType:'Verification check',referenceId:check.id,checkId:check.id,code:check.code,medicine:check.medicine,batch:check.batch,batchId:check.batchId,drugId:check.drugId,licenceNumber:check.licenceNumber,method:check.method,channel:check.channel,outcome:check.result,note:check.result==='Unknown'?'No matching UUID in the demo registry.': 'Read-only check; no custody or medicine status was changed.',observed:{custodian:check.custodian,unitStatus:check.unitStatus,expiry:check.expiry}};}
// The historical outcome is captured when checked, never recalculated from a later state.
export function makeCheck({id,code,result,medicine,actor,at,method='Manual entry',channel,source='Demo action'}){
 return {id,code,result,actor:actor.name,actorRole:actor.role,organisation:actor.organisation||null,at,method,channel:channel||(actor.organisation?'Workspace':'Public portal'),source,medicine:medicine?.name||null,batch:medicine?.batch||null,batchId:medicine?.batchId||null,drugId:medicine?.drugId||null,licenceNumber:medicine?.licenceNumber||null,custodian:medicine?.owner||null,unitStatus:medicine?.status||null,expiry:medicine?.expiry||null};
}
export function filterLedger(rows,{q='',category='All categories',source='All sources',from='',to='',result='All results'}={}){
 return latestLedger(rows.filter(r=>ledgerSearch(r,q)&&(category==='All categories'||eventCategory(r)===category)&&(source==='All sources'||r.source===source)&&(result==='All results'||r.result===result)&&(!from||r.at.slice(0,10)>=from)&&(!to||r.at.slice(0,10)<=to)));
}
