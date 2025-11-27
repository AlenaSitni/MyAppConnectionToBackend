import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DelayedTrainsPage from "./pages/DelayedTrainsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
    return (
        <BrowserRouter>
            <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
                <Link to="/" style={{ marginRight: 20 }}>Dashboard</Link>
                <Link to="/delayed-trains" style={{ marginRight: 20 }}>Delayed Trains</Link>
                <Link to="/login" style={{ marginRight: 20 }}>Login</Link>
                <Link to="/register">Register</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/delayed-trains" element={<DelayedTrainsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;