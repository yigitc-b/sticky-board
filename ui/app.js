const notesContainer = document.getElementById("notesContainer");
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const imageFileInput = document.getElementById("imageFileInput");

const langLabel = document.getElementById("langLabel");
const langSelect = document.getElementById("langSelect");

const confirmModal = document.getElementById("confirmModal");
const confirmTitle = document.getElementById("confirmTitle");
const confirmDesc = document.getElementById("confirmDesc");
const cancelClearBtn = document.getElementById("cancelClearBtn");
const confirmClearBtn = document.getElementById("confirmClearBtn");

const translations = {
  tr: {
    htmlLang: "tr",
    pageTitle: "StickyBoard",
    langLabel: "Dil",
    addNote: "+ Yeni Not Ekle",
    addImage: "+ Resim Ekle",
    clearAll: "Tümünü Temizle",
    confirmTitle: "Panoyu Temizle",
    confirmDesc: "Tüm notlar ve eklenen resimler kalıcı olarak silinecek. Devam etmek istiyor musun?",
    cancel: "Vazgeç",
    confirmDelete: "Evet, Tümünü Sil",
    defaultNoteTitle: (n) => `Not ${n}`,
    untitledNote: "Başlıksız Not",
    untitledImage: "Başlıksız Görsel",
    fallbackImageName: "Görsel",
    notePlaceholder: "Buraya yaz...",
    editTitleHint: "Başlığı düzenlemek için tıkla",
    deleteNoteHint: "Notu Sil",
    deleteImageHint: "Resmi Sil",
    resizeHint: "Boyutlandır"
  },
  en: {
    htmlLang: "en",
    pageTitle: "StickyBoard",
    langLabel: "Lang",
    addNote: "+ New Note",
    addImage: "+ Add Image",
    clearAll: "Clear All",
    confirmTitle: "Clear Board",
    confirmDesc: "All notes and added images will be permanently removed. Do you want to continue?",
    cancel: "Cancel",
    confirmDelete: "Yes, Delete All",
    defaultNoteTitle: (n) => `Note ${n}`,
    untitledNote: "Untitled Note",
    untitledImage: "Untitled Image",
    fallbackImageName: "Image",
    notePlaceholder: "Write here...",
    editTitleHint: "Click to edit title",
    deleteNoteHint: "Delete Note",
    deleteImageHint: "Delete Image",
    resizeHint: "Resize"
  },
  ru: {
    htmlLang: "ru",
    pageTitle: "StickyBoard",
    langLabel: "Язык",
    addNote: "+ Новая заметка",
    addImage: "+ Добавить фото",
    clearAll: "Очистить всё",
    confirmTitle: "Очистить доску",
    confirmDesc: "Все заметки и добавленные изображения будут удалены безвозвратно. Продолжить?",
    cancel: "Отмена",
    confirmDelete: "Да, удалить всё",
    defaultNoteTitle: (n) => `Заметка ${n}`,
    untitledNote: "Без названия",
    untitledImage: "Без названия",
    fallbackImageName: "Изображение",
    notePlaceholder: "Введите текст...",
    editTitleHint: "Нажмите, чтобы изменить заголовок",
    deleteNoteHint: "Удалить заметку",
    deleteImageHint: "Удалить изображение",
    resizeHint: "Изменить размер"
  }
};

const themes = [
  "theme-amber",
  "theme-cyan",
  "theme-rose",
  "theme-mint",
  "theme-lavender"
];

let currentLang = "tr";
let topZ = 10;
let noteCounter = 0;

function t() {
  return translations[currentLang] || translations.tr;
}

function applyLanguageTexts() {
  const dict = t();
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.pageTitle;
  langLabel.textContent = dict.langLabel;
  addNoteBtn.textContent = dict.addNote;
  addImageBtn.textContent = dict.addImage;
  clearAllBtn.textContent = dict.clearAll;
  confirmTitle.textContent = dict.confirmTitle;
  confirmDesc.textContent = dict.confirmDesc;
  cancelClearBtn.textContent = dict.cancel;
  confirmClearBtn.textContent = dict.confirmDelete;
  langSelect.value = currentLang;
}

function loadNotes() {
  const saved = window.stickyBoard ? window.stickyBoard.loadState() : [];
  return Array.isArray(saved) ? saved : [];
}

function loadImages() {
  const saved = window.stickyBoard ? window.stickyBoard.loadImages() : [];
  return Array.isArray(saved) ? saved : [];
}

let notesData = loadNotes();
let imagesData = loadImages();

function saveNotes() {
  if (window.stickyBoard) {
    window.stickyBoard.saveState(notesData);
  }
}

function saveImages() {
  if (window.stickyBoard) {
    window.stickyBoard.saveImages(imagesData);
  }
}

function createNewNoteItem() {
  const dict = t();
  noteCounter += 1;
  const theme = themes[(notesData.length + noteCounter - 1) % themes.length];
  const w = 380;
  const h = 360;

  const maxX = Math.max(20, window.innerWidth - w - 20);
  const maxY = Math.max(60, window.innerHeight - h - 20);

  const offset = (notesData.length * 36) % 240;
  const x = Math.min(maxX, 60 + offset);
  const y = Math.min(maxY, 80 + ((notesData.length * 28) % 140));

  return {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: dict.defaultNoteTitle(notesData.length + 1),
    theme,
    x,
    y,
    w,
    h,
    text: ""
  };
}

function createNewImageItem(src, fileName) {
  const dict = t();
  const w = 360;
  const h = 280;

  const maxX = Math.max(20, window.innerWidth - w - 20);
  const maxY = Math.max(60, window.innerHeight - h - 20);

  const offset = (imagesData.length * 42) % 280;
  const x = Math.min(maxX, 120 + offset);
  const y = Math.min(maxY, 95 + ((imagesData.length * 32) % 150));

  const cleanTitle = (fileName || dict.fallbackImageName)
    .replace(/\.[^/.]+$/, "")
    .slice(0, 32);

  return {
    id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: cleanTitle || dict.fallbackImageName,
    src,
    x,
    y,
    w,
    h
  };
}

function deleteNoteById(id) {
  notesData = notesData.filter((note) => note.id !== id);
  saveNotes();
  renderBoard();
}

function deleteImageById(id) {
  imagesData = imagesData.filter((img) => img.id !== id);
  saveImages();
  renderBoard();
}

function attachDragBehavior(cardEl, handleEl, item, onSave) {
  handleEl.addEventListener("pointerdown", (e) => {
    if (
      e.target.closest(".delete-btn") ||
      e.target.classList.contains("note-title-input") ||
      e.target.classList.contains("image-title-input")
    ) {
      return;
    }

    e.preventDefault();
    topZ += 1;
    cardEl.style.zIndex = topZ;
    cardEl.classList.add("dragging");

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = item.x;
    const origY = item.y;

    handleEl.setPointerCapture(e.pointerId);

    const onMove = (moveEvent) => {
      const maxX = Math.max(0, window.innerWidth - cardEl.offsetWidth);
      const maxY = Math.max(0, window.innerHeight - cardEl.offsetHeight);
      item.x = Math.max(0, Math.min(maxX, origX + (moveEvent.clientX - startX)));
      item.y = Math.max(0, Math.min(maxY, origY + (moveEvent.clientY - startY)));
      cardEl.style.left = `${item.x}px`;
      cardEl.style.top = `${item.y}px`;
    };

    const onUp = () => {
      cardEl.classList.remove("dragging");
      handleEl.removeEventListener("pointermove", onMove);
      handleEl.removeEventListener("pointerup", onUp);
      onSave();
    };

    handleEl.addEventListener("pointermove", onMove);
    handleEl.addEventListener("pointerup", onUp);
  });
}

function attachResizeBehavior(cardEl, resizeHandle, item, minW, minH, onSave) {
  resizeHandle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    e.preventDefault();
    topZ += 1;
    cardEl.style.zIndex = topZ;

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = cardEl.offsetWidth;
    const origH = cardEl.offsetHeight;

    resizeHandle.setPointerCapture(e.pointerId);

    const onResize = (moveEvent) => {
      const maxW = Math.max(minW, window.innerWidth - item.x);
      const maxH = Math.max(minH, window.innerHeight - item.y);
      item.w = Math.max(minW, Math.min(maxW, origW + (moveEvent.clientX - startX)));
      item.h = Math.max(minH, Math.min(maxH, origH + (moveEvent.clientY - startY)));
      cardEl.style.width = `${item.w}px`;
      cardEl.style.height = `${item.h}px`;
    };

    const onEnd = () => {
      resizeHandle.removeEventListener("pointermove", onResize);
      resizeHandle.removeEventListener("pointerup", onEnd);
      onSave();
    };

    resizeHandle.addEventListener("pointermove", onResize);
    resizeHandle.addEventListener("pointerup", onEnd);
  });
}

function startEditableTitle(headerEl, titleEl, item, options) {
  const dict = t();
  const { titleClass, inputClass, fallbackTitle, onSave, onUpdated } = options;
  if (headerEl.querySelector(`.${inputClass}`)) return;

  const input = document.createElement("input");
  input.type = "text";
  input.className = inputClass;
  input.value = item.title;
  input.maxLength = 40;
  input.spellcheck = false;

  titleEl.replaceWith(input);
  input.focus();
  input.select();

  let finished = false;
  const commit = () => {
    if (finished) return;
    finished = true;
    const trimmed = input.value.trim();
    item.title = trimmed || fallbackTitle;
    onSave();

    const nextTitleEl = document.createElement("span");
    nextTitleEl.className = titleClass;
    nextTitleEl.title = dict.editTitleHint;
    nextTitleEl.textContent = item.title;

    if (typeof onUpdated === "function") {
      onUpdated(item.title);
    }

    input.replaceWith(nextTitleEl);
    attachEditableTitleEvents(headerEl, nextTitleEl, item, options);
  };

  input.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
  });

  input.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      input.value = item.title;
      commit();
    }
  });

  input.addEventListener("blur", commit);
}

function attachEditableTitleEvents(headerEl, titleEl, item, options) {
  titleEl.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
  });

  titleEl.addEventListener("click", (e) => {
    e.stopPropagation();
    startEditableTitle(headerEl, titleEl, item, options);
  });
}

function renderNotes() {
  const dict = t();

  notesData.forEach((item, index) => {
    const note = document.createElement("article");
    note.className = `note ${item.theme}`;
    note.style.left = `${item.x}px`;
    note.style.top = `${item.y}px`;
    note.style.width = `${item.w}px`;
    note.style.height = `${item.h}px`;
    note.style.zIndex = index + 1;

    note.innerHTML = `
      <div class="note-header">
        <span class="note-title"></span>
        <button type="button" class="delete-btn">×</button>
      </div>
      <textarea class="note-body" spellcheck="false"></textarea>
      <div class="resize-handle"></div>
    `;

    const header = note.querySelector(".note-header");
    const titleEl = note.querySelector(".note-title");
    const deleteBtn = note.querySelector(".delete-btn");
    const textarea = note.querySelector(".note-body");
    const resizeHandle = note.querySelector(".resize-handle");

    titleEl.textContent = item.title;
    titleEl.title = dict.editTitleHint;
    deleteBtn.title = dict.deleteNoteHint;
    deleteBtn.setAttribute("aria-label", dict.deleteNoteHint);
    textarea.placeholder = dict.notePlaceholder;
    textarea.value = item.text;
    resizeHandle.title = dict.resizeHint;

    attachEditableTitleEvents(header, titleEl, item, {
      titleClass: "note-title",
      inputClass: "note-title-input",
      fallbackTitle: dict.untitledNote,
      onSave: saveNotes
    });

    note.addEventListener("pointerdown", () => {
      topZ += 1;
      note.style.zIndex = topZ;
    });

    deleteBtn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
    });

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteNoteById(item.id);
    });

    textarea.addEventListener("input", () => {
      item.text = textarea.value;
      saveNotes();
    });

    attachDragBehavior(note, header, item, saveNotes);
    attachResizeBehavior(note, resizeHandle, item, 240, 200, saveNotes);

    notesContainer.appendChild(note);
  });
}

function renderImages() {
  const dict = t();

  imagesData.forEach((imgItem, index) => {
    const card = document.createElement("article");
    card.className = "image-card";
    card.style.left = `${imgItem.x}px`;
    card.style.top = `${imgItem.y}px`;
    card.style.width = `${imgItem.w}px`;
    card.style.height = `${imgItem.h}px`;
    card.style.zIndex = notesData.length + index + 1;

    card.innerHTML = `
      <div class="image-header">
        <span class="image-title"></span>
        <button type="button" class="delete-btn">×</button>
      </div>
      <div class="image-body">
        <img class="image-content" alt="" draggable="false" />
      </div>
      <div class="resize-handle"></div>
    `;

    const header = card.querySelector(".image-header");
    const titleEl = card.querySelector(".image-title");
    const deleteBtn = card.querySelector(".delete-btn");
    const imgEl = card.querySelector(".image-content");
    const resizeHandle = card.querySelector(".resize-handle");

    titleEl.textContent = imgItem.title;
    titleEl.title = dict.editTitleHint;
    deleteBtn.title = dict.deleteImageHint;
    deleteBtn.setAttribute("aria-label", dict.deleteImageHint);
    imgEl.src = imgItem.src;
    imgEl.alt = imgItem.title;
    resizeHandle.title = dict.resizeHint;

    attachEditableTitleEvents(header, titleEl, imgItem, {
      titleClass: "image-title",
      inputClass: "image-title-input",
      fallbackTitle: dict.untitledImage,
      onSave: saveImages,
      onUpdated: (newTitle) => {
        imgEl.alt = newTitle;
      }
    });

    card.addEventListener("pointerdown", () => {
      topZ += 1;
      card.style.zIndex = topZ;
    });

    deleteBtn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
    });

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteImageById(imgItem.id);
    });

    attachDragBehavior(card, header, imgItem, saveImages);
    attachResizeBehavior(card, resizeHandle, imgItem, 180, 150, saveImages);

    notesContainer.appendChild(card);
  });
}

function renderBoard() {
  applyLanguageTexts();
  notesContainer.innerHTML = "";
  renderNotes();
  renderImages();
}

function openClearModal() {
  if (notesData.length === 0 && imagesData.length === 0) return;
  confirmModal.hidden = false;
  confirmClearBtn.focus();
}

function closeClearModal() {
  confirmModal.hidden = true;
}

langSelect.addEventListener("change", async () => {
  const selected = langSelect.value;
  if (!translations[selected]) return;
  currentLang = selected;
  if (window.stickyBoard && typeof window.stickyBoard.setConfig === "function") {
    await window.stickyBoard.setConfig({ lang: currentLang });
  }
  renderBoard();
});

addNoteBtn.addEventListener("click", () => {
  const newNote = createNewNoteItem();
  notesData.push(newNote);
  saveNotes();
  renderBoard();
});

addImageBtn.addEventListener("click", () => {
  imageFileInput.value = "";
  imageFileInput.click();
});

imageFileInput.addEventListener("change", () => {
  const file = imageFileInput.files && imageFileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result !== "string") return;
    const newImg = createNewImageItem(reader.result, file.name);
    imagesData.push(newImg);
    saveImages();
    renderBoard();
  };
  reader.readAsDataURL(file);
});

clearAllBtn.addEventListener("click", openClearModal);

cancelClearBtn.addEventListener("click", closeClearModal);

confirmClearBtn.addEventListener("click", () => {
  notesData = [];
  imagesData = [];
  saveNotes();
  saveImages();
  closeClearModal();
  renderBoard();
});

confirmModal.addEventListener("click", (e) => {
  if (e.target === confirmModal) {
    closeClearModal();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !confirmModal.hidden) {
    closeClearModal();
  }
});

window.addEventListener("resize", () => {
  notesData.forEach((item) => {
    item.x = Math.min(item.x, Math.max(0, window.innerWidth - item.w));
    item.y = Math.min(item.y, Math.max(0, window.innerHeight - item.h));
  });
  imagesData.forEach((item) => {
    item.x = Math.min(item.x, Math.max(0, window.innerWidth - item.w));
    item.y = Math.min(item.y, Math.max(0, window.innerHeight - item.h));
  });
  renderBoard();
});

(async function initBoard() {
  if (window.stickyBoard && typeof window.stickyBoard.getConfig === "function") {
    const cfg = await window.stickyBoard.getConfig();
    if (cfg && translations[cfg.lang]) {
      currentLang = cfg.lang;
    }
  }
  renderBoard();
})();