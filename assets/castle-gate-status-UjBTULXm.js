function x(t,c,r,d){const o=t==="真城门候选"||t==="假城门候选",$=r!==d,e=o&&c===d,n=$?e:t==="真城门候选",p=!o||!$?t:`原建${r}运${t}·${e?"向星当令可参":"原运已退"}`;return{priority:n,activeWater:e,label:p}}export{x as c};
