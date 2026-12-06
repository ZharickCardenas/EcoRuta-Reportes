# EcoRuta | Centro de reportes ciudadanos

Prototipo web de un centro de atención ciudadana para EcoRuta, una propuesta tecnológica orientada a conectar a la comunidad, las empresas de aseo y las entidades locales para mejorar la gestión de residuos sólidos.

## 1. Objetivo

Permitir que una persona registre reportes relacionados con recolección, rutas y horarios, puntos de reciclaje, disposición de residuos y funcionamiento de la plataforma.

## 2. Estructura del proyecto

```text
EcoRuta-Reportes/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## 3. Tecnologías utilizadas

- **HTML5:** estructura semántica del sitio y formulario.
- **CSS3:** diseño adaptable, identidad visual, distribución y estados de interacción.
- **JavaScript:** validaciones del navegador, contador de caracteres, indicador de progreso, generación de código de referencia y envío asíncrono.
- **Formspree:** servicio externo configurado como destino del formulario.
- **Google Fonts:** tipografías DM Sans y Space Grotesk.

## 4. Funcionalidades

- Formulario dividido en cuatro secciones.
- Datos de contacto y perfil del ciudadano.
- Clasificación de solicitudes y nivel de atención.
- Selección de municipio, barrio, dirección de referencia y fecha.
- Descripción del caso, solución esperada y enlace opcional a evidencia.
- Validación de campos obligatorios y formato de correo electrónico.
- Restricción para no seleccionar fechas futuras.
- Contador de caracteres y porcentaje de diligenciamiento.
- Código de referencia generado en el navegador.
- Mensajes de éxito y error según la respuesta del servicio de envío.
- Diseño responsive para celulares, tabletas y computadores.

## 5. Instalación y ejecución

1. Descarga o clona la carpeta del proyecto.
2. Conserva la estructura de carpetas indicada.
3. Abre `index.html` en un navegador.
4. Para trabajar localmente, también puedes iniciar un servidor desde la carpeta del proyecto:

```bash
python -m http.server 8080
```

5. En el navegador abre `http://localhost:8080`.

No requiere instalación de Node.js ni dependencias de JavaScript.

## 6. Configuración del envío

El formulario está conectado al endpoint de Formspree que se compartió como ejemplo:

```html
action="https://formspree.io/f/mrpbwokd"
```

Para utilizarlo en producción, confirma que ese formulario pertenece al proyecto EcoRuta y que está activo en la cuenta correspondiente. Si no es así, reemplaza el identificador por el endpoint propio de Formspree.

El código de referencia se genera en el navegador y se envía como dato del formulario. **No representa todavía un ticket persistente ni permite consultar el estado del caso.** Para implementar seguimiento real se necesita un backend y una base de datos.

## 7. Validaciones y consideraciones

- El navegador verifica los campos marcados como obligatorios.
- El correo debe tener un formato válido.
- La descripción requiere al menos 20 caracteres y admite hasta 1500.
- La fecha del suceso no puede ser posterior al día actual.
- El enlace de evidencia debe tener formato URL.
- Se solicita autorización para utilizar los datos con el propósito de gestionar la solicitud.
- La prioridad indicada por la persona es orientativa y debe ser revisada por el equipo encargado.

## 8. Alcance del prototipo

Esta entrega corresponde a una interfaz frontend funcional para demostración académica. El envío depende de la configuración del servicio externo. No incluye autenticación, panel administrativo, almacenamiento propio, carga directa de archivos, notificaciones automáticas ni consulta del estado del reporte.

Para una versión completa de EcoRuta, se recomienda conectar el formulario con una API y una base de datos relacional que permita registrar solicitudes, asignar responsables, actualizar estados y generar estadísticas para empresas de aseo y entidades locales.

## 9. Identidad visual

- Fondo principal: negro verdoso `#080D0A`.
- Superficies: verde carbón `#101813`.
- Color de acento: verde eléctrico `#A3FF12`.
- Tipografías: DM Sans y Space Grotesk.
- Enfoque visual: tecnología, sostenibilidad, claridad y accesibilidad.

**EcoRuta — Conectando tecnología para un futuro verde.**
