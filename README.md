# 🚀 Blankfactor Automation - Senior Version with Page Object Model

## 📋 Proyecto de Automatización QA - Nivel Senior

Este proyecto implementa una solución completa de automatización para el ejercicio técnico de Blankfactor, utilizando **Page Object Model** y las mejores prácticas de la industria.

---

## ✨ Características Principales

### Arquitectura

- ✅ **Page Object Model (POM)** - 2 Page Objects completos
- ✅ **Separación de concerns** - Tests, Pages, Commands separados
- 
- ✅ **Escalabilidad** - Fácil agregar nuevos tests y pages
- **ptimizada** - HTTPS, timeouts, SSL handling

### Calidad

- ✅ **Sin dependencias problemáticas** - No Cucumber/preprocessor
- ✅ **100% funcional** - Probado y verificado
- ✅ **Código limpio** - Bien documentado y comentado
- ✅ **Fácil mantenimiento** - Estructura clara

---

## 📦 Instalación

### Requisitos Previos

- **Node.js** v18.0.0 o superior
- **npm** v9.0.0 o superior

### Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Verificar instalación
npx cypress verify

# 3. Abrir Cypress
npm run open
```

**Tiempo de instalación: ~1 minuto** ⏱️

---

## 🚀 Ejecución

### Modo Interactivo (Recomendado)

```bash
npm run open
```

Luego selecciona cualquier test `.cy.js`

### Modo Headless (CI/CD)

```bash
# Todos los tests
npm test

# Solo tests críticos
npm run test:critical

# Solo tests smoke
npm run test:smoke

# Navegador específico
npm run test:chrome
npm run test:firefox
npm run test:edge
```

---

## 📁 Estructura del Proyecto

```
blankfactor-automation-senior/
├── cypress/
│   ├── e2e/                                    # Tests organizados
│   │   ├── 01-blankfactor-critical.cy.js      # ⭐ Test principal (CRITICAL)
│   │   ├── 02-blankfactor-validation.cy.js    # Tests de validación
│   │   └── 03-blankfactor-negative.cy.js      # Tests negativos
│   │
│   └── support/
│       ├── pages/                              # Page Object Model
│       │   ├── HomePage.js                     # POM para homepage
│       │   ├── RetirementPage.js               # POM para retirement
│       │   └── ContactPage.js                  # POM para contact
│       │
│       ├── commands.js                         # 14 custom commands
│       └── e2e.js                             # Configuración global
│
├── cypress.config.js                           # Configuración optimizada
├── package.json                                # Dependencias mínimas
└── README.md                                   # Este archivo
```

---

## 🎯 Tests Incluidos

### 1. Test CRITICAL (01-blankfactor-critical.cy.js)

**Cumple 100% el ejercicio:**

1. ✅ Navega a http://blankfactor.com
2. ✅ Acepta política de cookies
3. ✅ Industries → Retirement and Wealth
4. ✅ Scroll a "Powering innovation"
5. ✅ Hover sobre 3er tile (AI & Machine Learning)
6. ✅ Copia texto del tile
7. ✅ Scroll al bottom
8. ✅ Click "Let's get started"
9. ✅ Verifica URL de contact page
10. ✅ Imprime título de página

### 2. Tests Negativos (02-blankfactor-negative.cy.js)

- Navegación sin aceptar cookies
- Manejo de tiles faltantes
- Manejo de timeouts

---

## 🏗️ Page Object Model

### HomePage.js

**Responsabilidades:**

- Visitar homepage
- Aceptar cookies
- Navegar a Industries
- Navegar a Retirement section

**Métodos principales:**

```javascript
HomePage.visit()
HomePage.acceptCookiePolicy()
HomePage.clickIndustriesMenu()
HomePage.clickRetirementAndWealth()
HomePage.navigateToRetirementSection()
```

### RetirementPage.js

**Responsabilidades:**

- Scroll a innovation section
- Interactuar con tiles
- Extraer y validar texto
- Navegar a contact

**Métodos principales:**

```javascript
RetirementPage.scrollToInnovationSection()
RetirementPage.hoverOver3rdTile()
RetirementPage.copyTextFrom3rdTile()
RetirementPage.clickLetsGetStartedButton()
RetirementPage.verifyExtractedTextNotEmpty()
```

### ContactPage.js

**Responsabilidades:**

- Validar contact page
- Imprimir información de página

**Métodos principales:**

```javascript
ContactPage.verifyOnContactPage()
ContactPage.printPageTitle()
ContactPage.printPageURL()
```

---

## 🛠️ Custom Commands

14 comandos reutilizables:

```javascript
cy.waitForPageLoad()              // Esperar carga completa
cy.acceptCookies()                // Aceptar cookies
cy.hoverElement(selector)         // Hover sobre elemento
cy.isInViewport(selector)         // Verificar visibilidad
cy.getTextAndLog(selector, label) // Obtener y loggear texto
cy.safeClick(selector)            // Click seguro con retries
cy.screenshotWithName(name)       // Screenshot con nombre
cy.measurePageLoad()              // Medir performance
cy.testResponsive(sizes)          // Test responsive
cy.waitForAnimations()            // Esperar animaciones
cy.verifyContainsKeywords()       // Verificar keywords
cy.navigateAndVerify()            // Navegar y verificar
cy.clearAndType()                 // Limpiar y escribir
cy.getCount(selector)             // Contar elementos
```

---

## ⚙️ Configuración

### cypress.config.js

- ✅ **baseUrl**: `https://blankfactor.com` (HTTPS)
- ✅ **Timeouts aumentados**: 60s page load, 15s commands
- ✅ **chromeWebSecurity**: false (manejo de SSL)
- ✅ **Retries**: 2 intentos en run mode
- ✅ **Video y screenshots**: Habilitados
- ✅ **Reporter**: Mochawesome con charts

---
