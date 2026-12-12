# Portal de Conserjería para Edificios Residenciales

Aplicación web para apoyar la conserjería de edificios residenciales: registro de visitas, vehículos, estacionamientos y encomiendas, con roles de **administrador** y **conserje**.

Proyecto académico desarrollado en la Universidad Adolfo Ibáñez (2024).

## Funcionalidades

- **Ingreso de visitas por escaneo de cédula:** se sube una foto del carnet de identidad y, con OCR de Google Cloud Vision, se extraen automáticamente el nombre, el RUT y la fecha de nacimiento.
- **Ingreso manual de visitas**, con validación de los datos.
- **Visitas y vehículos frecuentes:** el sistema reconoce visitas ya registradas y registra su ingreso y estacionamiento.
- **Encomiendas:** registro de paquetes y comida, con aviso automático por WhatsApp al residente.
- **Roles y seguridad:** inicio de sesión separado para administrador y conserje, autenticación con JWT, contraseñas con salt y límite de intentos de inicio de sesión.
- **Interfaz en español e inglés** (i18next).

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Frontend (`portalfront/`) | React, React Router, Tailwind CSS, daisyUI, i18next, Axios |
| Backend (`portalapi/`) | Node.js, Express, Supabase (PostgreSQL), JWT, express-rate-limit, Multer, Winston |
| Servicios externos | Google Cloud Vision (OCR), WhatsApp Cloud API |
| Pruebas | Mocha, Chai, Sinon, Supertest, nyc |

## Estructura

```
portalapi/     API REST (rutas, middleware de autorización, lógica de negocio y pruebas)
portalfront/   Aplicación React
```

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior, un proyecto en Supabase, una cuenta de servicio de Google Cloud con la API de Vision activada y (opcional) acceso a la WhatsApp Cloud API.

**1. Backend**

```bash
cd portalapi
npm install
cp .env.example .env    # y completa los valores
node index.js           # http://localhost:4000
```

Además, coloca el archivo JSON de la cuenta de servicio de Google Cloud en `portalapi/` con el nombre que usa `utils/imageScan.js`. Ese archivo **no** se sube al repositorio.

**2. Frontend**

```bash
cd portalfront
npm install
npm start               # http://localhost:3000
```

**3. Pruebas del backend**

```bash
cd portalapi
npm test
npm run test:coverage
```
