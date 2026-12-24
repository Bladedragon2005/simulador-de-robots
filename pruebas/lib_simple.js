// enciende el modo simplificado al abrir la página: así la tabla con los aciertos sale debajo del editor y la ventana de la nota no tapa nada
module.exports=p=>{require('./lib_grupos.js')(p);const va=p.goto.bind(p);p.goto=async(...a)=>{const r=await va(...a);await p.evaluate(()=>{const b=document.getElementById('b-simp');if(b?.getAttribute('aria-checked')=='false')b.click()});return r}};
