(() => {
  const oldProjectPath = "/yara-demon-hunter";
  const currentPath = window.location.pathname;

  if (currentPath === oldProjectPath || currentPath.startsWith(`${oldProjectPath}/`)) {
    window.location.replace("https://yara-demon-hunter.github.io/");
  }
})();

// Links externos abrem em outra aba, sem tirar o visitante deste site.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a[href]").forEach((link) => {
    const isExternal = link.hostname && link.hostname !== window.location.hostname;
    const isWebLink = link.protocol === "http:" || link.protocol === "https:";
    if (isExternal && isWebLink) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
});
