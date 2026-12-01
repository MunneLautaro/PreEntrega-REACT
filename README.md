# PreEntrega React

Monorepo con dos proyectos independientes, cada uno con su propio `package.json`, para poder deployarlos por separado.

```
frontend/   React + Vite
backend/    API REST con Express + Mongoose + Yup + JWT
```

## Backend

```bash
cd backend
cp .env.example .env   # completar MONGODB_URI, JWT_SECRET y CORS_ORIGIN
npm install
npm run seed
npm run dev
```

Estructura por capas:

```
src/
  config/        env, conexión a MongoDB, opciones de CORS
  models/        schemas de Mongoose
  validations/   schemas de Yup (body de las peticiones)
  services/      lógica de negocio y acceso a datos
  controllers/   reciben req/res y llaman a los services
  routes/        endpoints + middlewares de cada ruta
  middlewares/   auth (JWT y roles), validate (Yup), validateObjectId, notFound, errorHandler
  utils/         HttpError
  app.js         configuración de Express
  index.js       conexión a la DB y arranque del servidor
```

Endpoints (`/api`):

| Método | Ruta                   | Descripción                                            |
| ------ | ---------------------- | ------------------------------------------------------ |
| GET    | `/health`              | Estado del servidor y de la DB                         |
| GET    | `/products`            | Listar productos (opcional: `?category=Vientos&search=guitarra`) |
| GET    | `/products/cursor`     | Listar productos por cursor (`?limit=12&after=<id>`)   |
| GET    | `/products/categories` | Categorías con productos (`?withCount=true`: con cantidad) |
| GET    | `/products/:id`        | Obtener un producto                                    |
| POST   | `/products`            | Crear producto                                         |
| PUT    | `/products/:id`        | Reemplazar producto (todos los campos)                 |
| PATCH  | `/products/:id`        | Actualizar campos de un producto                       |
| DELETE | `/products/:id`        | Eliminar producto                                      |
| \*     | `/team[/:id]`          | Mismas operaciones para la colección `equipo` (footer) |
| GET    | `/coupons`             | Listar cupones de descuento (colección `cupones`)      |
| POST   | `/coupons`             | Crear cupón (`codigo`, `porcentaje` 1-100)             |
| DELETE | `/coupons/:id`         | Eliminar cupón                                         |
| POST   | `/auth/register`       | Registrar usuario (`email`, `password` mín. 6)         |
| POST   | `/auth/login`          | Iniciar sesión, devuelve `{ user, token }`             |

Respuestas: `{ ok: true, data }` si sale bien, `{ ok: false, message, details? }` si hay error.

Paginación: `GET /products` y `GET /coupons` aceptan `?page=1&limit=10` (`limit` máximo 50). Si se manda alguno de los dos, la respuesta suma `pagination: { page, limit, total, totalPages }`; sin ellos se devuelve la lista completa.

Paginación por cursor: `GET /products/cursor?limit=12` devuelve la primera tanda y `cursor: { limit, total, hasMore, next }`. Para la siguiente se manda `?after=<next>`, que trae los productos con `_id` menor a ese (orden del más nuevo al más viejo). Es el equivalente en MongoDB de `limit()` + `startAfter()` de Firestore y acepta los mismos `category` y `search`. El catálogo del frontend la usa con los botones "Cargar más" / "Ver menos".

Producto: `name`, `category`, `price`, `stock`, `image` y `description` (opcional). Las categorías válidas están en [`backend/src/constants/categories.js`](backend/src/constants/categories.js).

Usuarios: se guardan en la colección `usuarios` con la contraseña hasheada con bcrypt. Todo usuario nuevo tiene `rol: "user"`; para tener un administrador, registrate desde la app y cambiá a mano el campo `rol` a `"admin"` en MongoDB (después volvé a iniciar sesión para que el token tenga el rol nuevo).

Autenticación: `register` y `login` devuelven un JWT (dura `JWT_EXPIRES_IN`, por defecto `1d`) que se manda en el header `Authorization: Bearer <token>`. Requieren token de un admin: `POST`/`PUT`/`PATCH`/`DELETE` de `/products` y `/team`, y todo `/coupons`. Sin token responde 401; con token de un usuario común, 403.

Para probar la API hay una colección de Postman en [`backend/postman/`](backend/postman/).

## Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev            # http://localhost:5173
```

Rutas protegidas: `/perfil` requiere sesión iniciada; `/addProduct` y `/admin/cupones` requieren `rol: "admin"`. La sesión (usuario + token) se guarda en `localStorage` y se descarta sola cuando el token vence.

## Deploy

Ambos se deployan en Vercel como dos proyectos separados del mismo repositorio.

- **Backend**: root directory `backend`, framework preset `Other`. En Vercel corre como función serverless ([`backend/api/index.js`](backend/api/index.js)) y [`backend/vercel.json`](backend/vercel.json) redirige todas las rutas a esa función; en local se sigue usando `npm run dev`. Variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (URL del frontend deployado, sin `/` final), `NODE_ENV=production`. En MongoDB Atlas, Network Access tiene que permitir `0.0.0.0/0`.
- **Frontend**: root directory `frontend`, framework preset `Vite`, build `npm run build`, output `dist`. [`frontend/vercel.json`](frontend/vercel.json) redirige todas las rutas a `index.html` para que React Router funcione al recargar. Variables: `VITE_API_URL` (URL del backend deployado + `/api`), `VITE_IMGBB_API_KEY`.
