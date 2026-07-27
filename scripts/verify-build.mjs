import { access } from 'node:fs/promises';
import { constants } from 'node:fs';

const requiredBuildFiles = [
  'dist/index.js',
  'dist/index.d.ts',
];

const missingFiles = [];

for (const file of requiredBuildFiles) {
  try {
    await access(file, constants.R_OK);
  } catch {
    missingFiles.push(file);
  }
}

if (missingFiles.length > 0) {
  throw new Error(`Build verification failed; missing required file(s): ${missingFiles.join(', ')}`);
}
