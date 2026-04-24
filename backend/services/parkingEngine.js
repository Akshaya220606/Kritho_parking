const {
  trafficLevels,
  structuredDestinations,
  historicalOccupancy,
  unstructuredZoneSignals
} = require("../data/mockData");

const getTimeBucket = () => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 22) return "evening";
  return "night";
};

const inferZoneType = (destination = "") => {
  const value = destination.toLowerCase();
  const isStructured = structuredDestinations.some((item) => value.includes(item));
  return isStructured ? "structured" : "unstructured";
};

const getStructuredInsights = () => {
  const bucket = getTimeBucket();
  const baseOccupancy = historicalOccupancy[bucket];
  const traffic = trafficLevels[bucket];
  const occupancy = Math.min(98, Math.round(baseOccupancy * (1 + traffic * 0.15)));
  const searchTime = Math.max(2, Math.round((occupancy / 100) * 14));

  return {
    occupancyLevel: `${occupancy}%`,
    expectedSearchTimeMins: searchTime,
    trafficLevel: traffic,
    suggestion: occupancy > 85 ? "Use edge parking and last-mile ride." : "Main garage parking likely available."
  };
};

const getUnstructuredInsights = () => {
  const scoredZones = unstructuredZoneSignals.map((item) => {
    const score = Math.round(item.passive * 0.4 + item.crowd * 0.4 + item.prediction * 0.2);
    return {
      ...item,
      score
    };
  });

  return scoredZones.sort((a, b) => b.score - a.score);
};

const buildRecommendations = (zoneType) => {
  const base = [
    {
      type: "recommended",
      title: "Park at Edge",
      color: "#22c55e",
      distanceKm: 1.6,
      travelTimeMins: zoneType === "structured" ? 12 : 14,
      costUsd: 18.5,
      safety: "A+",
      parkingProbability: 0.92,
      lastMileMins: 4
    },
    {
      type: "alternative",
      title: "Enter Core",
      color: "#facc15",
      distanceKm: 0.8,
      travelTimeMins: zoneType === "structured" ? 21 : 28,
      costUsd: 42,
      safety: "B-",
      parkingProbability: 0.45,
      lastMileMins: 1
    },
    {
      type: "risky",
      title: "Unregulated Spot",
      color: "#ef4444",
      distanceKm: 0.5,
      travelTimeMins: 45,
      costUsd: 0,
      safety: "F",
      parkingProbability: 0.12,
      lastMileMins: 0
    }
  ];

  return base.map((item) => {
    const decisionScore =
      item.travelTimeMins * 0.25 +
      (1 - item.parkingProbability) * 100 * 0.35 +
      item.costUsd * 0.1 +
      item.lastMileMins * 0.3;
    return { ...item, decisionScore: Number(decisionScore.toFixed(2)) };
  });
};

const getNavigationData = () => ({
  route: [
    "Head north on Main Rd",
    "Take left towards Green Zone A",
    "Continue 500m and park at edge lot"
  ],
  etaMins: 18,
  distanceKm: 3.2,
  mode: "Auto-rickshaw + walk"
});

const getVoiceResponse = (query = "") => {
  const q = query.toLowerCase();
  if (q.includes("mall")) return "Parking is 90% full. Better option is 300m away in Green Zone A.";
  if (q.includes("airport")) return "Terminal area is congested. Use covered lot C and save about 8 minutes.";
  return "Live congestion detected. Recommended strategy is to park at the edge and use quick last-mile transit.";
};

module.exports = {
  inferZoneType,
  getStructuredInsights,
  getUnstructuredInsights,
  buildRecommendations,
  getNavigationData,
  getVoiceResponse
};
