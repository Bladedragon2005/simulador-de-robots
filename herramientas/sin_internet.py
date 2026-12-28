# Hace simulador-pc-movil/simulador_robots.html: la misma página con three.js dentro, para usarla sin internet
# Antes hay que ejecutar construir.py y «npm install»
from pathlib import Path
RAIZ=Path(__file__).resolve().parent.parent
s=(RAIZ/'simulador-pc-movil/index.html').read_text(encoding='utf-8')
t=(RAIZ/'node_modules/three/build/three.min.js').read_text(encoding='utf-8')
a='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
assert s.count(a)==1
(RAIZ/'simulador-pc-movil/simulador_robots.html').write_text(s.replace(a,'<script>'+t+'</script>'),encoding='utf-8')
