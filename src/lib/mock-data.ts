import type { LocationCardData } from "@/src/components/LocationCard";

export type OfficialLinkType =
  | "sismos"
  | "gestión_del_riesgo"
  | "organismos_de_socorro"
  | "donaciones"
  | "recomendaciones";

export type OfficialLinkData = {
  id: string;
  title: string;
  type: OfficialLinkType;
  organization: string;
  description: string;
  url: string;
};

export const OFFICIAL_LINK_TYPE_LABELS: Record<OfficialLinkType, string> = {
  sismos: "Sismos",
  gestión_del_riesgo: "Gestion del riesgo",
  organismos_de_socorro: "Organismos de socorro",
  donaciones: "Donaciones",
  recomendaciones: "Recomendaciones",
};

export const mockLocations: LocationCardData[] = [
  {
    id: "mock-bogota-acopio-01",
    title: "Acopio comunitario San Cristobal",
    category: "puntos_de_acopio",
    verificationStatus: "verificado_comunidad",
    city: "Bogota",
    department: "Cundinamarca",
    address: "Casa comunal del barrio San Cristobal",
    contact: "Canal publico de la junta comunal",
    schedule: "8:00 a.m. - 6:00 p.m.",
    receives: ["agua", "alimentos no perecederos", "frazadas"],
    needs: ["botiquines", "linternas", "pilas"],
    source: "Confirmaciones comunitarias mock",
    lastConfirmedAt: "Hace 2 horas",
  },
  {
    id: "mock-medellin-albergue-01",
    title: "Albergue temporal La Floresta",
    category: "albergues",
    verificationStatus: "verificado_2",
    city: "Medellin",
    department: "Antioquia",
    address: "Institucion educativa La Floresta",
    contact: "Mesa barrial de apoyo",
    schedule: "24 horas",
    receives: ["colchonetas", "mantas", "kits de aseo"],
    needs: ["agua potable", "tapabocas", "alimentos listos"],
    source: "Reporte comunitario mock",
    lastConfirmedAt: "Hace 7 horas",
  },
  {
    id: "mock-cali-comedor-01",
    title: "Comedor solidario El Poblado",
    category: "comedores_comunitarios",
    verificationStatus: "no_verificado",
    city: "Cali",
    department: "Valle del Cauca",
    address: "Salon social El Poblado",
    contact: "Contacto publico del comedor",
    schedule: "11:00 a.m. - 3:00 p.m.",
    receives: ["arroz", "lentejas", "aceite", "verduras"],
    needs: ["gas", "ollas grandes", "platos desechables"],
    source: "Primer reporte comunitario mock",
    lastConfirmedAt: null,
  },
  {
    id: "mock-pasto-medico-01",
    title: "Punto de orientacion medica Centro",
    category: "centros_medicos",
    verificationStatus: "desactualizado",
    city: "Pasto",
    department: "Narino",
    address: "Parque principal, carpa blanca",
    contact: "Canal publico de atencion",
    schedule: "9:00 a.m. - 5:00 p.m.",
    receives: ["insumos de primeros auxilios"],
    needs: ["suero oral", "guantes", "alcohol"],
    source: "Confirmacion antigua mock",
    lastConfirmedAt: "Hace mas de 48 horas",
  },
];

export const officialLinks: OfficialLinkData[] = [
  {
    id: "sgc-sismos",
    title: "Visor de sismos del Servicio Geologico Colombiano",
    type: "sismos",
    organization: "Servicio Geologico Colombiano",
    description:
      "Consulta general de eventos sismicos registrados por el SGC en Colombia.",
    url: "https://www.sgc.gov.co/sismos",
  },
  {
    id: "ungrd-portal",
    title: "Unidad Nacional para la Gestion del Riesgo de Desastres",
    type: "gestión_del_riesgo",
    organization: "UNGRD",
    description:
      "Portal nacional de informacion institucional sobre gestion del riesgo de desastres.",
    url: "https://portal.gestiondelriesgo.gov.co/",
  },
  {
    id: "defensa-civil",
    title: "Defensa Civil Colombiana",
    type: "organismos_de_socorro",
    organization: "Defensa Civil Colombiana",
    description:
      "Entidad de socorro con informacion institucional, seccionales y canales de atencion.",
    url: "https://www.defensacivil.gov.co/",
  },
  {
    id: "bomberos-colombia",
    title: "Direccion Nacional de Bomberos Colombia",
    type: "organismos_de_socorro",
    organization: "Direccion Nacional de Bomberos Colombia",
    description:
      "Portal institucional y canales de contacto de la autoridad nacional de bomberos.",
    url: "https://dnbc.gov.co/",
  },
  {
    id: "cruz-roja-donaciones",
    title: "Donaciones a Cruz Roja Colombiana",
    type: "donaciones",
    organization: "Cruz Roja Colombiana",
    description:
      "Canal general de donaciones de la Cruz Roja Colombiana. Verifica siempre la URL antes de donar.",
    url: "https://www.cruzrojacolombiana.org/dona-dinero/",
  },
  {
    id: "cruz-roja-accionistas-humanitarios",
    title: "Accionistas Humanitarios",
    type: "donaciones",
    organization: "Cruz Roja Colombiana",
    description:
      "Programa oficial de donantes para apoyar acciones humanitarias de la Cruz Roja Colombiana.",
    url: "https://www.cruzrojacolombiana.org/accionistas-humanitarios/",
  },
  {
    id: "idiger-recomendaciones-sismo",
    title: "Recomendaciones durante y despues de un sismo",
    type: "recomendaciones",
    organization: "IDIGER / Bogota.gov.co",
    description:
      "Recomendaciones oficiales generales para actuar durante y despues de un sismo.",
    url: "https://bogota.gov.co/mi-ciudad/ambiente/recomendaciones-del-idiger-durante-y-despues-de-un-sismo",
  },
  {
    id: "minsalud-emergencias-salud",
    title: "Respuesta a emergencias en salud",
    type: "recomendaciones",
    organization: "Ministerio de Salud y Proteccion Social",
    description:
      "Informacion general sobre coordinacion y respuesta del sector salud ante emergencias.",
    url: "https://www.minsalud.gov.co/salud/prestacion-servicios/Paginas/estrategia-nacional-de-respuesta-a-emergencias-en-salud.aspx",
  },
];
