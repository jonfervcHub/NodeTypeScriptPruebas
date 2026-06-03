Ejecutar scripts

Opción 1 (la mejor para scripts): sin compilar

Agrega en package.json:

"scripts": {
"start": "ts-node src/crearClaseBasico.ts"
}

Ejecutas:

npm run start

Opción 2: compilando

npx tsc
node dist/crearClaseBasico.js
