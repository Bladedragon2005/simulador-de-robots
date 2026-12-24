// abre todos los grupos de robots al cargar la página, para que las pruebas puedan pulsar cualquiera
module.exports=p=>{const va=p.goto.bind(p);p.goto=async(...a)=>{const r=await va(...a);await p.evaluate(()=>{for(const g of['xt','or','in'])document.querySelector(`#gr-${g}[aria-expanded=false]`)?.click()});return r}};
