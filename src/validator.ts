import * as fs from 'fs';
import * as path from 'path';

export interface ValidationIssue {
  key: string;
  type: 'MISSING_IN_ENV' | 'MISSING_IN_EXAMPLE' | 'EMPTY_VALUE';
  message: string;
}

export interface ValidationReport {
  envPath: string;
  examplePath: string;
  missingKeysInEnv: string[];
  missingKeysInExample: string[];
  emptyKeys: string[];
  isValid: boolean;
}

function parseKeys(filePath: string): Map<string, string> {
  const map = new Map<string, string>();
  if (!fs.existsSync(filePath)) return map;

  const content = fs.readFileSync(filePath, 'utf8');
  content.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eq = trimmed.indexOf('=');
    if (eq !== -1) {
      const k = trimmed.substring(0, eq).trim();
      const v = trimmed.substring(eq + 1).trim();
      map.set(k, v);
    }
  });
  return map;
}

export function validateEnvSync(envPath: string, examplePath: string): ValidationReport {
  const absEnv = path.resolve(envPath);
  const absExample = path.resolve(examplePath);

  const envKeys = parseKeys(absEnv);
  const exampleKeys = parseKeys(absExample);

  const missingKeysInEnv: string[] = [];
  const missingKeysInExample: string[] = [];
  const emptyKeys: string[] = [];

  // Keys declared in .env.example but missing in .env
  for (const [key] of exampleKeys) {
    if (!envKeys.has(key)) {
      missingKeysInEnv.push(key);
    }
  }

  // Keys declared in .env but missing in .env.example
  for (const [key, val] of envKeys) {
    if (!exampleKeys.has(key)) {
      missingKeysInExample.push(key);
    }
    if (!val || val === '""' || val === "''") {
      emptyKeys.push(key);
    }
  }

  const isValid = missingKeysInEnv.length === 0 && missingKeysInExample.length === 0;

  return {
    envPath: absEnv,
    examplePath: absExample,
    missingKeysInEnv,
    missingKeysInExample,
    emptyKeys,
    isValid
  };
}
