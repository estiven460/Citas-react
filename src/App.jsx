import { useState, useEffect } from "react"
import Header from "./components/Header"
import ListadoPacientes from "./components/ListadoPacientes"
import Formulario from "./components/Formulario"
import paciente from "./components/Paciente";


function App() {
  
 /* const [pacientes, setPacientes] = useState([]);
  const [paciente,setPaciente] = useState({});*/

  const [pacientes, setPacientes] = useState(() => 
    JSON.parse(localStorage.getItem('pacientes')) || []);
    const [paciente,setPaciente] = useState({});

  /*
  useEffect(() => {
    const obtenerLS = () => {
      const pacientesLS = JSON.parse( localStorage.getItem('pacientes')) ?? [];
      setPacientes(pacientesLS);
    }
    obtenerLS()
  }, []) 
  useEffect(() => {
  const pacientesLS = JSON.parse( localStorage.getItem('pacientes'));
  pacientesLS.length > 0 && setPacientes(pacientesLS);
  }, [pacientes]); */

  useEffect(() => {
    localStorage.setItem('pacientes', JSON.stringify( pacientes ))
  }, [pacientes])

  const eliminarpaciente = (id) => {
    //console.log('eliminando paciente ', id)
    const pacientesActualizados = pacientes.filter( paciente => paciente.id !== id);

    setPacientes(pacientesActualizados)

  }
 
  return (
    <div className="container mx-auto mt-20">
     <Header/>

     <div className="mt-12 md:flex">
     <Formulario
      pacientes={pacientes}
      setPacientes={setPacientes}     
      paciente={paciente}
      setPaciente={setPaciente}

     />
     <ListadoPacientes
     pacientes={pacientes}
     setPaciente={setPaciente}
     eliminarpaciente={eliminarpaciente}
     />
     </div>
  
    </div>
  )
}

export default App
