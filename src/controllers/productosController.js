const db = require('../config/database');

const obtenerProductos = (req, res) => {
    // Hacemos la consulta a la tabla que acabamos de crear
    const query = 'SELECT * FROM productos';

    db.query(query, (error, resultados) => {
        if (error) {
            console.error('Error al obtener productos:', error);
            return res.status(500).json({ mensaje: 'Error en el servidor al buscar las pizzas' });
        }
        // Si todo sale bien, enviamos la lista de pizzas a Angular
        res.status(200).json(resultados);
    });
};

module.exports = {
    obtenerProductos
};