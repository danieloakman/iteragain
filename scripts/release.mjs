import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const level = process.argv[2] ?? 'auto';

if (!['auto', 'major', 'minor', 'patch'].includes(level)) {
  console.error(`Invalid release level "${level}". Use auto, major, minor or patch.`);
  process.exit(1);
}

function run(command) {
  console.log(`$ ${command}`);
  execSync(command, { cwd: root, stdio: 'inherit' });
}

run('bun run check');
run('bun run lint');
run('bun run coverage');

run(`bunx changie batch ${level}`);
run('bunx changie merge');

const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

run('git add package.json CHANGELOG.md .changes');
run(`git commit -m "Upgrade package version to v${version}"`);
run(`git tag v${version}`);
run('git push --follow-tags');
