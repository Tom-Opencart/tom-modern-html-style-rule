#!/usr/bin/env node
// landing/ is published as a single asset directory, so it needs its own
// copy of the design system. This keeps that copy honest.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'tom-modern.css');
const target = path.join(root, 'landing', 'tom-modern.css');
const checkOnly = process.argv.includes('--check');

const sourceCss = readFileSync(source);
const targetCss = readFileSync(target);

if (sourceCss.equals(targetCss)) {
    console.log('landing/tom-modern.css is in sync with tom-modern.css');
    process.exit(0);
}

if (checkOnly) {
    console.error('landing/tom-modern.css differs from tom-modern.css — run: npm run sync:css');
    process.exit(1);
}

writeFileSync(target, sourceCss);
console.log('copied tom-modern.css -> landing/tom-modern.css');
