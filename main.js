const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs').promises;

const filesDir = path.join(app.getPath('userData'), 'user-files');

let mainWindow;

function createWindow() {
    fs.mkdir(filesDir, { recursive: true }).catch(console.error);

    mainWindow = new BrowserWindow({
        width: 1000,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    mainWindow.loadFile('index.html');
}

// Guardar un archivo (texto o binario)
ipcMain.handle('fs:save', async (event, filename, content, encoding = 'utf-8') => {
    try {
        const filePath = path.join(filesDir, filename);
        if (encoding === 'base64') {
            const buffer = Buffer.from(content, 'base64');
            await fs.writeFile(filePath, buffer);
        } else {
            await fs.writeFile(filePath, content, encoding);
        }
        return { success: true, path: filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});


app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});