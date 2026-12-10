import fs from 'node:fs';
import path from 'node:path';

// True if a file exists in /public (build-time check, keeps links from breaking).
export const publicFileExists = (relative: string) =>
  fs.existsSync(path.join(process.cwd(), 'public', relative));
