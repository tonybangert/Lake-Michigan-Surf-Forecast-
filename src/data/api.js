// Open-Meteo Marine & Weather API integration
// Free, no API key needed — provides wave, wind, and weather forecasts

const MARINE_BASE = 'https://marine-api.open-meteo.com/v1/marine'
const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast'

export async function fetchSpotForecast(lat, lng) {
  const [marine, weather] = await Promise.all([
    fetchMarine(lat, lng),
    fetchWeather(lat, lng),
  ])

  return mergeForecast(marine, weather)
}

async function fetchMarine(lat, lng) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    hourly: [
      'wave_height',
      'wave_direction',
      'wave_period',
      'wind_wave_height',
      'wind_wave_direction',
      'wind_wave_period',
      'swell_wave_height',
      'swell_wave_direction',
      'swell_wave_period',
    ].join(','),
    forecast_days: 7,
    timezone: 'America/Chicago',
  })

  const res = await fetch(`${MARINE_BASE}?${params}`)
  if (!res.ok) throw new Error(`Marine API error: ${res.status}`)
  return res.json()
}

async function fetchWeather(lat, lng) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    hourly: [
      'temperature_2m',
      'apparent_temperature',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'weather_code',
      'cloud_cover',
      'precipitation_probability',
    ].join(','),
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'weather_code',
      'wind_speed_10m_max',
      'wind_gusts_10m_max',
    ].join(','),
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    forecast_days: 7,
    timezone: 'America/Chicago',
  })

  const res = await fetch(`${WEATHER_BASE}?${params}`)
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`)
  return res.json()
}

function mergeForecast(marine, weather) {
  const hours = marine.hourly.time.map((time, i) => ({
    time,
    // Wave data (meters -> feet conversion)
    waveHeight: metersToFeet(marine.hourly.wave_height?.[i]),
    waveDirection: marine.hourly.wave_direction?.[i],
    wavePeriod: marine.hourly.wave_period?.[i],
    windWaveHeight: metersToFeet(marine.hourly.wind_wave_height?.[i]),
    windWaveDirection: marine.hourly.wind_wave_direction?.[i],
    windWavePeriod: marine.hourly.wind_wave_period?.[i],
    swellHeight: metersToFeet(marine.hourly.swell_wave_height?.[i]),
    swellDirection: marine.hourly.swell_wave_direction?.[i],
    swellPeriod: marine.hourly.swell_wave_period?.[i],
    // Weather data
    temperature: weather.hourly.temperature_2m?.[i],
    feelsLike: weather.hourly.apparent_temperature?.[i],
    windSpeed: weather.hourly.wind_speed_10m?.[i],
    windDirection: weather.hourly.wind_direction_10m?.[i],
    windGust: weather.hourly.wind_gusts_10m?.[i],
    weatherCode: weather.hourly.weather_code?.[i],
    cloudCover: weather.hourly.cloud_cover?.[i],
    precipProbability: weather.hourly.precipitation_probability?.[i],
  }))

  const daily = weather.daily.time.map((time, i) => ({
    time,
    tempMax: weather.daily.temperature_2m_max?.[i],
    tempMin: weather.daily.temperature_2m_min?.[i],
    sunrise: weather.daily.sunrise?.[i],
    sunset: weather.daily.sunset?.[i],
    weatherCode: weather.daily.weather_code?.[i],
    windMax: weather.daily.wind_speed_10m_max?.[i],
    gustMax: weather.daily.wind_gusts_10m_max?.[i],
  }))

  return { hours, daily }
}

function metersToFeet(m) {
  if (m == null) return null
  return Math.round(m * 3.281 * 10) / 10
}

// Determine surf quality from conditions
export function getSurfRating(waveHeight, wavePeriod, windSpeed) {
  if (waveHeight == null) return { label: 'Unknown', color: 'wave-flat', score: 0 }

  // Lake Michigan scale (smaller than ocean)
  if (waveHeight < 0.5) return { label: 'Flat', color: 'wave-flat', score: 0 }
  if (waveHeight < 1.0) {
    if (windSpeed > 20) return { label: 'Choppy', color: 'wave-poor', score: 1 }
    return { label: 'Ankle High', color: 'wave-poor', score: 1 }
  }
  if (waveHeight < 2.0) {
    if (windSpeed > 25) return { label: 'Choppy', color: 'wave-poor', score: 2 }
    if (wavePeriod >= 5) return { label: 'Fair', color: 'wave-fair', score: 3 }
    return { label: 'Fair-', color: 'wave-fair', score: 2 }
  }
  if (waveHeight < 3.5) {
    if (windSpeed > 30) return { label: 'Messy', color: 'wave-poor', score: 2 }
    if (wavePeriod >= 6) return { label: 'Good', color: 'wave-good', score: 4 }
    return { label: 'Fair+', color: 'wave-fair', score: 3 }
  }
  if (waveHeight < 6) {
    if (wavePeriod >= 7 && windSpeed < 25) return { label: 'Epic', color: 'wave-epic', score: 5 }
    return { label: 'Good+', color: 'wave-good', score: 4 }
  }
  // 6ft+ on Lake Michigan is serious
  return { label: 'XXL', color: 'wave-epic', score: 5 }
}

// Wind direction helpers
export function degreesToCardinal(deg) {
  if (deg == null) return '--'
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  return dirs[Math.round(deg / 22.5) % 16]
}

// Weather code to description/icon
export function weatherCodeToInfo(code) {
  const map = {
    0: { desc: 'Clear sky', icon: 'sun' },
    1: { desc: 'Mostly clear', icon: 'sun' },
    2: { desc: 'Partly cloudy', icon: 'cloud-sun' },
    3: { desc: 'Overcast', icon: 'cloud' },
    45: { desc: 'Foggy', icon: 'cloud-fog' },
    48: { desc: 'Rime fog', icon: 'cloud-fog' },
    51: { desc: 'Light drizzle', icon: 'cloud-drizzle' },
    53: { desc: 'Drizzle', icon: 'cloud-drizzle' },
    55: { desc: 'Heavy drizzle', icon: 'cloud-drizzle' },
    61: { desc: 'Light rain', icon: 'cloud-rain' },
    63: { desc: 'Rain', icon: 'cloud-rain' },
    65: { desc: 'Heavy rain', icon: 'cloud-rain' },
    71: { desc: 'Light snow', icon: 'snowflake' },
    73: { desc: 'Snow', icon: 'snowflake' },
    75: { desc: 'Heavy snow', icon: 'snowflake' },
    80: { desc: 'Rain showers', icon: 'cloud-rain-wind' },
    81: { desc: 'Moderate showers', icon: 'cloud-rain-wind' },
    82: { desc: 'Heavy showers', icon: 'cloud-rain-wind' },
    95: { desc: 'Thunderstorm', icon: 'cloud-lightning' },
    96: { desc: 'Thunderstorm w/ hail', icon: 'cloud-lightning' },
    99: { desc: 'Severe thunderstorm', icon: 'cloud-lightning' },
  }
  return map[code] || { desc: 'Unknown', icon: 'cloud' }
}
