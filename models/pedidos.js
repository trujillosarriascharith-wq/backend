// importamos la conexion a la base de datos
import {supabase} from '../db/db.js';


//obtener todos los pedidos
export const pedidomolde= {
    obtenertodos: async() =>{
        const {data, error}= await supabase
        .from('pedidoss')
        .select('*');

        return {data, error};
    }
}

// crear un nuevo pedido
export const crearPedido = async (id, nombre_producto, detalle_pedido, precio, fecha,id_use) =>{
    const {data, error} = await supabase
    .from('pedidoss')
    .insert([
        {id, nombre_producto, detalle_pedido, precio, fecha, id_use}
    ])
    .select('*')
    .single();
    return {data, error};
}

//actualizar un pedido
export const actualizarPedido = async (id, nombre_producto, detalle_pedido, precio, fecha, id_use) => {
    const {data, error} = await supabase
    .from('pedidoss')
    .update({nombre_producto, detalle_pedido, precio, fecha, id_use})
    .eq('id', id)
    .select('*')
    .single();
    return {data, error};
};

//eliminar un pedido
export const eliminarPedido = async (id) => {
    const {data, error} = await supabase
    .from('pedidoss')
    .delete()
    .eq('id', id)
    .select('*')
    .single();
    return {data, error};
}