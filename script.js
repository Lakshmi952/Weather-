const apiKey = "763f89fc08b771c3acede899cf6b430d"; // Paste your OpenWeatherMap API Key here
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (response.status == 404) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
        } else {
            var data = await response.json();

            // Update Text
            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

            // Update Icon based on weather condition
            if (data.weather[0].main == "Clouds") {
                weatherIcon.src = "https://openweathermap.org/img/wn/04d@2x.png";
            } else if (data.weather[0].main == "Clear") {
                weatherIcon.src = "https://openweathermap.org/img/wn/01d@2x.png";
            } else if (data.weather[0].main == "Rain") {
                weatherIcon.src = "https://openweathermap.org/img/wn/10d@2x.png";
            } else if (data.weather[0].main == "Drizzle") {
                weatherIcon.src = "https://openweathermap.org/img/wn/09d@2x.png";
            } else if (data.weather[0].main == "Mist") {
                weatherIcon.src = "https://openweathermap.org/img/wn/50d@2x.png";
            }

            document.querySelector(".weather").style.display = "block";
            document.querySelector(".error").style.display = "none";
        }
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

// Event Listener
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Allow pressing Enter
searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});