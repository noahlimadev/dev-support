import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/client/Register";
import Home from "./pages/client/Home";
import Dashboard from "./pages/admin/Dashboard";
import {AdminRoute} from './components/AdminRoute'
import { PublicRoute } from "./components/PublicRoute";

// quando a descrição for muito grande do chamado, colocar em um limite de "ler mais"
// colocar o nome do usuario e email em cada chamado
// o site deve ter linguagem pt e en

function App(){


    return(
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
    )
}

export default App