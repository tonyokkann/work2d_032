function getContext(canvasId) {
    const canvas = document.querySelector(canvasId);
    const ctx = canvas.getContext("2d");

    return ctx;
}

export { getContext };