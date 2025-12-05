let selectedFile = null;

function selectFile() {
    document.getElementById('fileInput').click();
}

document.getElementById('fileInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) {
        selectedFile = null;
        document.getElementById('selectedFileName').textContent = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        selectedFile = {
            name: file.name,
            content: e.target.result.split(',')[1],
            encoding: 'base64'
        };
        document.getElementById('selectedFileName').textContent = `Archivo seleccionado: ${file.name}`;
    };
    reader.readAsDataURL(file);
});

async function saveToFS() {
    let fileName, fileContent, fileEncoding;

    if (selectedFile) {
        fileName = selectedFile.name;
        fileContent = selectedFile.content;
        fileEncoding = selectedFile.encoding;
    } else {
        fileContent = document.getElementById('fileContent').value;
        if (!fileContent) {
            alert('No hay contenido para guardar. Escribe algo o selecciona un archivo.');
            return;
        }
        fileName = `nota-${Date.now()}.txt`;
        fileEncoding = 'utf-8';
    }

    const result = await window.electronAPI.saveFile(fileName, fileContent, fileEncoding);

    if (result.success) {
        alert(`Archivo guardado exitosamente en: \n${result.path}`);

        selectedFile = null;
        document.getElementById('fileInput').value = "";
        document.getElementById('selectedFileName').textContent = "";
        document.getElementById('fileContent').value = "";
    } else {
        alert(`Error al guardar el archivo: ${result.error}`);
    }
}

window.selectFile = selectFile;
window.saveToFS = saveToFS;