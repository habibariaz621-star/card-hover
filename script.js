const userContainer = document.getElementById("user-container");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error-msg");

async function fetchUsers() {
    loader.style.display = "block";
    userContainer.innerHTML = "";
    errorMsg.style.display = "none";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const users = await response.json();
        displayUsers(users);
        
    } catch (error) {
        errorMsg.innerText = `Failed to load users: ${error.message}`;
        errorMsg.style.display = "block";
    } finally {
        loader.style.display = "none";
    }
}

function displayUsers(users) {
    users.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("user-card");

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Username:</strong> ${user.username}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        userContainer.appendChild(card);
    });
}

fetchUsers();