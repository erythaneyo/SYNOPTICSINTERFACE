// 1. LIVE CLOCK
// -----------------------------------------

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);


// -----------------------------------------
// 2. RANDOM SERVER MESSAGES
// -----------------------------------------

const strangeMessages = [
    "The website is functioning normally.",
    "You have visited this page before.",
    "There is nothing else here.",
    "Please do not use the old links.",
    "The previous owner has been notified.",
    "Someone was here recently.",
    "Last updated: April 17, 2001.",
    "Do not refresh the page.",
    "Everything is where you left it.",
    "The server is not responding.",
    "Nobody has signed out.",
    "You can leave whenever you want."
];

function showRandomMessage() {
    const messageArea = document.getElementById("randomMessage");

    if (!messageArea) return;

    const randomIndex = Math.floor(
        Math.random() * strangeMessages.length
    );

    messageArea.textContent = strangeMessages[randomIndex];
}

function scheduleMessage() {
    showRandomMessage();

    setTimeout(scheduleMessage, 25000 + Math.random() * 15000);
}

if (document.getElementById("randomMessage")) {
    scheduleMessage();
}


// -----------------------------------------
// 3. VISITOR COUNTER
// -----------------------------------------

function updateVisitorCounter() {
    const counter = document.getElementById("visitorCount");

    if (!counter) return;

    let visits = Number(
        localStorage.getItem("somewhereVisits") || 0
    );

    visits++;

    localStorage.setItem("somewhereVisits", visits);

    counter.textContent = String(visits).padStart(6, "0");
}

updateVisitorCounter();


// -----------------------------------------
// 4. SERVER STATUS BUTTON
// -----------------------------------------

function checkStatus() {
    const messages = [
        "SERVER STATUS: ONLINE",
        "SERVER STATUS: ONLINE (probably)",
        "SERVER STATUS: LAST SEEN 2001",
        "SERVER STATUS: UNKNOWN",
        "SERVER STATUS: PLEASE STOP CHECKING"
    ];

    const output = document.getElementById("statusOutput");

    if (!output) return;

    const randomIndex = Math.floor(Math.random() * messages.length);

    output.textContent = messages[randomIndex];
}


// -----------------------------------------
// 5. OLD LINKS
// -----------------------------------------

function oldLink() {
    alert("This page is no longer available.");

    setTimeout(function() {
        const output = document.getElementById("oldLinkMessage");

        if (output) {
            output.textContent =
                "Correction: this page was never available.";
        }
    }, 1500);
}


// -----------------------------------------
// 6. GUESTBOOK
// -----------------------------------------

const archivedMessages = [
    {
        name: "michael_01",
        message: "hey, is this site still active?",
        date: "04/19/2001"
    },
    {
        name: "unknown",
        message: "you said you would come back.",
        date: "04/20/2001"
    },
    {
        name: "michael_01",
        message: "who keeps deleting my messages?",
        date: "04/20/2001"
    }
];

const guestbookForm = document.getElementById("guestbookForm");

function getMessages() {
    const stored = localStorage.getItem("somewhereGuestbook");

    if (stored !== null) {
        return JSON.parse(stored);
    }

    return archivedMessages;
}

function displayMessages() {
    const messageList = document.getElementById("messageList");

    if (!messageList) return;

    const messages = getMessages();

    messageList.replaceChildren();

    messages.forEach(function(entry) {
        const box = document.createElement("div");
        box.className = "guest-entry";

        const name = document.createElement("strong");
        name.textContent = entry.name;

        const message = document.createElement("p");
        message.textContent = entry.message;

        const date = document.createElement("small");
        date.textContent = entry.date;

        box.append(name, message, date);

        messageList.appendChild(box);
    });
}

if (guestbookForm) {
    displayMessages();

    guestbookForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();

        const message = document.getElementById("visitorMessage").value.trim();

        if (!name || !message) {
            alert("Please fill out both fields.");
            return;
        }

        const messages = getMessages();

        messages.unshift({
            name: name,
            message: message,
            date: new Date().toLocaleString()
        });

        localStorage.setItem(
            "somewhereGuestbook",
            JSON.stringify(messages.slice(0, 50))
        );

        guestbookForm.reset();

        displayMessages();

        alert("Message received. Thank you.");
    });
}
