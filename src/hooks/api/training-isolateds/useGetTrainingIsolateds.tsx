import { getTrainingIsolateds } from '@Evolui/api/strapi/training-isolateds';
import { useState } from 'react';

export const useGetTrainingIsolateds = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trainingIsolateds, setTrainingIsolateds] = useState<any[]>([]);

  const handleGetTrainingIsolateds = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTrainingIsolateds();
      setTrainingIsolateds(data.data); // Asumiendo que los datos están en `data`
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetTrainingIsolateds,
    trainingIsolateds,
    loading,
    error,
  };
};
