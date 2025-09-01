const API_KEY = "b9c64f1de7f8282e174091b7807dbde0";
const weatherInfoDiv = document.getElementById("weatherInfo");
const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");

async function getWeatherData(city) {
  weatherInfoDiv.innerHTML = "<p>Loading... ⏳</p>";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    if (error.message === "404") {
      weatherInfoDiv.innerHTML = "<p class='error-message'>City not found 😔</p>";
    } else if (error.message === "401") {
      weatherInfoDiv.innerHTML = "<p class='error-message'>Invalid API key 🔑</p>";
    } else {
      weatherInfoDiv.innerHTML = "<p class='error-message'>Error fetching data ⚠️</p>";
    }
  }
}
function displayWeather(data) {
  weatherInfoDiv.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p class="temp">${data.main.temp}°C</p>
    <p>${data.weather[0].description}</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind: ${data.wind.speed} m/s</p>
  `;
}

getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeatherData(city);
  } else {
    weatherInfoDiv.innerHTML = "<p class='error-message'>Please enter a city name 💡</p>";
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeatherBtn.click();
});

window.onload = () => {
  weatherInfoDiv.innerHTML = '<p>Enter a city and click "Get Weather".</p>';
};
