const axios = require('axios');

class PlacesAgent {
  async getPlaces(lat, lon, place) {
    const query = `
[out:json];
node(around:5000,${lat},${lon})[tourism~"attraction|museum|zoo|theme_park|gallery|viewpoint"];
out;
`;
    console.log("Generated Overpass API query:", query);

    const endpoints = [
      'https://overpass-api.de/api/interpreter',
      'https://overpass.kumi.systems/api/interpreter'
    ];

    for (const endpoint of endpoints) {
      try {
        console.log(`Sending request to Overpass API endpoint: ${endpoint}`);
        const response = await axios.post(endpoint, query, {
          headers: { 'Content-Type': 'text/plain' }
        });

        console.log('Overpass API raw response:', response.data);

        if (response.status !== 200) {
          console.error(`Overpass API error: Received status code ${response.status}`);
          continue;
        }

        const places = response.data.elements
          .map(el => el.tags && el.tags.name)
          .filter(Boolean)
          .slice(0, 5);

        if (places.length === 0) {
          console.error("Overpass API error: No attractions found in response.", response.data);
          return `I couldn't find any places to visit in ${place}.`;
        }

        return `Here are some places you can visit in ${place}:\n- ${places.join('\n- ')}`;
      } catch (error) {
        console.error(`Error with Overpass API endpoint ${endpoint}:`, error);
      }
    }

    return `I couldn't fetch places for ${place}. Please try again later.`;
  }
}

module.exports = PlacesAgent;
