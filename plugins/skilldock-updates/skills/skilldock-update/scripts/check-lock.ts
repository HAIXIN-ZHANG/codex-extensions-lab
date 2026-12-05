import { randomUUID } from 'node:crypto';
import { mkdir, lstat, readdir, rmdir } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

// A killed background hook cannot run finally. Only reclaim an old empty
// legacy lock or the exact marker of a process known to have exited.
async function reclaim(lock: string) {
  try {
    const info = await lstat(lock);
    if (!info.isDirectory() || Date.now() - info.mtimeMs < 30_000) return false;
    const markers = await readdir(lock);
    if (markers.length > 1) return false;
    if (markers.length) {
      const match = /^([1-9]\d{0,9})-[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.exec(markers[0]);
      if (!match || Number(match[1]) > 2147483647) return false;
      try { process.kill(Number(match[1]), 0); return false; }
      catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ESRCH') return false; }
      await rmdir(join(lock, markers[0]));
    }
    await rmdir(lock);
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') return true;
    if (code === 'ENOTEMPTY' || code === 'ENOTDIR') return false;
    throw error;
  }
}

export async function acquireCheckLock(data: string, wait: boolean) {
  const lock = join(data, '.check-lock');
  const marker = join(lock, process.pid + '-' + randomUUID());
  const deadline = performance.now() + (wait ? 5500 : 0);
  let recovered = false;
  for (;;) {
    try {
      await mkdir(lock, { mode: 0o700 });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
      if (!recovered && await reclaim(lock)) { recovered = true; continue; }
      if (performance.now() >= deadline) return null;
      await delay(50);
      continue;
    }
    try {
      await mkdir(marker, { mode: 0o700 });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
    // A delayed contender may have observed an empty legacy lock just
    // before recovery. Never enter the critical section with two markers.
    if ((await readdir(lock)).length !== 1) {
      await rmdir(marker);
      return null;
    }
    return async () => {
      await rmdir(marker);
      await rmdir(lock);
    };
  }
}
