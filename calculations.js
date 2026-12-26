"use strict";
(function(root){
  function number(value, label) {
    if ((typeof value !== "number" && typeof value !== "string") ||
        (typeof value === "string" && !value.trim()) || !Number.isFinite(Number(value)))
      throw new Error(label + " must be a finite number.");
    return Number(value);
  }
  function positive(value,label) {
    const n=number(value,label); if(n<=0) throw new Error(label+" must be positive."); return n;
  }
  function convert(value,from,to) {
    const factors={L:1,mL:1e-3,uL:1e-6,g:1,mg:1e-3,ug:1e-6};
    const family={L:"volume",mL:"volume",uL:"volume",g:"mass",mg:"mass",ug:"mass"};
    if(!Object.prototype.hasOwnProperty.call(factors,from)||
       !Object.prototype.hasOwnProperty.call(factors,to)||family[from]!==family[to])
      throw new Error("Select units of the same type.");
    const n=number(value,"Quantity"); if(n<0) throw new Error("Quantity cannot be negative.");
    return n*factors[from]/factors[to];
  }
  function dilution(stock,target,finalVolume) {
    const c1=positive(stock,"Initial concentration"), c2=positive(target,"Final concentration"), v=positive(finalVolume,"Final volume");
    if(c2>c1) throw new Error("A dilution cannot increase concentration.");
    const initialVolume=c2*v/c1;
    return {initialVolume,remainder:v-initialVolume,factor:c1/c2};
  }
  function regression(points) {
    if(!Array.isArray(points)||points.length<2) throw new Error("Enter at least two calibration points.");
    const data=points.map((p,i)=>{
      if(!Array.isArray(p)||p.length!==2) throw new Error("Each row must contain x and y.");
      return [number(p[0],"X in row "+(i+1)),number(p[1],"Y in row "+(i+1))];
    });
    const n=data.length, mx=data.reduce((s,p)=>s+p[0],0)/n, my=data.reduce((s,p)=>s+p[1],0)/n;
    const xx=data.reduce((s,p)=>s+(p[0]-mx)**2,0), xy=data.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0);
    if(xx===0) throw new Error("Use at least two different X values.");
    const slope=xy/xx, intercept=my-slope*mx;
    const ssTot=data.reduce((s,p)=>s+(p[1]-my)**2,0), ssRes=data.reduce((s,p)=>s+(p[1]-(slope*p[0]+intercept))**2,0);
    return {slope,intercept,r2:ssTot===0?null:Math.max(0,1-ssRes/ssTot),data};
  }
  function parsePoints(text) {
    return text.trim().split(/\r?\n/).filter(x=>x.trim()).map((row,i)=>{
      const parts=row.trim().split(/[,;\t ]+/);
      if(parts.length!==2) throw new Error("Row "+(i+1)+" needs exactly two numbers.");
      return parts.map((p,j)=>number(p,j?"Y":"X"));
    });
  }
  const api={convert,dilution,regression,parsePoints};
  if(typeof module==="object"&&module.exports) module.exports=api; else root.LabMath=api;
})(globalThis);
