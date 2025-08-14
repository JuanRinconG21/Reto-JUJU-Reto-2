import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "../components/Login";
import Register from "../components/Register";
import Books from "../components/Books";
const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registrarse" element={<Register />} />
        <Route path="/books" element={<Books />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
