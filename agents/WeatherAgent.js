const axios = require('axios');

class WeatherAgent {
  async getWeather(lat, lon, place) {
    try {
      console.log("Weather API input:", { lat, lon });
      const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: lat,
          longitude: lon,
          current_weather: true,
          hourly: 'precipitation_probability'
        }
      });
      console.log('Weather API raw response:', response.data);

      if (response.status !== 200) {
        console.error(`Weather API error: Received status code ${response.status}`);
        return `I couldn't fetch the weather for ${place}.`;
      }

      const weather = response.data.current_weather;
      const precipArray = response.data.hourly && response.data.hourly.precipitation_probability;
      let precip = "--";
      if (precipArray && precipArray.length > 0) precip = precipArray[0];

      if (!weather) {
        console.error("Weather API error: Missing 'current_weather' field in response.");
        return `I couldn't fetch the weather for ${place}.`;
      }

      return `In ${place} it's currently ${weather.temperature}°C with a chance of ${precip}% to rain.`;
    } catch (error) {
      if (error.response) {
        console.error("Weather API HTTP error:", {
          status: error.response.status,
          data: error.response.data
        });
      } else {
        console.error("Weather API call failed:", error);
      }
      return `I couldn't fetch the weather for ${place}. Please try again later.`;
    }
  }
}

module.exports = WeatherAgent;
