const loadButton = document.getElementById('loadUserBtn');
const usersContainer = document.getElementById('usersContainer'); 

loadButton.addEventListener('click', fetchUserData);

const NUMBER_OF_USERS = 5;
const API_URL = `https://randomuser.me/api/?results=${NUMBER_OF_USERS}`;


function createUserCard(user) {
    const name = `${user.name.first} ${user.name.last}`; 
    const pictureUrl = user.picture.large; 
    const cellPhone = user.cell; 
    const country = user.location.country; 
    const email = user.email; 
    
    const coords = `${user.location.coordinates.latitude}, ${user.location.coordinates.longitude}`; 

    return `
        <div class="user-card">
            <h2>${name}</h2>
            <img class="user-picture" src="${pictureUrl}" alt="Фото користувача">
            <p><strong>Країна:</strong> ${country}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Телефон (Cell):</strong> ${cellPhone}</p>
            <p><strong>Координати:</strong> ${coords}</p>
        </div>
    `;
}

function fetchUserData() {
    usersContainer.innerHTML = '<p>Завантаження даних...</p>';

    fetch(API_URL)
        
        .then(response => {
            if (!response.ok) {
                throw new Error(`Помилка: ${response.status} ${response.statusText}`);
            }
            return response.json(); 
        })
        
        .then(data => {
            const usersArray = data.results; 
            let htmlContent = '';

            usersArray.forEach(user => {
                htmlContent += createUserCard(user);
            });
            
            usersContainer.innerHTML = htmlContent;
        })
        
        .catch(error => {
            console.error('Помилка завантаження або обробки даних:', error);
            usersContainer.innerHTML = `<p style="color: red;">Неможливо завантажити дані. Перевірте консоль (F12) для деталей: ${error.message}</p>`;
        });
}