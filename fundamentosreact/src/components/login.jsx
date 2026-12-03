import { useState } from "react";
import { iniciarSesion } from "../services/api"

function Login({ onlogin, alIrARegistro }) {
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
            <h2>Iniciar Sesión</h2>

            <form onSubmit={manejarLogin}>
                
                <div className="grupo">
                    <label >Correo electronico</label>
                    <input type="email" value={correo} onChange={(e) => setcorreo(e.target.value)} required />
                </div>

                <div className="grupo">
                    <label >Contraseña</label>
                    <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} required />
                </div>

                {error && <div className="mensaje-error">{error}</div>}
                <button type="submit" disabled={cargando}>
                    {cargando ? "validando..." : "ingresar"}</button>
            </form>
            <div className="boton">
                <button className="button" type="button" onClick={alIrARegistro}>
                    Registrate aquí
                </button>
            </div>
        </div>
    );
}

export default Login;