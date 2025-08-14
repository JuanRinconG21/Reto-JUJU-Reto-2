//Cargar el archivo de variables de entorno
require("dotenv").config();

//Instanciar la libreria Sequelize para conectarse a la base de datos
const { Sequelize } = require("sequelize");

//Se instancian los modelos-tablas de la base de datos
const Book = require("./Book");
const User = require("./User");

//Se crea la instancia de Sequelize para conectarse a la base de datos
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mssql",
    dialectOptions: {
      options: {
        encrypt: false,
        trustServerCertificate: true,
        useUTC: false, // <- evita que Sequelize aplique UTC
      },
    },
    timezone: "-05:00", // o '-05:00' si quieres que sea hora de Colombia
    logging: false,
  }
);

//Se definen los modelos de la base de datos
const BookBD = Book(sequelize, Sequelize);
const UserBD = User(sequelize, Sequelize);

//Se sincronizan los modelos con la base de datos
sequelize.sync({ force: false }).then(() => {
  console.log("Base de datos sincronizada correctamente...");
});

module.exports = {
  sequelize,
  BookBD,
  UserBD,
};
