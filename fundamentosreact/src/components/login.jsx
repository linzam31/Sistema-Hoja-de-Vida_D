import { useState } from "react";
import { iniciarSesion } from "../services/api"

function Login({ onlogin }) {
    // estado del formulario
    const [correo, setcorreo] = useState("");
    const [password, setpassword] = useState("");

    //estado para controlar los procesos
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    //función para iniciar sesion

    const manejarLogin = async (e) => {

        //evitar que el formulario recargue la página
        e.preventDefault();
        setError("")
        setCargando(true);

        try {
            //enviar los datos a flask (api)
            const respuesta = await iniciarSesion({
                correo: correo.trim().toLowerCase(),
                password: password
            });
            onlogin(respuesta.usuario);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false)
        };
    };
    return (

        <div className="login-container">
            <h2></h2>
            <form onSubmit={manejarLogin}>
                <label >Correo electronico</label>
                <input type="email" value={correo} onChange={(e) => setcorreo(e.target.value)} required />
                <label >Contraseña</label>
                <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} required />
                {error && <div className="mensaje-error">{error}</div>}
                <button type="submit" disabled={cargando}>
                    {cargando ? "validando..." : "ingresar"}</button>
            </form>
        </div>
    );
}

export default Login;