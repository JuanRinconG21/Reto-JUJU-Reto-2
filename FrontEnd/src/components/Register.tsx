import { NavLink } from "react-router-dom";
import * as React from "react";
import { useState } from "react";
import Swal2 from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const Register = () => {
  // SweetAlert2 con React
  const MySwal = withReactContent(Swal2);
  // State para almacenar el email y la contraseña
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Función para manejar el envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validar campos
    if (!email || !password) {
      MySwal.fire({
        title: "Error",
        text: "Todos los campos son obligatorios",
        icon: "error",
      });
      return;
    }
    // Realizar la solicitud de registro
    fetch("http://localhost:3000/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        // Verificar si el registro fue exitoso
        if (data.id === 200) {
          // Mostrar mensaje de éxito
          MySwal.fire({
            title: "Registro Exitoso",
            text: `${data.message}`,
            icon: "success",
          });
          // Redirigir a la página de inicio de sesión
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
          return;
        }
        // Mostrar mensaje de error
        MySwal.fire({
          title: "Error",
          text: `${data.message}`,
          icon: "error",
        });
      })
      .catch((error) => {
        // Mostrar mensaje de error en caso de fallo de la solicitud
        MySwal.fire({
          title: "Error",
          text: `${error.message}`,
          icon: "error",
        });
      });
  };
  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h1 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">
            RETO #2 - JUJU ENSAMBLADOR BOTS
          </h1>
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">
            Registrate
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
              >
                Correo electronico
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
                >
                  Contraseña
                </label>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  type="text"
                  name="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-blue-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-500 dark:shadow-none dark:hover:bg-blue-400 dark:focus-visible:outline-blue-500"
                onClick={handleSubmit}
              >
                Ingresar
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-500 dark:text-gray-400">
            Ya tienes una cuenta?{" "}
            <NavLink to="/">
              <a
                href="#"
                className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-indigo-300"
              >
                Inicia sesión
              </a>
            </NavLink>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
