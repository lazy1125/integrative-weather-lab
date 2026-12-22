
async function fetchWeather(lat, lon) {
    const output = document.getElementById("output");

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    output.textContent = "Loading weather information...";

    try {
        // Send HTTP GET request
        const response = await fetch(url);

        // Check HTTP status
        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status} - ${response.statusText}`
            );
        }

        // Parse JSON response
        const data = await response.json();

        // Check if current weather data exists
        if (
            !data.current_weather ||
            typeof data.current_weather.temperature !== "number" ||
            typeof data.current_weather.windspeed !== "number"
        ) {
            throw new Error("Unexpected weather data received.");
        }

        // Extract weather information
        const temperature = data.current_weather.temperature;
        const windspeed = data.current_weather.windspeed;

        // Display weather information
        output.innerHTML = `
            <h2 class="success">Weather Information</h2>
            <p><strong>Latitude:</strong> ${lat}</p>
            <p><strong>Longitude:</strong> ${lon}</p>
            <p><strong>Temperature:</strong> ${temperature} °C</p>
            <p><strong>Wind Speed:</strong> ${windspeed} km/h</p>
        `;

    } catch (error) {
        // Display friendly error message
        output.innerHTML = `
            <h3 class="error">Unable to Fetch Weather</h3>
            <p class="error">${error.message}</p>
            <p>Please check your internet connection and try again.</p>
        `;

        console.error("Weather Fetch Error:", error);
    }
}

// Get selected city and fetch its weather
document.getElementById("fetchButton").addEventListener("click", function () {
    const city = document.getElementById("city").value;

    const [lat, lon] = city.split(",").map(Number);

    fetchWeather(lat, lon);
});
