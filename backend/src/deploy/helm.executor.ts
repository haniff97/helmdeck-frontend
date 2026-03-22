import { Injectable, Logger } from '@nestjs/common';
import { execFile } from 'child_process';
import { promisify } from 'util';

const exec = promisify(execFile);

@Injectable()
export class HelmExecutor {
  private readonly logger = new Logger(HelmExecutor.name);

  async upgrade(opts: {
    release: string;
    chart: string;
    namespace: string;
    set?: Record<string, string>;
  }): Promise<{ stdout: string; duration: number }> {
    const start = Date.now();
    const args = [
      'upgrade', '--install', opts.release, opts.chart,
      '--namespace', opts.namespace,
      '--create-namespace',
      '--atomic',
      '--timeout', '3m',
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
  }

  async rollback(release: string, namespace: string): Promise<string> {
    const { stdout } = await exec('helm', [
      'rollback', release, '--namespace', namespace, '--wait',
    ]);
    return stdout;
  }
}
