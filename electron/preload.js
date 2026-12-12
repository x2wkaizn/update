const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('s1z', {
  version: () => ipcRenderer.invoke('app:version'),
  name: () => ipcRenderer.invoke('app:name'),
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close: () => ipcRenderer.send('window:close')
});
