// Se instancia swagger para generar la documentación
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

// Cargar el archivo de variables de entorno
require("dotenv").config();
const PORT = process.env.PORT || 5000;

// Configuración de Swagger
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Gestión de Usuarios y Libros",
      version: "1.0.0",
      description:
        "Documentación de la API con Swagger para gestionar usuarios y libros.",
    },
    servers: [{ url: `http://localhost:${PORT}` }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./routes/*.js"], // Todas las rutas documentadas
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = { swaggerUi, swaggerSpec };
