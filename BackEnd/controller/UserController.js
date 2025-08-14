const { UserBD } = require("../models/conexion");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/** * Controlador para manejar el registro de usuarios.
 * @param {Object} request - Request object.
 * @param {Object} response - Response object.
 * @returns {Object} - JSON response.
 */

const Register = async (request, response) => {
  try {
    // Obtener los datos del cuerpo de la solicitud
    let data = request.body;
    console.log(data);
    // Se verifica que el email y la contraseña no estén vacíos
    if (!data.email || !data.password) {
      return response.status(200).send({
        id: 400,
        message: "Email y contraseña son requeridos",
      });
    }
    // Se verifica si el usuario ya se encuentra registrado
    let userExists = await UserBD.findOne({
      where: { email: data.email },
    });
    if (userExists) {
      return response.status(200).send({
        id: 400,
        message: "El usuario ya se encuentra registrado",
      });
    }
    // Se encripta la contraseña
    let password = await bcrypt.hash(data.password, 10);
    // Guardar el usuario en la base de datos
    await UserBD.create({
      email: data.email,
      password: password,
    });
    response.status(200).send({
      id: 200,
      message: "Registro exitoso, puedes iniciar sesión ahora",
    });
  } catch (error) {
    response.status(400).send({ error: error.message });
  }
};
/** * Controlador para manejar el inicio de sesión de usuarios.
 * @param {Object} request - Request object.
 * @param {Object} response - Response object.
 * @returns {Object} - JSON response.
 */
const Login = async (request, response) => {
  try {
    // Obtener los datos del cuerpo de la solicitud
    let data = request.body;
    // Validar que el usuario y la contraseña no estén vacíos
    if (!data.email || !data.password) {
      return response.status(200).send({
        id: 400,
        message: "Email y contraseña son requeridos",
      });
    }
    // Buscar el usuario en la base de datos
    let userInfo = await UserBD.findOne({
      where: { email: data.email },
    });
    if (userInfo) {
      // Verificar la contraseña
      let password = await bcrypt.compare(data.password, userInfo.password);
      if (password) {
        // Generar el token
        const token = jwt.sign({ id: userInfo.id }, process.env.SECRET_KEY, {
          expiresIn: process.env.JWT_EXPIRATION || "4h",
        });
        response.status(200).send({
          id: 200,
          message: "Ingreso exitoso, Bienvenido",
          token: token,
        });
      } else {
        response.status(200).send({
          id: 400,
          message: "Contraseña incorrecta",
        });
      }
    } else {
      response.status(200).send({
        id: 400,
        message: "Email no registrado en la base de datos.",
      });
    }
  } catch (error) {
    response.status(400).send({ error: error.message });
  }
};

module.exports = {
  Register,
  Login,
};
