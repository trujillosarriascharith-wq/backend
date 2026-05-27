import { Router } from "express";

//importamos la logica del controlador 
import { usuarios,crearUsuario,actualizarUsuario,eliminarUsuario} from "../controllers/User.js";
const router = Router();


//definimos las rutas para los usuarios
router.get("/",usuarios);
router.post("/crear",crearUsuario);
router.put("/actualizar/:id",actualizarUsuario);
router.delete("/eliminar/:id",eliminarUsuario);
 

export default router;
