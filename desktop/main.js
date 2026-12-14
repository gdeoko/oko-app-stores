// OKO для компьютера: окно приложения https://app.okoteam.top (14.12.2026)
const { app, BrowserWindow, shell, Menu, nativeTheme } = require('electron');
const path = require('path');
const START = 'https://app.okoteam.top/';
const OWN = /^https:\/\/([a-z0-9-]+\.)?okoteam\.top(\/|$)/i;
let win;
function create() {
  win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 380, minHeight: 600, title: 'OKO', show: false,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#0b0d0a' : '#f8faf5',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: true }
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => { if (OWN.test(url)) { win.loadURL(url); } else { shell.openExternal(url); } return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!OWN.test(url)) { e.preventDefault(); shell.openExternal(url); } });
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => { if (isMain && code !== -3) win.loadFile(path.join(__dirname, 'offline.html')); });
  win.loadURL(START);
}
const lock = app.requestSingleInstanceLock();
if (!lock) app.quit(); else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => { if (process.platform !== 'darwin') Menu.setApplicationMenu(null); create(); });
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) create(); });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
