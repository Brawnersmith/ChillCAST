(function() {
  if (window.hasRunChillCAST) return;
  window.hasRunChillCAST = true;

  console.log("ChillCAST fully injected.");

  const toolbar = document.querySelector('.ytp-right-controls');
  if (!toolbar) return;

  function createButton(label, id, color = "white") {
    const btn = document.createElement("button");
    btn.innerText = label;
    btn.id = id;
    btn.style.margin = "0 4px";
    btn.style.padding = "6px 10px";
    btn.style.background = "#b00";
    btn.style.color = color;
    btn.style.border = "none";
    btn.style.borderRadius = "4px";
    btn.style.cursor = "pointer";
    return btn;
  }

  const muteBtn = createButton("M", "chillcast-mute");
  const brbBtn = createButton("BRB", "chillcast-brb");
  const chatBtn = createButton("💬", "chillcast-chat");

  muteBtn.onclick = () => alert("Mute toggled (demo)");
  brbBtn.onclick = () => alert("BRB requested (demo)");
  chatBtn.onclick = () => alert("Chat box toggled (demo)");

  toolbar.prepend(chatBtn);
  toolbar.prepend(brbBtn);
  toolbar.prepend(muteBtn);
})();