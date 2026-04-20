require('dotenv').config();
const express = require("express");
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const db = require("./config/database");
const usuariosRoutes = require("./routes/usuarios");
//const { crearUsuario } = require('./controllers/usuariosController');

// Middleware para parsear el cuerpo de las peticiones en formato JSON
app.use(express.json());

// Enable CORS with credentials for authentication
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    // Allow localhost with any port
    if (origin.match(/^http:\/\/localhost:\d+$/)) {
      return callback(null, true);
    }
    // Allow your production domain if needed
    // if (origin === 'https://yourdomain.com') return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Definir una ruta de ejemplo

// Usar las rutas de usuarios bajo el prefijo '/usuarios'
app.use('/api/users', usuariosRoutes);

app.use('/users/:id',usuariosRoutes);

app.use("/usuarios",usuariosRoutes);

app.get('/', (req, res) => {
  res.send('¡Hola desde mi backend con Express!');
});


// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
