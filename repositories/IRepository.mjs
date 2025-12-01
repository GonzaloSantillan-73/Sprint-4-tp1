class IRepository {
  obtenerPorId(id) {
    throw new Error("Metodo 'obtenerPorId()' no implementado")
  }

  obtenerTodos() {
    throw new Error("Metodo 'obtenerTodos()' no implementado")
  }

  buscarPorAtributo(atributo, valor) {
    throw new Error("Metodo 'buscarPorAtributo()' no implementado")
  }

  agregarBaseDeDatos(datos) {
    throw new Error("Metodo 'agregarBaseDeDatos()' no implementado")
  }

  buscarPorNombreSuperHero(nombre) {
    throw new Error("Metodo 'buscarPorNombreSuperHero()' no implementado")
  }

  actualizarDatos(atributo, valor, datosActualizados) {
    throw new Error("Metodo 'actualizarDatos()' no implementado")
  }

  eliminar(parametro, valor) {
    throw new Error("Metodo 'eliminar()' no implementado")
  }
}

export default IRepository
