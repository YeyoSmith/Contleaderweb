const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;

// Configurar EJS como el motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configurar la carpeta "public" para archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// NUEVO: Middleware para poder leer los datos enviados desde formularios HTML (req.body)
app.use(express.urlencoded({ extended: true }));

// ----------------------------------------------------
// RUTAS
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
    res.render('contacto');
});

// Ruta POST: Procesar contacto de Empresas (Reclutamiento)
app.post('/contacto-empresa', (req, res) => {
    // Capturamos las variables del formulario
    const { nombre, empresa, correo, mensaje } = req.body;
    
    // De momento, simulamos la acción pintándolo en tu consola de Node
    console.log('=== NUEVA SOLICITUD DE CONVENIO (B2B) ===');
    console.log(`Contacto: ${nombre}`);
    console.log(`Empresa: ${empresa}`);
    console.log(`Correo: ${correo}`);
    console.log(`Mensaje: ${mensaje}`);
    console.log('==========================================');

    // Volvemos a renderizar la landing pero pasándole el mensaje de éxito
    res.render('index', { 
        mensajeExito: '¡Solicitud de convenio enviada con éxito! Un asesor de Cont-Leader se pondrá en contacto contigo a la brevedad.' 
    });
});

// Ruta POST: Procesar contacto de Personas Físicas (Asesoría)
app.post('/contacto-fisica', (req, res) => {
    const { nombre, correo, regimen, mensaje } = req.body;

    console.log('=== NUEVA SOLICITUD DE ASESORÍA (B2C) ===');
    console.log(`Nombre: ${nombre}`);
    console.log(`Correo: ${correo}`);
    console.log(`Régimen: ${regimen || 'No especificado'}`);
    console.log(`Duda: ${mensaje}`);
    console.log('==========================================');

    res.render('index', { 
        mensajeExito: '¡Mensaje recibido! Nos comunicaremos contigo pronto para agendar tu asesoría fiscal.' 
    });
});

// Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});