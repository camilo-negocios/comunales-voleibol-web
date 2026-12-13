# Publicar el panel de voleibol

El sitio está en `public/`. El público solo ve; el administrador entra con el botón
«Acceso administrador» (al final de la página) y sus cambios le llegan a todos.

## 1. Firebase (usuarios y marcadores)

En https://console.firebase.google.com:

1. **Crear proyecto** (sin Google Analytics).
2. **Configuración del proyecto → Tus apps → Web (`</>`)**. Copia `apiKey`, `authDomain`,
   `projectId` y `appId` en `public/firebase-config.js`.
3. **Firestore Database → Crear base de datos**, modo producción, región `us-east1`.
4. **Firestore → Reglas**: pega todo el contenido de `firestore.rules` y publica.
5. **Authentication → Método de acceso → Correo/contraseña**: activar.
6. **Authentication → Usuarios → Agregar usuario**: el correo y la contraseña del
   administrador. Copia su **UID**.
7. **Firestore → Iniciar colección** `admins`. ID del documento = el UID copiado;
   agrega un campo `correo` (texto).
8. **Authentication → Configuración → Acciones del usuario**: desactiva el registro
   de usuarios nuevos.

Para otro administrador, repite los pasos 6 y 7.

## 2. Netlify

Desde esta carpeta, en la terminal:

    npx netlify-cli login
    npx netlify-cli deploy --prod --dir=public

La primera vez pregunta si quieres crear un sitio: elige crearlo.

## 3. Subdominio

1. En Netlify: **Domain management → Add a domain** y escribe el subdominio completo.
2. En el proveedor de DNS del dominio crea este registro:

   | Tipo  | Nombre                | Valor                   |
   |-------|-----------------------|-------------------------|
   | CNAME | `comunalesvoleibol`   | `TU-SITIO.netlify.app`  |

   Cambia `TU-SITIO` por el nombre que te dio Netlify. Si el DNS está en Cloudflare,
   deja el registro en «Solo DNS» (nube gris). Si Netlify pide además un registro TXT
   de verificación, créalo tal como lo muestra.
3. Espera a que Netlify active el certificado HTTPS (de minutos a unas horas).

## Volver a publicar

    npx netlify-cli deploy --prod --dir=public

Los marcadores se cambian desde la web, sin volver a publicar. Solo hace falta
publicar si cambias el diseño, el calendario o los equipos en `public/index.html`.
