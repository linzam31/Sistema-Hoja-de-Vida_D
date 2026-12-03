import { useState } from 'react';
import './App.css';
import Header from './components/header'
import Formulario from './components/formulario'
import Footer from './components/footer'
import ForAcademi from './components/formularioAcademico';
import FormExp from './components/formularioExperiencia';
import Vista from './components/vista';
import Login from './components/login';
import Registro from './components/registroUsuario';
import { cerrarSesion } from './services/api';

function App() {

  //estado de autentificar el usuario
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem("usuario");

    return guardado ? JSON.parse(guardado) : null;
  });

  const salir = () => {
    cerrarSesion();
    setUsuario(null);
    setPaso(1);
  }

  const [paso, setPaso] = useState(1);
  const [id, setId] = useState(null);
  const [id_experiencias, setId_experiencias] = useState(null);
  const [persona, setPersona] = useState({
    //Datos academicos
    foto: null,
    nombre: "",
    edad: "",
    ciudad: "",
    correo: "",
    programa: "",
    ficha: "",
    jornada: "Mañana",

    //Datos de estudios
    nivel: "",
    institucion: "",
    titulo: "",
    anio: "",
    cursos: [],

    //Datos de experiencia
    experiencias: [],
    habilidades: [],
  });

  const obtenerHeaders=() => {
    const token = localStorage.getItem("token");

    return {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    };
  };

  const [modoRegistro, setModoRegistro] = useState(false);

  //conectar react con flask
  const confirmar_registro = async () => {
    const id_usuario = usuario?.id || usuario?.usuario_id;

    if (!id_usuario){
      alert("No se pudo encontrar el ID")
      return;
    }

    try {

      const datos_basicos = {
        nombre: persona.nombre,
        edad: persona.edad,
        ciudad: persona.ciudad,
        correo: persona.correo,
        fotografia: persona.foto,
        programa: persona.programa,
        ficha: persona.ficha,
        jornada: persona.jornada
      };

      const respuesta_basicos = await fetch(`http://127.0.0.1:5000/api/registro-hoja-vida/${id_usuario}`,
        {
          method: "POST",
          headers: obtenerHeaders(),

          body: JSON.stringify(datos_basicos)

        }
      );
      const resultado_basicos = await respuesta_basicos.json();
      console.log("respuesta realizada", resultado_basicos);

      const id = resultado_basicos.id
      console.log("ID de la respuesta:", id); // Mostrar el ID en la consola

      setId(id); // Guardar el ID de la respuesta en el estado

      /* -------estudios---------*/
      const datos_estudio = {
        nivel: persona.nivel,
        institucion: persona.institucion,
        titulo: persona.titulo,
        anio_graduacion: persona.anio,
        hoja_vida_id: id
      };

      const respuesta_estudios = await fetch(`http://127.0.0.1:5000/api/registro-estudios/${id}`,
        {
          method: "POST",
          headers: obtenerHeaders(),
          body: JSON.stringify(datos_estudio)
        }
      );
      const resultado_estudios = await respuesta_estudios.json();
      console.log("respuesta realizada", resultado_estudios);


      /* -------experiencias---------*/
      const datos_exp = {
        hoja_vida_id: id,
        experiencias: persona.experiencias

      };

      const respuesta_exp = await fetch(`http://127.0.0.1:5000/api/registro-experiencia/${id}`,
        {
          method: "POST",
          headers: obtenerHeaders(),
          body: JSON.stringify(datos_exp)

        }

      );

      const resultado_exp = await respuesta_exp.json();
      console.log("respuesta realizada", resultado_exp);

      const id_experiencias = resultado_exp.id
      console.log("ID de la respuesta:", id_experiencias);
      setId_experiencias(id_experiencias);

      /* -------cursos---------*/
      const datos_cursos = {
        hoja_vida_id: id,
        cursos: persona.cursos
      };

      const respuesta_cursos = await fetch(`http://127.0.0.1:5000/api/registro-cursos/${id}`,
        {
          method: "POST",
          headers: obtenerHeaders(),
          body: JSON.stringify(datos_cursos)
        }
      );

      const resultado_cursos = await respuesta_cursos.json();
      console.log("respuesta realizada", resultado_cursos);


      /* -------habilidades---------*/
      const datos_habilidades = {
        id_experiencias: id_experiencias,
        habilidades: persona.habilidades
      };

      const respuesta_habi = await fetch(`http://127.0.0.1:5000/api/registro-habilidades/${id_experiencias}`,
        {
          method: "POST",
          headers: obtenerHeaders(),
          body: JSON.stringify(datos_habilidades)
        }

      );

      const resultado_habi = await respuesta_habi.json();
      console.log("resapuesta realizada", resultado_habi);

    } catch (error) {
      console.error("error al conectar con flask", error);
    }

  };


  return (
    <div className="interfaz-global">
      {!usuario ? (
        <>
          <main className="seccion-principal">
            <div className="contenedor">
              {modoRegistro? (
                <Registro alVolverLogin={() => setModoRegistro(false)}/>
              ) : (

                <Login onlogin={setUsuario} alIrARegistro={() => setModoRegistro(true)} />
              )}
              
            </div>
          </main>
        </>

      ) : usuario.rol === "aprendiz" ? (
        <>
          <Header />
          <h3>Bienvenido, {usuario.nombre}</h3>
          <button onClick={salir}>Cerrar sesión</button>

          <main className="seccion-principal">
            <div className="contenedor">
              {paso === 1 && (
                <Formulario
                  persona={persona}
                  setpersona={setPersona}
                  siguiente={() => setPaso(2)}
                />
              )}
              {paso === 2 && (
                <ForAcademi
                  persona={persona}
                  setpersona={setPersona}
                  anterior={() => setPaso(1)}
                  siguiente={() => setPaso(3)}
                />
              )}

              {paso === 3 && (
                <FormExp
                  persona={persona}
                  setpersona={setPersona}
                  anterior={() => setPaso(2)}
                  siguiente={() => setPaso(4)}
                />
              )}

              {paso === 4 && (
                <Vista
                  persona={persona}
                  confirmar_registro={confirmar_registro}
                  anterior={() => setPaso(3)}
                />
              )}
              <Footer />
            </div>
          </main>
        </>
      ) : usuario.rol === "reclutador" ? (
        <>
          <Header />
          <h3>Bienvenido, {usuario.nombre}</h3>
          <button onClick={salir}>Cerrar sesión</button>
          <PanelReclutador />
          <Footer />
        </>
      ) : (
        <p>Rol usuario no autorizado</p>
      )}

    </div>
  );
}

export default App
