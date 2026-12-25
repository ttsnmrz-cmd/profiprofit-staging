const ppAdminEn=()=>window.getLanguage?.()==='en';
const ppAdminNumber=v=>Number.isFinite(Number(v))&&v!==null&&v!==undefined?Number(v):null;
const ppAdminBytes=v=>{const n=ppAdminNumber(v);if(n===null)return '—';const unit=ppAdminEn()?['B','KB','MB','GB','TB']:['Б','КБ','МБ','ГБ','ТБ'];const p=n>0?Math.min(4,Math.max(0,Math.floor(Math.log(n)/Math.log(1024)))):0;return (n/1024**p).toLocaleString(ppAdminEn()?'en-GB':'ru-RU',{maximumFractionDigits:p?1:0})+' '+unit[p];};
