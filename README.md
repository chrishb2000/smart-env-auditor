# Smart Env Auditor 🛡️

> Herramienta CLI inteligente de auditoría de archivos `.env`, detección de fugas de credenciales/API Keys, validación de sincronización y generación automática de plantillas `.env.example`.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-green.svg)](https://nodejs.org/)

---

## 🎯 ¿Por qué Smart Env Auditor?

En proyectos modernos de desarrollo de software, la fuga inadvertida de claves API (AWS, OpenAI, Anthropic, Stripe, GitHub, Passwords) y la desincronización de plantillas de entorno (`.env.example`) son una de las principales fuentes de incidentes de seguridad y fallos de despliegue.

**Smart Env Auditor** resuelve este problema ofreciendo una solución CLI ligera, rápida y 100% libre de dependencias pesadas para:

1. **Escanear Secretos e Identificar Fugas**: Detecta claves sensibles (patrones regex y alta entropía) en tus archivos `.env`.
2. **Auto-generar `.env.example`**: Crea plantillas seguras sustituyendo claves privadas por nombres de variables descriptivos (`your_openai_api_key_here`).
3. **Validar Sincronización**: Garantiza que tus desarrolladores o servidores de CI/CD tengan exactamente las mismas variables configuradas.
4. **Verificar Gitignore**: Alerta de inmediato si un archivo sensible `.env` corre el riesgo de subirse por error a Git.

---

## 🚀 Formas de Ejecución (¡100% Fácil!)

### 🌟 Opción 1: Ejecución con 1-Solo Clic en Windows (`run-audit.bat`)
Solo haz **doble clic** en el archivo [`run-audit.bat`](file:///c:/Users/Christian%20Herencia/Documents/repositorios-github/smart-env-auditor/run-audit.bat) desde tu Explorador de Archivos de Windows. Se abrirá un menú interactivo visual sin necesidad de escribir comandos complejos.

---

### Opción 2: Ejecución desde Consola (Node.js)

```bash
# Clonar e instalar en tu proyecto
git clone https://github.com/christianherencia/smart-env-auditor.git
cd smart-env-auditor
npm install
npm run build
```

### Comandos de la CLI

#### 1. Escanear fugas de seguridad en `.env`
```bash
node dist/index.js scan .env
```
*Salida de ejemplo:*
```text
======================================================
       🔍 SMART-ENV-AUDITOR - INFORME DE ESCANEO     
======================================================
Archivo analizado: C:\mi-proyecto\.env
Variables detectadas: 8
Protegido en .gitignore: ✅ SÍ
------------------------------------------------------
🚨 Se encontraron 2 advertencias de seguridad:

 [1] [CRITICAL] Línea 4 -> Clave: OPENAI_API_KEY
     Valor enmascarado: sk-...f3a
     Detalle: Se detectó una credencial sensible (OpenAI API Key).

 [2] [WARNING] Línea 7 -> Clave: DATABASE_URL
     Valor enmascarado: pos...123
     Detalle: Se detectó una credencial sensible (Database Connection String with Password).
```

#### 2. Auto-generar plantilla `.env.example`
```bash
node dist/index.js generate .env .env.example
```
*Crea una plantilla limpia sustituyendo tus secretos:*
```env
# Auto-generado por smart-env-auditor
PORT=3000
OPENAI_API_KEY=your_openai_api_key_here
DATABASE_URL=https://example.com/api
```

#### 3. Validar sincronización entre `.env` y `.env.example`
```bash
node dist/index.js validate .env .env.example
```

---

## ⚙️ Integración con Pre-Commit Hooks (Git)

Puedes usar `smart-env-auditor` como un hook pre-commit para evitar que se envíen credenciales por error a tus repositorios:

Agrega en `.git/hooks/pre-commit`:
```bash
#!/bin/sh
node path/to/smart-env-auditor/dist/index.js scan .env
if [ $? -ne 0 ]; then
  echo "❌ Escaneo de variables de entorno fallido. Corrige las credenciales antes de hacer commit."
  exit 1
fi
```

---

## 🧪 Pruebas Unitarias

Para ejecutar la suite de pruebas unitarias integradas:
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
