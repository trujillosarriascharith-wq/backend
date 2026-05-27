// importamos los modelos de la factura
import {
  Facturamodel,
  crearFactura,
  actualizarFactura as actualizarFacturaModel,
  eliminarFactura as eliminarFacturaModel
} from '../models/factura.js';

//Obtenemos todas las facturas
export const facturas = async (req, res) => {
    const {data, error} = await Facturamodel.obtenertodos();
    if (error) {
        return res.status(500).json({error: "Error al obtener las facturas"});
    }   
    return res.status(200).json({data});
};
//Crear una nueva factura
export const crearFactura_controller = async (req, res) => {
    const { usuario, fecha , total , id_pedido, id , descripcion_pedido} = req.body;
    //Validacion de los datos
    if (!usuario|| !fecha || !total|| !id_pedido || !id || !descripcion_pedido ) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }
    //Llamamos la funcion modelo para crear la factura
    const {data, error} = await crearFactura(usuario, fecha , total , id_pedido, id , descripcion_pedido);
    if (error) {
        return res.status(500).json({error: "Error al crear la factura"});
    }
    return res.status(200).json({
        message: "Factura creada correctamente",
        factura: data [0]
    });
};
//Actualizar una factura
export const actualizarFactura = async (req, res) => {
    const {id} = req.params;
    const {usuario, fecha , total , id_pedido, id , descripcion_pedido} = req.body;
    //Validacion de los datos
    if (!usuario|| !fecha || !total|| !id_pedido || !id || !descripcion_pedido ) {
        return res.status(400).json({error: "Faltan datos obligatorios"});
    }
    try {
        const {data, error} = await actualizarFacturaModel(id, id_factura, usuario, descripcion, total, id_pedido);  
        if (error) {
            return res.status(500).json({error: "Error al actualizar la factura"});
        }
        return res.status(200).json({
            message: "Factura actualizada correctamente",
            factura: data[0]
        });
    } catch (error) {
        return res.status(500).json({mensaje: "Error del servidor", error: error.message});
    }
};
//Eliminar una factura
export const eliminarFactura = async (req, res) => {
    const {id} = req.params;
    try {
        const {data, error} = await eliminarFacturaModel(id);
        if (error) {
            return res.status(500).json({error: "Error al eliminar la factura"});
        }
        return res.status(200).json({
            message: "Factura eliminada correctamente",
            factura: data
        });
    } catch (error) {
        return res.status(500).json({mensaje: "Error del servidor", error: error.message});
    }   
};