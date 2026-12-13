# ParaBank E2E Automation Suite (Playwright + POM)

[![Playwright Tests](https://github.com/PinoJoel/parabank-playwright-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/PinoJoel/parabank-playwright-e2e/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

Suite de automatización End-to-End (E2E) orientada a flujos bancarios sobre **ParaBank**, implementada con **Playwright**, **JavaScript**, patrón **Page Object Model (POM)** e integración continua en **GitHub Actions**.

---

## 🎯 Cobertura de Pruebas

| ID | Escenario | Tipo | Validación Principal |
| :--- | :--- | :--- | :--- |
| **TC01** | Login con credenciales inválidas | Negativo / Seguridad | Rechazo de acceso y visualización de mensaje de error |
| **TC02** | Registro de cliente + Resumen de Cuentas | E2E / Funcional | Creación de usuario dinámico y verificación de cuenta inicial |
| **TC03** | Apertura de cuenta Savings + Transferencia | E2E Financiero | Creación de cuenta nueva (`ID` numérico) y transferencia exitosa |
| **TC04** | Solicitud de préstamo (Loan Request) | E2E Crediticio | Procesamiento de solicitud y validación de estado (`Approved` / `Denied`) |

> Cada caso de prueba genera datos de usuario dinámicos para garantizar **independencia de ejecución** e idempotencia incluso en entornos públicos compartidos.

---

## 🗂️ Arquitectura del Proyecto (POM)

```text
parabank-playwright-e2e/
├── .github/workflows/
│   └── playwright.yml        # Pipeline CI/CD en GitHub Actions + artefacto HTML
├── pages/
│   ├── LoginPage.js          # Page Object: autenticación y navegación inicial
│   ├── RegisterPage.js       # Page Object: alta de clientes
│   └── AccountsPage.js       # Page Object: cuentas, transferencias y préstamos
├── tests/
│   └── banking.spec.js       # Suite E2E principal (TC01 - TC04)
├── playwright.config.js      # Configuración de Playwright, trazas y reportes HTML
└── package.json
```

---

## 🚀 Cómo ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/PinoJoel/parabank-playwright-e2e.git
cd parabank-playwright-e2e

# 2. Instalar dependencias y navegador
npm install
npx playwright install chromium

# 3. Ejecutar la suite E2E
npm test

# 4. Abrir el reporte HTML interactivo
npm run report
```

---

👨‍💻 **Autor:** [Joel Pino](https://www.linkedin.com/in/pinojoe/) — QA Automation Engineer & SDET
