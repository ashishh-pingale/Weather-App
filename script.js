//DOMS

const searchForm = document.querySelector(".search-form")
const searchInput = document.querySelector(".search-input")
const cityName = document.querySelector(".city-name");
const weatherCondition = document.querySelector(".weather-condition");
const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feels-like");
const humidity = document.querySelector(".detail-item:first-child .detail-value");
const windSpeed = document.querySelector(".detail-item:last-child .detail-value");
const loadingState = document.querySelector(".loading-state");
const errorState = document.querySelector(".error-state");
const errorMessage = document.querySelector(".error-state p");


//CURRENT LOCATION
navigator.geolocation.getCurrentPosition(
    function (position) {
        getWeather(position.coords.latitude, position.coords.longitude);
    },
    function (error) {
        hideLoading()

        if (error.code === 1) {
            errorMessage.textContent = "Location access denied. Try searching manually."
        }
        else if (error.code === 2) {
            errorMessage.textContent = "Location is unavailable."
        }
        else if (error.code === 3) {
            errorMessage.textContent = "Location request timed out"
        }
        showError()
        console.log(error);
    }
);



//EVENT LISTNER
searchForm.addEventListener("submit", async function (event) {
    event.preventDefault()
    showLoading()

    try {
        const city = searchInput.value.trim();
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            hideLoading()
            errorMessage.textContent = "City not found. Please try again.";
            showError()
            return;

        }

        hideError()
        const longitude = data.results[0].longitude;
        const latitude = data.results[0].latitude;
        const country = data.results[0].country;
        await getWeather(latitude, longitude, city, country);

    } catch (error) {
        hideLoading()
        showError()
        console.error(error);
    }

})


// FUNCTIONS
async function getWeather(latitude, longitude, city, country) {
    try {

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherUrl)
        const weatherData = await weatherResponse.json()


        const current = weatherData.current;

        const temp = current.temperature_2m;
        const humidityValue = current.relative_humidity_2m;
        const feelsLikeValue = current.apparent_temperature;
        const wind = current.wind_speed_10m;
        const weatherCode = current.weather_code;
        const condition = getWeatherCode(weatherCode)
        const icon = getWeatherIcon(weatherCode)
        document.querySelector(".weather-icon").outerHTML = `<span class="weather-icon">${icon}</span>`;
        hideLoading()

        cityName.textContent = `${city},${country}`;
        temperature.textContent = `${temp}°C`;
        feelsLike.textContent = `Feels like ${feelsLikeValue}°C`;
        windSpeed.textContent = `${wind} Km/h`;
        humidity.textContent = `${humidityValue} %`;
        weatherCondition.textContent = `${condition}`;
    }
    catch (error) {
        hideLoading()
        showError()
        console.error(error);
    }

}



function getWeatherCode(code) {
    if (code === 0) {
        return "Clear Sky"
    }
    if (code === 1 || code === 2) {
        return "Partly Cloudy"
    }
    if (code === 3) {
        return "Overcast"
    }
    if (code === 45 || code === 48) {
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
    if (code === 85 || code === 86) {
        return "Snow Showers"
    }
    if (code >= 95 && code <= 99) {
        return "Thunderstorm"
    }
}

function getWeatherIcon(code) {
    if (code === 0) {
        return "☀️"
    }
    if (code === 1 || code === 2) {
        return "🌤️"
    }
    if (code === 3) {
        return "☁️"
    }
    if (code === 45 || code === 48) {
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
    if (code === 85 || code === 86) {
        return "🌨️"
    }
    if (code >= 95 && code <= 99) {
        return "⛈️"
    }

}


//HELPERS FUNCTIONS
function hideLoading() {
    loadingState.classList.add("hidden");
}
function showLoading() {
    loadingState.classList.remove("hidden");
}
function hideError() {
    errorState.classList.add("hidden");
}
function showError() {
    errorState.classList.remove("hidden");
}