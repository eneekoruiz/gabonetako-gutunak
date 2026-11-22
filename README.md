# Gabonetako Gutunak (Cartas Navideñas)

Aplicación web desarrollada en Node.js, Express y MongoDB con vistas EJS para el registro de usuarios, redacción y gestión de cartas navideñas en euskera.

## Propósito y Valor Técnico

Proyecto desarrollado para la gestión estructurada de cartas y mensajes navideños con control de acceso por sesión, validación de formularios y almacenamiento persistente.

- **Autenticación y Sesiones:** Registro e inicio de sesión seguros con hashing de contraseñas mediante `bcryptjs` y sesiones de usuario con `express-session`.
- **Gestión de Contenido (CRUD):** Creación, lectura y edición de cartas personalizadas almacenadas en colecciones de MongoDB a través de modelos Mongoose.
- **Validación y Seguridad:** Middleware personalizado de validación de entradas (`express-validator`), protección de rutas y saneamiento de datos para evitar inyecciones.
- **Interfaz en Euskera:** Vistas dinámicas renderizadas en servidor con plantillas EJS y estilos responsive.

## Stack Técnico

- **Backend:** Node.js, Express
- **Base de Datos:** MongoDB, Mongoose
- **Vistas & UI:** EJS (Embedded JavaScript templates), CSS3
- **Seguridad:** `bcryptjs`, `express-session`, `express-validator`, `dotenv`

## Puesta en Marcha Local

### Prerrequisitos

- Node.js 18+
- Instancia local de MongoDB o clúster de MongoDB Atlas

### Instalación

```bash
git clone https://github.com/eneekoruiz/gabonetako-gutunak.git
cd gabonetako-gutunak
npm install
```

### Configuración

Crear un archivo `.env` en la raíz con las siguientes variables:

```dotenv
PORT=3000
MONGODB_URI=mongodb://localhost:27017/gabonetako_gutunak
SESSION_SECRET=clave_secreta_para_sesiones
```

### Ejecución

```bash
# Iniciar servidor en modo producción
npm start

# Servidor en desarrollo con recarga automática
npm run dev
```
