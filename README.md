# CRM Frontend

Interfaz web de un CRM multi-tenant para una agencia de marketing, con módulo de **automatización de artículos SEO**. Desarrollada por **Ángela Pandiella Álvarez** durante las prácticas en Agencia Egos (marzo – junio 2026).

Este repositorio contiene solo el **frontend**. La API (NestJS + Prisma + PostgreSQL) está en [`crm-backend`](https://github.com/angelapandiella/crm-backend).

## Qué hace

Un editor configura, para cada cliente de la agencia, el contexto del blog, el tono editorial, la cadencia de publicación y las keywords. El backend genera los artículos con un LLM, los deja como borrador en el WordPress del cliente y los encola para revisión humana. Esta interfaz es el panel desde el que se gestiona el sistema.

## Funcionalidades

- Inicio de sesión con JWT (`accessToken` / `refreshToken`)
- Dashboard
- Gestión de clientes: listado, alta y edición
- Gestión de usuarios
- Perfil de usuario
- Panel de administración
- Roles: `ADMIN` / `EDITOR` global y `OWNER` / `EDITOR` por cliente

## Tecnologías

- [Next.js](https://nextjs.org/) 16 (React 19, App Router)
- [TypeScript](https://www.typescriptlang.org/) 5.9
- [Tailwind CSS](https://tailwindcss.com/) 4
- [ESLint](https://eslint.org/) 9 con `eslint-config-next`

## Requisitos previos

- Node.js 20.9 o superior (requisito de Next.js 16)
- El backend [`crm-backend`](https://github.com/angelapandiella/crm-backend) en marcha, escuchando en el puerto 3001 (en su `.env`: `PORT=3001`)

## Instalación y arranque

```bash
# 1. Clonar el repositorio
git clone https://github.com/angelapandiella/crm-frontend.git
cd crm-frontend

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
cp .env.example .env.local

# 4. Arrancar en modo desarrollo
npm run dev
```

La app quedará disponible en [http://localhost:3000](http://localhost:3000).

> **CORS:** en el `.env` del backend, `CORS_ORIGIN` debe coincidir exactamente con el origen del frontend (`http://localhost:3000`). Si no, el navegador bloquea las llamadas a la API.

## Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto (hay una plantilla en `.env.example`):

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | URL base de la API del backend | `http://localhost:3001/api` |

> Las variables con prefijo `NEXT_PUBLIC_` se incluyen en el código que llega al navegador. No guardes en ellas secretos ni claves privadas.

## Scripts disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Arranca el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run start` | Sirve la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

## Estructura del proyecto

```
src/
├── app/
│   ├── (app)/            # Páginas de la aplicación
│   │   ├── admin/
│   │   ├── clientes/     # Listado, alta (nuevo) y edición ([id]/editar)
│   │   ├── dashboard/
│   │   ├── perfil/
│   │   └── usuarios/
│   ├── (public)/
│   │   └── login/        # Página pública de acceso
│   └── api/              # Route handlers de Next.js
├── components/
│   ├── buttons/
│   ├── cards/
│   └── layout/
├── services/             # Llamadas a la API del backend
└── types/                # Tipos de TypeScript
```

## Autenticación

El frontend se conecta a la API con un par de tokens JWT: un `accessToken` de vida corta (15 min) para las peticiones y un `refreshToken` (7 días) para obtener uno nuevo cuando caduca.

## Documentación relacionada

- [`crm-backend`](https://github.com/angelapandiella/crm-backend): API, modelo de datos y pipeline de generación
- Swagger de la API en desarrollo: `http://localhost:3001/docs`

## Autora

**Ángela Pandiella Álvarez**
[GitHub](https://github.com/angelapandiella) · angelapandiella7@gmail.com
