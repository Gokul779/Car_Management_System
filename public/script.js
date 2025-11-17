// Fetch and display all cars
const fetchCars = async () => {
  const res = await fetch('/cars');
  const cars = await res.json();

  const carList = document.getElementById('car-list');
  carList.innerHTML = '';

  cars.forEach(car => {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.innerHTML = `
      <img src="${car.image}" />
      <h3>${car.brand} ${car.model}</h3>
      <p>Year: ${car.year}</p>
      <p>Price: Rs ${car.price}</p>
      <button onclick="bookCar(${car.id})">Book</button>
      <button onclick="deleteCar(${car.id})">Delete</button>
    `;
    carList.appendChild(card);
  });
};

// Add a new car to the list
const addCar = async () => {
  const car = {
    brand: document.getElementById('brand').value,
    model: document.getElementById('model').value,
    year: document.getElementById('year').value,
    price: document.getElementById('price').value,
    image: document.getElementById('image').value
  };

  await fetch('/cars', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(car)
  });

  fetchCars();
};

// Delete a car after confirmation
const deleteCar = async (id) => {
  const confirmDelete = confirm("Are you sure you want to delete this car?");
  if (!confirmDelete) return;

  await fetch(`/cars/${id}`, { method: 'DELETE' });
  fetchCars();
};

// Book a car after confirmation
const bookCar = async (id) => {
  const confirmBooking = confirm("Are you sure you want to book this car?");
  if (!confirmBooking) return;

  await fetch(`/cars/book/${id}`, { method: 'POST' });
  alert("Thank you! Your booking has been confirmed.");
  fetchCars();
};

// Initialize and load cars on page load
fetchCars();

// Registration function
async function register() {
  const username = document.getElementById('auth-username').value;
  const password = document.getElementById('auth-password').value;

  const res = await fetch('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const text = await res.text();
  alert(text);
}

// Login function
async function login() {
  const username = document.getElementById('auth-username').value;
  const password = document.getElementById('auth-password').value;

  const res = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const text = await res.text();
  alert(text);
}
