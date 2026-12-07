function createNavigation(path) {
    const nav = document.createElement("nav");
    nav.innerHTML = `
        <h2>Location: ${path}</h2>
    `;
    document.body.prepend(nav);
}