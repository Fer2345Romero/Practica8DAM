const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    saveFile: (filename, content, encoding) => ipcRenderer.invoke('fs:save', filename, content, encoding)
});