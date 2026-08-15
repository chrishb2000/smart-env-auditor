# Smart Env Auditor 🛡️

> Aplicación de Escritorio e herramienta inteligente para auditar seguridad en carpetas de proyectos, detectar fugas de API Keys/credenciales, validar sincronización de entornos y generar plantillas `.env.example`.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Electron](https://img.shields.io/badge/Electron-28%2B-4785D4.svg)](https://www.electronjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)

---

## 📋 Prerrequisitos de Sistema y Requisitos

Para utilizar **Smart Env Auditor** en tu ordenador, únicamente necesitas contar con el siguiente entorno de ejecución:

| Requisito | Versión Mínima | Enlace Oficial de Descarga Gratuita |
| :--- | :--- | :--- |
| **Node.js** | **v18.0.0** o superior | 🌐 [Descargar Node.js LTS (nodejs.org)](https://nodejs.org/) |
| **Git** *(Opcional)* | **v2.0+** | 🌐 [Descargar Git (git-scm.com)](https://git-scm.com/) |

> 💡 **Nota**: No necesitas instalar manualmente paquetes ni librerías adicionales antes de empezar. El ejecutable [`run-audit.bat`](run-audit.bat) detectará si tienes Node.js e instalará automáticamente las dependencias en su primer inicio.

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
1. Descarga o clona este repositorio.
2. Haz **doble clic** en el archivo [`run-audit.bat`](run-audit.bat).
3. El script verificaría automáticamente tus prerrequisitos, instalará las dependencias necesarias y abrirá la Aplicación de Escritorio.

---

### Opción 2: Instalación Manual desde la Consola

```bash
# 1. Clonar el repositorio
git clone https://github.com/chrishb2000/smart-env-auditor.git
cd smart-env-auditor

# 2. Instalar librerías
npm install

# 3. Compilar código TypeScript
npm run build

# 4. Iniciar la aplicación de escritorio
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
 ├── run-audit.bat          <-- Lanzador de 1-clic con auto-instalación de dependencias
 ├── package.json           <-- Configuración de dependencias y scripts
 ├── tsconfig.json          <-- Configuración de compilador TypeScript
 └── README.md              <-- Documentación oficial del proyecto con Prerrequisitos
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
