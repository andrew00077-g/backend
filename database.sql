-- Script SQL para crear la base de datos y tabla de usuarios en MariaDB
-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS proyecto_angular;

-- Usar la base de datos
USE proyecto_angular;

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  contraseña VARCHAR(255) NOT NULL,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo (opcional)
INSERT INTO usuarios (nombre, email, contraseña) VALUES 
('Juan Pérez', 'juan@example.com', 'password123'),
('María García', 'maria@example.com', 'password456'),
('Carlos López', 'carlos@example.com', 'password789');

-- Ver los usuarios insertados
SELECT * FROM usuarios;
