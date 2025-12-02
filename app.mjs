import express from "express"
import { connectDB } from "./config/dbConfig.mjs"
import superHeroRoutes from "./routes/superHeroRoutes.mjs"
import methodOverride from "method-override"
import path from "path"
import expressLayouts from "express-ejs-layouts"
import { fileURLToPath } from 'url';

// Corrección para obtener __dirname en módulos ES (MJS)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const PORT = process.env.PORT || 3000

// Configuración de EJS
app.set("view engine", "ejs")
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts)
app.set("layout", "layout")

// Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Conexión a DB (Se ejecuta de forma asíncrona)
connectDB()

// Sirve archivos estáticos (CSS, JS, imágenes)
app.use(express.static(path.resolve(__dirname, 'public')))

// Middleware Logger (opcional, pero útil)
const loggerMiddleware = (req, res, next) => {
  console.log(`Request received: ${req.method} ${req.url}`)
  next();
}

app.use(loggerMiddleware);

app.use("/api", superHeroRoutes)

app.use((req, res) => {
  res.status(404).send({ mensaje: "Ruta no encontrada" })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor levantado en el puerto: ${PORT}, desde el servidor`)
});