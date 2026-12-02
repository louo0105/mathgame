import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ensureExamBankBuilt } from './scripts/build-exam-bank.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');

const bankUpdated = ensureExamBankBuilt(false);
if (bankUpdated || !fs.existsSync(path.join(distDir, 'index.html'))) {
  console.log('正在建置／同步最新遊戲與考古題庫...');
  execSync('npm.cmd run build', { cwd: __dirname, stdio: 'inherit' });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

let browserOpened = false;
function openBrowser(url) {
  if (browserOpened) return;
  browserOpened = true;
  if (process.platform === 'win32') {
    spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
  }
}

function checkExistingGameServer(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${port}/`, { timeout: 600 }, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk.toString();
        if (body.length > 2048) req.destroy();
      });
      res.on('end', () => resolve(body.includes('望嘉國小學習扶助遊戲系統') || body.includes('麥塊勇者鬥惡龍 3D')));
      res.on('close', () => resolve(body.includes('望嘉國小學習扶助遊戲系統') || body.includes('麥塊勇者鬥惡龍 3D')));
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });
}

const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];
  const safePath = path.normalize(reqPath === '/' ? '/index.html' : reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(distDir, safePath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

const START_PORT = 4173;

function listenOn(port) {
  // Remove stale 'listening' listeners from failed EADDRINUSE attempts
  server.removeAllListeners('listening');
  server.once('error', (err) => {
    server.removeAllListeners('listening');
    if (err.code === 'EADDRINUSE') {
      listenOn(port + 1);
    } else {
      console.error(err);
      process.exit(1);
    }
  });
  server.once('listening', () => {
    const url = `http://127.0.0.1:${port}/?autostart=1`;
    console.log(`望嘉國小學習扶助遊戲系統已啟動：${url}`);
    console.log('（請勿關閉此視窗，關閉視窗將停止本地遊戲伺服器）');
    openBrowser(url);
  });
  server.listen(port, '127.0.0.1');
}

async function main() {
  if (await checkExistingGameServer(START_PORT)) {
    const url = `http://127.0.0.1:${START_PORT}/?autostart=1`;
    console.log(`偵測到遊戲伺服器已在執行，直接為您開啟：${url}`);
    openBrowser(url);
    return;
  }
  listenOn(START_PORT);
}

main();
