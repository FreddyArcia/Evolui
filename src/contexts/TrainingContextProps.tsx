import { TrainingStages } from '@Evolui/api/training/type';
import React, { createContext, useState, ReactNode } from 'react';

interface TrainingData {
  activeTraining: {training_stages?: TrainingStages | null} | null;
}

interface TrainingContextProps {
  trainingData: TrainingData;
  setTrainingData: (data: TrainingData) => void;
}

const defaultTrainingContext: TrainingContextProps = {
  trainingData: { activeTraining: null },
  setTrainingData: () => {} // No hace nada, pero evita errores de TypeScript
};

export const TrainingContext = createContext<TrainingContextProps>(defaultTrainingContext);

export const TrainingProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [trainingData, setTrainingData] = useState<TrainingData>({
    activeTraining: {},
  });

  return (
    <TrainingContext.Provider value={{ trainingData, setTrainingData }}>
      {children}
    </TrainingContext.Provider>
  );
};
