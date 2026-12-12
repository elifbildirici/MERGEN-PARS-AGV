const statusCard = document.getElementById("robot-status");
const statusText = document.getElementById("status-text");
const statusIcon = document.getElementById("status-icon");
const clock = document.getElementById("clock");

function updateClock() {
    const now = new Date();

    clock.textContent = now.toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

updateClock();
setInterval(updateClock, 1000);

const statusDescription = document.getElementById("status-description");

const pickupPoint = document.getElementById("pickup-point");
const dropPoint = document.getElementById("drop-point");
const qrCode = document.getElementById("qr-code");

const messageList = document.getElementById("message-list");
const connectionStatus = document.getElementById("connection-status");

const modeToggle = document.getElementById("mode-toggle");
const controlButtons = document.querySelectorAll(".control-btn, .stop-btn");

let manualMode = false;
let currentRobotState = "idle";

function addMessage(message, time = null) {
    const messageTime = time || new Date().toLocaleTimeString("tr-TR");

    const newMessage = document.createElement("p");
    newMessage.className = "message";
    newMessage.textContent = "[" + messageTime + "] " + message;

    messageList.prepend(newMessage);

    while (messageList.children.length > 50) {
        messageList.lastElementChild.remove();
    }
}

function updateRobotStatus(state) {
    currentRobotState = state.className;

    statusCard.className = "status-card " + state.className;
    statusText.textContent = state.name;
    statusIcon.textContent = state.icon;
    statusDescription.textContent = state.description;

    addMessage("Robot durumu: " + state.name);
    updateControlButtons();
}

function sendCommand(command) {
    if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({
            type: "robot_command",
            command: command
        }));

        addMessage("Python sunucusuna komut gönderildi: " + command);
    } else {
        addMessage("Komut gönderilemedi: Sunucu bağlantısı yok.");
    }
}

function updateControlButtons() {
    controlButtons.forEach(function(button) {
        const isStopButton = button.dataset.command === "DUR";

        const emergencyOrError =
            currentRobotState === "emergency" ||
            currentRobotState === "error";

        if (!manualMode) {
            button.disabled = true;
        } else if (emergencyOrError && !isStopButton) {
            button.disabled = true;
        } else {
            button.disabled = false;
        }
    });
}

modeToggle.addEventListener("click", function() {
    manualMode = !manualMode;

    if (manualMode) {
        modeToggle.textContent = "AÇIK";
        modeToggle.style.background = "#16876f";
        addMessage("Manuel kontrol modu açıldı.");
    } else {
        modeToggle.textContent = "KAPALI";
        modeToggle.style.background = "#334155";
        addMessage("Manuel kontrol modu kapatıldı.");
    }

    updateControlButtons();
});

controlButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        if (!manualMode) return;

        const command = button.dataset.command;

        sendCommand(command);
        addMessage("Manuel kontrol komutu: " + command);
    });
});

const socket = new WebSocket("ws://localhost:8765");

socket.onopen = function() {
    connectionStatus.textContent = "● Bağlantı Aktif";
    connectionStatus.style.color = "#27d7b0";

    addMessage("Python sunucusuna bağlantı kuruldu.");
};

socket.onmessage = function(event) {
    const data = JSON.parse(event.data);

    if (data.type !== "robot_update") return;

    updateRobotStatus(data.state);

    pickupPoint.textContent = data.pickup;
    dropPoint.textContent = data.drop;
    qrCode.textContent = data.qr;
};

socket.onclose = function() {
    connectionStatus.textContent = "● Bağlantı Kesildi";
    connectionStatus.style.color = "#ef4444";

    addMessage("Python sunucusuyla bağlantı kesildi.");

    controlButtons.forEach(function(button) {
        button.disabled = true;
    });
};

socket.onerror = function() {
    connectionStatus.textContent = "● Bağlantı Hatası";
    connectionStatus.style.color = "#ef4444";

    addMessage("WebSocket bağlantısında hata oluştu.");
};

addMessage("MERGEN PARS kontrol paneli başlatıldı.");
addMessage("Robot verileri bekleniyor.");
