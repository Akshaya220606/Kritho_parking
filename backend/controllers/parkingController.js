const {
  inferZoneType,
  getStructuredInsights,
  getUnstructuredInsights,
  buildRecommendations,
  getNavigationData,
  getVoiceResponse
} = require("../services/parkingEngine");

const feedbackLog = [];

const analyzeLocation = (req, res) => {
  const { destination } = req.body || {};
  if (!destination) {
    return res.status(400).json({ error: "destination is required" });
  }

  const zoneType = inferZoneType(destination);
  const insights =
    zoneType === "structured"
      ? getStructuredInsights()
      : { zones: getUnstructuredInsights() };

  return res.json({
    destination,
    zoneType,
    insights
  });
};

const getRecommendations = (req, res) => {
  const zoneType = req.query.zoneType || "unstructured";
  const options = buildRecommendations(zoneType);

  return res.json({
    zoneType,
    options
  });
};

const submitFeedback = (req, res) => {
  const { zone, success } = req.body || {};
  if (!zone || typeof success !== "boolean") {
    return res.status(400).json({ error: "zone and success are required" });
  }

  const payload = {
    zone,
    success,
    timestamp: new Date().toISOString()
  };
  feedbackLog.push(payload);

  return res.json({
    message: "Feedback submitted successfully",
    totalFeedback: feedbackLog.length
  });
};

const getNavigation = (_req, res) => {
  return res.json(getNavigationData());
};

const voiceQuery = (req, res) => {
  const { query } = req.body || {};
  if (!query) {
    return res.status(400).json({ error: "query is required" });
  }
  return res.json({ response: getVoiceResponse(query) });
};

module.exports = {
  analyzeLocation,
  getRecommendations,
  submitFeedback,
  getNavigation,
  voiceQuery
};
