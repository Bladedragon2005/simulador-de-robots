# Simulador de robots

Simulador en el navegador para practicar el examen de robotizados: la parte de MATLAB (cinemática directa, inversa y jacobiana) y la de RAPID. Imita el aspecto de robEval, pero no es el programa oficial. Está en castellano, valenciano e inglés.

![Parte de MATLAB](capturas/matlab.png)

## Cómo se abre

| Quiero | Archivo |
|---|---|
| Usarlo sin internet, en cualquier ordenador | [Descargar `simulador_robots.zip`](../../raw/main/simulador-pc-movil/simulador_robots.zip), sacar el archivo de dentro y abrirlo con Chrome o Edge |
| Un programa de Windows | [Descargar `SimuladorRobots.exe`](../../raw/main/simulador-pc-movil/SimuladorRobots.exe) |
| Ver cómo era antes | carpeta [`versiones/`](versiones), una página por versión |

En Windows, el `.zip` se saca con el botón derecho y «Extraer todo». Guarda el archivo siempre en la misma carpeta, para no perder tu progreso. Cuando haya una versión nueva, el simulador descargado lo avisa al abrirse, si hay internet (desde la 1.21). El `.exe` no está firmado, así que Windows puede avisar la primera vez.

## Qué tiene

**Parte 1: MATLAB**
- 12 robots: el del examen, Cangrejo, Camaleón, Grulla, Koala, Aleatorio 1 a 4, Cartesiano, Antropomórfico y SCARA.
- Robots inventados sin límite, de 3 a 6 articulaciones y con su solución. Se pueden borrar. Con la estrella se guardan en favoritos.
- Los robots van en grupos que se abren y se cierran, con tu mejor nota en cada uno.
- Editor que ejecuta tu código de MATLAB y lo evalúa en 50 posiciones, con los mismos apartados que robEval y la nota sobre 10.
- Dibujo en 3D del brazo que sale de tu tabla DH, para ver si está mal.
- Tabla DH para rellenar, que escribe el código de la directa.
- «Practicar» no da ninguna pista si no la pides. Las soluciones están en otra pestaña.

**Aprender a resolver problemas en papel**

- Pestañas «Conceptos básicos», «Directa», «Jacobiana» e «Inversa»: ejercicios resueltos paso a paso, con robots en 3D que se giran y se mueven.
- Pestaña «Practica tú»: problemas para hacer en papel, con pista, solución escondida y números que cambian.

![Robot de «Problemas»](capturas/problemas.png)

**Test de teoría**

- 11 temas con un resumen visual y 193 preguntas con la explicación de cada respuesta, y un examen mezclado de 20.

**Parte 2: RAPID**
- 8 ejercicios: escribir L, U, F y D, un círculo, cambiar de pinza, apilar piezas y soldar a 45°.
- El robot ejecuta el programa y dibuja la pieza. Se corrige por apartados.

![Parte de RAPID](capturas/rapid.png)

**En las dos**
- Progreso y pistas de una en una.
- Ajustes, en la rueda de arriba a la derecha: modo oscuro, chuleta con «Cheat mode», modo simplificado (la nota sin ventana), idioma y borrar todo el progreso.
- Todo se guarda solo en el navegador. En los ajustes (la rueda) hay un botón «Guardar» y otro «Cargar» para llevarse el progreso entero en un archivo: código, tablas DH, notas y respuestas del test.

![Modo oscuro y chuleta](capturas/oscuro_y_chuleta.png)

![Ajustes, en inglés](capturas/ajustes.png)

## Guías para estudiar

Se leen aquí mismo. Cada ejercicio lleva su solución debajo.

| Guía | Qué enseña |
|---|---|
| [Curso desde cero](guias/curso.md) | Matrices, tabla DH, directa, inversa, jacobiana, robEval y RAPID, con ejercicios resueltos |
| [Robots Aleatorio](guias/aleatorios.md) | Método paso a paso y solución de los Aleatorio 1 a 4, el Cartesiano y el Antropomórfico. El código está en [`matlab/`](matlab) |
| [RAPID: 7 ejercicios](guias/rapid.md) | Ejercicios de escribir, coger, apilar y soldar, resueltos |

## Carpetas

| Carpeta | Qué hay |
|---|---|
| `simulador-pc-movil/` | El simulador completo (versión 1.24.1), listo para usar en ordenador y en móvil |
| `simulador-ordenador/` | Una prueba con un robot para un simulador solo de ordenador. No se continúa por ahora |
| `versiones/` | Las páginas anteriores, de la 0.1 a la 0.8 (necesitan internet) |
| `guias/` | El curso y las guías, con sus dibujos |
| `src/` | El código del simulador |
| `matlab/` | Las soluciones en MATLAB de cada robot y las funciones de giro y traslación |
| `pruebas/` | Las pruebas automáticas |
| `herramientas/` | Lo que junta las piezas y lanza las pruebas |
| `windows/` | El código del `.exe`, en Go |

Dentro de `src/`:

| Archivo | Qué hace |
|---|---|
| `main.js` | Robots, panel, editor, evaluación y guardado. Aquí está también la solución del robot del examen |
| `ml.js` | Intérprete de MATLAB |
| `tres.js` | Dibujos en 3D |
| `brazo.js` | Averigua qué falla en tu directa |
| `inventa.js` | Inventa robots |
| `mejoras.js` | Pestañas, tabla DH, pistas y progreso |
| `aprende.js`, `apretxt.js`, `apreletr.js`, `apremas.js`, `apreprob.js`, `aprepra.js`, `apretest.js`, `preguntas.js`, `detalles.js`, `apreres.js`, `aprepag.js` | Pestañas de estudio: robots y dibujos, explicaciones, cuentas con letras, conceptos básicos, problemas, «Practica tú», test de teoría con sus preguntas, respuestas por apartados, y la página |
| `realista.js` | Los robots en 3D de «Problemas» |
| `rapi.js`, `rapej.js`, `rapid.js` | Intérprete de RAPID, ejercicios con su corrección, y la pestaña |
| `chuleta.js` | Cheat mode |
| `ajustes.js` | La rueda de ajustes y el cambio de idioma |
| `imprime.js` | La hoja para imprimir un tema o guardarlo en PDF |
| `actualiza.js` | El aviso de versión nueva. Compara la suya con la de `package.json` en GitHub, y de ahí saca también las novedades: una frase por versión en `novedades` |
| `idiomas.js`, `textos.json` | Las traducciones. En `textos.json`, cada frase en castellano lleva su versión en valenciano y en inglés |
| `cuerpo.html`, `base.css`, `estilos.css` | La página y su aspecto |

## Cambiar algo

Hacen falta Python 3 y Node.

```
npm install
npm run construir     # src/ y matlab/ -> simulador-pc-movil/index.html, simulador_robots.html y el .zip
npm run probar        # todas las pruebas (tardan unos cuatro minutos y usan Chrome)
herramientas/exe.sh   # el .exe, con Go
```

Si Chrome no está en `/usr/bin/google-chrome`, pon su ruta en la variable `CHROME`. Las dos pruebas que empiezan por `octave` comparan el intérprete con Octave y se lanzan a mano: `node pruebas/octave.js` y después `node pruebas/octave_sintaxis.js`.

La historia del proyecto está en [CHANGELOG.md](CHANGELOG.md).
