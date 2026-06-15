// 1. CARGAR VARIABLES DE ENTORNO (Debe ser la primerísima línea del archivo)
require('dotenv').config();

const express = require('express');
const app = express();
const path = require('path');
// Requerir el conector de MySQL (Instalado previamente con npm install mysql2)
const mysql = require('mysql2/promise'); 

// Toma el puerto desde el archivo .env o usa el 3000 por defecto
const PORT = process.env.PORT || 3000;

// Configurar EJS como el motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configurar la carpeta "public" para archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Middlewares para poder leer los datos enviados desde formularios HTML (req.body)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ==========================================
// CONFIGURACIÓN DEL POOL DE CONEXIONES (MySQL - VARIABLES DE ENTORNO)
// ==========================================
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ----------------------------------------------------
// RUTAS GET (Vistas)
// ----------------------------------------------------

// Ruta principal (Carga normal de la página)
app.get('/', (req, res) => {
    res.render('index');
});

// Ruta para ver el Aviso de Privacidad
app.get('/privacidad', (req, res) => {
    res.render('privacidad');
});

// Ruta para la propuesta detallada de Reclutamiento
app.get('/reclutamiento', (req, res) => {
    res.render('reclutamiento');
});

// Ruta para la sección detallada de Asesoría Fiscal (Personas Físicas)
app.get('/asesoria-fiscal', (req, res) => {
    res.render('asesoria');
});

// Ruta para la sección independiente de Quiénes Somos / Nosotros
app.get('/nosotros', (req, res) => {
    res.render('nosotros');
});

// Ruta independiente para la página de Contacto
app.get('/contacto', (req, res) => {
    res.render('contacto', { mensajeExito: null }); // Se inicializa en null para evitar errores en la vista
});


// ----------------------------------------------------
// RUTAS POST (Procesamiento de Base de Datos con Async/Await)
// ----------------------------------------------------

// Ruta POST: Procesar contacto de Empresas (Reclutamiento)
app.post('/contacto-empresa', async (req, res) => {
    // Capturamos las variables del formulario incluyendo teléfono y el check
    const { nombre, empresa, correo, telefono, mensaje, acepta_privacidad } = req.body;
    
    // Convertimos la presencia del check a un booleano puro (1 o 0) para MySQL
    const privacidadGuardada = acepta_privacidad ? 1 : 0;

    const sqlQuery = `
        INSERT INTO leads_empresas (nombre_completo, empresa, correo_corporativo, telefono, mensaje, acepta_privacidad)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    try {
        // Ejecución segura contra inyección SQL usando variables preparadas
        await db.execute(sqlQuery, [nombre, empresa, correo, telefono, mensaje, privacidadGuardada]);
        
        console.log(`💾 Base de Datos: Lead de Empresa (${empresa}) guardado con éxito.`);

        // Renderizamos de nuevo pasándole el mensaje de éxito a la vista de contacto
        res.render('contacto', { 
            mensajeExito: '¡Solicitud de convenio enviada con éxito! Un asesor de Cont-Leader se pondrá en contacto contigo a la brevedad.' 
        });
    } catch (error) {
        console.error('Error al insertar lead de empresa:', error);
        res.status(500).send('Hubo un error interno en el servidor al guardar los datos.');
    }
});

// Ruta POST: Procesar contacto de Personas Físicas (Asesoría)
app.post('/contacto-fisica', async (req, res) => {
    // Capturamos las variables del formulario incluyendo teléfono y el check
    const { nombre, correo, telefono, regimen, mensaje, acepta_privacidad } = req.body;
    
    const privacidadGuardada = acepta_privacidad ? 1 : 0;

    const sqlQuery = `
        INSERT INTO leads_fisicas (nombre_completo, correo_electronico, telefono, regimen_fiscal, mensaje, acepta_privacidad)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    try {
        // Si el régimen viene vacío de casualidad, mandamos null para respetar tu base de datos
        await db.execute(sqlQuery, [nombre, correo, telefono, regimen ? regimen : null, mensaje, privacidadGuardada]);
        
        console.log(`💾 Base de Datos: Lead de Persona Física (${nombre}) guardado con éxito.`);

        res.render('contacto', { 
            mensajeExito: '¡Mensaje recibido! Nos comunicaremos contigo pronto para agendar tu asesoría fiscal.' 
        });
    } catch (error) {
        console.error('Error al insertar lead de persona física:', error);
        res.status(500).send('Hubo un error interno en el servidor al guardar los datos.');
    }
});

// Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});