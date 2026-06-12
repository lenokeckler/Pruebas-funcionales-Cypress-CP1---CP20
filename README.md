# EverShop · Pruebas E2E de Autenticación

[![Cypress](https://img.shields.io/badge/Cypress-15.x-17202C?logo=cypress&logoColor=white)](https://www.cypress.io/)
[![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

Suite de pruebas **end-to-end (E2E)** para el módulo de **autenticación** del e-commerce [EverShop](https://evershop.io/), construida con **Cypress** sobre un proyecto **Angular CLI**. Cubre 20 casos de prueba (CP-01 a CP-20) sobre inicio de sesión, validación de campos, cierre de sesión, rutas protegidas y recuperación de contraseña.

---

## Tabla de contenidos

- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución de las pruebas](#ejecución-de-las-pruebas)
- [Casos de prueba](#casos-de-prueba-cp-01--cp-20)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Tecnologías](#tecnologías)

---

## Requisitos previos

| Herramienta | Versión recomendada |
|-------------|---------------------|
| [Node.js](https://nodejs.org/) | LTS (18+) |
| [Angular CLI](https://angular.dev/tools/cli) | 21 (`npm install -g @angular/cli`) |
| Aplicación **EverShop** | Corriendo en `http://localhost:3000` |

> Las pruebas apuntan a una instancia de EverShop en `http://localhost:3000`. Asegúrate de tener el servidor de EverShop levantado **antes** de ejecutarlas.

---

## Instalación

El repositorio se publica **sin** la carpeta `node_modules` para mantenerlo ligero. Tras clonar, instala las dependencias:

```bash
git clone https://github.com/lenokeckler/Pruebas-funcionales-Cypress-CP1---CP20.git
cd Pruebas-funcionales-Cypress-CP1---CP20
npm install
```

---

## Configuración

Las credenciales de prueba se definen en `cypress.env.json` y se consumen desde los specs:

```json
{
  "username": "tu_usuario@correo.com",
  "password": "tu_contraseña"
}
```

> **Recomendación de seguridad:** no subas credenciales reales al repositorio. Mantén `cypress.env.json` fuera del control de versiones (agrégalo a `.gitignore`) o usa variables de entorno.

---

## Ejecución de las pruebas

| Comando | Descripción |
|---------|-------------|
| `npm run cypress:open` | Abre el **Test Runner** de Cypress (modo interactivo) |
| `npm run cypress:run`  | Ejecuta todas las pruebas en **modo headless** (terminal/CI) |
| `npm run e2e`          | Lanza las pruebas E2E vía Angular (`ng e2e`) |

```bash
# Modo interactivo (ver las pruebas ejecutarse en el navegador)
npm run cypress:open

# Modo headless (ideal para CI)
npm run cypress:run
```

---

## Casos de prueba (CP-01 a CP-20)

### Inicio de sesión
| ID | Caso | Resultado esperado |
|----|------|--------------------|
| CP-01 | Credenciales válidas | Acceso concedido |
| CP-02 | Email con formato válido pero no registrado | Rechazado |
| CP-03 | Email sin símbolo `@` (formato inválido) | Rechazado |
| CP-04 | Campo email vacío | Rechazado |
| CP-05 | Email con espacios al inicio y al final | Validación de trimming |
| CP-06 | Email con dominio sin extensión | Rechazado |
| CP-07 | Contraseña incorrecta para usuario existente | Rechazado |
| CP-08 | Campo contraseña vacío | Rechazado |
| CP-09 | Ambos campos vacíos | Rechazado |

### Validación de límites (longitud de contraseña)
| ID | Caso | Resultado esperado |
|----|------|--------------------|
| CP-10 | 5 caracteres — *Min-1*, bajo el límite | Rechazado |
| CP-11 | 6 caracteres — *Min*, límite exacto | Aceptado |
| CP-12 | 7 caracteres — *Min+1*, sobre el límite | Aceptado |
| CP-13 | 8 caracteres — *Nom*, valor típico | Aceptado |

### Sesión y rutas protegidas
| ID | Caso | Resultado esperado |
|----|------|--------------------|
| CP-14 | Acceso a `/account` sin sesión activa | Redirige a `/account/login` |
| CP-15 | Cierre de sesión (logout) completo | Sesión cerrada y ruta protegida |

### Navegación y recuperación de contraseña
| ID | Caso | Resultado esperado |
|----|------|--------------------|
| CP-16 | Enlace *"Forgot your password?"* | Redirige correctamente |
| CP-17 | Enlace *"Create an account"* | Redirige al registro |
| CP-18 | Recuperación con email válido | Solicitud enviada |
| CP-19 | Recuperación con email no registrado | Rechazado |
| CP-20 | Recuperación con campo email vacío | Rechazado |

---

## Estructura del proyecto

```
Pruebas-funcionales-Cypress-CP1---CP20/
├── cypress/
│   ├── e2e/
│   │   └── CP1-CP20.cy.ts        # Casos de prueba E2E (CP-01 a CP-20)
│   ├── fixtures/                 # Datos de prueba
│   └── support/                  # Comandos y configuración de soporte
├── src/                          # Aplicación Angular base
├── cypress.config.ts             # Configuración de Cypress
├── cypress.env.json              # Credenciales de prueba (no versionar)
├── angular.json                  # Configuración de Angular CLI
└── package.json                  # Dependencias y scripts
```

---

## Tecnologías

- **[Cypress 15](https://www.cypress.io/)** — framework de pruebas E2E
- **[Angular 21](https://angular.dev/)** — proyecto base
- **[TypeScript 5.9](https://www.typescriptlang.org/)** — lenguaje de los specs
- **[EverShop](https://evershop.io/)** — aplicación bajo prueba

---

<div align="center">

Proyecto académico · **QA — Diseño, desarrollo y evaluación de pruebas** · TEC

</div>
