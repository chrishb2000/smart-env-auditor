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
  relativePath: string;
  totalKeys: number;
  issues: SecretIssue[];
  isExposedInGit: boolean;
}

export interface FolderScanResult {
  folderPath: string;
  folderName: string;
  scannedFilesCount: number;
  totalIssuesCount: number;
  fileResults: ScanResult[];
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

const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'vendor', 'coverage', '.cache', 'tmp', 'temp']);

export function maskSecret(val: string): string {
  if (val.length <= 6) return '***';
  return val.substring(0, 3) + '...' + val.substring(val.length - 3);
}

export function scanEnvFile(filePath: string, rootFolder?: string): ScanResult {
  const absolutePath = path.resolve(filePath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`El archivo ${filePath} no existe.`);
  }

  const relativePath = rootFolder ? path.relative(rootFolder, absolutePath) : path.basename(absolutePath);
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
    relativePath,
    totalKeys,
    issues,
    isExposedInGit
  };
}

export function scanFolder(folderPath: string): FolderScanResult {
  const absoluteFolder = path.resolve(folderPath);
  if (!fs.existsSync(absoluteFolder)) {
    throw new Error(`La carpeta ${folderPath} no existe.`);
  }

  const fileResults: ScanResult[] = [];
  let scannedFilesCount = 0;
  let totalIssuesCount = 0;

  function traverse(currentPath: string) {
    const entries = fs.readdirSync(currentPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(currentPath, entry.name);

      if (entry.isDirectory()) {
        if (!IGNORE_DIRS.has(entry.name)) {
          traverse(fullPath);
        }
      } else if (entry.isFile()) {
        const lowerName = entry.name.toLowerCase();
        // Check for environment files or configuration files
        if (
          lowerName.startsWith('.env') ||
          lowerName.endsWith('.env') ||
          lowerName.includes('secret') ||
          lowerName.includes('credentials') ||
          lowerName === 'config.json'
        ) {
          try {
            const res = scanEnvFile(fullPath, absoluteFolder);
            scannedFilesCount++;
            if (res.issues.length > 0 || res.isExposedInGit) {
              fileResults.push(res);
              totalIssuesCount += res.issues.length;
            }
          } catch (err) {
            // Ignore unreadable binary or permission files
          }
        }
      }
    }
  }

  traverse(absoluteFolder);

  return {
    folderPath: absoluteFolder,
    folderName: path.basename(absoluteFolder),
    scannedFilesCount,
    totalIssuesCount,
    fileResults
  };
}
