function x(r,o,...i){for(let t=o;t<=8;t++){const e=r.toFixed(t);if(i.every(n=>n===r||Number(n.toFixed(t))!==Number(e)))return e}return String(r)}export{x as c};
