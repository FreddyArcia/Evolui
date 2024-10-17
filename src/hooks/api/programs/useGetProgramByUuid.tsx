import { getProgramByUuid } from '@Evolui/api/strapi/programs';
import { Program, ProgramPopulate } from '@Evolui/api/strapi/programs/type';
import { useState } from 'react';

export const useGetProgramByUuid = ({populate}:{populate: boolean}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [program, setProgram] = useState<ProgramPopulate | null>(null);

  const handleGetProgramByUuid = async (uuid: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getProgramByUuid({uuid: uuid, populate: populate});
      const data = await response

      setProgram(data as ProgramPopulate);
      return data
    } catch (error) {
      setError((error as Error).message);
      return null
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetProgramByUuid,
    program,
    loading,
    error,
  };
};
