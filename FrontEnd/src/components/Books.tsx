import React, { useEffect, useState } from "react";
import Swal2 from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: string;
  state: string;
}

const Books: React.FC = () => {
  const MySwal = withReactContent(Swal2);
  // Estado para manejar la lista de libros
  const [books, setBooks] = useState<Book[]>([]);

  // Estados para agregar un libro
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [yearPublication, setYearPublication] = useState("");
  const [state, setState] = useState("");

  // Estado para manejar el libro seleccionado para editar
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Estado para manejar la visibilidad del modal
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = React.useState(false);

  // Traer libros desde la API
  const getBooks = async () => {
    try {
      const response = await fetch("http://localhost:3000/book/getbooks");
      const data = await response.json();
      setBooks(data.data || []);
    } catch (error) {
      console.error("Error al obtener libros:", error);
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  // Manejar la adición de un nuevo libro
  const handleAddBook = async () => {
    console.log("Agregar libro:", { title, author, yearPublication, state });
    // Verificar si el usuario está autenticado
    const token = localStorage.getItem("token");
    if (!token) {
      MySwal.fire("Error", "Debes iniciar sesión", "error");
      return;
    }

    // Validar campos
    if (!title || !author || !yearPublication || !state) {
      MySwal.fire("Error", "Todos los campos son obligatorios", "error");
      return;
    }

    // Realizar la solicitud de agregar libro
    try {
      // Realizar la solicitud de agregar libro
      const response = await fetch("http://localhost:3000/book/addbook", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${token}`,
        },
        body: JSON.stringify({
          title,
          author,
          yearPublication,
          state,
        }),
      });

      // Manejar la respuesta
      const data = await response.json();

      MySwal.fire({
        icon: data.id === 200 ? "success" : "error",
        title: data.message,
      });

      if (data.id === 200) {
        setShowAddModal(false);
        setTitle("");
        setAuthor("");
        setYearPublication("");
        setState("");
        getBooks();
      }
    } catch (error) {
      console.error("Error al agregar libro:", error);
      MySwal.fire("Error", "Hubo un problema al agregar el libro", "error");
    }
  };

  // Manejar la edición de un libro
  const handleEdit = (book: Book) => {
    setSelectedBook(book);
    setShowModal(true);
  };

  // Manejar la actualización de un libro
  const handleSaveEdit = async () => {
    // Verificar si se ha seleccionado un libro
    if (!selectedBook) return;

    // Validar campos
    if (
      !selectedBook.title ||
      !selectedBook.author ||
      !selectedBook.yearPublication ||
      !selectedBook.state
    ) {
      MySwal.fire("Error", "Todos los campos son obligatorios", "error");
      return;
    }
    // Verificar si el usuario está autenticado
    const token = localStorage.getItem("token");
    if (!token) {
      MySwal.fire("Error", "Debes iniciar sesión", "error");
      return;
    }

    // Realizar la solicitud de actualización
    try {
      const response = await fetch(
        `http://localhost:3000/book/updatebook/${selectedBook.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`,
          },
          body: JSON.stringify(selectedBook),
        }
      );

      const data = await response.json();

      MySwal.fire({
        icon: data.id === 200 ? "success" : "error",
        title: data.message,
      });

      if (data.id === 200) {
        setShowModal(false);
        getBooks();
      }
    } catch (error) {
      console.error("Error al actualizar libro:", error);
      MySwal.fire("Error", "Hubo un problema al actualizar el libro", "error");
    }
  };

  // Manejar la eliminación de un libro
  const handleDelete = async (id: number): Promise<void> => {
    const token = localStorage.getItem("token"); // Recuperar token del localStorage

    if (!token) {
      MySwal.fire({
        icon: "error",
        title: "No autenticado",
        text: "Debes iniciar sesión para realizar esta acción.",
      });
      return;
    }

    const result = await MySwal.fire({
      title: "¿Estás seguro que desea eliminar este libro?",
      text: "No se podrá recuperar después de eliminarlo.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch(
          `http://localhost:3000/book/deletebook/${id}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `${token}`, // Enviar token en el header
            },
          }
        );

        const data = await response.json();

        await MySwal.fire({
          icon: data.id === 200 ? "success" : "error",
          title: data.message,
          showConfirmButton: false,
          timer: 2000,
        });

        getBooks(); // Refrescar la tabla
      } catch (error) {
        console.error("Error al eliminar libro:", error);
        MySwal.fire({
          icon: "error",
          title: "Oops...",
          text: "Hubo un error al eliminar el libro",
        });
      }
    }
  };

  return (
    <>
      <div className="p-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 text-center">
          Listado de Libros
        </h1>
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowAddModal(true)} // Aquí abres tu modal para agregar
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow-md transition"
          >
            Agregar Libro
          </button>
        </div>
        <div className="overflow-x-auto mt-10">
          <table className="w-full text-sm text-center border-collapse border border-gray-300 dark:border-gray-700">
            <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
              <tr>
                <th className="px-4 py-2 border border-gray-300 dark:border-gray-700">
                  ID
                </th>
                <th className="px-4 py-2 border border-gray-300 dark:border-gray-700">
                  Título
                </th>
                <th className="px-4 py-2 border border-gray-300 dark:border-gray-700">
                  Autor
                </th>
                <th className="px-4 py-2 border border-gray-300 dark:border-gray-700">
                  Publicación
                </th>
                <th className="px-4 py-2 border border-gray-300 dark:border-gray-700">
                  Estado
                </th>
                <th className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {books.length > 0 ? (
                books.map((book) => (
                  <tr
                    key={book.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors  dark:text-gray-100"
                  >
                    <td className="px-4 py-2 border border-gray-300 dark:border-gray-700  dark:text-gray-100">
                      {book.id}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 dark:border-gray-700  dark:text-gray-100">
                      {book.title}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 dark:border-gray-700 dark:text-gray-100">
                      {book.author}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 dark:border-gray-700 dark:text-gray-100">
                      {book.yearPublication}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 dark:border-gray-700 dark:text-gray-100">
                      {book.state}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-center">
                      <button
                        onClick={() => handleEdit(book)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(book.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-4 text-gray-500 dark:text-gray-400"
                  >
                    No hay libros disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedBook && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4 dark:text-white">
              Editar Libro
            </h2>
            <input
              type="text"
              value={selectedBook.title}
              onChange={(e) =>
                setSelectedBook({ ...selectedBook, title: e.target.value })
              }
              className="w-full p-2 border rounded mb-3 dark:bg-gray-800 dark:text-white"
              placeholder="Título"
            />
            <input
              type="text"
              value={selectedBook.author}
              onChange={(e) =>
                setSelectedBook({ ...selectedBook, author: e.target.value })
              }
              className="w-full p-2 border rounded mb-3 dark:bg-gray-800 dark:text-white"
              placeholder="Autor"
            />
            <input
              type="date"
              value={selectedBook.yearPublication}
              onChange={(e) =>
                setSelectedBook({
                  ...selectedBook,
                  yearPublication: e.target.value,
                })
              }
              className="w-full p-2 border rounded mb-3 dark:bg-gray-800 dark:text-white"
              placeholder="Año de Publicación"
            />
            <select
              value={selectedBook.state}
              onChange={(e) =>
                setSelectedBook({ ...selectedBook, state: e.target.value })
              }
              className="w-full p-2 border rounded mb-4 dark:bg-gray-800 dark:text-white"
            >
              <option value="Disponible">Disponible</option>
              <option value="Reservado">Reservado</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveEdit}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Agregar Nuevo Libro
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Título"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
              />
              <input
                type="text"
                placeholder="Autor"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
              />
              <input
                type="date"
                placeholder="Año de Publicación"
                value={yearPublication}
                onChange={(e) => setYearPublication(e.target.value)}
                className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
              />
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
              >
                <option value="">Seleccione estado</option>
                <option value="Disponible">Disponible</option>
                <option value="Prestado">Prestado</option>
              </select>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleAddBook}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Books;
