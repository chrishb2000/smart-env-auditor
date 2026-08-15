import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { scanEnvFile, scanFolder } from './scanner';
import { generateEnvExample } from './generator';
import { validateEnvSync } from './validator';

// Completely suppress Chromium GPU driver warnings and set log level to quiet
app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('disable-software-rasterizer');
app.commandLine.appendSwitch('disable-gpu-compositing');
app.commandLine.appendSwitch('disable-gpu-rasterization');
app.commandLine.appendSwitch('disable-gpu-sandbox');
app.commandLine.appendSwitch('disable-accelerated-2d-canvas');
app.commandLine.appendSwitch('use-gl', 'disabled');
app.commandLine.appendSwitch('log-level', '3');

// Redirect user data directory to avoid Windows AppData lock issues
try {
  const customUserData = path.join(__dirname, '../.electron-userdata');
  if (!fs.existsSync(customUserData)) {
    fs.mkdirSync(customUserData, { recursive: true });
  }
  app.setPath('userData', customUserData);
} catch (e) {
  // Fallback to default if error
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 850,
    show: false,
    title: 'Smart Env Auditor - Christian Herencia',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, '../public/index.html'));

  mainWindow.once('ready-to-show', () => {
    mainWindow.maximize();
    mainWindow.show();
  });

  // Open external links (PayPal, Christian Herencia site) safely in browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC Handlers
ipcMain.handle('select-folder', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openDirectory']
  });
  if (canceled || filePaths.length === 0) return null;
  return filePaths[0];
});

ipcMain.handle('scan-folder', async (_, folderPath: string) => {
  try {
    return { success: true, data: scanFolder(folderPath) };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('select-file', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Environment Files', extensions: ['env', 'example', 'local', 'txt'] }]
  });
  if (canceled || filePaths.length === 0) return null;
  return filePaths[0];
});

ipcMain.handle('scan-file', async (_, filePath: string) => {
  try {
    return { success: true, data: scanEnvFile(filePath) };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('generate-example', async (_, sourcePath: string) => {
  try {
    const createdPath = generateEnvExample(sourcePath);
    return { success: true, createdPath };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('validate-sync', async (_, envPath: string, examplePath: string) => {
  try {
    return { success: true, data: validateEnvSync(envPath, examplePath) };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});
