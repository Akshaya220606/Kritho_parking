const express = require("express");
const {
  analyzeLocation,
  getRecommendations,
  submitFeedback,
  getNavigation,
  voiceQuery
} = require("../controllers/parkingController");

const router = express.Router();

router.post("/analyze-location", analyzeLocation);
router.get("/get-recommendations", getRecommendations);
router.post("/submit-feedback", submitFeedback);
router.get("/get-navigation-data", getNavigation);
router.post("/voice-query", voiceQuery);

module.exports = router;
