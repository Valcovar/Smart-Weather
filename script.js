const apiURL = "https://api.openweathermap.org/data/2.5/";
const forecastContainer = document.getElementById('forecastContainer');

async function getWeather(city) {
  const response = await fetch(`${apiURL}weather?q=${city}&appid=${API_KEY}&units=metric`);
  const data = await response.json();
  displayCurrentWeather(data);
  getForecast(city);
}

async function getForecast(city) {
  const response = await fetch(`${apiURL}forecast?q=${city}&appid=${API_KEY}&units=metric`);
  const data = await response.json();
  displayForecast(data.list);
}

function displayCurrentWeather(data) {
  document.querySelector('.city').textContent = `${data.name}, ${data.sys.country}`;
  document.querySelector('.temp').textContent = `${Math.round(data.main.temp)}°C`;
  document.querySelector('.desc').textContent = data.weather[0].description;
  document.querySelector('.details').textContent = `Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s`;
}

function displayForecast(list) {
  forecastContainer.innerHTML = '';
  const daily = list.filter((_, i) => i % 8 === 0);
  daily.forEach(day => {
    const date = new Date(day.dt * 1000).toLocaleDateString();
    const temp = Math.round(day.main.temp);
    const icon = day.weather[0].icon;
    const card = document.createElement('div');
    card.classList.add('forecast-card');
    card.innerHTML = `<p>${date}</p><img src="https://openweathermap.org/img/wn/${icon}.png"/><p>${temp}°C</p>`;
    forecastContainer.appendChild(card);
  });
}

document.getElementById('searchBtn').addEventListener('click', () => {
  const city = document.getElementById('cityInput').value;
  if (city) getWeather(city);
});

document.getElementById('locBtn').addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const response = await fetch(`${apiURL}weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`);
      const data = await response.json();
      displayCurrentWeather(data);
      getForecast(data.name);
    });
  }
});
