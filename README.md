# Smart Env Auditor 🛡️

> Aplicación de Escritorio e herramienta inteligente para auditar seguridad en carpetas de proyectos, detectar fugas de API Keys/credenciales, validar sincronización de entornos y generar plantillas `.env.example`.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Electron](https://img.shields.io/badge/Electron-28%2B-4785D4.svg)](https://www.electronjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-green.svg)](https://nodejs.org/)

---

## 🖥️ Características de la Aplicación de Escritorio

- **Auditoría Autónoma por Carpeta**: Selecciona la carpeta raíz de cualquier proyecto y el sistema escaneará automáticamente todos los archivos de entorno (`.env`, `.env.local`, `.env.production`, `config.json`, etc.), ignorando `node_modules`.
- **Ventana Modal Emergente para Carpetas Seguras**: Si la carpeta analizada no contiene archivos ni credenciales en riesgo, la aplicación despliega automáticamente una ventana modal notificando que la carpeta está 100% protegida.
- **Interfaz Limpia & Ventana Maximizada**: Se abre en pantalla completa por defecto, libre de barras de menú nativas para una experiencia visual profesional.
- **Soporte de Tema Dual (Claro / Oscuro)**: Conmutador rápido en la barra superior para cambiar entre Tema Oscuro (Dark) y Tema Claro (Light) con persistencia en la configuración del usuario.
- **Detección de Secretos de Alta Entropía**: Identifica claves expuestas de AWS, OpenAI, Anthropic, Stripe, GitHub, Passwords e integra verificación de exclusión en `.gitignore`.
- **Generación Automática de Plantillas**: Auto-genera plantillas `.env.example` purgadas de secretos con un solo clic.

---

## 🚀 Formas de Ejecución (¡1-Solo Clic!)

### 🌟 Opción 1: Ejecución con 1-Solo Clic en Windows (`run-audit.bat`)
Haz **doble clic** en el archivo [`run-audit.bat`](run-audit.bat) desde tu Explorador de Archivos de Windows. Se abrirá la aplicación de escritorio Electron maximizada de forma inmediata.

---

### Opción 2: Desde la Terminal (Node.js & Electron)

```bash
# Clonar e instalar en tu proyecto
git clone https://github.com/chrishb2000/smart-env-auditor.git
cd smart-env-auditor
npm install
npm run build
npm start
```

---

## 🛠️ Estructura del Código Fuente

```text
smart-env-auditor/
 ├── src/
 │    ├── main.ts           <-- Proceso principal de Electron (Maximizada, Tema, Silencio GPU)
 │    ├── preload.ts        <-- Puente de comunicación IPC seguro entre main y renderer
 │    ├── scanner.ts        <-- Motor de escaneo recursivo por carpetas y regexes de secretos
 │    ├── generator.ts      <-- Generador de plantillas .env.example
 │    ├── validator.ts      <-- Sincronización entre .env y .env.example
 │    └── tests/            <-- Suite de pruebas unitarias (node:test)
 ├── public/
 │    └── index.html        <-- Interfaz gráfica HTML5/CSS3 con Tema Dual y Modal
 ├── run-audit.bat          <-- Lanzador de 1-clic para Windows
 ├── package.json           <-- Configuración de dependencias y scripts
 ├── tsconfig.json          <-- Configuración de compilador TypeScript
 └── README.md              <-- Documentación oficial del proyecto
```

---

## 🧪 Pruebas Unitarias

Para ejecutar la suite de pruebas unitarias automáticas:
```bash
npm test
```

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

## Autor y apoyo

Desarrollado por [Christian Herencia](https://christian-freelance.us/).

Si el proyecto te resulta útil, puedes
[invitarme a un café mediante PayPal](https://www.paypal.com/donate/?hosted_button_id=YC6YAWBQ7HNSS).
