import {Router} from 'express';
//importamos la logica del controlador
import { facturas, crearFactura_controller, actualizarFactura, eliminarFactura } from '../controllers/factura.js';
const facturaRouter= Router();

facturaRouter.get('/facturas', facturas);
facturaRouter.post('/facturas_c', crearFactura_controller);
facturaRouter.put('/actualizar_facturas/:id', actualizarFactura);
facturaRouter.delete('/eliminar_facturas/:id', eliminarFactura);

export default facturaRouter;