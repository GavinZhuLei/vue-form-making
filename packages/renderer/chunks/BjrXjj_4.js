function r(i){if(!i)return{};const n={};for(const[t,e]of Object.entries(i))e.kind==="function"?n[t]=e.handler:e.kind==="value"?n[t]=e.value:n[t]=r(e);return n;}export{r as scriptApiValues};
