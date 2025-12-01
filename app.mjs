import express from "express"
import { connectDB } from "./config/dbConfig.mjs"
import superHeroRoutes from "./routes/superHeroRoutes.mjs"
import methodOverride from "method-override"
import path from "path"
import expressLayouts from "express-ejs-layouts"

const app = express()
const PORT = process.env.PORT || 3000

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

connectDB()

app.use(expressLayouts)
app.set("layout", "layout")

app.use(express.static(path.resolve('./public')))

const loggerMiddleware = (req, res, next) => {
  console.log(`Request received: ${req.method} ${req.url}`)
  next();
}

app.use(loggerMiddleware);

app.use("/api", superHeroRoutes)

app.use((req, res) => {
  res.status(404).send({ mensaje: "Ruta no encontrada" })
})

app.listen(PORT, () => {
  console.log("Servidor escuchando en el puerto " + PORT)
})