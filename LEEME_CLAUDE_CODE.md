# Publicar el panel de Voleibol Juegos Comunales Sabaneta en un dominio propio

Pega este texto a Claude Code, con la carpeta `voleibol-sabaneta` abierta.

---

## Tarea

Publica este sitio estático en internet bajo un dominio propio y déjalo funcionando con HTTPS.

## Qué es el proyecto

- Es **un solo archivo**: `index.html`. No hay build, ni npm, ni backend, ni base de datos.
- Todo el CSS, JavaScript y los datos del torneo están dentro de ese archivo.
- Solo carga tipografías de Google Fonts (`fonts.googleapis.com` y `fonts.gstatic.com`). No hay otros recursos externos.
- Las ediciones de marcadores que hace un visitante se guardan en el `localStorage` de su navegador. No se comparten entre personas, y es lo esperado.
- Debe responder en la raíz del dominio (`/`). Las pestañas usan solo `#hash` (`#posiciones`, `#resultados`, `#desempates`, `#fase-final`, `#reglamento`), así que no hace falta configurar reglas de reescritura.

## Lo que necesito que hagas

1. Pregúntame primero (una sola vez, todo junto):
   - El dominio o subdominio que quiero usar (por ejemplo `voleibol.midominio.com`).
   - Dónde tengo comprado el dominio y si puedo editar sus DNS.
   - Si ya tengo cuenta en Cloudflare, Netlify, Vercel o GitHub. Si no tengo preferencia, usa **Cloudflare Pages** (o Netlify si es más simple con mi cuenta).
2. Crea un repositorio Git con este contenido y súbelo al hosting elegido.
3. Configura el dominio personalizado y dime exactamente qué registros DNS debo crear (tipo, nombre y valor), paso a paso, porque ese paso lo hago yo en mi registrador.
4. Verifica que el sitio abre por HTTPS, que el certificado está activo y que las cinco pestañas cargan sin errores en la consola.
5. Déjame un comando o instrucciones cortas para volver a publicar cuando yo cambie el archivo.

## Cómo se actualizan los datos del torneo

Los resultados están en el arreglo `MATCHES` dentro del primer `<script>` de `index.html` (busca `const MATCHES = [`). Cada partido tiene fecha, hora, grupo, los dos equipos (`t1`, `t2`) y los puntos por set de cada uno:

```js
{ id: 17, date: '2026-12-12', time: '14:00', g: 'A', t1: 'PDS', t2: 'HOL', sets: [[21, 25], [25, 18], [13, 15]] }
```

- Para un W.O., usa `wo: 't1'` o `wo: 't2'` (el equipo que perdió) o `wo: 'both'` si ninguno se presentó.
- Para un partido sin jugar, pon `sets: null`.
- Las tablas, desempates y semifinales se recalculan solas a partir de esos datos.

## Reglas importantes

- No cambies la lógica de puntos ni de desempate sin avisarme.
- No agregues rastreadores, analítica ni dependencias externas sin que yo lo pida.
- Si algo requiere una acción mía (DNS, pago, aprobar permisos), explícamelo en pasos cortos y en español.
