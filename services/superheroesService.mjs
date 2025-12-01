import superHeroRepository from "../repositories/SuperHeroRepository.mjs"

export async function obtenerSuperHeroePorId(id) {
  return await superHeroRepository.obtenerPorId(id)
}

export async function obtenerTodosLosSuperheroes() {
  return await superHeroRepository.obtenerTodos()
}

export async function agregarSuperheroe(superheroe) {
  if (await superHeroRepository.buscarPorNombreSuperHero(superheroe.nombreSuperHeroe)) {
    throw new Error("El superhéroe ya existe en la base de datos")
  }
  return await superHeroRepository.agregarBaseDeDatos(superheroe)
}

export async function actualizarSuperheroe(atributo, valor, datosActualizados){
  const existe = await superHeroRepository.buscarPorAtributo(atributo, valor)

  if (!existe.length) {
    throw new Error("El superheroe no se encontro en la base de datos")
  }

  await superHeroRepository.actualizarDatos(atributo, valor, datosActualizados)

  const actualizado = await superHeroRepository.buscarPorAtributo(atributo, valor)
  return actualizado[0]
}

export async function eliminarDevolverSuperHeroePorId(id){
  const heroe = await obtenerSuperHeroePorId(id)
  if (!heroe) {
    throw new Error("Superhéroe no encontrado");
  }
  await superHeroRepository.eliminar("_id",id)
  return heroe
}
