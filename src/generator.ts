import * as fs from 'fs';
import * as path from 'path';

export function generateEnvExample(sourceEnvPath: string, outputPath?: string): string {
  const absoluteSource = path.resolve(sourceEnvPath);
  if (!fs.existsSync(absoluteSource)) {
    throw new Error(`Archivo fuente no encontrado: ${sourceEnvPath}`);
  }

  const targetPath = outputPath 
    ? path.resolve(outputPath) 
    : path.join(path.dirname(absoluteSource), '.env.example');

  const content = fs.readFileSync(absoluteSource, 'utf8');
  const lines = content.split(/\r?\n/);
  
  const generatedLines = lines.map(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      return line; // Preserve comments and empty lines
    }

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) return line;

    const key = trimmed.substring(0, eqIndex).trim();
    const cleanKeyLower = key.toLowerCase();

    let placeholder = `your_${cleanKeyLower}_here`;
    if (cleanKeyLower.includes('port')) {
      placeholder = '3000';
    } else if (cleanKeyLower.includes('host')) {
      placeholder = 'localhost';
    } else if (cleanKeyLower === 'node_env' || cleanKeyLower === 'env' || cleanKeyLower.endsWith('_env')) {
      placeholder = 'development';
    } else if (cleanKeyLower.includes('debug')) {
      placeholder = 'true';
    } else if (cleanKeyLower.includes('url') || cleanKeyLower.includes('uri')) {
      placeholder = 'https://example.com/api';
    }

    return `${key}=${placeholder}`;
  });

  const finalContent = `# Auto-generado por smart-env-auditor\n# Christian Herencia (https://christian-freelance.us/)\n\n` + generatedLines.join('\n');
  fs.writeFileSync(targetPath, finalContent, 'utf8');

  return targetPath;
}
