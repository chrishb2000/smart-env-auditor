import * as fs from 'fs';
import * as path from 'path';

export interface SecretIssue {
  key: string;
  valueMasked: string;
  line: number;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  issueType: string;
  description: string;
}

export interface ScanResult {
  filePath: string;
  totalKeys: number;
  issues: SecretIssue[];
  isExposedInGit: boolean;
}

const SECRET_PATTERNS: { name: string; pattern: RegExp; severity: 'CRITICAL' | 'WARNING' }[] = [
  { name: 'AWS Access Key ID', pattern: /AKIA[0-9A-Z]{16}/, severity: 'CRITICAL' },
  { name: 'AWS Secret Access Key', pattern: /(aws_secret_access_key|aws_secret_key)\s*=\s*['"]?[A-Za-z0-9\/+=]{40}['"]?/i, severity: 'CRITICAL' },
  { name: 'OpenAI API Key', pattern: /sk-[a-zA-Z0-9]{32,}/, severity: 'CRITICAL' },
  { name: 'Anthropic API Key', pattern: /sk-ant-api[a-zA-Z0-9_-]{30,}/, severity: 'CRITICAL' },
  { name: 'Stripe Secret Key', pattern: /sk_(live|test)_[0-9a-zA-Z]{24,}/, severity: 'CRITICAL' },
  { name: 'GitHub Personal Access Token', pattern: /ghp_[a-zA-Z0-9]{36}/, severity: 'CRITICAL' },
  { name: 'GitHub Fine-grained Token', pattern: /github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59}/, severity: 'CRITICAL' },
  { name: 'Slack Bot Token', pattern: /xoxb-[0-9]{10,13}-[0-9]{10,13}-[a-zA-Z0-9]{24}/, severity: 'CRITICAL' },
  { name: 'Private Key RSA/EC/PGP', pattern: /-----BEGIN (RSA|EC|PGP|OPENSSH) PRIVATE KEY-----/, severity: 'CRITICAL' },
  { name: 'Database Connection String with Password', pattern: /postgres(ql)?:\/\/[^:]+:[^@]+@/, severity: 'WARNING' },
  { name: 'Generic Hardcoded Password', pattern: /(password|passwd|secret_key)\s*=\s*['"]?(?!your_|my_|change_me|example|test|1234)[^'"\s]{8,}['"]?/i, severity: 'WARNING' }
];

export function maskSecret(val: string): string {
  if (val.length <= 6) return '***';
  return val.substring(0, 3) + '...' + val.substring(val.length - 3);
}

export function scanEnvFile(filePath: string): ScanResult {
  const absolutePath = path.resolve(filePath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`El archivo ${filePath} no existe.`);
  }

  const content = fs.readFileSync(absolutePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const issues: SecretIssue[] = [];
  let totalKeys = 0;

  lines.forEach((lineText, index) => {
    const trimmed = lineText.trim();
    if (!trimmed || trimmed.startsWith('#')) return;

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) return;

    totalKeys++;
    const key = trimmed.substring(0, eqIndex).trim();
    const rawVal = trimmed.substring(eqIndex + 1).trim();
    const cleanVal = rawVal.replace(/^['"]|['"]$/g, '');

    // Check pattern matches
    for (const item of SECRET_PATTERNS) {
      if (item.pattern.test(trimmed) || item.pattern.test(cleanVal)) {
        issues.push({
          key,
          valueMasked: maskSecret(cleanVal),
          line: index + 1,
          severity: item.severity,
          issueType: item.name,
          description: `Se detectó una credencial sensible (${item.name}).`
        });
      }
    }
  });

  // Check if file is tracked in git (simple check if .gitignore includes it or exists)
  const dir = path.dirname(absolutePath);
  const gitignorePath = path.join(dir, '.gitignore');
  let isExposedInGit = true;

  if (fs.existsSync(gitignorePath)) {
    const gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
    const fileName = path.basename(absolutePath);
    if (gitignoreContent.includes(fileName) || gitignoreContent.includes('*.env')) {
      isExposedInGit = false;
    }
  }

  return {
    filePath: absolutePath,
    totalKeys,
    issues,
    isExposedInGit
  };
}
