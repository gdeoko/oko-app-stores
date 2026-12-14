// Признак для сайта: открыт в приложении OKO для компьютера
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('okoDesktop', { platform: process.platform, version: '1.1.0' });
