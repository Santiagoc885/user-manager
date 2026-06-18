# User Manager — Gestión de usuarios con autenticación

Aplicación web desarrollada con **Next.js** (App Router) que permite la gestión completa de usuarios con autenticación, roles y persistencia en **MongoDB**.

## Características

- Autenticación con email y contraseña
- Dashboard protegido para usuarios autenticados
- Panel de administración CRUD (solo rol `admin`)
- Componente reutilizable `UserCard` con estilos por rol
- Capa de servicios separada de las vistas
- Contraseñas hasheadas con **bcrypt**
- Email de bienvenida al crear usuarios con **Nodemailer**

## Requisitos previos

- Node.js 18+
- Cuenta en [MongoDB Atlas](https://cloud.mongodb.com)
- (Opcional) Cuenta Gmail con contraseña de aplicación para emails

## Instalación

```bash
# Clonar el repositorio
git clone <tu-repo-url>
cd user-manager

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales

# Crear usuario administrador inicial
npm run seed

# Iniciar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `MONGODB_URI` | Cadena de conexión a MongoDB Atlas |
| `GMAIL_USER` | Email de Gmail para enviar correos |
| `GMAIL_APP_PASSWORD` | Contraseña de aplicación de Gmail |

### Configurar Gmail para Nodemailer

1. Activa la verificación en 2 pasos en tu cuenta de Google
2. Ve a [Contraseñas de aplicación](https://myaccount.google.com/apppasswords)
3. Genera una contraseña para "Correo"
4. Usa esa contraseña como `GMAIL_APP_PASSWORD`

## Credenciales por defecto (seed)

Después de ejecutar `npm run seed`:

- **Email:** `admin@usermanager.com`
- **Contraseña:** `admin123`

## Estructura del proyecto

```
src/
├── app/
│   ├── api/
│   │   ├── auth/login/     # POST - Autenticación
│   │   └── users/          # GET, POST, PUT, DELETE
│   ├── login/              # Vista de login
│   ├── dashboard/          # Dashboard protegido
│   └── admin/users/        # CRUD de usuarios (solo admin)
├── components/
│   ├── UserCard.tsx        # Tarjeta reutilizable de usuario
│   └── UserForm.tsx        # Formulario crear/editar
├── lib/
│   ├── mongodb.ts          # Conexión a MongoDB
│   └── email.ts            # Envío de emails
├── models/
│   └── User.ts             # Modelo Mongoose
├── services/
│   ├── authService.ts      # Servicio de autenticación
│   └── userService.ts      # Servicio CRUD usuarios
└── types/
    └── user.ts             # Tipos compartidos
```

## Rutas de la aplicación

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/login` | Público | Inicio de sesión |
| `/dashboard` | Autenticado | Panel del usuario |
| `/admin/users` | Admin | Gestión de usuarios |

## API Routes

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/auth/login` | Autenticar usuario |
| `GET` | `/api/users` | Listar usuarios |
| `POST` | `/api/users` | Crear usuario |
| `PUT` | `/api/users/[id]` | Actualizar usuario |
| `DELETE` | `/api/users/[id]` | Eliminar usuario |

## Despliegue en Vercel

1. Sube el proyecto a GitHub
2. Importa el repositorio en [Vercel](https://vercel.com)
3. Configura las variables de entorno en el panel de Vercel:
   - `MONGODB_URI`
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
4. Despliega

## Tecnologías

- [Next.js](https://nextjs.org) 16 — App Router
- [TypeScript](https://www.typescriptlang.org)
- [React](https://react.dev) 19
- [MongoDB](https://www.mongodb.com) + [Mongoose](https://mongoosejs.com)
- [bcryptjs](https://www.npmjs.com/package/bcryptjs)
- [Nodemailer](https://nodemailer.com)

## Autor del requerimiento

David Henao Bustamante
