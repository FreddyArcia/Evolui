import React from 'react'
import { useAtom } from 'jotai'
import { handleOffLineMode } from './utils'
import { Box, Spacer, switchColor } from '@Evolui/design-system'
import { useTrainingData } from './hooks/useTrainingData'
import { AppStore, appStoreAtom } from '@Evolui/store'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import {
  Hero,
  HeadlineHeader,
  EquipmentAndMuscles,
  ExercisesSwitch,
  AboutTraining,
  WithoutInternet,
  TrainingList,
  StartButton,
  UpdatingData,
} from './components'
import { useColorScheme } from '@Evolui/contexts'

export const TrainingView = ({
  training_uuid,
  program_uuid,
}: {
  training_uuid: string
  program_uuid?: string | null
}) => {
  const isConnected = useInternetConnection()
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  const {
    dataTR,
    localTD,
    onLineTD,
    switchExercises,
    trainingIso,
    trainingWished,
    stagesDataStrapi,
  } = useTrainingData({
    training_uuid,
    program_uuid,
  })
  const { colorScheme } = useColorScheme()

  if (!dataTR || !trainingIso) {
    return <UpdatingData />
  }

  if (!isConnected && !localTD) {
    return <WithoutInternet />
  }

  return (
    <StandardView
      cta={
        <StartButton
          stagesData={stagesDataStrapi!}
          generalData={{
            Name: trainingIso.attributes.Name,
            training_uuid: training_uuid,
            program_uuid: program_uuid ?? null,
            weeks: '',
            days: ''
          }}
        />
      }
      topColor="body_secondary_bg"
    >
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader
          tools={
            <LandingHeaderTools
              id={dataTR.id!}
              offLineMode={!localTD}
              onCallBack={(action) => {
                handleOffLineMode(action, onLineTD, appStore!, setAppStore)
              }}
            />
          }
        />
        <Hero data={trainingIso} trainingWished={trainingWished} program_uuid={program_uuid} />
        <Box style={{ gap: 32 }}>
          <HeadlineHeader {...trainingIso} />
          <AboutTraining {...trainingIso} />
          <EquipmentAndMuscles data={trainingIso} />
          <ExercisesSwitch data={trainingIso} onCallback={switchExercises} />
          <TrainingList
            trainingStages={dataTR.training_stages!}
            stagesData={stagesDataStrapi}
            training_uuid={training_uuid}
          />
          <Spacer y={60} />
        </Box>
      </Box>
    </StandardView>
  )
}
