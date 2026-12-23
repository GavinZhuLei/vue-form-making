const e=/* @__PURE__ */new Set(),t={subscribe(o){return e.add(o),()=>e.delete(o);},publish(o){for(const r of e)r(o);}};export{t as dragAutoScrollCoordinator};
