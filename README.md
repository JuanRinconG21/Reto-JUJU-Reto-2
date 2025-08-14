# Biblioteca – Proyecto Fullstack

Este proyecto es una aplicación para gestionar libros y usuarios, desarrollada con:

- **Backend**: Node.js, Express, SQL Server, Sequelize
- **Frontend**: React, Tailwind CSS, React Router
- **Autenticación**: JWT (JSON Web Token)
- **Alertas**: SweetAlert2

---

## Requisitos previos

Antes de comenzar, se debe tener instalado:

- [Node.js] version 22.16.0
- [npm] version 11.4.2
- [SQL Server]

---

## Configuración de la Base de Datos

1. Instalar SQL Server y habilitar autenticación.
2. Crear una base de datos con el nombre BDLibrary o cualquier otro (se debe tener en cuenta ya que debe coincidir con el del archivo .env )
3. Crear un usuario SQL con permisos completos sobre la base.
4. Tener en cuenta:

- **Servidor** (ej: `PCJOTA\SQLEXPRESS` o `localhost\SQLEXPRESS`)
- **Puerto** (por defecto 1433)
- **Usuario** y **Contraseña**

---

## Clonacion

Luego de clonar o descargar los archivos de el repositorio, apareceran dos carpetas con los nombres **BackEnd** y **FrontEnd**

---

## Configuración de el BackEnd

Para realizar la configuracion del BackEnd necesitas realizar una serie de pasos los cuales son

1. Ingresa a la carpeta **BackEnd**.  
   Puedes hacerlo de dos formas:

   - **Visualmente**: Abre el explorador de archivos y navega hasta la carpeta `BackEnd` dentro del proyecto.
   - **Por comandos**: Abre una terminal y ejecuta el siguiente comando:

     ```powershell
     cd .\BackEnd
     ```

2. Luego de ingresar y encontrandote en la carpeta `BackEnd` ejecuta el siguiente comando por medio de powershell o alguna terminal

   ```powershell
   npm install
   ```

3. Cuando finalice la instalación de las dependencias, ubícate en la raíz del proyecto y crea un archivo llamado `.env`.  
   Dentro de este archivo, coloca la siguiente configuración, reemplazando los valores por los que correspondan a tu entorno:

   ```env
   PORT=3000
   DB_HOST=PCJOTA\SQLEXPRESS
   DB_NAME=BDLibrary
   DB_USER=JotaRincon
   DB_PASS=12345
   SECRET_KEY=secretkey123
   JWT_EXPIRATION=2h
   ```

4. Para finalizar, ejecuta el servidor con el siguiente comando:

   ```powershell
   npm start
   ```

Si realizaste los pasos correctamente, el servidor estará disponible en  
`http://localhost:<PUERTO>`  
donde `<PUERTO>` corresponde al valor que hayas configurado en el archivo `.env` (por ejemplo, `3000`).

---

## Configuración de el FrontEnd

Para realizar la configuracion del FrontEnd necesitas realizar una serie de pasos los cuales son

1. Ingresa a la carpeta **FrontEnd**.  
   Puedes hacerlo de dos formas:

   - **Visualmente**: Abre el explorador de archivos y navega hasta la carpeta `FrontEnd` dentro del proyecto.
   - **Por comandos**: Abre una terminal y ejecuta el siguiente comando:

     ```powershell
     cd .\FrontEnd
     ```

2. Luego de ingresar y encontrandote en la carpeta `FrontEnd` ejecuta el siguiente comando por medio de powershell o alguna terminal

   ```powershell
   npm install
   ```

3. Para finalizar, ejecuta el servidor con el siguiente comando:

   ```powershell
   npm run dev
   ```

Si realizaste los pasos correctamente, el servidor estará disponible en  
`http://localhost:5173`.

---

## Notas importantes

- Backend y frontend deben ejecutarse simultáneamente para que el proyecto funcione de manera adecuada.
- Verifica que el puerto de escucha de SQL SERVER esté abierto y accesible.
- En caso de presentar fallas de conexion rechazada por parte de SQL SERVER realizar los pasos descritos a continuacion

---

## Posibles fallas de conexion con SQL SERVER de manera local

Si se presentan fallas de conexion rechazada por parte de SQL SERVER realizar los siguientes pasos

1. Habilitar TCP/IP

- Abre SQL Server Configuration Manager
- Busca SQL Server Network Configuration y luego Protocols for SQLEXPRESS.
  - En el panel derecho busca TCP/IP.
  - Haz clic derecho en Enable.

2. Configurar el puerto 1433

- Haz doble clic en TCP/IP.
- Ve a la pestaña IP Addresses.
- Busca **IPAll**.
- En TCP Port, escribe: **1433**
- Aplica y guarda los cambios.

3. Reiniciar el servicio de SQL Server

- Busca en SQL Server Configuration Manager **SQL Server Services**
- Selecciona SQL Server (SQLEXPRESS), da **click derecho** y **restar**
