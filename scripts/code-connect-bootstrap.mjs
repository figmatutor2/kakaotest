#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const FIGMA_FILE_KEY = 'bH3qZYpNJpdFinj6DOamOf';
const MAPPING_FILE = resolve(ROOT, 'figma-code-connect.json');

if (!process.env.FIGMA_ACCESS_TOKEN) {
  console.error('❌ FIGMA_ACCESS_TOKEN 환경변수가 설정되어 있지 않습니다.');
  console.error('   https://www.figma.com/settings 에서 토큰 발급 후');
  console.error('   export FIGMA_ACCESS_TOKEN=figd_xxxxx 로 등록하세요.');
  process.exit(1);
}

const raw = JSON.parse(readFileSync(MAPPING_FILE, 'utf8'));
const mappings = raw.mappings ?? {};

// 컴포넌트당 첫 번째 노드만 사용 (variant 중복 제거)
const byComponent = new Map();
for (const [nodeId, info] of Object.entries(mappings)) {
  if (!byComponent.has(info.component)) {
    byComponent.set(info.component, { nodeId, ...info });
  }
}

const results = { ok: [], skipped: [], failed: [] };

for (const [component, info] of byComponent) {
  const componentDir = resolve(ROOT, dirname(info.path));
  const figmaFile = resolve(componentDir, `${component}.figma.tsx`);

  if (!existsSync(componentDir)) {
    console.warn(`⏭️  ${component}: 디렉토리 없음 (${info.path}) — 건너뜀`);
    results.skipped.push(component);
    continue;
  }
  if (existsSync(figmaFile)) {
    console.warn(`⏭️  ${component}: ${component}.figma.tsx 이미 존재 — 건너뜀`);
    results.skipped.push(component);
    continue;
  }

  const nodeIdUrl = info.nodeId.replace(':', '-');
  const url = `https://www.figma.com/design/${FIGMA_FILE_KEY}/?node-id=${nodeIdUrl}`;

  console.log(`▶️  ${component}: ${info.nodeId} → ${componentDir}`);
  try {
    execFileSync(
      'figma',
      ['connect', 'create', url, '--outDir', componentDir, '--skip-update-check'],
      {
        stdio: 'inherit',
        env: process.env,
      },
    );
    results.ok.push(component);
  } catch (err) {
    console.error(`❌ ${component} 실패: ${err.message}`);
    results.failed.push(component);
  }
}

console.log('\n━━━ 결과 요약 ━━━');
console.log(`✅ 성공: ${results.ok.length}개 — ${results.ok.join(', ') || '(없음)'}`);
console.log(`⏭️  스킵: ${results.skipped.length}개 — ${results.skipped.join(', ') || '(없음)'}`);
console.log(`❌ 실패: ${results.failed.length}개 — ${results.failed.join(', ') || '(없음)'}`);
process.exit(results.failed.length > 0 ? 1 : 0);
