import { ScanResult } from './scanner';
import { ValidationReport } from './validator';

export function printScanReport(result: ScanResult): void {
  console.log('\n======================================================');
  console.log('       🔍 SMART-ENV-AUDITOR - INFORME DE ESCANEO     ');
  console.log('======================================================');
  console.log(`Archivo analizado: ${result.filePath}`);
  console.log(`Variables detectadas: ${result.totalKeys}`);
  console.log(`Protegido en .gitignore: ${result.isExposedInGit ? '❌ NO (¡Riesgo de fuga en Git!)' : '✅ SÍ'}`);
  console.log('------------------------------------------------------');

  if (result.issues.length === 0) {
    console.log('✅ ¡Excelente! No se detectaron patrones de credenciales expuestas.');
  } else {
    console.log(`🚨 Se encontraron ${result.issues.length} advertencia(s) de seguridad:\n`);
    result.issues.forEach((issue, idx) => {
      console.log(` [${idx + 1}] [${issue.severity}] Línea ${issue.line} -> Clave: ${issue.key}`);
      console.log(`     Valor enmascarado: ${issue.valueMasked}`);
      console.log(`     Detalle: ${issue.description}\n`);
    });
  }
  console.log('======================================================\n');
}

export function printValidationReport(report: ValidationReport): void {
  console.log('\n======================================================');
  console.log('    🔄 SMART-ENV-AUDITOR - INFORME DE SINCRONIZACIÓN   ');
  console.log('======================================================');
  console.log(`Estado: ${report.isValid ? '✅ SINCRONIZADO PERFECTO' : '⚠️ REQUIERE ATENCIÓN'}`);
  console.log(`.env: ${report.envPath}`);
  console.log(`.env.example: ${report.examplePath}`);
  console.log('------------------------------------------------------');

  if (report.missingKeysInEnv.length > 0) {
    console.log('❌ Claves declaradas en .env.example pero FALTANTES en .env:');
    report.missingKeysInEnv.forEach(k => console.log(`   - ${k}`));
    console.log('');
  }

  if (report.missingKeysInExample.length > 0) {
    console.log('⚠️ Claves en .env que NO están documentadas en .env.example:');
    report.missingKeysInExample.forEach(k => console.log(`   - ${k}`));
    console.log('');
  }

  if (report.emptyKeys.length > 0) {
    console.log('ℹ️ Claves con valores vacíos en .env:');
    report.emptyKeys.forEach(k => console.log(`   - ${k}`));
    console.log('');
  }
  console.log('======================================================\n');
}
