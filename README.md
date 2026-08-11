# Ayuda Colombia - Acopios Verificados

PWA comunitaria en español para reportar, consultar y contrastar puntos de ayuda tras un terremoto en Colombia.

Esta plataforma es comunitaria y no reemplaza a las autoridades. Su papel es ayudar a ordenar información pública, reducir rumores y orientar a las personas hacia fuentes verificables.

## Objetivo

Crear una interfaz rápida, sobria y mobile-first para que la comunidad pueda:

- Consultar puntos de acopio, albergues, comedores y otros apoyos.
- Reportar visualmente un punto de ayuda sin guardar datos todavía.
- Identificar el estado de verificación de cada punto.
- Acceder a enlaces oficiales generales y editables.
- Preparar la conexión posterior con Supabase sin adelantar persistencia insegura.

## Alcance del MVP

El MVP busca una herramienta pública mínima para una emergencia sísmica:

- Página principal con resumen, aviso de responsabilidad y accesos rápidos.
- Vista `/mapa` con espacio reservado para mapa y lista de puntos mock.
- Vista `/reportar` con formulario local y vista previa del reporte.
- Vista `/oficial` con enlaces oficiales reales generales.
- Componentes reutilizables para tarjetas, badges, navegación, estados vacíos y advertencias.
- Esquema SQL inicial en Supabase preparado para una fase posterior.

## Que NO Hace La App

- No gestiona personas desaparecidas.
- No recibe ni almacena fotos.
- No almacena datos personales sensibles de víctimas.
- No reemplaza líneas de emergencia, autoridades, organismos de socorro ni canales oficiales.
- No valida automáticamente que un punto sea seguro.
- No guarda reportes en Supabase todavía.
- No procesa pagos ni donaciones dentro de la app.

## Stack Tecnico

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase preparado, sin conexión de formularios en esta fase
- Datos mock temporales en `src/lib/mock-data.ts`

## Categorias

- `puntos_de_acopio`
- `albergues`
- `comedores_comunitarios`
- `centros_medicos`
- `transporte_solidario`
- `voluntarios_logisticos`
- `fundaciones_organizaciones`
- `lineas_de_atencion`
- `donaciones_oficiales`
- `necesidades_urgentes_por_zona`
- `otros_servicios_de_apoyo`

## Estados De Verificacion

- `no_verificado`
- `verificado_1`
- `verificado_2`
- `verificado_comunidad`
- `verificado_oficial`
- `desactualizado`
- `cerrado`
- `en_disputa`
- `rechazado`

## Reglas De Seguridad

- Todo punto comunitario nace como `no_verificado`.
- Con 3 confirmaciones positivas pasa a `verificado_comunidad`.
- Si pasan 48 horas sin confirmación debe mostrarse como `desactualizado`.
- El formulario público debe evitar datos privados y sensibles.
- Los enlaces de donación deben apuntar solo a sitios oficiales verificados.
- Las instrucciones de autoridades y organismos de socorro tienen prioridad.

## Advertencia Etica

Esta app no debe manejar desaparecidos, fotos ni datos personales sensibles. En una emergencia real, exponer información de víctimas puede aumentar riesgos de seguridad, fraude, revictimización o desinformación. Cualquier flujo futuro debe minimizar datos, moderar contenido y privilegiar fuentes oficiales.

## Instalacion Local

```bash
npm install
npm run dev
```

Abre la URL local que imprima Next.js. Si el puerto `3000` está ocupado, usa otro:

```bash
npm run dev -- --port 3002
```

## Variables De Entorno

Crea `.env.local` cuando vayas a conectar Supabase:

```bash
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

En la fase actual, la interfaz pública funciona con datos mock y no requiere guardar información.

## Comandos Npm

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Flujo De Desarrollo

1. Mantener las reglas de seguridad visibles en cada flujo de reporte.
2. Trabajar primero con datos mock en `src/lib/mock-data.ts`.
3. Validar UI y estados locales antes de conectar Supabase.
4. Ejecutar `npm run lint` y `npm run build` antes de cerrar una fase.
5. Conectar persistencia solo cuando el modelo, las políticas RLS y la moderación estén claras.

## Estado Actual Del Proyecto

Fase 2.1:

- App Router en `src/app`.
- Home pública disponible.
- `/mapa` muestra lista de puntos mock y espacio reservado para mapa.
- `/reportar` mantiene estado local con `useState` y genera vista previa.
- `/oficial` usa enlaces oficiales reales generales desde datos editables.
- Supabase tiene cliente y esquema base, pero el formulario no guarda datos.

## Proximos Pasos

- Crear validaciones compartidas con Zod.
- Diseñar el flujo de creación real contra Supabase.
- Implementar lectura pública de `locations_with_display_status`.
- Agregar confirmaciones comunitarias.
- Agregar moderación para comentarios, reportes y disputas.
- Preparar filtros por ciudad, departamento, categoría y estado.
- Definir estrategia PWA offline para consulta durante conectividad limitada.

## Plan De Vida De La App

- Emergencia activa: consulta rápida, reportes comunitarios, enlaces oficiales y confirmaciones frecuentes.
- Estabilización: depuración de duplicados, cierre de puntos, actualización cada 48 horas y reportes de inconsistencias.
- Recuperación: archivo público de puntos cerrados, aprendizaje comunitario y exportes para organizaciones aliadas.
- Mantenimiento: conservar el proyecto listo para futuras emergencias sin retener datos sensibles innecesarios.

## Archivos Principales

- `supabase/schema.sql`: esquema inicial, enums, tablas, triggers, vista de estado visible y políticas RLS básicas.
- `src/types/database.ts`: tipos TypeScript para tablas y vista pública.
- `src/lib/constants.ts`: categorías, estados y reglas compartidas.
- `src/lib/mock-data.ts`: puntos y enlaces oficiales temporales.
- `src/lib/supabase.ts`: cliente Supabase tipado.
- `src/components/`: componentes reutilizables de interfaz.
