const weather = document.querySelector('#tiempo');
const basque = document.documentElement.lang === 'eu';
const statusLine = weather.querySelector('#status');
const readings = weather.querySelector('dl');
const hourlyPanel = weather.querySelector('.hourly');
const clock = new Intl.DateTimeFormat('es-ES', {
    timeZone: 'Europe/Madrid',
    hour: '2-digit',
    minute: '2-digit'
});

const endpoint = new URL('https://api.open-meteo.com/v1/forecast');
endpoint.search = new URLSearchParams({
    latitude: '43.237895',
    longitude: '-2.876323',
    current: 'temperature_2m,wind_speed_10m',
    hourly: 'precipitation_probability',
    forecast_hours: 7,
    timeformat: 'unixtime',
    timezone: 'Europe/Madrid'
});

function localTime(seconds) {
    return clock.format(seconds * 1000);
}

function showWeather({ current, hourly }) {
    // Open-Meteo assigns the probability to the hour ending at each timestamp.
    const periods = hourly.time.map((end, index) => ({
        end,
        label: localTime(end - 3600) + '–' + localTime(end),
        chance: hourly.precipitation_probability[index]
    })).filter(period => period.end > current.time);

    if (![current.temperature_2m, current.wind_speed_10m, current.time].every(Number.isFinite)
        || periods.length === 0 || periods.some(({ chance }) => !Number.isFinite(chance))) {
        throw new Error('Incomplete forecast');
    }

    const forecast = weather.querySelector('.forecast');
    forecast.replaceChildren();
    for (const { label, chance } of periods) {
        const item = document.createElement('div');
        const value = document.createElement('strong');
        const bar = document.createElement('meter');
        value.textContent = chance + ' %';
        bar.max = 100;
        bar.value = chance;
        bar.setAttribute('aria-hidden', 'true');
        item.append(label, value, bar);
        forecast.append(item);
    }

    weather.querySelector('#temperature').textContent = Math.round(current.temperature_2m) + ' °C';
    weather.querySelector('#wind').textContent = Math.round(current.wind_speed_10m) + ' km/h';
    weather.querySelector('#rain').textContent = periods[0].chance + ' %';
    weather.querySelector('#rain-hour').textContent = periods[0].label;
    const source = document.createElement('a');
    source.href = 'https://open-meteo.com/';
    source.textContent = 'Open-Meteo';
    statusLine.replaceChildren(localTime(current.time) + ' · ', source);
    readings.hidden = false;
    hourlyPanel.hidden = false;
}

let lastRequest = 0;
async function refreshWeather() {
    if (document.hidden || Date.now() - lastRequest < 60000) return;
    lastRequest = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error('Forecast unavailable');
        showWeather(await response.json());
    } catch {
        lastRequest = 0;
        readings.hidden = true;
        hourlyPanel.hidden = true;
        statusLine.textContent = basque ? 'Iragarpena ez dago erabilgarri' : 'Previsión no disponible';
    } finally {
        clearTimeout(timeout);
    }
}

refreshWeather();
setInterval(refreshWeather, 15 * 60 * 1000);
document.addEventListener('visibilitychange', refreshWeather);
window.addEventListener('online', refreshWeather);
