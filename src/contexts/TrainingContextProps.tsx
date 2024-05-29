import { TrainingData, TrainingStages } from '@Evolui/api/training/typeV2';
import React, { createContext, useState, ReactNode, useMemo } from 'react';

export interface TrainingStorePlayer {
  activeTraining: {training_stages?: TrainingStages[] | null} | null;
  generalData?: TrainingData | null
  formattedTime?: string
}

export interface TrainingContextProps {
  trainingData: TrainingStorePlayer;
  setTrainingData: (data: TrainingStorePlayer) => void;
}

const defaultTrainingContext: TrainingContextProps = {
  trainingData: { activeTraining: null, generalData: null },
  setTrainingData: () => {}
};

export const TrainingContext = createContext<TrainingContextProps>(defaultTrainingContext);

export const TrainingProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [trainingData, setTrainingData] = useState<TrainingStorePlayer>({
    activeTraining: {},
    generalData: null,
  });

  const value = useMemo(() => ({
    trainingData,
    setTrainingData
  }), [trainingData]);

  return (
    <TrainingContext.Provider value={value}>
      {children}
    </TrainingContext.Provider>
  );
};
