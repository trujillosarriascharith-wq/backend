import {Router} from 'express';
//importamos la logica del controlador
import { pedidos, crearPedidos, actualizarPedidos, eliminarPedidos } from  '../controllers/pedidos.js';

const pedidoRouter= Router();

pedidoRouter.get('/pedido', pedidos);
pedidoRouter.post('/crear_pedidos', crearPedidos);
pedidoRouter.put('/actualizar_pedidos/:id', actualizarPedidos);
pedidoRouter.delete('/eliminar_pedidos/:id', eliminarPedidos);

export default pedidoRouter;