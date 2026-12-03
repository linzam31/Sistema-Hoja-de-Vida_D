const API_URL = 'http://127.0.0.1:5000';

export const obtenerToken = () => {
    return localStorage.getItem("token")
};

export const apiRequest = async (endpoint, opciones = {}) => {
    const token = obtenerToken();

    //Crear los encabezados para enviar la información al servidor
    const headers = {
        ...opciones.headers
    };

    if (opciones.body) {
        headers["Content-Type"] = "application/json";
    }
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    //Petición fecth a flask
    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...opciones,
        headers
    });

    //Verificar los errores en la conexión
    const datos = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(datos.mensaje || "error en la petición");
    };
    return datos;
}

//Registro de usario
export const registro_usuario = (datos) => {
    return apiRequest("/api/registro_usuario",
        {
            method: "POST",
            body: JSON.stringify(datos)
        }
    );
};

//Inicio de sesión
export const iniciarSesion = async (datos) => {

    const respuesta = await apiRequest("/api/login", {
        method: "POST",
        body: JSON.stringify(datos)
    });

    localStorage.setItem("token", respuesta.token);
    localStorage.setItem("usuario", JSON.stringify(respuesta.usuario));

    return respuesta;
};

//Cerrar sesión
export const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

};