const popup = document.getElementById("popup");
const message = document.getElementById("message");

function showPopup(text, statusClass) {
    message.textContent = text;
    popup.className = "popup show " + statusClass;

    setTimeout(() => {
        popup.className = "popup";
    }, 3000);
}

function checkNetwork() {
    if (navigator.onLine) {
        showPopup("Connected to the network ✅", "success");
    } else {
        showPopup("Not connected to the network ❌", "error");
    }
}

// Auto detect when status changes
window.addEventListener("online", () => {
    showPopup("Connected to the network ✅", "success");
});

window.addEventListener("offline", () => {
    showPopup("Not connected to the network ❌", "error");
});