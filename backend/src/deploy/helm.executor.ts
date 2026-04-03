import { Injectable, Logger } from '@nestjs/common';
import { execFile, exec as execCb } from 'child_process';
import { promisify } from 'util';
import { mkdtemp, rm } from 'fs/promises';
import { tmpdir } from 'os';
import { join } from 'path';

const exec = promisify(execFile);
const shell = promisify(execCb);

@Injectable()
export class HelmExecutor {
  private readonly logger = new Logger(HelmExecutor.name);

  async upgrade(opts: {
    release: string;
    chart: string;
    namespace: string;
    repo: string;
    commitSha: string;
    set?: Record<string, string>;
  }): Promise<{ stdout: string; duration: number }> {
    const start = Date.now();

    // clone repo to temp dir
    const tmpDir = await mkdtemp(join(tmpdir(), 'helmdeck-'));
    this.logger.log(`Cloning ${opts.repo} into ${tmpDir}`);

    try {
      await shell(
        `git clone --depth 1 https://github.com/${opts.repo}.git ${tmpDir}`,
      );

      const chartPath = join(tmpDir, opts.chart);
      const args = [
        'upgrade',
        '--install',
        opts.release,
        chartPath,
        '--namespace',
        opts.namespace,
        '--create-namespace',
        '--atomic',
        '--timeout',
        '3m',
        '--wait',
      ];

      if (opts.set) {
        for (const [k, v] of Object.entries(opts.set)) {
          args.push('--set', `${k}=${v}`);
        }
      }

      this.logger.log(`helm ${args.join(' ')}`);
      const { stdout } = await exec('helm', args);
      return { stdout, duration: Date.now() - start };
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  }

  async rollback(release: string, namespace: string): Promise<string> {
    const { stdout } = await exec('helm', [
      'rollback',
      release,
      '--namespace',
      namespace,
      '--wait',
    ]);
    return stdout;
  }
}
