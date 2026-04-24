const trafficLevels = {
  morning: 0.55,
  afternoon: 0.72,
  evening: 0.86,
  night: 0.38
};

const structuredDestinations = [
  "mall",
  "airport",
  "office",
  "it park",
  "terminal",
  "hospital",
  "metro"
];

const historicalOccupancy = {
  morning: 68,
  afternoon: 74,
  evening: 91,
  night: 42
};

const unstructuredZoneSignals = [
  { zone: "Green Zone A", passive: 88, crowd: 72, prediction: 84, risk: "low" },
  { zone: "Yellow Zone B", passive: 62, crowd: 60, prediction: 57, risk: "medium" },
  { zone: "Red Zone C", passive: 28, crowd: 24, prediction: 38, risk: "high" }
];

module.exports = {
  trafficLevels,
  structuredDestinations,
  historicalOccupancy,
  unstructuredZoneSignals
};
