import { useState, useEffect } from 'react';

interface ProgressState {
  completedTopics: string[];
  completedPhases: string[];
  phaseScores: Record<string, number>; // phaseId -> score (0-100)
}

const STORAGE_KEY = 'c-systems-learning-progress';

export function useProgress() {
  const [state, setState] = useState<ProgressState>({
    completedTopics: [],
    completedPhases: [],
    phaseScores: {},
  });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setState(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  const saveState = (newState: ProgressState) => {
    setState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  };

  const toggleTopic = (topicId: string) => {
    const newCompletedTopics = state.completedTopics.includes(topicId)
      ? state.completedTopics.filter(id => id !== topicId)
      : [...state.completedTopics, topicId];
    
    saveState({
      ...state,
      completedTopics: newCompletedTopics
    });
  };

  const completePhase = (phaseId: string, score: number) => {
    const newCompletedPhases = state.completedPhases.includes(phaseId)
      ? state.completedPhases
      : [...state.completedPhases, phaseId];

    saveState({
      ...state,
      completedPhases: newCompletedPhases,
      phaseScores: {
        ...state.phaseScores,
        [phaseId]: score
      }
    });
  };

  const isTopicCompleted = (topicId: string) => state.completedTopics.includes(topicId);
  const isPhaseCompleted = (phaseId: string) => state.completedPhases.includes(phaseId);
  const getPhaseScore = (phaseId: string) => state.phaseScores[phaseId];

  return {
    completedTopics: state.completedTopics,
    completedPhases: state.completedPhases,
    phaseScores: state.phaseScores,
    toggleTopic,
    completePhase,
    isTopicCompleted,
    isPhaseCompleted,
    getPhaseScore
  };
}
