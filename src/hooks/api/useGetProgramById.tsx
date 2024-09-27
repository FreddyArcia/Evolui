import { getProgramById } from '@Evolui/api/strapi/programs/inedx';
import { useState } from 'react';

export const useGetProgramById = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [program, setProgram] = useState<any>(null);

  const handleGetProgramById = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProgramById(id);
      setProgram(data.data); // Asumiendo que los datos están en `data`
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetProgramById,
    program,
    loading,
    error,
  };
};
