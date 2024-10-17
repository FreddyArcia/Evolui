import { getProgramByUuid } from '@Evolui/api/strapi/programs';
import { Program, ProgramPopulate } from '@Evolui/api/strapi/programs/type';
import { getTrainingIsoByUuid } from '@Evolui/api/strapi/training-isolateds';
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type';
import { useState } from 'react';

export const useGetTrainingIsoByUuid = ({populate}:{populate: boolean}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trainingIso, setTrainingIso] = useState<TrainingIsolatedPopulate | null>(null);

  const handleGetTrainingIsoByUuid = async (uuid: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getTrainingIsoByUuid({uuid: uuid, populate: populate});
      const data = await response

      setTrainingIso(data as TrainingIsolatedPopulate);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetTrainingIsoByUuid,
    trainingIso,
    loading,
    error,
  };
};
