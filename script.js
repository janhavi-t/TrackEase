function trackOrder() {
    const orderId = document.getElementById("orderSearch").value.trim().toUpperCase();
    if (!orderId) {
    document.getElementById("trackingResult").textContent =
        "Please enter an Order ID to track your order.";
    return;
}
    const result = document.getElementById("trackingResult");

    const orders = {
        "TE10245": {
            product: "Wireless Headphones",
            status: "Delivered",
            date: "05 December 2026",
            progress: 3
        },
        "TE10244": {
            product: "Smart Watch",
            status: "In Transit",
            date: "03 December 2026",
            progress: 2
        },
        "TE10243": {
            product: "Laptop Stand",
            status: "Delivered",
            date: "01 December 2026",
            progress: 3
        }
    };

    if (orders[orderId]) {
        const order = orders[orderId];

        const stages = ["Order Placed", "Shipped", "Delivered"];

        result.innerHTML = `
            <h3>${order.product}</h3>
            <p><strong>Order ID:</strong> ${orderId}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Order Date:</strong> ${order.date}</p>
            <div class="tracking-progress">
                ${stages.map((stage, index) => `
                    <div class="progress-step ${index < order.progress ? "completed" : ""}">
                        <span>${index < order.progress ? "✓" : index + 1}</span>
                        <p>${stage}</p>
                    </div>
                `).join("")}
            </div>
        `;
    } else {
        result.textContent = "We couldn't find this order. Please verify your Order ID and try again.";
    }
}

function submitReturn() {
    const orderId = document.getElementById("returnOrderId").value.trim().toUpperCase();
    const reason = document.getElementById("returnReason").value;
    const result = document.getElementById("returnResult");

    const deliveredOrders = ["TE10245", "TE10243"];

    if (!orderId || !reason) {
        result.textContent = "Please enter your Order ID and select a return reason.";
        return;
    }

    if (!deliveredOrders.includes(orderId)) {
        result.textContent = "Return requests are available only for delivered orders in this demo.";
        return;
    }

    const requests = JSON.parse(
        localStorage.getItem("trackEaseReturns") || "[]"
    );

    requests.push({
        orderId: orderId,
        reason: reason,
        date: new Date().toLocaleString(),
        status: "Submitted"
    });

    localStorage.setItem("trackEaseReturns", JSON.stringify(requests));
    displayReturnNotifications();
    displayReturnHistory();

    result.textContent = "Your return request has been submitted successfully.";

    document.getElementById("returnOrderId").value = "";
    document.getElementById("returnReason").value = "";
}


function sendMessage() {
    const input = document.getElementById("chatMessage");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";

    const text = message.toLowerCase();

if (text.includes("return") || text.includes("refund")) {
    botMessage.textContent =
        "You can request a return in the Returns & Refunds section. Select your Order ID and return reason, then click Submit Request.";

} else if (text.includes("track") || text.includes("delivery") || text.includes("order")) {
    botMessage.textContent =
        "You can track your order in the Track Your Order section using your Order ID, such as TE10245.";

} else if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
    botMessage.textContent =
        "Hello! Welcome to TrackEase. How can I help you today?";

} else if (text.includes("help") || text.includes("issue") || text.includes("problem")) {
    botMessage.textContent =
        "I'm here to help! I can assist with order tracking, returns, refunds and delivery questions. What do you need help with?";

} else if (text.includes("thank")) {
    botMessage.textContent =
        "You're welcome! Thank you for using TrackEase.";

} else {
    botMessage.textContent =
        "I'm sorry, I couldn't understand that. Please ask me about order tracking, returns, refunds or delivery.";
}

    chatBox.appendChild(botMessage);
    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}

function searchFAQ() {
    const searchInput = document.getElementById("faqSearch").value.toLowerCase();
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector("h3").textContent.toLowerCase();
        const answer = item.querySelector("p").textContent.toLowerCase();

        if (question.includes(searchInput) || answer.includes(searchInput)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

function submitFeedback() {
    const rating = document.getElementById("feedbackRating").value;
    const message = document.getElementById("feedbackMessage").value.trim();
    const result = document.getElementById("feedbackResult");

    if (!rating || !message) {
        result.textContent = "Please select a rating and enter your feedback.";
        return;
    }

    const feedback = {
        rating: rating,
        message: message,
        date: new Date().toLocaleString()
    };

    const savedFeedback = JSON.parse(
        localStorage.getItem("trackEaseFeedback") || "[]"
    );

    savedFeedback.push(feedback);

    localStorage.setItem(
        "trackEaseFeedback",
        JSON.stringify(savedFeedback)
    );

    result.textContent = "Thank you! Your feedback has been submitted.";

    document.getElementById("feedbackRating").value = "";
    document.getElementById("feedbackMessage").value = "";
}

function displayReturnHistory() {
    const history = document.getElementById("returnHistory");

    const requests = JSON.parse(
        localStorage.getItem("trackEaseReturns") || "[]"
    );

    if (requests.length === 0) {
        history.textContent = "No return requests yet.";
        return;
    }

    history.innerHTML = requests.map(request => `
        <div class="history-item">
            <strong>${request.orderId}</strong>
            <p>Reason: ${request.reason}</p>
            <p>Status: ${request.status}</p>
            <small>${request.date}</small>
        </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", displayReturnHistory);

document.getElementById("chatMessage").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

function clearChat() {
    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML = `
        <div class="bot-message">
            Hello! Welcome to TrackEase. How can I help you today?
        </div>
    `;
}

function displayReturnNotifications() {
    const container = document.getElementById("dynamicNotifications");
    const requests = JSON.parse(
        localStorage.getItem("trackEaseReturns") || "[]"
    );

    container.innerHTML = "";

    requests.forEach(request => {
        const item = document.createElement("div");
        item.className = "notification-item";

        const dot = document.createElement("span");
        dot.className = "notification-dot";

        const content = document.createElement("div");
        const heading = document.createElement("h3");
        heading.textContent = "Return Request Submitted";

        const message = document.createElement("p");
        message.textContent =
            `Your return request for ${request.orderId} has been submitted.`;

        content.append(heading, message);
        item.append(dot, content);
        container.appendChild(item);
    });
}

document.addEventListener("DOMContentLoaded", displayReturnNotifications);

function clearChat() {
    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML = `
        <div class="bot-message">
            Hello! Welcome to TrackEase. How can I help you today?
        </div>
    `;
}