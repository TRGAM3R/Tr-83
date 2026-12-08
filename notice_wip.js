function createWip() {
    const notice = document.createElement("div");

    notice.innerHTML = `
        <h1>This page is in work in progress! Please wait while Tr adds more content and refine it a little!</h1>
        <p>"idk man, sources says so" - Tr (2026)</p>
    `;

    notice.id = "NOTICE_WIP";

    document.body.prepend(notice);
}