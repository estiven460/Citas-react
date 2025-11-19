import {useState, useEffect} from 'react';
import Error from './Error';


/*Useffects
import {useEffect} from "react" 

useEffect(() =>
  console.log('el componente esta listo);
}), []) */


const Formulario = ({ pacientes, setPacientes, paciente, setPaciente }) => {
  
    const [nombre, setNombre] = useState('');/*estado para cada campo del formulario */
    const [propietario, setPropietario] = useState('');
    const [email, setEmail] = useState('');
    const [fecha, setFecha] = useState('');
    const [sintomas, setSintomas] = useState('');

    const [error, setError] = useState(false)

    

      useEffect(() => {
      if (paciente && paciente.id) {
        setNombre(paciente.nombre);
        setPropietario(paciente.propietario);
        setEmail(paciente.email);
        setFecha(paciente.fecha);       
        setSintomas(paciente.sintomas);
      }
    }, [paciente]);

    const generarId = () => {
      const random = Math.random().toString(17).substring(2);
      const fecha = Date.now().toString(17)

      return random + fecha
    }

    const handlesSubmit = (e) =>{
      e.preventDefault();

      /*para validacion de boton */

      if([nombre, propietario, email, fecha, sintomas].includes('')){
        console.log('Hay almenos un campo vacio')
        
        setError(true)
        return;
      }
      setError(false)

      //objeto paciente
      const objetoPaciente = {
        nombre,
        propietario,
        email,
        fecha,
        sintomas,
      }

      if(paciente.id){
        //editando 
        objetoPaciente.id = paciente.id
        console.log(objetoPaciente)
        console.log(paciente)

        const pacientesActualizados = pacientes.map( pacienteState => pacienteState.id ===
          paciente.id ? objetoPaciente : pacienteState )

        setPacientes(pacientesActualizados) 
        setPaciente({})


      }else{
        //nuevo registro
        objetoPaciente.id = generarId()
       setPacientes( pacientes => [...pacientes, objetoPaciente] )


      }

      //console.log(objetopaciente)
      //setPacientes( pacientes => [...pacientes, objetoPaciente] );

      //Reiniciar el formulario

      setNombre('')
      setPropietario('')
      setEmail('')
      setFecha('')
      setSintomas('')
    }

    return(
    <div className="md:w-1/2 lg:w-2/5 mx-5">
      <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

     <p className="text-lg mt-5 text-center mb-10">
      Añade Pacientes y {' '}
      <span className="text-indigo-600 font-bold">Administrarlos</span> 
     </p>    

     <form 
     onSubmit={handlesSubmit}
     className="bg-white shadow-md rounded-lg py-10 px-5 mb-10">
      
      {error && <Error><p>Todos los campos son requeridos</p></Error>}
      

      <div className="mt-5">
        <label htmlFor="mascota" className="block text-gray-700 uppercase font-bold">
          Nombre Mascotas
        </label>
        
        <input
          id="mascota"
          type="text"
          placeholder="Nombre de la Mascota"
          className="border-2  w-full mt-2 placeholder-gray-400 rounded-md"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}/* */
          />
      </div>
        
       <div className="mt-5">
        <label htmlFor="Propietario" className="block text-gray-700 uppercase font-bold">
          Nombre Propietario</label>
        
        <input
          id="Propietario"
          type="text"
          placeholder="Nombre del Propietario"
          className="border-2  w-full mt-2 placeholder-gray-400 rounded-md"
          value={propietario}
          onChange={(e) => setPropietario(e.target.value)}/* */
          />
      </div>

       <div className="mt-5">
        <label htmlFor="Propietario" className="block text-gray-700 uppercase font-bold">
          Email</label>
        
        <input
          id="email"
          type="email"
          placeholder="Email del Propietario"
          className="border-2  w-full mt-2 placeholder-gray-400 rounded-md"
          value={email}
          onChange={(e) => setEmail(e.target.value)}/* */
          />
      </div>

       <div className="mt-5">
        <label htmlFor="alta" className="block text-gray-700 uppercase font-bold">
          Alta</label>
        
        <input
          id="alta"
          type="date"
          className="border-2  w-full mt-2 placeholder-gray-400 rounded-md"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}/* */
          />
      </div>
      

       <div className="mt-5">
        <label htmlFor="Sintomas" className="block text-gray-700 uppercase font-bold">
          Sintomas
        </label>

        <textarea
          id="sintomas"
          className="border-2  w-full mt-2 placeholder-gray-400 rounded-md"
          placeholder="Describe los Sintomas"
          value={sintomas}
          onChange={(e) => setSintomas(e.target.value)}/* */
        />
        
        
      </div>
      <input
        type="submit"
        className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700
        cursor-pointer transition-colors mt-5" 
        value={paciente.id ? 'Editar Paciente' : 'Agregar Paciente'}
      />


     </form>
    </div>
  )


}

export default Formulario


