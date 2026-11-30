(() => {
  const doc = document;
  const lang = doc.documentElement.lang || "en";
  const toast = doc.getElementById("toast");
  let toastTimer = null;

  const MESSAGES = {
    en: {
      copied: "Copied",
      copied_toast: "Copied to clipboard",
      copy_failed: "Could not copy",
    },
    es: {
      copied: "Copiado",
      copied_toast: "Copiado al portapapeles",
      copy_failed: "No se pudo copiar",
    },
    "pt-BR": {
      copied: "Copiado",
      copied_toast: "Copiado para a área de transferência",
      copy_failed: "Não foi possível copiar",
    },
    fr: {
      copied: "Copié",
      copied_toast: "Copié dans le presse-papiers",
      copy_failed: "Impossible de copier",
    },
    de: {
      copied: "Kopiert",
      copied_toast: "In die Zwischenablage kopiert",
      copy_failed: "Kopieren fehlgeschlagen",
    },
    it: {
      copied: "Copiato",
      copied_toast: "Copiato negli appunti",
      copy_failed: "Impossibile copiare",
    },
    ja: {
      copied: "コピーしました",
      copied_toast: "クリップボードにコピーしました",
      copy_failed: "コピーできませんでした",
    },
    "zh-CN": {
      copied: "已复制",
      copied_toast: "已复制到剪贴板",
      copy_failed: "无法复制",
    },
    "zh-TW": {
      copied: "已複製",
      copied_toast: "已複製到剪貼簿",
      copy_failed: "無法複製",
    },
    ko: {
      copied: "복사됨",
      copied_toast: "클립보드에 복사됨",
      copy_failed: "복사할 수 없습니다",
    },
  };

  const messages = MESSAGES[lang] || MESSAGES.en;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  };

  const languageSelect = doc.getElementById("language-select");
  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      if (languageSelect.value) {
        window.location.assign(languageSelect.value);
      }
    });
  }

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "copy-helper";
    doc.body.appendChild(area);
    area.select();
    const ok = doc.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy failed");
  };

  doc.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const label = button.querySelector(".copy-label") || button;
      const original = label.textContent;
      try {
        await copyText(button.dataset.copy || "");
        label.textContent = messages.copied;
        showToast(messages.copied_toast);
        setTimeout(() => { label.textContent = original; }, 1600);
      } catch {
        showToast(messages.copy_failed);
      }
    });
  });
})();
