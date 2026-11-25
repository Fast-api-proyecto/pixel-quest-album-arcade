# Pixel Quest Album Arcade

Quiero el frontend de un catálogo de álbumes de video juegos: una página donde

se pueda hacer un CRUD, ver los juegos, agregar uno nuevo, editar uno existente y borrarlo.

El backend YA EXISTE: es una API REST publicada en

[https://faast-api.onrender.com/]

No crees base de datos, ni Lovable Database, ni Supabase, ni backend propio.

No uses datos de ejemplo inventados.

Todas las operaciones se hacen con fetch a esta API.

Rutas de la API:

- GET /albums → devuelve una lista de álbumes

- GET /albums/{id} → devuelve un álbum, o 404 si no existe

- POST /albums → crea un álbum. Cuerpo JSON: {"titulo": "texto", "artista": "texto", "anio": 2024}. Devuelve el álbum creado, con su id

- PUT /albums/{id} → edita un álbum. Mismo cuerpo que POST. Devuelve el álbum editado

- DELETE /albums/{id} → borra un álbum. Devuelve {"mensaje": "Álbum borrado"}

Un álbum de ejemplo, tal como lo devuelve la API:

[ {
    "id": 7,
    "titulo": "Resident Evil 4",
    "plataforma": "PS5 / PC",
    "horas": 20,
    "puntuacion": 9.4,
    "imagen_url": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6bo0.jpg",
    "precio": 39.99]

Usa exactamente estos nombres de campo: id, titulo, artista, anio.

El campo del año se llama "anio", sin ñ.

La API está en un servidor gratuito que se duerme: la primera petición

puede tardar casi un minuto. Muestra un aviso de "Cargando álbumes..."

mientras tanto. Si una petición falla, muestra un mensaje de error

en la página en lugar de dejarla en blanco.

Pantallas:

- Una cuadrícula de tarjetas, una por álbum, con el título grande,

  el artista y el año.

- Un formulario para agregar un álbum (título, artista y año).

- En cada tarjeta, un botón para editar y otro para borrar.

  Antes de borrar, pide confirmación.

Estilo: [DESCRIBAN CÓMO LO QUIERE: colores, ambiente, a qué se debería

parecer. Por ejemplo: "oscuro, como una tienda de vinilos, con

acentos en naranja"] el estilo lo quiero con colores azules,con ambiente de video juego

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://pixel-quest-album-arcade.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ed8a8dad-5bb7-44ac-99b5-2112f9b21206).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
