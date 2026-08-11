# Ayuda Colombia - Acopios Verificados

PWA comunitaria en espanol para reportar, consultar y contrastar puntos de ayuda tras un terremoto en Colombia.

Esta plataforma es comunitaria y no reemplaza a las autoridades. Su papel es ayudar a ordenar informacion publica, reducir rumores y orientar a las personas hacia fuentes verificables.

## Objetivo

Crear una interfaz rapida, sobria y mobile-first para que la comunidad pueda:

- Consultar puntos de acopio, albergues, comedores y otros apoyos.
- Reportar un punto comunitario de ayuda.
- Identificar el estado de verificacion de cada punto.
- Acceder a enlaces oficiales generales y editables.
- Guardar reportes comunitarios iniciales en Supabase como no verificados.

## Alcance Del MVP

El MVP busca una herramienta publica minima para una emergencia sismica:

- Pagina principal con resumen, aviso de responsabilidad y accesos rapidos.
- Vista `/mapa` con espacio reservado para mapa y lista de puntos mock.
- Vista `/reportar` con formulario, vista previa y envio a Supabase.
- Vista `/oficial` con enlaces oficiales reales generales.
- Componentes reutilizables para tarjetas, badges, navegacion, estados vacios y advertencias.
- Esquema SQL inicial en Supabase con RLS basico.

## Que NO Hace La App

- No gestiona personas desaparecidas.
- No recibe ni almacena fotos.
- No almacena datos personales sensibles de victimas.
- No reemplaza lineas de emergencia, autoridades, organismos de socorro ni canales oficiales.
- No valida automaticamente que un punto sea seguro.
- No procesa pagos ni donaciones dentro de la app.
- No usa `SUPABASE_SERVICE_ROLE_KEY` en el frontend.

## Stack Tecnico

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase con `@supabase/supabase-js`
- Datos mock temporales para mapa y enlaces oficiales en `src/lib/mock-data.ts`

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
- El equivalente de punto activo en el esquema actual es `closed_at = null` y un estado distinto de `cerrado`, `rechazado` o `en_disputa`.
- Con 3 confirmaciones positivas pasa a `verificado_comunidad`.
- Si pasan 48 horas sin confirmacion debe mostrarse como `desactualizado`.
- El formulario publico debe evitar datos privados y sensibles.
- Los enlaces de donacion deben apuntar solo a sitios oficiales verificados.
- Las instrucciones de autoridades y organismos de socorro tienen prioridad.

## Advertencia Etica

Esta app no debe manejar desaparecidos, fotos ni datos personales sensibles. En una emergencia real, exponer informacion de victimas puede aumentar riesgos de seguridad, fraude, revictimizacion o desinformacion. Cualquier flujo futuro debe minimizar datos, moderar contenido y privilegiar fuentes oficiales.

## Instalacion Local

```bash
npm install
npm run dev
```

Abre la URL local que imprima Next.js. Si el puerto `3000` esta ocupado, usa otro:

```bash
npm run dev -- --port 3002
```

## Configurar Supabase

1. Crea un proyecto en Supabase.
2. Abre el SQL Editor del proyecto.
3. Ejecuta el contenido de `supabase/schema.sql`.
4. Confirma que las tablas y politicas RLS quedaron creadas.
5. Copia la URL publica del proyecto y la anon key.
6. Crea `.env.local` en la raiz del proyecto:

```bash
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

No agregues `SUPABASE_SERVICE_ROLE_KEY` al frontend. La app publica usa solo la anon key y las politicas RLS del esquema.

## Como Guarda `/reportar`

El formulario inserta en la tabla `locations`:

- `source_kind = comunitario`
- `verification_status = no_verificado`
- `closed_at = null`
- `confirmation_count = 0`
- `last_confirmed_at = null`

El esquema actual no tiene columnas separadas para `que recibe`, `fuente` y `notas`; por ahora se guardan dentro de `description`. El campo `que necesita` se guarda en `needs` como arreglo de texto.

## Comandos Npm

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Flujo De Desarrollo

1. Mantener las reglas de seguridad visibles en cada flujo de reporte.
2. Validar UI y estado local antes de enviar a Supabase.
3. Usar solo el cliente anonimo de Supabase en el frontend.
4. Ejecutar `npm run lint` y `npm run build` antes de cerrar una fase.
5. Ampliar persistencia solo cuando el modelo, las politicas RLS y la moderacion esten claras.

## Estado Actual Del Proyecto

Fase 3:

- App Router en `src/app`.
- Home publica disponible.
- `/mapa` muestra lista de puntos mock y espacio reservado para mapa.
- `/reportar` mantiene estado local, genera vista previa y envia reportes a Supabase.
- `/oficial` usa enlaces oficiales reales generales desde datos editables.
- Supabase tiene cliente, esquema base y RLS para insertar puntos comunitarios no verificados.

## Proximos Pasos

- Crear validaciones compartidas con Zod.
- Implementar lectura publica de `locations_with_display_status` en `/mapa`.
- Agregar confirmaciones comunitarias.
- Agregar moderacion para comentarios, reportes y disputas.
- Preparar filtros por ciudad, departamento, categoria y estado.
- Definir estrategia PWA offline para consulta durante conectividad limitada.

## Plan De Vida De La App

- Emergencia activa: consulta rapida, reportes comunitarios, enlaces oficiales y confirmaciones frecuentes.
- Estabilizacion: depuracion de duplicados, cierre de puntos, actualizacion cada 48 horas y reportes de inconsistencias.
- Recuperacion: archivo publico de puntos cerrados, aprendizaje comunitario y exportes para organizaciones aliadas.
- Mantenimiento: conservar el proyecto listo para futuras emergencias sin retener datos sensibles innecesarios.

## Archivos Principales

- `supabase/schema.sql`: esquema inicial, enums, tablas, triggers, vista de estado visible y politicas RLS basicas.
- `src/types/database.ts`: tipos TypeScript para tablas y vista publica.
- `src/lib/constants.ts`: categorias, estados y reglas compartidas.
- `src/lib/mock-data.ts`: puntos y enlaces oficiales temporales.
- `src/lib/supabase.ts`: cliente Supabase tipado con variables `NEXT_PUBLIC_*`.
- `src/components/`: componentes reutilizables de interfaz.
