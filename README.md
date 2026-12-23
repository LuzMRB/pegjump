# Peg Jump

### 🎮 Juega ahora en **[pegjump.org](https://pegjump.org)**

Este es el repositorio del juego. Peg Jump es un puzle clásico de fichas que puedes jugar gratis desde el navegador, en el móvil o en el ordenador, sin instalar nada ni registrarte.

> *Peg Jump is a classic peg puzzle you can play for free in your browser at [pegjump.org](https://pegjump.org). The game is available in Spanish and English.*

---

## La historia

Este puzle me lo enseñó mi abuelo. Me gustó tanto que quise hacerlo online para que cualquiera pudiera jugarlo, y de ahí salió Peg Jump.

Es un proyecto personal: lo he diseñado y programado yo, y lo sigo mejorando.

## Cómo se juega

- El tablero es un triángulo con 15 huecos y 14 fichas.
- Una ficha salta por encima de otra que tenga al lado y cae en un hueco vacío. La ficha saltada se retira del tablero.
- El objetivo es que al final quede **una sola ficha**.

Parece fácil. No lo es.

## Qué tiene el juego

- Tutorial interactivo para aprender las reglas jugando.
- Mover fichas con clic, con el dedo o arrastrándolas.
- Los movimientos posibles se iluminan al seleccionar una ficha.
- Deshacer, reiniciar y pedir una pista.
- Contador de fichas, de movimientos y cronómetro.
- En español y en inglés.
- Pensado primero para móvil y adaptado a escritorio.

## ¿Tienes una idea para mejorarlo?

Quiero que la gente juegue y me diga qué cambiaría. Si encuentras un fallo o se te ocurre una mejora:

- [Abre una issue](https://github.com/LuzMRB/pegjump/issues/new) contándome qué has visto o qué propones.
- Si quieres programarlo tú, haz un fork y envíame una pull request.

Todas las propuestas son bienvenidas.

## Tecnología

| Parte | Con qué está hecha |
|---|---|
| Estructura | HTML5 |
| Diseño | CSS3 (variables CSS, Flexbox, Grid, animaciones) |
| Lógica del juego | JavaScript sin frameworks |
| Idiomas | Sistema propio de traducciones (ES / EN) |
| Publicación | GitHub Pages con el dominio [pegjump.org](https://pegjump.org) |

## Ejecutarlo en tu ordenador

El juego es una web estática, así que no hay que instalar dependencias:

```bash
git clone https://github.com/LuzMRB/pegjump.git
cd pegjump
python3 -m http.server 8000
```

Después abre `http://localhost:8000` en el navegador.

## Estructura del repositorio

```
pegjump/
├── index.html          ← Página del juego
├── css/style.css       ← Estilos y animaciones
├── js/
│   ├── script.js       ← Lógica del juego, tutorial y arrastre de fichas
│   ├── i18n.js         ← Cambio de idioma
│   └── translations.js ← Textos en español e inglés
├── assets/             ← Imágenes de fondo
├── nodejs/             ← API con Express de una versión anterior (el juego publicado no la usa)
└── CNAME               ← Dominio pegjump.org
```

## Autora

**Luz Rubio Bolger** · [github.com/LuzMRB](https://github.com/LuzMRB)
