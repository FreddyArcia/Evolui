import { getTrainingIsolatedById } from '@Evolui/api/strapi/training-isolateds';
import { useState } from 'react';

export const useGetTrainingIsolatedById = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trainingIsolated, setTrainingIsolated] = useState<any>(null);

  const handleGetTrainingIsolatedById = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTrainingIsolatedById(id);
      setTrainingIsolated(data.data); // Asumiendo que los datos están en `data`
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetTrainingIsolatedById,
    trainingIsolated,
    loading,
    error,
  };
};
