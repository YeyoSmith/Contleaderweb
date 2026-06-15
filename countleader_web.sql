-- ==========================================================
-- SCRIPT DE CREACIÓN DE BASE DE DATOS Y TABLAS (CONT LEADER)
-- ==========================================================

-- 1. Crear la Base de Datos si no existe
CREATE DATABASE IF NOT EXISTS contleader_web
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE contleader_web;

-- 2. Tabla para el Formulario de Empresas (Reclutamiento)
CREATE TABLE IF NOT EXISTS leads_empresas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(150) NOT NULL,
    empresa VARCHAR(150) NOT NULL,
    correo_corporativo VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    mensaje TEXT NOT NULL,
    acepta_privacidad BOOLEAN NOT NULL DEFAULT 1, -- Guarda el estado del checkbox obligatorio
    estatus_activo VARCHAR(20) NOT NULL DEFAULT 'Pendiente', -- Para el flujo interno (Pendiente, En Proceso, Contactado)
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabla para el Formulario de Personas Físicas (Asesoría Fiscal)
CREATE TABLE IF NOT EXISTS leads_fisicas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(150) NOT NULL,
    correo_electronico VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    regimen_fiscal VARCHAR(100) NULL, -- Puede ser opcional si el usuario no lo conoce
    mensaje TEXT NOT NULL,
    acepta_privacidad BOOLEAN NOT NULL DEFAULT 1, -- Guarda el estado del checkbox obligatorio
    estatus_activo VARCHAR(20) NOT NULL DEFAULT 'Pendiente', -- Flujo interno de seguimiento
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;