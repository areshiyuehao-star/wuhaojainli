// Versioned, local-only transfer between browsers. Media files stay in assets.
(() => {
  const picker = document.getElementById("backup-file");
  const themeKey = "wuhao-prototype-theme";
  const keys = [editStorageKey, photoStorageKey, themeKey];
  const snapshot = () => keys.map(key => localStorage.getItem(key));
  const format = "wuhao-portfolio-v1";
  document.getElementById("backup").onclick = () => {
    if (!editMode) return;
    const [, photo] = snapshot();
    const data = {format, edits: readEdits(), photo, theme: root.dataset.theme};
    const link = document.createElement("a");
    link.download = "wuhao-" + Date.now() + ".json";
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data)], {type:"application/json"}));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  };

  const record = value => value && typeof value === "object" && !Array.isArray(value);
  const customId = /^custom-box-\d+-\d+$/;
  const properties = Object.keys(getStyleFromElement(document.body));
  function validEntry(entry) {
    if (!record(entry)) return false;
    for (const key of ["text","left","top","href"]) {
      if (key in entry && typeof entry[key] !== "string") return false;
    }
    if (entry.href && !["https:", "http:", "mailto:", "tel:"].includes(
      new URL(entry.href, "https://example.org").protocol)) return false;
    return !("style" in entry) || (record(entry.style) &&
      Object.entries(entry.style).every(([k,v]) => properties.includes(k) && typeof v === "string"));
  }
  function valid(data) {
    if (data?.format !== format || !record(data.edits) ||
        !["light","dark"].includes(data.theme)) return false;
    if (data.photo !== null && (typeof data.photo !== "string" ||
        !/^data:image\/(png|jpeg|jpg|webp|avif|gif);base64,[a-z0-9+/]+=*$/i.test(data.photo))) return false;
    return Object.entries(data.edits).every(([key,value]) => {
      if (key === "customBoxes") return Array.isArray(value) &&
        value.every(box => validEntry(box) && typeof box.id === "string" && customId.test(box.id));
      return (/^(editable|layout)-\d+$/.test(key) || customId.test(key)) && validEntry(value);
    });
  }
  function replace(values) {
    keys.forEach(key => localStorage.removeItem(key));
    values.forEach((value,i) => {
      if (value !== null) localStorage.setItem(keys[i], value);
    });
  }
  document.getElementById("restore").onclick = () => { if (editMode) picker.click(); };
  picker.onchange = async () => {
    const file = picker.files[0];
    picker.value = "";
    if (!file || !editMode) return;
    let data;
    try {
      if (file.size > 12000000) throw Error();
      data = JSON.parse(await file.text());
      if (!valid(data)) throw Error();
    } catch {
      return showToast("无法读取备份，请选择本站导出的有效 JSON 文件。");
    }
    if (!confirm("导入将替换此浏览器的编辑记录、头像和主题。建议先备份。继续吗？")) return;
    const before = snapshot();
    try {
      replace([JSON.stringify(data.edits),data.photo,data.theme]);
    } catch {
      replace(before);
      return showToast("存储空间不足，已恢复原记录。");
    }
    location.reload();
  };
})();
