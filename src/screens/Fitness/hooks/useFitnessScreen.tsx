import { Challenges, Programs } from '@Evolui/screens/Home/components'
import { useEffect, useState } from 'react'
import { ProgramsList } from '../components/programs/programList'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { Box } from '@Evolui/design-system'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { TrainingIsolatedsList } from '../components/training-isolateds/trainingIsolatedsList'

export const useFitnessScreen = () => {
  const [step, setStep] = useState(0)
  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  useEffect(() => {
    if (!programs) {
      handleGetPrograms()
    }
    if (!trainingIsolateds) {
      handleGetTrainingIsolateds()
    }
  }, [])

  const tabViewData = [
    {
      title: 'Programas',
      content: !programs ? <Box /> : <ProgramsList data={programs as ProgramPopulate[]} />,
    },
    {
      title: 'Desafios',
      content: !trainingIsolateds ? (
        <Box />
      ) : (
        <TrainingIsolatedsList data={trainingIsolateds as TrainingIsolatedPopulate[]} />
      ),
    },
  ]

  return { step, setStep, tabViewData }
}
