import { app, BrowserWindow } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600
  });

  win.loadFile(path.join(__dirname, "test.html"));
  win.webContents.openDevTools();

  win.webContents.on("did-finish-load", () => {
        console.log("✅ WebApp chargée dans Electron (headless)");
  });

  win.webContents.on("did-fail-load", (_, code, desc) => {
       console.error("❌ Erreur chargement", code, desc);
  });

}

app.whenReady().then(createWindow);

