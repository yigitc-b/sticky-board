const { contextBridge, ipcRenderer } = require("electron");

const NOTES_STORAGE_KEY = "stickyboard_notes_v1";
const IMAGES_STORAGE_KEY = "stickyboard_images_v1";

contextBridge.exposeInMainWorld("stickyBoard", {
  appInfo: {
    name: "StickyBoard",
    version: "1.0.0"
  },
  getConfig: () => ipcRenderer.invoke("config:get"),
  setConfig: (nextPartial) => ipcRenderer.invoke("config:set", nextPartial),
  loadState: () => {
    try {
      const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  },
  saveState: (data) => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  },
  loadImages: () => {
    try {
      const raw = window.localStorage.getItem(IMAGES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  },
  saveImages: (data) => {
    try {
      window.localStorage.setItem(IMAGES_STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  },
  clearState: () => {
    try {
      window.localStorage.removeItem(NOTES_STORAGE_KEY);
      window.localStorage.removeItem(IMAGES_STORAGE_KEY);
      return true;
    } catch (_) {
      return false;
    }
  }
});