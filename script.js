let container = document.getElementById("container");
let emptyState = document.getElementById("empty");
let addBtn = document.getElementById("save");

// Save notes content to localStorage
function savedata() {
    localStorage.setItem("data", container.innerHTML);
}

// Load notes from localStorage and set event listeners for auto-saving on edit
function getdata() {
    let data = localStorage.getItem("data");
    if (data) {
        container.innerHTML = data;
        attachInputListeners();
    }
}

// Attach 'input' event listeners to all editable paragraphs
function attachInputListeners() {
    container.querySelectorAll('.notes p[contenteditable="true"]').forEach(p => {
        p.addEventListener('input', savedata);
    // Optional: prevent div creation on Enter for these paragraphs
        p.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            document.execCommand('insertLineBreak');
        }
    });
});
}

addBtn.addEventListener("click", () => {
    let note = document.getElementById("input").value.trim();
    if (note === "") {
        document.getElementById("toast").classList.add("show");
        setTimeout(() => {
            document.getElementById("toast").classList.remove("show");
        }, 2800);
    } else {
            emptyState.style.display = 'none';

    // Create new note element with sanitized text (optional)
    container.innerHTML += `<div class="notes"><p contenteditable="true">${note}</p><i class="bi bi-trash3" onclick="removeNote(this)"></i></div>`;

    document.getElementById("input").value = "";

    attachInputListeners(); // Attach listeners to new note
    savedata();
}
});

function removeNote(item) {
    item.parentElement.remove();
    if (container.children.length === 0) {
        emptyState.style.display = "block";
    }
    savedata();
}

// Initialize
getdata();

if (container.children.length > 0) {
    emptyState.style.display = 'none';
}
