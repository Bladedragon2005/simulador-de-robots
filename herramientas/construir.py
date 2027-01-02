# Junta las piezas de src/ y las soluciones de matlab/ en una sola página: simulador-pc-movil/index.html
# Uso: python3 herramientas/construir.py [otra_ruta.html]
import base64, json, re, sys
from pathlib import Path
RAIZ=Path(__file__).resolve().parent.parent
lee=lambda n:(RAIZ/n).read_text(encoding='utf-8')
# id de la solución dentro de la página -> carpeta de matlab/. Los ids no se cambian: el código guardado depende de ellos
CARPETA={'extra1': 'cangrejo', 'extra2': 'camaleon', 'extra3': 'grulla', 'extra4': 'koala', 'scara_v17': 'scara'}
main=lee('src/main.js')
for marca,n in [('/*BRAZO*/','brazo.js'),('/*G3D*/','tres.js'),('/*INVENTA*/','inventa.js'),('/*MEJORAS*/','mejoras.js'),('/*RAPEJ*/','rapej.js'),('/*APRENDE*/','aprende.js'),('/*RAPID*/','rapid.js'),('/*CHULETA*/','chuleta.js'),('/*AJUSTES*/','ajustes.js'),('/*ACTUALIZA*/','actualiza.js')]:
    assert main.count(marca)==1,marca
    t=lee('src/'+n)
    if n=='rapej.js':x='{EJS,hazEJS,refs,evalR,simula,trazas,LARGO,zde,v3,HACIA,xyz,CATS}';t=f'const{x}=(()=>{{\n{t}\nreturn{x}}})();'
    if n=='aprende.js':
        for m,x in [('/*APRETXT*/','apretxt.js'),('/*APRELETR*/','apreletr.js'),('/*APRETEO*/','apreteo.js'),('/*APRESIT*/','apresit.js'),('/*APREMAS*/','apremas.js'),('/*APREPROB*/','apreprob.js'),('/*APREPRA*/','aprepra.js'),('/*PREGUNTAS*/','preguntas.js'),('/*DETALLES*/','detalles.js'),('/*APRETEST*/','apretest.js'),('/*APRERES*/','apreres.js'),('/*APREPAG*/','aprepag.js'),('/*APREEXA*/','apreexa.js'),('/*IMPRIME*/','imprime.js')]:
            assert t.count(m)==1,m
            t=t.replace(m,lee('src/'+x))
        x='{APR,RB,EST,TEO,PRA,NUEVO,movT,camT,eulT,rrS,rrP,polS,MZXZ,deZXZ,APR,pintaAp,hojaP,SR,jacN,vale,num,dosT,placa,camara,TST,VER,PRG,NIV,TEMAS,MEZ,perfil,respu,hojaT,EUL,RBent:ent,sisL,escL,cruL,derL}';t=f'const APRE=(()=>{{\n{t}\nreturn{x}}})();'
        t=lee('src/realista.js')+t
    if n=='actualiza.js':t=t.replace('{{VERSION}}',json.loads(lee('package.json'))['version'])
    main=main.replace(marca,t)
css='<style>\n'+lee('src/base.css')
css+="#msg{margin:0;padding:0 8px 6px;font-size:13px}#msg:empty{display:none}.mv{padding:4px 6px 6px}.pan td input{width:92%;height:26px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:13px Arial;text-align:center;appearance:textfield;-moz-appearance:textfield;margin:0}.pan td input::-webkit-inner-spin-button{display:none}\n"+lee('src/estilos.css')+"@media(max-width:760px){.pan td input{height:44px;font-size:16px}#tj th button{padding:2px 0}#tj td{font-size:13px}}\n"
# la marca del autor va dentro de la página, para que funcione sin internet
assert css.count('url(MARCA)')==1
css=css.replace('url(MARCA)','url(data:image/webp;base64,'+base64.b64encode((RAIZ/'src/marca.webp').read_bytes()).decode()+')')
sols=''
for n in ['extra1','extra2','extra3','extra4','aleatorio1','aleatorio2','aleatorio3','aleatorio4','cartesiano','antropomorfico','scara_v17']:
    for k,fn in [('d','cinematicaDirecta'),('i','cinematicaInversa'),('j','jacobiana')]:
        t=lee(f'matlab/{CARPETA.get(n,n)}/{fn}.m')
        t='\n'.join(l for l in t.split('\n') if not re.match(r'\s*% (Si robEval da 0|puntoMunyeca = )',l))
        assert '</script' not in t
        sols+=f'<script type="text/plain" id="sol-{n}-{k}">\n{t.strip()}\n</script>\n'
h=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<title>Simulador de robots</title>
<meta name="claude:search" content="Simulador de robots parecido a robEval, en el navegador. Con pestañas para aprender a resolver en papel problemas de directa, jacobiana e inversa (tabla DH, matrices, RR, SCARA, esférico). Se elige robot (examen, Cangrejo, Camaleón, Grulla, Koala, Aleatorio 1 a 4, cartesiano, antropomórfico o SCARA), se mueve en 3D y se escribe la cinemática directa, la inversa y la jacobiana en MATLAB para evaluarlas en 50 posiciones. También dibuja el brazo que sale de tu tabla DH, para ver qué eje está mal puesto. Tiene otra parte para RAPID: escribes el programa y ves al robot dibujar la pieza en 3D. Las soluciones y explicaciones están en una pestaña aparte.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>try{{if(JSON.parse(localStorage.getItem('simulador-robots-1'))?.osc)document.documentElement.dataset.tema='oscuro'}}catch{{}}</script>
{css}</style></head><body><main>
<div id="sinjs" style="border:2px solid #b00020;background:#fff3f3;color:#1c1c1c;padding:14px;margin:12px 0;font-size:16px"><b>Aquí el simulador no funciona.</b> Esto es solo una vista previa, como la de Drive o la de WhatsApp. Descarga el archivo y ábrelo con un navegador, por ejemplo Chrome.</div><script>document.getElementById('sinjs').remove()</script>
{lee('src/cuerpo.html')}{sols}<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const TEXTOS={lee('src/textos.json').strip()};
{lee('src/idiomas.js')}</script>
<script>
{lee('src/ml.js')}</script>
<script>
{lee('src/rapi.js')}</script>
<script>
{main}</script>
</body></html>
'''
sal=Path(sys.argv[1]) if len(sys.argv)>1 else RAIZ/'simulador-pc-movil/index.html'
sal.parent.mkdir(exist_ok=True);sal.write_text(h,encoding='utf-8');print(len(h),sal)
