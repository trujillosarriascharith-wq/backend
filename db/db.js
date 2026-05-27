import "dotenv/config"; //variables de enetorno para la conexion a la base de datos 
import { createClient }  from "@supabase/supabase-js"; //importar la libreria de supabase

//crear la conexion a la base de datos utilizando la vairiables de entorno
const superbaseUrl = process.env.SUPERBASE_URL;
const superbaseKey = process.env.SUPERBASE_Key;

//verificar que las variables de entorno se hayan cargado correctamente 
if (!superbaseUrl|| !superbaseKey){
    console.error ("❌Error: las variables de entorno SUPERBASE_URL y SUPERBASE_KEY  no estan definidas");
    process.exit(1);
}
//conexion a la base de datos de supabase 
export const supabase = createClient(superbaseUrl,superbaseKey);

export const conectaDB=()=>{
    console.log("✅ Conexion a la base de datos establecida correctamente");
};