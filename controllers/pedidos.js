//importamos modelos del pedido
import { pedidomolde, crearPedido, actualizarPedido, eliminarPedido } from '../models/pedidos.js';

//Obtenemos todos los pedidos
export const pedidos = async (req, res) => {
    const {data, error} = await pedidomolde.obtenertodos();
    if (error) {
        return res.status(500).json({error: "Error al obtener los pedidos"});
    }
    return res.status(200).json({data});
};

//Crear un nuevo pedido
export const crearPedidos = async (req, res) => {
    const {id, nombre_producto, detalle_pedido, precio, fecha, id_use} = req.body;
    //Validacion de los datos
    if (!id || !nombre_producto || !detalle_pedido || !precio || !fecha || !id_use) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }
    const {data, error} = await crearPedido(id, nombre_producto, detalle_pedido, precio, fecha, id_use);
    if (error) {
        return res.status(500).json({error: "Error al crear el pedido"});
    }Ñ
    return res.status(200).json({
        message: "Pedido creado correctamente",
        pedido: data [0]
    });
};
//Actualizar un pedido
export const actualizarPedidos = async (req, res) => {
    const {id} = req.params;
    const {nombre_producto, detalle_pedido, precio, fecha, id_use} = req.body;
    //Validacion de los datos
    if (!nombre_producto || !detalle_pedido|| !precio || !fecha || !id_use) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }
    try {
        const {data, error} = await actualizarPedido(id, nombre_producto, detalle_pedido, precio, fecha, id_use);
        if (error) {
            return res.status(500).json({error: "Error al actualizar el pedido"});
        }
        return res.status(200).json({
            message: "Pedido actualizado correctamente",
            pedido: data
        });
    } catch (error) {
        return res.status(500).json({mensaje: "Error del servidor", error: error.message});
    }
};
//Eliminar un pedido
export const eliminarPedidos = async (req, res) => {
    const {id} = req.params;
    
        try{
            const {data, error }= await eliminarPedido(id);
            if (error) {
                return res.status(400).json({error: "Error al eliminar el pedido", error: error.message});
            }   
            //si el dato no tiene datos vacios
            if (!data||data.length === 0) {
                return res.status(404).json({error: "Pedido no encontrado", error: error.message});
            }
            return res.status(200).json({
                message: "Pedido eliminado correctamente",
                pedido: data[0]
            });
    }catch (error) {
        return res.status(500).json({error: "Error del servidor", error: error.message});
        } 
    };
