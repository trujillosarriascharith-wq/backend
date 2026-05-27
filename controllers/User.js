//importamos los modelos necesarios del usuario
import {UserModel,crearUser,actualizarUser,eliminarUser} from "../models/User.js";

//obtenemos todos los usuarios 
export const usuarios=async(req,res)=>{
    const{ data, error }=await UserModel.obtenerTodos();
    if (error){
        return res.status(500).json({error :'Error al obtener los usuarios'});
    }
    return res.status(200).json(data);
};

//crear un nuevo usuario
export const crearUsuario= async (req,res)=>{
    const{nombre,email, rol} = req.body;


//validamos los datos de entrada
if (!nombre || !email || !rol){
    return res.status(400).json({error: 'Faltan datos requeridos'});
}

//llamamos la función del modelo para crear el usuario
    const {data, error} = await crearUser(nombre, email, rol);
    if (error) {
        return res.status(500).json({ error: 'Error al crear el usuario' });
    }
    return res.status(201).json({
        message: 'Usuario creado exitosamente',
        usuario: data[0]
    });

};

    //actualizar un usuario existente 
    export const actualizarUsuario = async (req,res)=>{
        const {id} = req.params;
        const {nombre,email,rol} = req.body;

    //validar los datos
    if (!nombre || !email || !rol){
    return res.status(400).json({error: 'Faltan datos requeridos'});
    }

try{
    const{data,error}= await actualizarUser(id,nombre,email,rol);
    if(error){
        return res.status(400).json({message : "Error al actualizar ell usuario",error:error.message});
    }
    return res.status(200).json({
        message:"Usuario actualizado exitosamente" ,
        usuario : data[0]
    });
}catch (error){
    return res.status(500).json({message:"Error del servidor", error:error.message});
}
    };



//eliminar usuario
 export const eliminarUsuario = async (req,res)=>{
      const {id} = req.params;
      try{
        const{data,error}= await actualizarUser(id);
         if (error){
                 return res.status(400).json({message : "Error al eliminar el usuario",error:error.message});
 }
 // si el dato no tiene datos vacios
      if (!data ||  data.length === 0) {
          return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        return res.status(200).json({
            message: 'Usuario eliminado exitosamente',
            usuario: data[0]
        });

    } catch (error) {
        return res.status(500).json({ message: 'Error del servidor', error: error.message });
    }
};



