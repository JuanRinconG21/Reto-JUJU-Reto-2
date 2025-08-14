const express = require("express");
const router = express.Router();
const BookController = require("../controller/BookController");
const auth = require("../middleware/auth");

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Endpoints para la gestión de libros
 */

/**
 * @swagger
 * /book/getbooks:
 *   get:
 *     summary: Obtener todos los libros
 *     description: Retorna una lista de todos los libros registrados en la base de datos.
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: Lista de libros obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Libros obtenidos correctamente
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       title:
 *                         type: string
 *                         example: El Principito
 *                       author:
 *                         type: string
 *                         example: Antoine de Saint-Exupéry
 *                       yearPublication:
 *                         type: integer
 *                         example: 1943
 *                       state:
 *                         type: string
 *                         example: Disponible
 */
router.get("/book/getbooks", BookController.getBooks);

/**
 * @swagger
 * /book/addbook:
 *   post:
 *     summary: Agregar un nuevo libro
 *     description: Crea un nuevo registro de libro en la base de datos.
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - yearPublication
 *               - state
 *             properties:
 *               title:
 *                 type: string
 *                 example: Cien Años de Soledad
 *               author:
 *                 type: string
 *                 example: Gabriel García Márquez
 *               yearPublication:
 *                 type: integer
 *                 example: 1967-01-01
 *               state:
 *                 type: string
 *                 example: disponible
 *     responses:
 *       200:
 *         description: Libro agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Libro agregado correctamente
 *       400:
 *         description: Error en la solicitud
 * 
 */
router.post("/book/addbook", auth, BookController.addBook);

/**
 * @swagger
 * /book/deletebook/{id}:
 *   delete:
 *     summary: Eliminar un libro por ID
 *     description: Elimina el libro correspondiente al ID proporcionado.
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a eliminar
 *     responses:
 *       200:
 *         description: Libro eliminado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Libro eliminado correctamente
 *       400:
 *         description: ID inválido o no encontrado
 */
router.delete("/book/deletebook/:id", auth, BookController.deleteBook);

/**
 * @swagger
 * /book/updatebook/{id}:
 *   put:
 *     summary: Actualizar un libro por ID
 *     description: Actualiza los datos de un libro en base a su ID.
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Rayuela
 *               author:
 *                 type: string
 *                 example: Julio Cortázar
 *               yearPublication:
 *                 type: integer
 *                 example: 1963-01-01
 *               state:
 *                 type: string
 *                 example: reservado
 *     responses:
 *       200:
 *         description: Libro actualizado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Libro actualizado correctamente
 *       400:
 *         description: ID inválido o error en la solicitud
 */
router.put("/book/updatebook/:id", auth, BookController.updateBook);

module.exports = router;
