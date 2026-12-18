# Guías Gacha · Portal de builds

Portal de consulta rápida de builds para 6 juegos gacha, con nombres oficiales en español y datos verificados contra las wikis oficiales.

| Juego | Personajes | Sistema |
|-------|-----------|---------|
| **Genshin Impact** (v7.3) | 131 | Artefactos por ranura, sets, armas, equipos · Viajero ×7 variantes |
| **Honkai: Star Rail** (v4.7) | 94 | Reliquias, Conos de Luz, equipos · Trazacaminos ×5 vías |
| **Zenless Zone Zero** (v3.4) | 63 | Discos de partición, motores W, sets, equipos |
| **Wuthering Waves** (v3.8) | 60 | Ecos por costo, sets Sonata, armas, equipos |
| **Neverness to Everness** (v1.5) | 26 | Discos, Consola (Cartuchos/Módulos), equipos |
| **Silver Palace** (v1.0) | 21 | Motives, Implements, Epiphany, equipos (builds de lanzamiento, varias fichas parciales) |

## Uso local

Doble clic en **`Abrir Guias.bat`** (requiere Python) y abre <http://localhost:8080>.
O sirve la carpeta con cualquier servidor estático.

## Estructura

- `index.html` — portada con las 6 tarjetas.
- `genshin/`, `hsr/`, `zzz/`, `wuwa/`, `nte/`, `silverpalace/` — cada guía (`index.html` + `data.js` [+ `fichas.js`]).

Cada guía es HTML/CSS/JS puro, sin dependencias externas salvo las imágenes enlazadas de las wikis.

---

Guías no oficiales, sin ánimo de lucro. Todas las marcas y personajes pertenecen a sus respectivos estudios (HoYoverse, Kuro Games, Hotta Studio, Elementa).
