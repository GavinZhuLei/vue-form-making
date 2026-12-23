import{watch as n,toRaw as a}from "vue";function i(r,e,o){return n(()=>{const t=r();return a(t)===e()?void 0:t;},(t)=>{t&&o(t);},{deep:!0});}export{i as watchExternalSchema};
