# Rosco viajero 🚗

El juego de palabras de la familia para el auto, **manos libres**: en cada ronda sale una **letra** y una **categoría** (“un animal con la A”, “una fruta con la J”) y cada uno, por turnos, dice una palabra en voz alta. El juego reconoce la palabra, controla que sea de la categoría, que empiece con la letra y que **nadie la haya dicho antes en la ronda**, toma el tiempo y sigue solo.

- **El viaje:** un micro de dos pisos recorre la ruta con Huesito al volante; cada jugador va en una ventanilla y la del que le toca se ilumina. Si acierta, el micro acelera.
- **Letra y categoría:** 🎲 salen al azar, o 🙋 las elige uno por ronda (por turnos, hablando o tocando). Letras difíciles (K Ñ Q W X Y) opcionales.
- **17 categorías:** animales, frutas, verduras, comidas, colores, partes del cuerpo, ropa, cosas de la casa, juguetes, transportes, nombres, trabajos, países, ciudades, deportes, instrumentos, flores y plantas (botón “Para chicos” para quedarse con las fáciles). Listas en `categorias.js`.
- **Pistas para los chicos (🐣 Fácil):** si a los 5 segundos no dijo nada, la voz da una pista de una palabra válida que todavía nadie dijo (“zumba y hace miel”); a los 12 s, cómo empieza (“empieza con a-be…”). El reloj se frena mientras habla. También pueden pedir “pista”.
- **Niveles por jugador:** 🐣 20 s y 3 intentos con pistas · 🦊 12 s y 2 intentos · 🦉 8 s y 1 intento.
- **Segundos:** al terminar la ronda se promedia lo que tardaron todos; el que dijo una palabra válida más rápido se lleva ese promedio. Modos ⏫ Sumar, ⏬ Reloj que baja (arrancan con 60 s) y 🐊 Comesegundos (arrancan con 40 y el más rápido le come el promedio a los que no pudieron).
- **Palabras que no están en la lista:** si empieza con la letra se acepta, y los demás tienen unos segundos para decir “no vale” (o tocar 🚫).
- **Comandos de voz:** “paso”, “repetí”, “pista”, “pausa”, “no vale”, y “otra” al final.
- Hasta 8 jugadores; cada uno puede contestar desde su celu (QR). Perfiles con monedas 🪙 y copas 🏆, modo princesa 👑, modo noche, música en los menús (en la partida no, para que el micrófono escuche bien), velocidad de la voz, pantalla completa, control remoto.
- Integrado con PF Juegos (`?hub=CODE`, sala PeerJS `rosco-pf-CODE`). Sin internet funciona en un dispositivo con “alguien toca ✅ / ❌” (el reconocimiento de voz suele necesitar conexión).

- Narrador grabado en español e inglés (los nombres de los jugadores los dice la voz del navegador). En la tele, cada botón muestra el número del control que lo aprieta.

Sitio estático: `index.html` + `categorias.js`; dibujos 3D, voces, música y sonidos en `piel/` (créditos en `piel/CREDITOS.md`). `?fast` acelera las pausas (solo para pruebas).

Los dibujos y sonidos se generan con los scripts de [`cajitas/tools/piel`](https://github.com/paviafernando/cajitas/tree/main/tools/piel). Si cambia algo de `piel/` o se agregan palabras o pistas, hay que volver a correr `arma_rosco.py` y `cierre.py rosco`.
