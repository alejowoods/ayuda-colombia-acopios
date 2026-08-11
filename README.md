# Ayuda Colombia - Acopios Verificados

PWA comunitaria en espanol para reportar, consultar y verificar puntos de ayuda tras un terremoto en Colombia.

Esta primera fase deja lista la base de datos, los tipos TypeScript, las constantes de dominio y el cliente Supabase. Todavia no construye las pantallas completas de la app.

## Reglas de producto

- No se manejan reportes de personas desaparecidas.
- No se almacenan fotos.
- No se deben guardar datos personales sensibles de victimas.
- Todo punto comunitario nace como `no_verificado`.
- Con 3 confirmaciones positivas, un punto pasa a `verificado_comunidad`.
- Si pasan 48 horas sin confirmacion, debe mostrarse como `desactualizado`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase

## Configuracion inicial

1. Instala dependencias:

```bash
npm install
```

2. Crea las variables de entorno de Supabase en `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

3. Ejecuta el SQL de `supabase/schema.sql` en el SQL Editor de Supabase o como parte de tus migraciones.

4. Levanta el servidor local:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Archivos base

- `supabase/schema.sql`: esquema inicial, enums, tablas, triggers, vista de estado visible y politicas RLS basicas.
- `src/types/database.ts`: tipos TypeScript para `locations`, `confirmations`, `reports`, `comments`, `official_links` y `audit_logs`.
- `src/lib/supabase.ts`: cliente Supabase tipado.
- `src/lib/constants.ts`: categorias, estados de verificacion y reglas compartidas.

## Comandos utiles

```bash
npm run dev
npm run lint
npm run build
```

## Nota sobre verificacion

El estado almacenado en `locations.verification_status` sube a `verificado_1`, `verificado_2` y `verificado_comunidad` segun confirmaciones positivas. Para la interfaz publica, consulta `locations_with_display_status`, que calcula `desactualizado` cuando el punto lleva mas de 48 horas sin confirmacion.
