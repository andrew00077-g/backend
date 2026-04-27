const db = require('../config/database');

// Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [usuarios] = await connection.query('SELECT nombre, email, contraseña as contrasena FROM usuarios');
    connection.release();
    
    res.json({
      success: true,
      data: usuarios,
      message: 'Usuarios obtenidos correctamente'
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuarios',
      error: error.message
    });
  }
};

// Obtener un usuario por ID
const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    const [usuario] = await connection.query(
      "SELECT nombre, email, contraseña as contrasena FROM usuarios WHERE id = ?",
      [id],
    );
    connection.release();
    
    if (usuario.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: usuario[0],
      message: 'Usuario obtenido correctamente'
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuario',
      error: error.message
    });
  }
};

// Crear un nuevo usuario
const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, contraseña } = req.body;
    
    if (!nombre || !email || !contraseña) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: nombre, email, contraseña'
      });
    }
    
    const connection = await db.getConnection();
    const [result] = await connection.query(
      'INSERT INTO usuarios (nombre, email, contraseña) VALUES (?, ?, ?)',
      [nombre, email, contraseña]
    );
    connection.release();
    
    res.status(201).json({
      success: true,
      data: { id: result.insertId, nombre, email },
      message: 'Usuario creado correctamente'
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear usuario',
      error: error.message
    });
  }
};

// Actualizar un usuario
const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, contraseña } = req.body;
    
    const connection = await db.getConnection();
    const [result] = await connection.query(
      'UPDATE usuarios SET nombre = ?, email = ?, contraseña = ? WHERE id = ?',
      [nombre, email, contraseña, id]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Usuario actualizado correctamente'
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar usuario',
      error: error.message
    });
  }
};

// Eliminar un usuario
const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    const [result] = await connection.query('DELETE FROM usuarios WHERE id = ?', [id]);
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Usuario eliminado correctamente'
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar usuario',
      error: error.message
    });
  }
};

module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};

