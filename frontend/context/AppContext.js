import React, { createContext, useContext, useState } from "react";
import { api } from "../services/api";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [destination, setDestination] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [navigationData, setNavigationData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeAndLoadRecommendations = async (value) => {
    try {
      setLoading(true);
      setError("");
      setDestination(value);
      const analysisResult = await api.analyzeLocation(value);
      const recommendationResult = await api.getRecommendations(analysisResult.zoneType);
      setAnalysis(analysisResult);
      setRecommendations(recommendationResult.options);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadNavigationData = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api.getNavigationData();
      setNavigationData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const submitFeedback = async (success) => {
    if (!analysis?.zoneType) return null;
    return api.submitFeedback(analysis.zoneType, success);
  };

  return (
    <AppContext.Provider
      value={{
        destination,
        analysis,
        recommendations,
        navigationData,
        loading,
        error,
        analyzeAndLoadRecommendations,
        loadNavigationData,
        submitFeedback
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
