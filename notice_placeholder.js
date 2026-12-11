function createPlaceholder() {
    const notice = document.createElement("div");

    notice.innerHTML = `
        <h1>This page contains placeholder images, such as emojis instead of actual graphics. Please wait while Tr finds a proper image!</h1>
        <p>"😭🙏🔥💀🥀💔🗣️🫩✌️🚠" - Tr (2026)</p>
    `;

    notice.id = "NOTICE_PLACEHOLDER";

    document.body.prepend(notice);
}