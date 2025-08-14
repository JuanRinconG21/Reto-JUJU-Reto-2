//Cargar el archivo de variables de entorno
require("dotenv").config();
// Se importa la libreria jwt para manejar los tokens
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  //VERIFICA EL TOKEN VALIDO EN EL HEADER "AUTORIZATION"
  let jwtToken = req.header("Authorization");

  if (!jwtToken) {
    return res.status(400).send({
      id: 400,
      mensaje: "Acceso denegado, No tiene token valido",
    });
  }
  // Si viene con "Bearer ", quitarlo
  if (jwtToken.startsWith("Bearer ")) {
    jwtToken = jwtToken.slice(7);
  }
  try {
    const payload = jwt.verify(jwtToken, process.env.SECRET_KEY || "secret");
    req.user = payload;
    next();
  } catch (error) {
    return res.status(400).send({
      error: error.message,
    });
  }
};

module.exports = auth;
