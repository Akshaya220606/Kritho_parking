# ParkSmart AI - Full Stack Prototype

Hackathon-ready prototype built from the provided ParkSmart AI UI direction.

## Folder Structure

```text
krithoathon/
  frontend/
    components/
    context/
    navigation/
    screens/
    services/
    App.js
  backend/
    controllers/
    data/
    routes/
    services/
    server.js
```

## Setup

### 1) Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2) Frontend (Expo React Native)

```bash
cd frontend
npm install
npm start
```

Open on Android/iOS emulator or Expo Go.

> If testing on a physical phone, update `BASE_URL` in `frontend/services/api.js` from `localhost` to your PC local network IP.

## API Endpoints

- `POST /analyze-location`
- `GET /get-recommendations?zoneType=structured|unstructured`
- `POST /submit-feedback`
- `GET /get-navigation-data`
- `POST /voice-query`

## Sample Responses

### POST `/analyze-location`

Request:

```json
{ "destination": "Citywalk Mall" }
```

Response:

```json
{
  "destination": "Citywalk Mall",
  "zoneType": "structured",
  "insights": {
    "occupancyLevel": "89%",
    "expectedSearchTimeMins": 12,
    "trafficLevel": 0.86,
    "suggestion": "Use edge parking and last-mile ride."
  }
}
```

### GET `/get-recommendations?zoneType=unstructured`

```json
{
  "zoneType": "unstructured",
  "options": [
    {
      "type": "recommended",
      "title": "Park at Edge",
      "color": "#22c55e",
      "distanceKm": 1.6,
      "travelTimeMins": 14,
      "costUsd": 18.5,
      "safety": "A+",
      "parkingProbability": 0.92,
      "lastMileMins": 4,
      "decisionScore": 11.55
    }
  ]
}
```

### POST `/voice-query`

Request:

```json
{ "query": "Find parking near mall" }
```

Response:

```json
{
  "response": "Parking is 90% full. Better option is 300m away in Green Zone A."
}
```
