import { spawn } from 'node:child_process';

const port = process.env.PORT || '3000';
const child =
  process.platform === 'win32'
    ? spawn('cmd.exe', ['/d', '/s', '/c', `npx vite --port ${port} --host 0.0.0.0`], {
        stdio: 'inherit',
      })
    : spawn('npx', ['vite', '--port', port, '--host', '0.0.0.0'], {
        stdio: 'inherit',
      });

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
