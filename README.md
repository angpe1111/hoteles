# HotelBook para Vercel

Proyecto Next.js listo para desplegar en Vercel usando tu archivo `hotelbook.jsx` como aplicación principal.

## Ejecutar en local

```bash
npm install
npm run dev
```

## Desplegar en Vercel

1. Sube esta carpeta a GitHub.
2. Importa el repositorio en Vercel.
3. Framework preset: **Next.js**.
4. Build command: `next build`.
5. Output: automático.

## Estructura

- `app/page.jsx`: página principal
- `app/layout.jsx`: layout raíz
- `app/globals.css`: estilos globales mínimos
- `components/HotelBookApp.jsx`: tu app original adaptada a cliente

## Nota

Ahora mismo funciona como demo frontend con datos mock. El login admin está hardcodeado en el componente y no debe usarse así en producción.
