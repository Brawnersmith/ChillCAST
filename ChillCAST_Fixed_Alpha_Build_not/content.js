
console.log("ChillCAST content script loaded.");

function createControlButton(id, src, onClick) {
    const img = document.createElement('img');
    img.src = chrome.runtime.getURL(src);
    img.id = id;
    img.style.width = '36px';
    img.style.margin = '0 4px';
    img.style.cursor = 'pointer';
    img.onclick = onClick;
    return img;
}

function addChillCASTControls() {
    if (document.getElementById('chillcast-toolbar')) return; // Avoid duplication

    const progressBarContainer = document.querySelector('.ytp-progress-bar-container');
    if (!progressBarContainer) return;

    const toolbar = document.createElement('div');
    toolbar.id = 'chillcast-toolbar';
    toolbar.style.display = 'flex';
    toolbar.style.alignItems = 'center';
    toolbar.style.justifyContent = 'center';
    toolbar.style.marginTop = '8px';

    const muteButton = createControlButton('mute-btn', 'Mute - deactivated.png', () => {
        console.log('Mute button clicked');
    });

    const brbButton = createControlButton('brb-btn', 'BRB deactivated.png', () => {
        console.log('BRB button clicked');
    });

    const chatButton = createControlButton('chat-btn', 'Chat Box - deactivated.png', () => {
        console.log('Chat button clicked');
    });

    toolbar.appendChild(muteButton);
    toolbar.appendChild(brbButton);
    toolbar.appendChild(chatButton);

    progressBarContainer.appendChild(toolbar);
}

window.addEventListener('load', () => {
    setTimeout(addChillCASTControls, 2000);  // Delay to ensure YouTube loads first
});
