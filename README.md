# inventory-front

Aplicación web de [`inventory-api`](https://github.com/juanmadev5/inventory-system-api):
catálogo, stock en varios almacenes, compras, ventas, conteos cíclicos, reportes y
administración para una sola organización.

![Pendientes: lo que está esperando que alguien actúe](docs/screenshots/pendientes.png)

## Qué hace

| Área | Qué se puede hacer |
|---|---|
| **Pendientes** | La pantalla de inicio muestra lo que espera acción: productos bajo el punto de reorden, órdenes de venta por despachar, órdenes de compra por recibir y conteos cíclicos abiertos. |
| **Catálogo** | Categorías (con categoría padre opcional), productos con SKU y unidad de medida, y almacenes. Los productos se importan y exportan en CSV. |
| **Stock** | Cantidad en mano, reservada y disponible por producto y almacén; el historial de movimientos; transferencias entre almacenes; ajustes manuales (solo administradores). |
| **Alertas de stock bajo** | Umbrales de reorden por producto y almacén, y la lista de alertas activas con la cantidad sugerida para reponer. |
| **Compras** | Proveedores y órdenes de compra: borrador, colocar, recibir línea por línea (con recepciones parciales) y cancelar. |
| **Ventas** | Clientes y órdenes de venta: borrador, confirmar (reserva el stock), despachar línea por línea y cancelar. |
| **Conteos cíclicos** | Contar un almacén entero o una selección de productos, cargar lo contado y aprobar para registrar las diferencias. |
| **Reportes** | Valoración de inventario, resumen de movimientos y antigüedad de stock. |
| **Administración** | Usuarios y roles, auditoría y webhooks (el secreto de firma se muestra una sola vez). |

Cada pantalla ofrece solo las acciones que permite el rol del usuario:

| Rol | Puede |
|---|---|
| Operador (`STAFF`) | Ver todo lo operativo; recibir órdenes de compra, despachar órdenes de venta, transferir stock y hacer conteos. |
| Encargado (`MANAGER`) | Todo lo anterior, más editar el catálogo, proveedores y clientes, gestionar órdenes de compra y venta, umbrales de reorden, aprobar conteos y ver reportes. |
| Administrador (`ADMIN`) | Todo lo anterior, más ajustes de stock, usuarios, auditoría y webhooks. |

La API aplica las mismas reglas; ver su
[spec de roles y permisos](https://github.com/juanmadev5/inventory-system-api/blob/main/docs/specs/06-roles-and-permissions/requirements.md).

<table>
  <tr>
    <td><img src="docs/screenshots/niveles-de-stock.png" alt="Niveles de stock por almacén"></td>
    <td><img src="docs/screenshots/modo-oscuro.png" alt="La misma pantalla en modo oscuro"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/productos.png" alt="Catálogo de productos con importación y exportación CSV"></td>
    <td><img src="docs/screenshots/orden-de-venta.png" alt="Una orden de venta despachada"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/alertas-de-stock.png" alt="Alertas de stock bajo activas"></td>
    <td><img src="docs/screenshots/reportes.png" alt="Reporte de valoración de inventario"></td>
  </tr>
</table>

El modo claro u oscuro sigue la configuración del sistema hasta que elijas uno con el
botón que está junto a la marca. En el celular, la barra lateral se esconde detrás del
botón **Menú** y las tablas anchas se desplazan horizontalmente.

<p align="center"><img src="docs/screenshots/movil.png" alt="Niveles de stock en un celular" width="300"></p>

## Cómo funciona el inicio de sesión

Correo y contraseña contra `POST /api/v1/auth/login`. El token de acceso dura poco y se
guarda **solo en memoria**. La sesión sobrevive a una recarga gracias a la cookie
`HttpOnly` con el refresh token de la API. Cuando el token de acceso vence, se renueva
solo, una vez para todas las peticiones en curso, y la petición se reintenta. El detalle
está en [docs/auth.md](docs/auth.md).

## Stack

- React 19 + TypeScript, compilado con Vite
- Tailwind CSS v4 con tokens de color semánticos ([estilos](docs/conventions/styling.md))
- React Router v7 (data mode), Zustand y Axios
- React Hook Form + Zod para los formularios
- Vitest, React Testing Library y MSW para los tests

## Cómo levantarlo

**Requisitos:** Node.js 20.19+ (o 22.12+), [pnpm](https://pnpm.io) (nunca npm ni yarn)
y `inventory-api` corriendo.

1. Levanta la API como indica su
   [README](https://github.com/juanmadev5/inventory-system-api#getting-started), con el
   origen de esta app permitido para CORS en su `.env`:
   ```sh
   CORS_ALLOWED_ORIGINS=http://localhost:5173
   ```
2. Instala y configura:
   ```sh
   pnpm install
   cp .env.example .env   # VITE_API_BASE_URL apunta por defecto a http://localhost:8081
   ```
3. Arráncala:
   ```sh
   pnpm dev
   ```
4. Abre <http://localhost:5173> y entra con el administrador inicial de la API
   (`APP_ADMIN_EMAIL` / `APP_ADMIN_PASSWORD` del `.env` de la API). Al resto de los
   usuarios se los crea desde **Usuarios**.

## Comandos

| Comando | Para qué |
|---|---|
| `pnpm dev` | Levanta el servidor de desarrollo de Vite en el puerto 5173 |
| `pnpm build` | Chequea tipos (`tsc -b`) y compila para producción en `dist/` |
| `pnpm preview` | Sirve localmente la build de producción |
| `pnpm lint` | Corre ESLint |
| `pnpm test` | Corre los tests una vez |

## Estructura

```
src/
  app/          configuración del router
  shared/       cliente de la API, store de sesión, layout, componentes y utilidades compartidas
  features/     una carpeta por área (products, sales-orders, webhooks, ...),
                cada una con sus components/, hooks/, services/ y types/
docs/           convenciones, diseño de la autenticación y capturas
public/
```

La estructura y sus reglas de dependencias están explicadas en
[docs/conventions/architecture.md](docs/conventions/architecture.md).

## Cómo contribuir

Empieza por [CLAUDE.md](CLAUDE.md): lista las convenciones en el orden en que hay que
leerlas (ingeniería, arquitectura, estilos, consumo de la API, errores, tests y git). El
trabajo sale de `dev` en una rama y vuelve por pull request.
