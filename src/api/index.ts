import { ipcRenderer } from "electron";

export default {
    openFile: () => ipcRenderer.invoke('dialog:openFile'),
    onReadFileContents: (callback: (content: string, error: NodeJS.ErrnoException) => void) => ipcRenderer.on('file-contents', (_event, content, error) => callback(content, error)),
    requestReadFileContents: (path: string) => ipcRenderer.send('read-file-contents', path)
}