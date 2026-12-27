// Stage only public files. Never deploy the repository root or change GitHub Pages.
import { copyFileSync, lstatSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const output = '.wrangler/happyc-static';
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

function stage(path) {
  const source = path;
  if (!lstatSync(source).isFile()) throw new Error('Expected regular file: ' + source);
  const dest = join(output, path);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(source, dest);
}

stage('index.html');

writeFileSync(join(output, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
`);
