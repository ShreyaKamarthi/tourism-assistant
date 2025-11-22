# Tourism Assistant

This is a Node.js console application that acts as a multi-agent tourism assistant. It uses three public APIs to provide weather information and nearby tourist attractions for a given place.

## Features
- Extracts the city/place name from natural language input.
- Calls child agents for weather and places information.
- Uses the following APIs:
  - [Nominatim Geocoding API](https://nominatim.openstreetmap.org/)
  - [Open-Meteo API](https://open-meteo.com/)
  - [Overpass API](https://overpass-api.de/)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the application:
   ```bash
   node index.js
   ```

## Project Structure
- `index.js`: Entry point of the application.
- `agents/`
  - `TourismAgent.js`: Parent agent orchestrating the workflow.
  - `WeatherAgent.js`: Child agent for weather information.
  - `PlacesAgent.js`: Child agent for places information.

## Example Usage
```bash
> I’m going to go to Bangalore, what is the temperature there?
In Bangalore it’s currently 24°C with a chance of 35% to rain.

> I’m going to go to Bangalore, what are the places I can visit?
These are the places you can go:
Lalbagh
Sri Chamarajendra Park
...

> I’m going to go to Bangalore, what is the temperature there? And what are the places I can visit?
In Bangalore it’s currently 24°C with a chance of 35% to rain. And these are the places you can go:
Lalbagh
Sri Chamarajendra Park
...
```