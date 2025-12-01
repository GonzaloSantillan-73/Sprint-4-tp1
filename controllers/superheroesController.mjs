import {
  obtenerSuperHeroePorId,
  obtenerTodosLosSuperheroes,
  agregarSuperheroe,
  actualizarSuperheroe,
  eliminarDevolverSuperHeroePorId
} from "../services/superheroesService.mjs"

export async function mostrarInicioController(req,res){
  res.render('index', { title: 'Página Principal' });
}

export async function obtenerTodosLosSuperheroesController(req, res) {
  try {
    const superheroes = await obtenerTodosLosSuperheroes()
    res.status(200).render("dashboard", { superheroes: superheroes, title: 'Superheroes' })
  }
  catch (error) {
    res.status(500).send({ mensaje: "Operacion fallida", error: error.message })
  }
}

export async function agregarSuperheroeController(req, res) {
  try {
    await agregarSuperheroe(req.body)
    const superheroes = await obtenerTodosLosSuperheroes()
    res.status(200).render("dashboard", { superheroes: superheroes,title: 'Superheroes' })
  }
  catch (error) {
    res.status(400).json({ message: "Operación fallida", error: error.message })
  }
}

export async function eliminarDevolverSuperHeroePorIdController(req, res) {
  try {
    const id = req.params.id
    await eliminarDevolverSuperHeroePorId(id)
    const superheroes = await obtenerTodosLosSuperheroes()
    res.status(200).render("dashboard", { superheroes: superheroes, title: 'Página Principal'})
  }
  catch (error) {
    res.status(400).json({ message: "Operacion fallida", error: error.message })
  }
}

export async function formularioAgregarSuperheroesController(req, res) {
  res.render("addSuperhero",{title: 'Agregar superheroes'})
}

export async function actualizarPorIdSuperheroeController(req, res) {
  try {
    await actualizarSuperheroe("_id", req.params.id, req.body)
    const superheroes = await obtenerTodosLosSuperheroes()
    res.status(200).render("dashboard", { superheroes: superheroes, title: 'Superheroes'})
  }
  catch (error) {
    res.status(400).json({ message: "Operacion fallida", error: error.message })
  }
}

export async function formularioActualizarSuperheroesController(req, res) {
  try {
    const { id } = req.params
    const superheroe = await obtenerSuperHeroePorId(id)
    if (!superheroe) {
      return res.status(404).send({ mensaje: "Superheroe no encontrado" })
    }
    superheroe.createdAtFormatted = superheroe.createdAt.toISOString().slice(0, 16);
    res.render("editSuperhero", { superheroe: superheroe, title: 'Actualizar superheroe'})
  }
  catch (error) {
    res.status(500).send({ mensaje: "Operacion fallida", error: error.message })
  }
}
