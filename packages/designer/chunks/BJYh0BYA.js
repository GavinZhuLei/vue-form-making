function n(t){let e=requestAnimationFrame(()=>{e=requestAnimationFrame(t);});return()=>cancelAnimationFrame(e);}export{n as afterNextPaint};
