import { body } from "express-validator"

export const registerValidationRules = () => [
  body("nombreSuperHeroe")
    .trim()
    .notEmpty().withMessage("El nombre del superheroe es requerido")
    .isLength({ min: 3 }).withMessage("Debe tener 3 o mas caracteres."),


  body("nombreReal")
    .trim()
    .notEmpty().withMessage("El nombre real es requerido")
    .isLength({ min: 3, max: 60 }).withMessage("El nombre real debe tener entre 3 y 60 caracteres"),


  body("edad")
    .trim()
    .notEmpty().withMessage("La edad es requerida")
    .isInt({ min: 0 }).withMessage("La edad debe ser un numero y ser igual o mayor a 0"),


  body("poderes")
    .isArray({ min: 1 }).withMessage("Debe tener al menos un poder")
    .custom((poderes) => {
      if (!Array.isArray(poderes) || poderes.length === 0) {
        throw new Error("Debe proporcionar al menos un poder");
      }
      poderes.forEach((poder, index) => {
        if (typeof poder !== 'string') {
          throw new Error(`El poder en posición ${index + 1} debe ser texto`);
        }
        const poderLimpio = poder.trim();
        if (poderLimpio.length === 0) {
          throw new Error(`El poder en posición ${index + 1} no puede estar vacío`);
        }
        if (poderLimpio.length < 3 || poderLimpio.length > 60) {
          throw new Error(`El poder "${poderLimpio}" debe tener entre 3 y 60 caracteres`);
        }
        // SE ELIMINÓ LA REGLA: if (poder.includes(' ')) { ... }
      });
      return true;
    })
]
