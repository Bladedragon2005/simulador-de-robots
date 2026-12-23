const fs=require('fs');global.Tx=(k,...x)=>typeof k=='string'?k:String.raw({raw:k},...x);eval(fs.readFileSync(__dirname+'/../src/ml.js','utf8').replace('const ML','global.ML'));
const B=require('path').resolve(__dirname,'../matlab')+'/',R={cangrejo:4,camaleon:6,grulla:5,koala:6,aleatorio1:3,aleatorio2:6,aleatorio3:6,aleatorio4:4,cartesiano:4,antropomorfico:6,scara:4};
const N=['cinematicaDirecta','cinematicaInversa','jacobiana'];let o='pkg_dummy=1;\naddpath("/tmp/simulador-octave");tras=@trans;\n',js=[];const v=a=>'['+a.map(x=>x.toPrecision(17)).join(' ')+']';
fs.mkdirSync('/tmp/simulador-octave',{recursive:true});for(const f of ['rotaX','rotaY','rotaZ','rot2euler','trans'])fs.copyFileSync(B+'funciones/'+f+'.m','/tmp/simulador-octave/'+f+'.m');
fs.writeFileSync('/tmp/simulador-octave/tras.m',fs.readFileSync('/tmp/simulador-octave/trans.m','utf8').replace(/=\s*trans\s*\(/,'=tras('));
for(const r in R){const f=ML.crea(Object.fromEntries(N.map(n=>[n,fs.readFileSync(B+r+'/'+n+'.m','utf8')])));o+=`cd ${B}${r}\nclear cinematicaDirecta cinematicaInversa jacobiana\n`;
 for(let k=0;k<25;k++){const q=[0,1,2,3,4,5].map(i=>i<R[r]?(Math.random()*2-1)*140:0),Q=ML.mat(1,6,q),[T,p,e,m]=f(N[0],[Q],4),L=T.d.filter(x=>x.d.length).at(-1),i=f(N[1],[L],1)[0],J=f(N[2],[Q],1)[0];
  js.push([r,[...p.d,...e.d,...m.d,...i.d,...J.d]]);
  o+=`q=${v(q)};[T,p,e,m]=cinematicaDirecta(q);L=T{end};if isempty(L) L=T{${R[r]}};end;i=cinematicaInversa(L);J=jacobiana(q);printf("%.12g ",[p(:);e(:);m(:);i(:);J(:)]);printf("\\n");\n`}}
fs.writeFileSync('/tmp/simulador-octave/run.m',o);const out=require('child_process').execFileSync('octave-cli',['--no-gui','-q','/tmp/simulador-octave/run.m'],{encoding:'utf8'}).trim().split('\n').map(l=>l.trim().split(/\s+/).map(Number));
const mx={};js.forEach(([r,a],k)=>{const b=out[k];if(b.length!=a.length)return console.log(r,'largo',a.length,b.length);a.forEach((x,i)=>{let d=Math.abs(x-b[i]);d=Math.min(d,Math.abs(d-360));mx[r]=Math.max(mx[r]||0,d)})});console.log('Octave vs editor, diferencia máxima',mx);
