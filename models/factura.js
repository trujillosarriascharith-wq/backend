//importamos la conexion a la base de datos
import { supabase } from "../db/db.js";

//obtener todas las facturas
export const Facturamodel = {
    obtenertodos: async() => {
        const {data, error} = await supabase
            .from('factura')
            .select('*');
        return {data, error};
    }
};

//crear una nueva factura
export const crearFactura= async (usuario, fecha , total , id_pedido, id , descripcion_pedido)=> {
    const {data, error} = await supabase
        .from('factura')
        .insert([
            {usuario, fecha , total , id_pedido, id , descripcion_pedido}
        ])
        .select('*')
        .single();
    return {data, error};
}

//actualizar una factura
export const actualizarFactura = async (usuario, fecha , total , id_pedido, id , descripcion_pedido) => {
    const {data, error} = await supabase
    .from('factura')
    .update({usuario, fecha , total , id_pedido, id , descripcion_pedido})
    .eq('id', id)
    .select('*')
    .single();
    return {data, error};
};

//eliminar una factura
export const eliminarFactura = async (id) => {
    const {data, error} = await supabase
    .from('factura')
    .delete()
    .eq('id', id)
    .select('*')
    .single();
    return {data, error};
}