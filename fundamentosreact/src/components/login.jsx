import { useState } from "react";
import { iniciarSesion } from "../services/api"

function NavigatorLogin({ onlogin }) {
    // estado del formulario
    const [correo, setcorreo] = useState("");
    const [password, setpassword] = useState("");

    //estado para controlar los procesos
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    //función para iniciar sesion

    const majarLogin = async (e) => {

        //evitar que el formulario recargue la página
        e.preventDefault();
        setError("")
        setCargando(true)

        try {
            //enviar los datos a flask (api)
            const respuesta = await iniciarSesion({
                correo: correo.trim().toLowerCase(),
                password: password
            });
            onlogin(respuesta.usuario);
        } catch (error) {
            setError(error.menssage);
        } finally {
            setCargando(false)
        };
    };
    return (

        <div className="login-container">
            <h2></h2>
            <form action="">
                <label htmlFor="">Correo electronico</label>
                <input type="email" value="coreo" onChange={(e) => setcorreo(e.tarjet.value)} required />
                <label htmlFor="">Contraseña</label>
                <input type="password" value="password" onChange={(e) => setpassword(e.tarjet.value)} required />
                <button type="submit" disabled={cargando}>
                    {cargando ? "validando..." : "ingresar"}</button>
            </form>
        </div>
    );
}

