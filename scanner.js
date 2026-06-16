#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const rules = require('./rules/index');

/**
 * OnlyItems 엔터프라이즈 보안 정적 분석기 (Advanced Scanner)
 */
class SecurityScanner {
  constructor(targetDir = process.cwd()) {
    this.targetDir = targetDir;
    this.results = [];
    this.rules = rules;
  }

  scan() {
    console.log('\x1b[33m%s\x1b[0m', '🛡️ OnlyItems 엔터프라이즈 보안 스캔을 시작합니다...');
    console.log('대상 디렉토리:', path.resolve(this.targetDir));
    console.log('--------------------------------------------------');
    
    this.walkDir(this.targetDir);
    this.report();
  }

  walkDir(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fullPath = path.join(dir, item);
      if (fs.statSync(fullPath).isDirectory()) {
        // 패키지 내부의 rules 폴더 스캔 방지 및 일반적인 무시 폴더 설정
        if (!['node_modules', '.git', 'security-scanner', 'coverage', '.nyc_output', 'rules'].includes(item)) {
          this.walkDir(fullPath);
        }
      } else {
        if (['.js', '.ts', '.mjs', '.sql'].includes(path.extname(fullPath))) {
          this.checkFile(fullPath);
        }
      }
    }
  }

  checkFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const relativePath = path.relative(this.targetDir, filePath);

    for (const rule of this.rules) {
      if (rule.excludeFiles && rule.excludeFiles.some(exc => filePath.endsWith(exc))) continue;

      let match;
      const regex = new RegExp(rule.pattern);
      while ((match = regex.exec(content)) !== null) {
        const lineNumber = content.substring(0, match.index).split('\n').length;
        this.results.push({
          ...rule,
          file: relativePath,
          line: lineNumber,
          evidence: match[0].trim().substring(0, 80)
        });
      }
    }
  }

  report() {
    if (this.results.length === 0) {
      console.log('\n\x1b[32m%s\x1b[0m', '✅ [Pass] 모든 코드 레벨 보안 항목을 통과했습니다.');
      return;
    }

    console.log('\n\x1b[31m%s\x1b[0m', `❌ 총 ${this.results.length}건의 보안 위반 사항이 발견되었습니다.\n`);
    
    const grouped = this.results.reduce((acc, curr) => {
      if (!acc[curr.category]) acc[curr.category] = [];
      acc[curr.category].push(curr);
      return acc;
    }, {});

    for (const [category, issues] of Object.entries(grouped)) {
      console.log(`\x1b[1m[대분류: ${category}]\x1b[0m`);
      issues.forEach(issue => {
        console.log(`  \x1b[31m●\x1b[0m \x1b[33m${issue.name}\x1b[0m (${issue.id})`);
        console.log(`    - 위치: ${issue.file}:${issue.line}`);
        console.log(`    - 증거: ${issue.evidence}...`);
        console.log(`    - \x1b[36m권고:\x1b[0m ${issue.bestPractice}`);
      });
      console.log('');
    }

    console.log('\x1b[2m%s\x1b[0m', '* 상세 가이드는 security-scanner/CHECKLIST.md를 참조하세요.');
  }
}

const scanner = new SecurityScanner();
scanner.scan();
