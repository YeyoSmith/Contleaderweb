# Cont Leader - Landing Page Informativa y Captación de Leads

Este proyecto es la plataforma web de **Cont Leader** (empresa aliada a Heza Consultoría Integral), enfocada en soluciones fiscales para personas físicas y servicios de reclutamiento externo (B2B) mediante convenios corporativos. 

El sitio funciona como un embudo de ventas moderno y responsivo, diseñado para validar la legitimidad de la marca y capturar prospectos interesados a través de formularios dedicados.

---

## 🚀 Tecnologías Utilizadas

* **Node.js** - Entorno de ejecución para JavaScript en el servidor.
* **Express** - Framework web para la gestión de rutas y middlewares.
* **EJS (Embedded JavaScript templates)** - Motor de plantillas para renderizar HTML modular con lógica.
* **CSS3** - Estilos personalizados estructurados con Variables CSS y diseño responsivo (Flexbox).
* **Font Awesome** - Librería externa para la iconografía del sitio (redes sociales y datos de contacto).

---

## 📂 Estructura del Proyecto

El código está organizado bajo una arquitectura limpia y modular para facilitar la colaboración con diseño y futuros desarrollos de Backend:

```text
├── public/                # Archivos estáticos accesibles por el navegador
│   ├── css/
│   │   └── styles.css     # Estilos globales, variables de color y media queries
│   └── img/               # Logos, banners y recursos visuales (.webp/.png)
├── views/                 # Plantillas de renderizado (HTML dinámico)
│   ├── partials/
│   │   ├── header.ejs     # Barra de navegación, metadatos y librerías iniciales
│   │   └── footer.ejs     # Datos de contacto, redes sociales y cierre de HTML
│   ├── index.ejs          # Vista principal (Landing Page y formularios)
│   └── privacidad.ejs     # Sección legal del Aviso de Privacidad
├── app.js                 # Servidor central y configuración de rutas (Express)
├── .gitignore             # Archivos excluidos del control de versiones (node_modules)
└── package.json           # Dependencias y scripts del proyecto
🛠️ Instalación y Configuración Local
Sigue estos pasos para clonar el proyecto y levantarlo en tu entorno local:

Clonar el repositorio:

Bash
git clone https://github.com/YeyoSmith/Contleaderweb.git
cd count-leader-web
Instalar las dependencias de Node:
Descarga los paquetes necesarios basados en el package.json (esto creará la carpeta node_modules/ localmente):

Bash
npm install
Ejecutar el servidor en modo desarrollo:
Utiliza nodemon para que el servidor se reinicie automáticamente con cada cambio guardado:

Bash
nodemon app.js
(Si no tienes nodemon instalado globalmente, puedes usar node app.js o instalarlo con npm install --save-dev nodemon).

Acceder a la aplicación:
Abre tu navegador web e ingresa a:
http://localhost:3000


Flujo Operativo Actual (Frontend & Rutas)
Actualmente, el sistema simula el procesamiento de los leads mediante peticiones HTTP POST en el servidor (app.js), imprimiendo los datos capturados directamente en la consola de Node para su validación técnica antes de la futura conexión a una base de datos relacional:

POST /contacto-empresa: Recibe datos de empresas interesadas en convenios de reclutamiento (Nombre, Empresa, Correo, Mensaje) y devuelve una alerta de éxito en la interfaz.

POST /contacto-fisica: Recibe datos de contribuyentes individuales (Nombre, Correo, Régimen Fiscal, Situación/Duda) para agendar asesorías.

🎨 Guía de Estilos Visuales (Para Diseño)
La paleta de colores oficial está declarada mediante variables nativas en el archivo public/css/styles.css dentro del bloque :root. Para mantener la consistencia institucional, utiliza estas variables al agregar nuevos componentes:

Morado Principal: var(--color-morado) (#7452b4)

Turquesa de Acento: var(--color-turquesa) (#008f8f)

Gris Oscuro (Textos/Footer): var(--color-oscuro) (#2b3641)

Gris Claro (Fondo): var(--color-gris-fondo) (#f4f4f6)


---

