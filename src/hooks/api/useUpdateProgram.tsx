import { updateProgram } from '@Evolui/api/strapi/programs/inedx';
import { useState } from 'react';

export const useUpdateProgram = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [updatedProgram, setUpdatedProgram] = useState<any>(null);

  const handleUpdateProgram = async (id: number, data: any) => {
    setLoading(true);
    setError(null);
    try {
      const updatedData = await updateProgram(id, data);
      setUpdatedProgram(updatedData);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleUpdateProgram,
    updatedProgram,
    loading,
    error,
  };
};
