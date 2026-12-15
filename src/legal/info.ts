/**
 * Datos del responsable del tratamiento que aparecen en las páginas legales.
 *
 * COMPLETAR ANTES DE PUBLICAR: la Ley 1581 de 2012 exige identificar al
 * responsable y dar un canal de contacto. Mientras un valor empiece por "[",
 * las páginas legales muestran un aviso de que la información está pendiente.
 */
export const LEGAL_INFO = {
  /** Nombres completos de los integrantes del equipo responsables del proyecto. */
  responsable: '[NOMBRES DE LOS INTEGRANTES DEL EQUIPO]',
  /** Correo donde los titulares pueden ejercer sus derechos (consultas y reclamos). */
  correo: '[CORREO DE CONTACTO]',
  proyecto: 'RaceFlow, proyecto académico de la asignatura ARSW (2026-1)',
  institucion: 'Escuela Colombiana de Ingeniería Julio Garavito',
  ciudad: 'Bogotá D. C., Colombia',
  /** Fecha de la última actualización de los textos legales. */
  actualizado: '14 de diciembre de 2026',
} as const

/** true mientras algún dato obligatorio siga sin completar. */
export const LEGAL_INFO_PENDING = Object.values(LEGAL_INFO).some(v => v.startsWith('['))
