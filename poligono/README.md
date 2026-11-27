# LITIMAG · Liga de Tiro del Magdalena

Frontend de demostración de la Liga de Tiro del Magdalena construido con Next.js App Router, React, TypeScript, Tailwind CSS y Lucide React. No incluye backend, base de datos, endpoints ni autenticación real.

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Comprobaciones y exportación

```bash
npm run lint
npm run build
```

`npm run build` genera una exportación estática en `out/`. Sube el contenido de esa carpeta a `public_html` en cPanel. No se requiere un proceso Node.js permanente para servir el frontend exportado.

## Arquitectura

- `src/app/`: layout, estilos y rutas estáticas de Next.js.
- `src/components/ui/`: controles visuales reutilizables.
- `src/components/layouts/`: layouts públicos y de los portales.
- `src/features/`: pantallas y lógica visual por área.
- `src/features/data/`: estado CRUD en memoria y proveedor de datos.
- `src/lib/` y `src/constants/`: rutas, navegación y utilidades.
- `src/types/`: contratos TypeScript.
- `src/mocks/`: datos de demostración iniciales.
- `public/images/` y `public/videos/`: recursos estáticos.

La portada sigue la estructura del sitio institucional de LITIMAG. Las áreas administrativas de negocios, inventario, ventas y reservas se retiraron; permanecen 36 rutas públicas, de miembro y administración. Los cambios CRUD son temporales y se reinician al recargar la página. Los formularios de acceso, registro y reserva son demostrativos; no envían datos a servicios externos ni guardan credenciales.
