import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { styleText } from 'node:util';

export type MessageType = 'info' | 'success' | 'warn' | 'error' | 'plain';

export class ConsolePrompt {
  private rl: readline.Interface;

  constructor() {
    this.rl = readline.createInterface({ input, output });
    this.rl.on('SIGINT', () => {
      this.handleExit();
    });
  }

  private handleExit(): void {
    output.write('\x1b[0m\n');
    console.log(styleText('yellow', 'App is closed.'));
    this.close();
    process.exit(0);
  }

  async ask<T = string>(
    question: string,
    parser?: (answer: string) => T
  ): Promise<T> {
    const badge = styleText(['bgCyan', 'black', 'bold'], ' ? ');
    const styledQuestion = styleText(['cyan', 'bold'], question);
    const arrow = styleText('gray', '› ');

    const rawAnswer = await this.rl.question(
      `\n${badge} ${styledQuestion}\n${arrow}\x1b[32m`
    );

    output.write('\x1b[0m');

    const trimmed = rawAnswer.trim();

    if (parser) {
      try {
        return parser(trimmed);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Invalid input';
        console.error(styleText(['red', 'bold'], `✖ Error: ${message}`));
        throw err;
      }
    }

    return trimmed as unknown as T;
  }

  print(message: string, type: MessageType = 'plain'): void {
    switch (type) {
      case 'info':
        console.log(`${styleText(['blue', 'bold'], 'ℹ')} ${styleText('blue', message)}`);
        break;
      case 'success':
        console.log(`${styleText(['green', 'bold'], '✔')} ${styleText('green', message)}`);
        break;
      case 'warn':
        console.log(`${styleText(['yellow', 'bold'], '⚠')} ${styleText('yellow', message)}`);
        break;
      case 'error':
        console.error(`${styleText(['red', 'bold'], '✖')} ${styleText('red', message)}`);
        break;
      default:
        console.log(message);
    }
  }

  close(): void {
    this.rl.close();
  }
}