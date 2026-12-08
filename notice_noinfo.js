function createNoInfo() {
    const notice = document.createElement("div");

    notice.innerHTML = `
        <h1>This page lacks many info Tr plans to add. Please wait while Tr expands it!</h1>
        <p>"I dont speak English" - Tr (2026)</p>
    `;

    notice.id = "NOTICE_NOINFO";

    document.body.prepend(notice);
}