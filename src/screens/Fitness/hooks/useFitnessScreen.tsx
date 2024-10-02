import { Challenges, Programs } from '@Evolui/screens/Home/components'
import { useEffect, useState } from 'react'
import { ProgramsList } from '../components/programs/programList'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { Box } from '@Evolui/design-system'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { TrainingIsolatedsList } from '../components/training-isolateds/trainingIsolatedsList'
import { ActivityIndicator, Dimensions } from 'react-native'

export const useFitnessScreen = () => {
  const { height } = Dimensions.get('window')
  const [step, setStep] = useState(0)
  const [refreshing, setRefreshing] = useState(false)

  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds} = useGetTrainingIsolateds({
    populate: true,
  })

  // Fetch data on mount
  useEffect(() => {
    if (!programs) handleGetPrograms()
    if (!trainingIsolateds) handleGetTrainingIsolateds()
  }, [])

  // Refresh function to be called when pulling down the screen
  const refreshData = async () => {
    //setRefreshing(true)
    await Promise.all([handleGetPrograms(), handleGetTrainingIsolateds()])
    setRefreshing(false)
  }

  const tabViewData = [
    {
      title: 'Programas',
      content: !programs ? (
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      ) : (
        <ProgramsList data={programs as ProgramPopulate[]} />
      ),
    },
    {
      title: 'Treinos',
      content: !trainingIsolateds ? (
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      ) : (
        <TrainingIsolatedsList data={trainingIsolateds as TrainingIsolatedPopulate[]} />
      ),
    },
  ]

  return { step, setStep, tabViewData, refreshing, refreshData }
}
