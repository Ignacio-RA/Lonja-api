import express from "express"
import router from "./routes/rutas.js"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv";

//cargar variables de entorno
dotenv.config()

mongoose.Promise=global.Promise
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Mongo conectado"))
  .catch(err => console.log(err));

const app=express()

//accesos json
app.use(express.json())

//accesos a los datos del formulario
app.use(express.urlencoded({extended:true}))

//Corse para recibir ...
app.use(cors({
  origin: process.env.CORS_ORIGIN || "*"
}));

app.use("/api",router)

app.listen(process.env.PORT || 4000, () => {
  console.log("Servidor corriendo en puerto", process.env.PORT || 4000);
});