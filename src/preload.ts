import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  selectFile: () => ipcRenderer.invoke('select-file'),
  scanFile: (filePath: string) => ipcRenderer.invoke('scan-file', filePath),
  generateExample: (sourcePath: string) => ipcRenderer.invoke('generate-example', sourcePath),
  validateSync: (envPath: string, examplePath: string) => ipcRenderer.invoke('validate-sync', envPath, examplePath)
});
