import { getPrograms } from '@Evolui/api/strapi/programs/inedx';
import { useState } from 'react';

export const useGetPrograms = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [programs, setPrograms] = useState<any[]>([]);

  const handleGetPrograms = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPrograms();
      setPrograms(data.data); // Asumiendo que los datos están en `data`
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetPrograms,
    programs,
    loading,
    error,
  };
};
