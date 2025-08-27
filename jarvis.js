 const API_KEY = "AIzaSyCoE4psjYwGvQ4Vgl6Yk93J3iBGvvQdILk";

async function sendMessage() {
    let input = document.getElementById("userInput").value.trim();
    if (input === "") return;

    let messages = document.getElementById("messages");

    // User message
    let userMsg = document.createElement("div");
    userMsg.classList.add("message", "user");
    userMsg.innerText = input;
    messages.appendChild(userMsg);

    // Clear input field
    document.getElementById("userInput").value = "";

    // Bot "typing..."
    let botMsg = document.createElement("div");
    botMsg.classList.add("message", "bot");
    botMsg.innerText = "analysing..."
    messages.appendChild(botMsg);

    try {
        // Call Gemini API
        let response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: input }]
                        }
                    ]
                })
            }
        );

        let data = await response.json();

        // Update bot response
        if (data.candidates && data.candidates.length > 0) {
            botMsg.innerText = data.candidates[0].content.parts[0].text;
        } else {
            botMsg.innerText = "Sorry, I couldn't understand.";
        }
    } catch (error) {
        console.error(error);
        botMsg.innerText = "Error: Something went wrong.";
    }

    // Auto scroll
    messages.scrollTop = messages.scrollHeight;
}

// Event listener for the send button
document.getElementById("sendButton").addEventListener("click", sendMessage);

// Event listener for the Enter key
document.getElementById("userInput").addEventListener("keypress", function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
