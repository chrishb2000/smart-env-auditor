import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron';
import * as path from 'path';
import { scanEnvFile } from './scanner';
import { generateEnvExample } from './generator';
import { validateEnvSync } from './validator';

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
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

  // Open external links (like PayPal and Website) in default browser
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
