#!/usr/bin/env node

import { Command } from 'commander';
import { scanEnvFile } from './scanner';
import { generateEnvExample } from './generator';
import { validateEnvSync } from './validator';
import { printScanReport, printValidationReport } from './reporter';

const program = new Command();

program
  .name('env-audit')
  .description('Herramienta CLI inteligente para auditar archivos .env, detectar credenciales expuestas y generar plantillas .env.example')
  .version('1.0.0');

program
  .command('scan')
  .description('Escanea un archivo .env en busca de API Keys, secretos expuestos y fugas de seguridad')
  .argument('[file]', 'Ruta al archivo .env a analizar', '.env')
  .action((file: string) => {
    try {
      const result = scanEnvFile(file);
      printScanReport(result);
    } catch (err: any) {
      console.error(`❌ Error al ejecutar el escaneo: ${err.message}`);
      process.exit(1);
    }
  });

program
  .command('generate')
  .description('Genera automáticamente un archivo .env.example seguro a partir de un .env existente')
  .argument('[source]', 'Ruta al archivo .env fuente', '.env')
  .argument('[output]', 'Ruta de salida para .env.example', '.env.example')
  .action((source: string, output: string) => {
    try {
      const createdPath = generateEnvExample(source, output);
      console.log(`✅ ¡Plantilla generada con éxito en: ${createdPath}`);
    } catch (err: any) {
      console.error(`❌ Error al generar la plantilla: ${err.message}`);
      process.exit(1);
    }
  });

program
  .command('validate')
  .description('Compara y valida que .env y .env.example tengan las mismas variables')
  .argument('[env]', 'Ruta al archivo .env', '.env')
  .argument('[example]', 'Ruta al archivo .env.example', '.env.example')
  .action((env: string, example: string) => {
    try {
      const report = validateEnvSync(env, example);
      printValidationReport(report);
    } catch (err: any) {
      console.error(`❌ Error al validar la sincronización: ${err.message}`);
      process.exit(1);
    }
  });

program.parse(process.argv);
