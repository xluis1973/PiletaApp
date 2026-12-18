# PiletaApp — frontend Ionic/Angular

## Compilar para producción (AlwaysData)
```bash
npm ci --legacy-peer-deps
npm run build -- --configuration production
```

El resultado se genera en `www/`. La URL de la API para producción es `https://micomision.alwaysdata.net`, configurada en `src/environments/environment.prod.ts`. Las solicitudes usan la ruta `/api` y las fotos se obtienen con el token de sesión.

En AlwaysData, configurar el sitio Node.js del backend con `FRONTEND_DIR=/home/micomision/PiletaApp/www` y directorio de trabajo `/home/micomision/PiletaApp-Server`. El backend sirve la aplicación y resuelve las rutas de Angular.

Para desarrollo local: configurar el backend con las variables de base de datos y JWT, definir `FRONTEND_ORIGIN=http://localhost:4200` y ejecutar `npm start` en este repositorio. La URL de desarrollo es `http://127.0.0.1:3000`.

No publicar el código fuente, respaldos SQL ni archivos de datos personales como parte del sitio estático; servir únicamente `www/`.
