require('dotenv').config({ path: '../.env' });

const express = require("express");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;


app.use(cors());


app.use(express.json());


const usuariosRoutes = require("./routes/usuarios");
const productosRoutes = require("./routes/productos");


app.use('/api/users', usuariosRoutes);
app.use('/productos', productosRoutes);


app.get('/', (req, res) => {
  res.send('¡Backend funcionando correctamente!');
});


app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});