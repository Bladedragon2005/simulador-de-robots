import {defineConfig} from 'vite';
import {viteSingleFile} from 'vite-plugin-singlefile';
// una sola página con todo dentro: vale para el programa y para verla en el navegador
export default defineConfig({plugins: [viteSingleFile()], build: {target: 'es2022', chunkSizeWarningLimit: 2000}});
