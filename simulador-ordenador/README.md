# Simulador de ordenador (prueba)

Prueba de cómo sería el simulador hecho solo para ordenador. Tiene un robot, el SCARA. El simulador completo sigue en [`simulador-pc-movil/`](../simulador-pc-movil).

![SCARA](../capturas/ordenador.png)

- Escrito en TypeScript, que avisa de muchos fallos antes de abrir el programa.
- El robot se pinta en directo con three.js, y solo cuando algo cambia.
- La ventana de Windows se hace con Tauri (Rust), que usa el WebView2 de Windows. No hace falta para verlo en el navegador.

```
npm install
npm run ver          # abrirlo en el navegador mientras se cambia
npm run comprobar    # tipos y matriz del SCARA en 2000 posiciones
npm run construir    # dist/index.html, una sola página
npm run programa     # el .exe, con Rust y mingw-w64. Necesita al lado WebView2Loader.dll
```

El `.exe` se genera sin errores, pero no se ha abierto en un Windows de verdad.
