import { useState } from "react";
import { registro_usuario } from "../services/api";

function Registro({ alVolverLogin }) {
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
   
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    const manejarRegistro = async (e) => {
        e.preventDefault();
        setError("");
        setMensaje("");

        const nombreLimpio = nombre.trim();
        const correoLimpio = correo.trim().toLowerCase();

        if (!nombreLimpio || !correoLimpio || !password || !confirmarPassword) {
            setError("Todos los campos son obligatorios.");
            return;
        }
        if (password.length < 8) {
            setError("La contraseña debe tener mínimo 8 caracteres.");
            return;
        }
        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        setCargando(true);
        try {
            const respuesta = await registro_usuario({
                nombre: nombreLimpio,
                correo: correoLimpio,
                password
            });
            setMensaje(respuesta.mensaje || "Cuenta creada correctamente. Ahora puedes iniciar sesión.");
            setNombre("");
            setCorreo("");
            setPassword("");
            setConfirmarPassword("");
        } catch (error) {
            setError(error.message || "No fue posible crear la cuenta.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Registro de usuario</h2>
            <form onSubmit={manejarRegistro}>
                <label>Nombre completo</label>
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />

                <label>Correo electrónico</label>
                <input
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    required
                />

                <label>Contraseña (mínimo 8 caracteres)</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <label>Confirmar contraseña</label>
                <input
                    type="password"
                    value={confirmarPassword}
                    onChange={(e) => setConfirmarPassword(e.target.value)}
                    required
                />

                {error && <div className="mensaje-error">{error}</div>}
                {mensaje && <div className="mensaje-exito">{mensaje}</div>}

                <button type="submit" disabled={cargando}>
                    {cargando ? "Registrando..." : "Crear cuenta"}
                </button>
            </form>

            <p style={{ marginTop: "15px", textAlign: "center" }}>
                ¿Ya tienes cuenta?{" "}
                <button type="button" onClick={alVolverLogin}>
                    Inicia sesión aquí
                </button>
            </p>
        </div>
    );
}

export default Registro;