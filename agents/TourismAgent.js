const axios = require('axios');
const WeatherAgent = require('./WeatherAgent');
const PlacesAgent = require('./PlacesAgent');

class TourismAgent {
  async handleInput(input) {
    const place = this.extractPlace(input);
    console.log("Extracted place:", place);

    if (!place) {
      return "I couldn't identify the place in your input. Please try again.";
    }

    const location = await this.getLocation(place);
    console.log("Nominatim geocoding response:", location);

    if (!location) {
      return `I don’t know if this place exists. Please check the name and try again.`;
    }

    const { lat, lon, display_name } = location;
    const inputHasWeather = /weather|temperature|rain/i.test(input);
    const inputHasPlaces = /places|attractions|visit/i.test(input);

    const tasks = [];

    if (inputHasWeather) {
      const weatherAgent = new WeatherAgent();
      tasks.push(weatherAgent.getWeather(lat, lon, display_name));
    }

    if (inputHasPlaces || (!inputHasWeather && !inputHasPlaces)) {
      const placesAgent = new PlacesAgent();
      tasks.push(placesAgent.getPlaces(lat, lon, display_name));
    }

    const results = await Promise.all(tasks);
    const finalResponse = results.filter(Boolean).join(' ');

    return finalResponse || "I couldn't provide any useful information. Please try again.";
  }

  extractPlace(input) {
    // Normalize input to lowercase and remove extra spaces
    const normalizedInput = input.toLowerCase().replace(/[^a-zA-Z\s]/g, '').trim();

    // Define common stop words to ignore
    const stopWords = ['what', 'is', 'the', 'temperature', 'weather', 'in', 'to', 'at', 'there', 'my', 'plan', 'trip', 'lets'];

    // Split input into words and filter out stop words
    const words = normalizedInput.split(/\s+/).filter(word => !stopWords.includes(word));

    // Return the last remaining word or join all remaining words as the place name
    return words.length > 0 ? words.join(' ') : null;
  }

  async getLocation(place) {
    try {
      console.log("Attempting to geocode place:", place);
      const response = await axios.get('https://nominatim.openstreetmap.org/search', {
        params: {
          q: place,
          format: 'json',
          limit: 1
        }
      });
      console.log('Nominatim raw response:', response.data);

      if (response.data && response.data.length > 0) {
        return response.data[0];
      } else {
        console.log("No results for place:", place);

        // Try the last word alone if not already attempted
        const lastWord = place.split(' ').pop();
        if (lastWord && lastWord !== place) {
          console.log("Retrying geocode with last word:", lastWord);
          return await this.getLocation(lastWord);
        }

        return null;
      }
    } catch (error) {
      console.error("Error during geocoding:", error);
      return null;
    }
  }
}

module.exports = TourismAgent;