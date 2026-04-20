# Conexión a MariaDB - Backend Angular

Este proyecto está configurado para conectarse a una base de datos MariaDB usando variables de entorno.

## Instalación

Las dependencias ya están instaladas:
```bash
npm install mysql2 dotenv
```

## Configuración

### 1. Archivo `.env`

Edita el archivo `.env` en la raíz del proyecto con tus credenciales de MariaDB:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=proyecto_angular
PORT=3000
NODE_ENV=development
```

### 2. Crear la Base de Datos

Ejecuta el script SQL en MariaDB:

```bash
mysql -u root -p < database.sql
```

O copia y pega el contenido de `database.sql` en tu cliente de MariaDB (phpMyAdmin, Workbench, etc.)

## Estructura del Proyecto

```
src/
├── config/
│   └── database.js       # Configuración y pool de conexión a MariaDB
├── controllers/
│   └── usuariosController.js  # Controladores con queries a BD
├── routes/
│   └── usuarios.js       # Rutas de usuarios
└── index.js             # Archivo principal
```

## Uso en Controladores

Importa el pool de conexiones en tus controladores:

```javascript
const db = require('../config/database');

const obtenerUsuarios = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [usuarios] = await connection.query('SELECT * FROM usuarios');
    connection.release();
    
    res.json({
      success: true,
      data: usuarios
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
```

## Características

- ✅ **Pool de Conexiones**: Reutiliza conexiones para mejor rendimiento
- ✅ **Variables de Entorno**: Credenciales seguras en `.env`
- ✅ **Manejo de Errores**: Try/catch en todas las operaciones
- ✅ **Validación de Datos**: Queries preparadas contra SQL Injection
- ✅ **Async/Await**: Código más limpio y fácil de leer

## Endpoints Disponibles

- `GET /users` - Obtener todos los usuarios
- `GET /users/:id` - Obtener usuario por ID
- `POST /users` - Crear nuevo usuario
- `PUT /users/:id` - Actualizar usuario
- `DELETE /users/:id` - Eliminar usuario

## Seguridad

⚠️ **Importante**: 
- Nunca commits el archivo `.env` (ya está en `.gitignore`)
- Usa variables de entorno para contraseñas
- Usa queries preparadas para prevenir SQL Injection
- Valida siempre los datos de entrada

## Troubleshooting

Si tienes problemas de conexión:

1. Verifica que MariaDB esté corriendo
2. Comprueba las credenciales en `.env`
3. Asegúrate de que la base de datos existe
4. Revisa los logs en la consola para más detalles
