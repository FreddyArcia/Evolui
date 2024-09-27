import { updateTrainingIsolated } from '@Evolui/api/strapi/training-isolateds';
import { useState } from 'react';

export const useUpdateTrainingIsolated = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [updatedTrainingIsolated, setUpdatedTrainingIsolated] = useState<any>(null);

  const handleUpdateTrainingIsolated = async (id: number, data: any) => {
    setLoading(true);
    setError(null);
    try {
      const updatedData = await updateTrainingIsolated(id, data);
      setUpdatedTrainingIsolated(updatedData);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleUpdateTrainingIsolated,
    updatedTrainingIsolated,
    loading,
    error,
  };
};
