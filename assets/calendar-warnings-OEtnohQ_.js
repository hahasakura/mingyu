function t({calendar:r,timeline:a}){return[...new Set([r.lunarDateWarning,...(a?.days??[]).map(n=>n.lunarDateWarning),...(a?.months??[]).map(n=>n.lunarDateWarning)].filter(n=>!!n))]}export{t as f};
