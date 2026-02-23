const container = document.getElementById("userContainer");

function fetchUsers() {

    container.innerHTML = "Loading users...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response failed");
            }
            return response.json();
        })
        .then(users => {

            container.innerHTML = "";

            users.forEach(user => {

                const userCard = document.createElement("div");
                userCard.classList.add("user-card");

                userCard.innerHTML = `
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Address:</strong><br>
                    ${user.address.street},
                    ${user.address.city}</p>
                `;

                container.appendChild(userCard);
            });
        })
        .catch(error => {
            container.innerHTML =
                `<p style="color:red;">Error loading data. Check internet connection.</p>`;
            console.error(error);
        });
}

// Auto load when page opens
fetchUsers();