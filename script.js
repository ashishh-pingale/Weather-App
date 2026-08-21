//DOM

const searchForm = document.querySelector(".search-form")
const SearchInput = document.querySelector(".search-input")
const SearchButton = document.querySelector(".search-btn")

const weatherCard = document.querySelector(".weather-card");
const cityName = document.querySelector(".city-name");
const weatherCondition = document.querySelector(".weather-condition");
const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feels-like");
const humidity = document.querySelector(".detail-item:first-child .detail-value");
const windSpeed = document.querySelector(".detail-item:last-child .detail-value");
const weatherIcon = document.querySelector(".weather-icon");

const loadingState = document.querySelector(".loading-state");
const errorState = document.querySelector(".error-state");



// FUNCTIONS

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    loadingState.classList.remove("hidden")
    const city = SearchInput.value.trim();
    console.log(city);
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (!data.results || data.results.length === 0) {
                loadingState.classList.add("hidden");
                errorState.classList.remove("hidden");
                return;

            }
            errorState.classList.add("hidden");
            const latitude = data.results[0].latitude;
            const longitude = data.results[0].longitude;

            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;

            fetch(weatherUrl)
                .then(response => response.json())
                .then(data => {
                    const current = data.current;

                    const temp = current.temperature_2m;
                    const humidityValue = current.relative_humidity_2m;
                    const feelsLikeValue = current.apparent_temperature;
                    const wind = current.wind_speed_10m;
                    const weatherCode = current.weather_code;
                    const condition = GetWeatherCode(weatherCode)
                    const icon = GetWeatherIcon(weatherCode)
                    document.querySelector(".weather-icon").outerHTML =
                        `<span class="weather-icon">${icon}</span>`;
                    console.log(data);
                    loadingState.classList.add("hidden")


                    cityName.textContent = `${city},IN`;
                    temperature.textContent = `${temp}°C`;
                    feelsLike.textContent = `Feels like ${feelsLikeValue}°C`;
                    windSpeed.textContent = `${wind} Km/h`;
                    humidity.textContent = `${humidityValue} %`;
                    weatherCondition.textContent = `${condition}`;
                    console.log(icon);
                    // weatherIcon.textContent = `${icon}`



                })

                .catch(e => {
                    console.log(e);
                })

        })


})

function GetWeatherCode(code) {
    if (code == 0) {
        return "Clear Sky"
    }
    if (code == 1 || code == 2) {
        return "Partly Cloudy"
    }
    if (code == 3) {
        return "Overcast"
    }
    if (code == 45 || code == 48) {
        return "Fog"
    }
    if (code >= 51 && code <= 57) {
        return "Drizzle"
    }
    if (code >= 61 && code <= 67) {
        return "Rain"
    }
    if (code >= 71 && code <= 77) {
        return "Snow"
    }
    if (code >= 80 && code <= 82) {
        return "Rain Showers"
    }
    if (code == 85 || code == 86) {
        return "Snow Showers"
    }
    if (code == 95 || code == 99) {
        return "Thunderstorm"
    }
}

function GetWeatherIcon(code) {
    if (code == 0) {
        return "☀️"
    }
    if (code == 1 || code == 2) {
        return "🌤️"
    }
    if (code == 3) {
        return "☁️"
    }
    if (code == 45 || code == 48) {
        return "🌫️"
    }
    if (code >= 51 && code <= 57) {
        return "🌦️"
    }
    if (code >= 61 && code <= 67) {
        return "🌧️"
    }
    if (code >= 71 && code <= 77) {
        return "❄️"
    }
    if (code >= 80 && code <= 82) {
        return "🌦️"
    }
    if (code == 85 || code == 86) {
        return "🌨️"
    }
    if (code == 95 || code == 99) {
        return "⛈️"
    }

}

