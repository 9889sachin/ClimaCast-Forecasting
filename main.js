const weatherForm = document.getElementById("weather-form");
const weatherInput = document.getElementById("weather-input");
const weatherInfo = document.getElementById("weather-info");
const loadingSpinner = document.getElementById("loading-spinner");

const icons = {
    feelsLike: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M12 1.5a4 4 0 0 0-4 4v5.25a6.5 6.5 0 1 0 8 0V5.5a4 4 0 0 0-4-4zm4.5 9.75a4.5 4.5 0 1 1-9 0V5.5a2.5 2.5 0 0 1 5 0v5.75z"/></svg>`,
    humidity: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M12 2.69l5.22 8.64a6 6 0 1 1-10.44 0L12 2.69zm0 2.62L9.22 9.69a4 4 0 1 0 5.56 0L12 5.31z"/></svg>`,
    wind: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M3.5 6.25a.75.75 0 0 0 0 1.5h10.4a4.5 4.5 0 1 1-2.9 8H3.5a.75.75 0 0 0 0 1.5h8.13a6 6 0 1 0 0-12H3.5zm16 5a.75.75 0 0 0 0 1.5h-5.9a4.5 4.5 0 1 1 2.9 8h-2.25a.75.75 0 0 0 0 1.5h2.25a6 6 0 1 0 0-12H19.5z"/></svg>`,
    pressure: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2 12.29V8.71a.75.75 0 0 1 1.5 0v6.58a.75.75 0 0 1-1.5 0zm4 0V8.71a.75.75 0 0 1 1.5 0v6.58a.75.75 0 0 1-1.5 0zM12 14.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>`,
    uv: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zm0 1.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 2.25a.75.75 0 0 0-.75.75v3a.75.75 0 0 0 1.5 0V9a.75.75 0 0 0-.75-.75z"/></svg>`,
    visibility: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M12 5.5c4.64 0 8.54 3.23 9.71 7.5A9.85 9.85 0 0 1 12 20.5c-4.64 0-8.54-3.23-9.71-7.5A9.85 9.85 0 0 1 12 5.5zm0 1.5a8.35 8.35 0 0 0-8.1 6 8.35 8.35 0 0 0 8.1 6 8.35 8.35 0 0 0 8.1-6 8.35 8.35 0 0 0-8.1-6zm0 2.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/></svg>`,
    aqi: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M19.5 12.5a.75.75 0 0 0 0-1.5h-5.9a4.5 4.5 0 1 1 2.9-8H3.5a.75.75 0 0 0 0 1.5h12.87a3 3 0 1 0 0 6H3.5a.75.75 0 0 0 0 1.5h16z"/></svg>`,
    cloud: `<svg class="detail-icon" viewBox="0 0 24 24"><path d="M14.07 7.5a6 6 0 0 0-11.32 2.2A4.5 4.5 0 0 0 7.5 19h9a5.5 5.5 0 0 0 2-10.74 6 6 0 0 0-4.43-.76zm1.43 10H7.5a3 3 0 1 1 0-6h.05a.75.75 0 0 0 .74-.66 4.5 4.5 0 0 1 8.95-1.02.75.75 0 0 0 .6.63A4 4 0 0 1 16.5 17.5z"/></svg>`
};

const getAqiInfo = (pm25) => {
    if (pm25 === "N/A") return { text: "N/A", color: "#6c757d" };
    const val = parseFloat(pm25);
    if (val <= 12.0) return { text: "Good", color: "#4CAF50" };
    if (val <= 35.4) return { text: "Moderate", color: "#FFC107" };
    if (val <= 55.4) return { text: "Unhealthy (SG)", color: "#FF9800" };
    if (val <= 150.4) return { text: "Unhealthy", color: "#F44336" };
    if (val <= 250.4) return { text: "Very Unhealthy", color: "#9C27B0" };
    return { text: "Hazardous", color: "#780000" };
};

const setLoading = (isLoading) => {
    if (isLoading) {
        weatherInfo.classList.add('hidden');
        loadingSpinner.classList.remove('hidden');
    } else {
        weatherInfo.classList.remove('hidden');
        loadingSpinner.classList.add('hidden');
    }
};


async function getWeather(event) {
    event.preventDefault();
    const city = weatherInput.value.trim();

    if (!city) {
        weatherInfo.innerHTML = `<p class="placeholder-text" style="color: #FF9800;">Please enter a city name.</p>`;
        setLoading(false); 
        return;
    }

    const apiKey = "6324f53ed38d4d59b48133646251304";
    const apiURL = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
    setLoading(true);
    
    try {
        const response = await fetch(apiURL);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error.message || "City not found.");
        }

        const data = await response.json();
        console.log(data);
        const { location, current } = data;
        const aqiPm25 = current.air_quality?.["pm2_5"] ? current.air_quality["pm2_5"].toFixed(1) : "N/A";
        const aqiInfo = getAqiInfo(aqiPm25);
        setLoading(false);
        weatherInfo.innerHTML = `
            <div class="weather-result-card">
                <h2 class="location-heading">${location.name}, ${location.country}</h2>
                <p class="last-updated">Last Updated: ${current.last_updated.replace(' ', ' - ')}</p>
                
                <div class="current-conditions">
                    <div class="temp">${Math.round(current.temp_c)}°C</div>
                    <div class="condition-text">${current.condition.text}</div>
                </div>

                <div class="details-grid">
                    <div class="detail-item">${icons.feelsLike}<div class="detail-text"><span class="detail-label">Feels Like</span><span class="detail-value">${Math.round(current.feelslike_c)}°C</span></div></div>
                    <div class="detail-item">${icons.humidity}<div class="detail-text"><span class="detail-label">Humidity</span><span class="detail-value">${current.humidity}%</span></div></div>
                    
                    <div class="detail-item">${icons.wind}<div class="detail-text"><span class="detail-label">Wind Speed</span><span class="detail-value">${current.wind_kph} kph</span></div></div>
                    <div class="detail-item">${icons.pressure}<div class="detail-text"><span class="detail-label">Pressure</span><span class="detail-value">${current.pressure_mb} mb</span></div></div>
                    
                    <div class="detail-item">${icons.uv}<div class="detail-text"><span class="detail-label">UV Index</span><span class="detail-value">${current.uv}</span></div></div>
                    <div class="detail-item">${icons.visibility}<div class="detail-text"><span class="detail-label">Visibility</span><span class="detail-value">${current.vis_km} km</span></div></div>
                    
                    <div class="detail-item">${icons.cloud}<div class="detail-text"><span class="detail-label">Cloud Cover</span><span class="detail-value">${current.cloud}%</span></div></div>
                    
                    <div class="detail-item detail-aqi" style="background-color: ${aqiInfo.color}; border: 1px solid ${aqiInfo.color};">
                        <div class="detail-icon" style="fill: #fff;">${icons.aqi}</div>
                        <div class="detail-text">
                            <span class="detail-label" style="color: #eee;">AQI (PM2.5)</span>
                            <span class="detail-value" style="color: #fff;">${aqiPm25} (${aqiInfo.text})</span>
                        </div>
                    </div>
                </div>
            </div>`;

    } catch (error) {
        setLoading(false);
        weatherInfo.innerHTML = `<p class="placeholder-text" style="color: #F44336;">${error.message}</p>`;
        console.error("Error fetching weather data:", error);
    }
}

weatherForm.addEventListener("submit", getWeather);