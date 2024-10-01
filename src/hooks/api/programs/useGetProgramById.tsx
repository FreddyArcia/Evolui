import { getProgramById } from '@Evolui/api/strapi/programs';
import { Program, ProgramPopulate } from '@Evolui/api/strapi/programs/type';
import { useState } from 'react';

export const useGetProgramById = ({populate}:{populate: boolean}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [program, setProgram] = useState<any>(null);

  const handleGetProgramById = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getProgramById({id: id, populate: populate});
      const data = populate
      ? ((await response) as ProgramPopulate)
      : ((await response) as Program)
      setProgram(data);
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
