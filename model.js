export const defaults = {m:1,u:30,pci:15.7,ti:25,tv:100,ca:4.18,lv:2257};
export function calculate(p) {
 const U=p.u/100, heat=p.ca*(p.tv-p.ti)/1000, latent=p.lv/1000;
 const dry=p.m*(1-U), water=p.m*U, es=dry*p.pci, qs=water*heat, ql=water*latent, qa=qs+ql;
 const a=p.pci,b=p.pci+heat+latent,e=p.pci-U*b,total=p.m*e;
 return {dry,water,es,qs,ql,qa,e,total,a,b,critical:100*a/b,reduction:100*(p.pci-e)/p.pci,reference:p.m*p.pci,displacement:p.m*U*p.pci,e1:(1-U)*p.pci};
}
