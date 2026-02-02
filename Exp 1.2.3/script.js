const svg = document.getElementById("drawingArea");
const colorPicker = document.getElementById("colorPicker");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");

let isDrawing = false;
let currentPath = null;
let paths = [];

svg.addEventListener("mousedown", (e) => {
    isDrawing = true;

    const { x, y } = getMousePosition(e);

    currentPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    currentPath.setAttribute("d", `M ${x} ${y}`);
    currentPath.setAttribute("stroke", colorPicker.value);
    currentPath.setAttribute("stroke-width", 3);
    currentPath.setAttribute("fill", "none");

    svg.appendChild(currentPath);
    paths.push(currentPath);
});

svg.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;

    const { x, y } = getMousePosition(e);
    let d = currentPath.getAttribute("d");
    currentPath.setAttribute("d", `${d} L ${x} ${y}`);
});

svg.addEventListener("mouseup", () => {
    isDrawing = false;
});

svg.addEventListener("mouseleave", () => {
    isDrawing = false;
});

undoBtn.addEventListener("click", () => {
    if (paths.length > 0) {
        const lastPath = paths.pop();
        svg.removeChild(lastPath);
    }
});

clearBtn.addEventListener("click", () => {
    paths.forEach(path => svg.removeChild(path));
    paths = [];
});

function getMousePosition(event) {
    const rect = svg.getBoundingClientRect();
    return {
        x: ((event.clientX - rect.left) / rect.width) * 1000,
        y: ((event.clientY - rect.top) / rect.height) * 500
    };
}