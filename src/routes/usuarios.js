const express = require("express");
const router = express.Router();
const usuariosController = require("../controllers/usuariosController");

// GET - Obtener todos los usuarios
router.get("/", usuariosController.obtenerUsuarios);

// GET - Obtener un usuario por ID
router.get("/:id", usuariosController.obtenerUsuarioPorId);

// POST - Crear un nuevo usuario
router.post("/newusuario", usuariosController.crearUsuario);

// PUT - Actualizar un usuario
router.put("/:id", usuariosController.actualizarUsuario);

// DELETE - Eliminar un usuario
router.delete("/:id", usuariosController.eliminarUsuario);

module.exports = router;
