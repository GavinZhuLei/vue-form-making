function o(e){const n=e.parameters.map(({name:r,optional:t,variadic:a})=>`${a?"...":""}${r}${t?"?":""}`);return `${e.name}(${n.join(", ")})`;}export{o as functionSignature};
