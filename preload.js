import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("desktop", {
  info: () => "JSAU Desktop prêt"
});

