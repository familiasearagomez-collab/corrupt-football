# Corrupt Football

Juego web de gestión futbolística en español. Esta entrega es una primera versión jugable y una base técnica para el multijugador.

## Incluye
- Crear un club y una partida.
- Código de invitación para que otros jugadores se unan.
- Plantilla inicial ficticia y valoración media.
- Simulación sencilla de jornadas, puntos, resultados y finanzas.
- Resumen, plantilla, finanzas, estadio y clasificación.
- Guardado local en el navegador.
- API online para salas y estado compartido mediante Cloudflare Pages Functions + D1.

## Publicación en Cloudflare Pages
1. Conecta este repositorio a Cloudflare Pages.
2. Framework preset: **None**.
3. Build command: dejar vacío.
4. Build output directory: **/** (raíz del repositorio).
5. Crea una base de datos D1 en Cloudflare.
6. Ejecuta el contenido de `schema.sql` en la consola SQL de D1.
7. En Pages > Settings > Functions > D1 database bindings, añade un binding con variable **DB** y selecciona esa base de datos.
8. Vuelve a desplegar el proyecto.

## Limitaciones conocidas de esta primera entrega
- La plantilla es ficticia; no contiene las bases oficiales de jugadores ni equipos.
- La liga y su clasificación son demostrativas, no son todavía las cinco divisiones reales.
- La simulación es básica y no reproduce EA SPORTS FC.
- La sincronización guarda el estado compartido solo desde el anfitrión; falta el sistema completo de turnos, permisos por usuario y resolución de conflictos.
- Mercado, cesiones, patrocinadores avanzados, bolsa, propiedades, cantera, copas y eventos aleatorios están pendientes.

No introduzcas secretos, contraseñas ni tokens en el repositorio.