/** A curated subset of Colombian departments and their main cities. */
export const COLOMBIA_LOCATIONS: Record<string, string[]> = {
  Amazonas: ['Leticia'],
  Antioquia: ['Medellín', 'Envigado', 'Itagüí', 'Bello', 'Rionegro', 'Sabaneta'],
  Atlántico: ['Barranquilla', 'Soledad', 'Puerto Colombia'],
  'Bogotá D.C.': ['Bogotá'],
  Bolívar: ['Cartagena', 'Magangué'],
  Boyacá: ['Tunja', 'Duitama', 'Sogamoso'],
  Caldas: ['Manizales', 'Villamaría'],
  Cauca: ['Popayán'],
  Cesar: ['Valledupar'],
  Córdoba: ['Montería'],
  Cundinamarca: ['Chía', 'Zipaquirá', 'Soacha', 'Fusagasugá', 'Cajicá'],
  Huila: ['Neiva', 'Pitalito'],
  'La Guajira': ['Riohacha'],
  Magdalena: ['Santa Marta'],
  Meta: ['Villavicencio'],
  Nariño: ['Pasto', 'Ipiales'],
  'Norte de Santander': ['Cúcuta'],
  Quindío: ['Armenia', 'Calarcá'],
  Risaralda: ['Pereira', 'Dosquebradas'],
  'San Andrés y Providencia': ['San Andrés'],
  Santander: ['Bucaramanga', 'Floridablanca', 'Girón'],
  Sucre: ['Sincelejo'],
  Tolima: ['Ibagué'],
  'Valle del Cauca': ['Cali', 'Palmira', 'Tuluá', 'Buenaventura'],
}

export const DEPARTMENTS = Object.keys(COLOMBIA_LOCATIONS)
