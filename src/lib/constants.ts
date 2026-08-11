export const LOCATION_CATEGORIES = [
  "puntos_de_acopio",
  "albergues",
  "comedores_comunitarios",
  "centros_medicos",
  "transporte_solidario",
  "voluntarios_logisticos",
  "fundaciones_organizaciones",
  "lineas_de_atencion",
  "donaciones_oficiales",
  "necesidades_urgentes_por_zona",
  "otros_servicios_de_apoyo",
] as const;

export type LocationCategory = (typeof LOCATION_CATEGORIES)[number];

export const LOCATION_CATEGORY_LABELS: Record<LocationCategory, string> = {
  puntos_de_acopio: "Puntos de acopio",
  albergues: "Albergues",
  comedores_comunitarios: "Comedores comunitarios",
  centros_medicos: "Centros medicos",
  transporte_solidario: "Transporte solidario",
  voluntarios_logisticos: "Voluntarios logisticos",
  fundaciones_organizaciones: "Fundaciones y organizaciones",
  lineas_de_atencion: "Lineas de atencion",
  donaciones_oficiales: "Donaciones oficiales",
  necesidades_urgentes_por_zona: "Necesidades urgentes por zona",
  otros_servicios_de_apoyo: "Otros servicios de apoyo",
};

export const VERIFICATION_STATUSES = [
  "no_verificado",
  "verificado_1",
  "verificado_2",
  "verificado_comunidad",
  "verificado_oficial",
  "desactualizado",
  "cerrado",
  "en_disputa",
  "rechazado",
] as const;

export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const VERIFICATION_STATUS_LABELS: Record<VerificationStatus, string> = {
  no_verificado: "No verificado",
  verificado_1: "Verificado por 1 confirmacion",
  verificado_2: "Verificado por 2 confirmaciones",
  verificado_comunidad: "Verificado por la comunidad",
  verificado_oficial: "Verificado oficialmente",
  desactualizado: "Desactualizado",
  cerrado: "Cerrado",
  en_disputa: "En disputa",
  rechazado: "Rechazado",
};

export const COMMUNITY_CONFIRMATIONS_REQUIRED = 3;
export const STALE_AFTER_HOURS = 48;
