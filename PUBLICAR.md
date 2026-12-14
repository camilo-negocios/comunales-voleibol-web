# Publicar el panel de voleibol

El sitio está en `public/`. El público solo ve; el administrador entra con el botón
«Acceso administrador» (al final de la página) y sus cambios le llegan a todos.

## Direcciones y cuentas

| Qué | Dónde |
|---|---|
| Sitio | https://comunalesvoleibol.torneosindesa.com |
| Código | https://github.com/camilo-negocios/comunales-voleibol-web |
| Hosting | Netlify, proyecto `comunalesvoleibol` (equipo Total Sport Colombia) |
| Usuarios y marcadores | Firebase, proyecto `comunales-voleibol-sabaneta` |
| Dominio | GoDaddy, `torneosindesa.com`: CNAME `comunalesvoleibol` → `comunalesvoleibol.netlify.app` |

## Cambiar marcadores

Desde la web: «Acceso administrador» (al final de la página). No hay que volver a publicar.

## Agregar otro administrador

1. Firebase → Authentication → Usuarios → Agregar usuario. Copia su UID.
2. Firebase → Firestore → colección `admins` → Agregar documento con ese UID como ID
   y un campo `correo`.

## Volver a publicar

Solo si cambias el diseño, el calendario o los equipos (`public/index.html`).
Netlify publica solo cada vez que se sube a GitHub:

    git add -A
    git commit -m "Describe el cambio"
    git push

Las reglas de la base de datos no se publican así: si cambia `firestore.rules`,
pégalo en Firebase → Firestore → Reglas → Publicar.

## Descalificaciones y comunicado

- **Descalificar o rehabilitar un equipo:** como administrador, toca el equipo en
  Posiciones y usa el botón del detalle. La fase final se reinicia.
- **Comunicado oficial:** como administrador, arriba de la página. Se puede cargar
  oculto y pulsar «Hacer visible» cuando salga. Admite PDF (hasta 900 KB) o imagen.
