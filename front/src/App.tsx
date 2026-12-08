import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/client/Register";
import Home from "./pages/client/Home";
import Dashboard from "./pages/admin/Dashboard";
import {AdminRoute} from './components/AdminRoute'
import { PublicRoute } from "./components/PublicRoute";
import { LanguageProvider } from "./contexts/LanguageContext";

// Contas serem apagadas depois de determinado momento(7,14 dias?)

function App(){


    return(
        <LanguageProvider>
               <BrowserRouter>
                <Routes>
                    {/* Rotas públicas */}
                    <Route element={<PublicRoute />}>
                        <Route path="/" element={<Navigate to="/login" replace />} />
                        <Route path="/login" element={<Login/>}/ >
                        <Route path="/register" element={<Register/>}/ >
                    </Route>

                    {/* Rota cliente */}
                    <Route path="/home" element={<Home/>}/ >

                    {/* Rota protegida admin */}
                    <Route element={<AdminRoute />}>
                        <Route path="/admin/dashboard" element={<Dashboard />}/>
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </LanguageProvider>

    )
}

export default App
