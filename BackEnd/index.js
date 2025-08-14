//Cargar el archivo de variables de entorno
require("dotenv").config();
//Cargar el archivo de conexion a la base de datos
require("./models/conexion");

//Cargar el archivo de documentacion Swagger
const { swaggerUi, swaggerSpec } = require("./swagger");

//Se importan las librerias de express y cors para crear el servidor
const express = require("express");
const cors = require("cors");

//Se importan las rutas de los libros y usuarios
const UserRoutes = require("./routes/UserRoutes");
const BookRoutes = require("./routes/BookRoutes");

// Se instancia la libreria express para crear el servidor
const app = express();

// Se llama al puerto de la variable de entorno o se asigna un valor por defecto
const port = process.env.PORT || 5000;

// Se utiliza la libreria cors para permitir el acceso a la API desde cualquier origen
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Se definen las rutas de la API
app.use("/", UserRoutes);
app.use("/", BookRoutes);

// Documentación Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(port, () => {
  console.log(`Aplicacion ejecutandose en : http://localhost:${port}`);
  console.log(`Presiona Ctrl + C para detener la aplicacion`);
  console.log(`Documentación disponible en: http://localhost:${port}/api-docs`);
});
