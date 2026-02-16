import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";

import Login from "./components/Log-Regi/Login";
import Register from "./components/Log-Regi/Register";
import PrivateRoute from "./routes/PrivateRoute";

import Dashboard from "./components/Dashboard/Dashboard";
import PortfolioPage from "./components/Portfolio/Portfolio";
import Navbar from "./components/Navbar/NavBar";
import Home from "./components/Home/Home";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas privadas */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
