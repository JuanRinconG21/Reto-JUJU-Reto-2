const { BookBD } = require("../models/conexion");

/** * Controlador para obtener todos los libros.
 * @param {Object} request - Request object.
 * @param {Object} response - Response object.
 * @returns {Object} - JSON response.
 */
const getBooks = async (request, response) => {
  try {
    // Obtener todos los libros de la base de datos
    const books = await BookBD.findAll();
    response.status(200).send({
      id: 200,
      message: "Libros obtenidos correctamente",
      data: books,
    });
  } catch (error) {
    response.status(400).send({ error: error.message });
  }
};

/** * Controlador para agregar un nuevo libro.
 * @param {Object} request - Request object.
 * @param {Object} response - Response object.
 * @returns {Object} - JSON response.
 */
const addBook = async (request, response) => {
  try {
    // Obtener los datos del cuerpo de la solicitud
    let data = request.body;
    // Validar que los campos no estén vacíos
    if (!data.title || !data.author || !data.yearPublication || !data.state) {
      return response.status(200).send({
        id: 400,
        message: "Llena todos los campos requeridos.",
      });
    }
    // Guardar el libro en la base de datos
    await BookBD.create({
      title: data.title,
      author: data.author,
      yearPublication: data.yearPublication,
      state: data.state,
    });
    response.status(200).send({
      id: 200,
      message: "Libro agregado correctamente",
    });
  } catch (error) {
    response.status(400).send({ error: error.message });
  }
};

/** * Controlador para eliminar un libro por ID.
 * @param {Object} request - Request object.
 * @param {Object} response - Response object.
 * @returns {Object} - JSON response.
 */
const deleteBook = async (request, response) => {
  try {
    // Obtener el ID del libro a eliminar
    let id = request.params.id;
    
    // Validar que el ID sea un número y no esté vacío
    if (!id || isNaN(id)) {
      return response.status(200).send({
        id: 400,
        message: "ID del libro es requerido y debe ser un número",
      });
    }
    // Eliminar el libro de la base de datos
    await BookBD.destroy({ where: { id: id } });
    response.status(200).send({
      id: 200,
      message: "Libro eliminado correctamente",
    });
  } catch (error) {
    response.status(400).send({ error: error.message });
  }
};

/** * Controlador para actualizar un libro por ID.
 * @param {Object} request - Request object.
 * @param {Object} response - Response object.
 * @returns {Object} - JSON response.
 */
const updateBook = async (request, response) => {
  try {
    // Obtener el ID del libro a actualizar
    let id = request.params.id;

    // Validar que venga el ID y que no esté vacío y que sea un número
    if (!id || isNaN(id)) {
      return response.status(200).send({
        id: 400,
        message: "ID del libro es requerido y debe ser un número",
      });
    }
    // Obtener los datos del cuerpo de la solicitud
    let data = request.body;
    // Actualizar el libro en la base de datos
    await BookBD.update(data, { where: { id: id } });
    response.status(200).send({
      id: 200,
      message: "Libro actualizado correctamente",
    });
  } catch (error) {
    response.status(400).send({ error: error.message });
  }
};

module.exports = { getBooks, addBook, deleteBook, updateBook };
