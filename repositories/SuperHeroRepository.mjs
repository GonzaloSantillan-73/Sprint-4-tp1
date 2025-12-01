import superHero from "../models/SuperHero.mjs"
import IRepository from "./IRepository.mjs"

class SuperHeroRepository extends IRepository {
  async obtenerPorId(id) {
    return await superHero.findById(id)
  }

  async obtenerTodos() {
    return await superHero.find()
  }

  async buscarPorAtributo(atributo, valor) {
    const consulta = {}
    consulta[atributo] = valor
    return await superHero.find(consulta)
  }

  async agregarBaseDeDatos(datosSuperHero) {
    const superhero = new superHero(datosSuperHero)
    console.log("Se guardo el superheroe: ", superhero)
    return await superhero.save()
  }

  async buscarPorNombreSuperHero(nombreSuperheroe) {
    const existe = await superHero.findOne({ nombreSuperHeroe: nombreSuperheroe })
    return existe
  }

  async actualizarDatos(atributo, valor, datosActualizados) {
    const filtro = {}
    filtro[atributo] = valor

    await superHero.updateOne(filtro, { $set: datosActualizados })
  }

  async eliminar(parametro, valor) {
    const condicion = {};
    condicion[parametro] = valor;
    await superHero.deleteOne(condicion);
  }
}

export default new SuperHeroRepository()
