const API_KEY = "6b399c9ba238e71dcbbf6a3ef7f836b4";

document.getElementById("getWeather").addEventListener("click", () => {
    const city = document.getElementById("city").value;
    if (!city) {
        alert("please enter a city name");
        return;
    }
    getWeather(city);
});

async function getWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
        const data = await response.json();

        if (response.status === 404 || data.cod === "404" || data.cod === 404) {
            document.getElementById("result").innerHTML = `<p>City not found!</p>`;
            return;
        }

        document.getElementById("result").innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Weather: ${data.weather[0].description}</p>`;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        document.getElementById("result").innerHTML = `<p>Something went wrong!</p>`;
    }
}