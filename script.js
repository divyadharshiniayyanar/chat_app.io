function sendMessage() {
    let username = document.getElementById("username").value;
    let message = document.getElementById("message").value;

    if (username === "" || message === "") return;

    fetch("/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, message })
    });

    document.getElementById("message").value = "";
}

function loadMessages() {
    fetch("/messages")
        .then(res => res.json())
        .then(data => {
            let chatBox = document.getElementById("chat-box");
            chatBox.innerHTML = "";

            data.forEach(msg => {
                chatBox.innerHTML += `
                    <div class="message">
                        <span class="username">${msg.username}:</span>
                        ${msg.message}
                    </div>
                `;
            });

            chatBox.scrollTop = chatBox.scrollHeight;
        });
}

setInterval(loadMessages, 1000);
