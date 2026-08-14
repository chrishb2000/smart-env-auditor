import test from 'node:test';
import assert from 'node:assert';
import * as fs from 'fs';
import * as path from 'path';
import { scanEnvFile } from '../scanner';
import { generateEnvExample } from '../generator';
import { validateEnvSync } from '../validator';

test('Smart Env Auditor - Secret Scanner Test', () => {
  const tmpEnv = path.join(__dirname, 'test.env');
  const dummyContent = `
PORT=3000
OPENAI_API_KEY=sk-1234567890abcdef1234567890abcdef123456
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
`;
  fs.writeFileSync(tmpEnv, dummyContent, 'utf8');

  try {
    const result = scanEnvFile(tmpEnv);
    assert.strictEqual(result.totalKeys, 3);
    assert.strictEqual(result.issues.length >= 2, true);
  } finally {
    if (fs.existsSync(tmpEnv)) fs.unlinkSync(tmpEnv);
  }
});

test('Smart Env Auditor - Generator Test', () => {
  const tmpEnv = path.join(__dirname, 'test_gen.env');
  const tmpExample = path.join(__dirname, 'test_gen.env.example');
  fs.writeFileSync(tmpEnv, 'API_KEY=secret_12345\nPORT=8080', 'utf8');

  try {
    generateEnvExample(tmpEnv, tmpExample);
    assert.strictEqual(fs.existsSync(tmpExample), true);
    const content = fs.readFileSync(tmpExample, 'utf8');
    // console.log('DEBUG GENERATED CONTENT:\n', content);
    assert.strictEqual(content.includes('API_KEY=your_api_key_here'), true);
    assert.strictEqual(content.includes('PORT=3000'), true);
  } finally {
    if (fs.existsSync(tmpEnv)) fs.unlinkSync(tmpEnv);
    if (fs.existsSync(tmpExample)) fs.unlinkSync(tmpExample);
  }
});

test('Smart Env Auditor - Validator Sync Test', () => {
  const tmpEnv = path.join(__dirname, 'v.env');
  const tmpExample = path.join(__dirname, 'v.env.example');

  fs.writeFileSync(tmpEnv, 'A=1\nB=2', 'utf8');
  fs.writeFileSync(tmpExample, 'A=1\nC=3', 'utf8');

  try {
    const report = validateEnvSync(tmpEnv, tmpExample);
    assert.strictEqual(report.isValid, false);
    assert.strictEqual(report.missingKeysInEnv.includes('C'), true);
    assert.strictEqual(report.missingKeysInExample.includes('B'), true);
  } finally {
    if (fs.existsSync(tmpEnv)) fs.unlinkSync(tmpEnv);
    if (fs.existsSync(tmpExample)) fs.unlinkSync(tmpExample);
  }
});
