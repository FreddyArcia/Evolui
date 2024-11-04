import { useColorScheme } from '@Evolui/contexts'
import { Text, useBottomSheet } from '@Evolui/design-system'
import { useGetProgramByUuid } from '@Evolui/hooks/api/programs/useGetProgramByUuid'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { SelecteNivelSheet } from '../components/programs/selectNevelSheet'
import { formaingTrainingXWeeks } from '../libs/formaingTrainingXWeeks'
import { useAtom } from 'jotai'
import { calendarFitnessDataAtom } from '@Evolui/store/fitness/calendar'
import {
  FilteredTrainingDayData,
  ProgramLevel,
  ProgramLevelDay,
  ProgramLevelWeek,
  StoredDataCalendarFitness,
  TrainingDayData,
} from '@Evolui/api/strapi/programs/type'
import { currentActiveProgramAtom } from '@Evolui/store/fitness/currentActiveProgram'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { handleActiveProgramStateUpdate } from '../libs/handleActiveProgramStateUpdate'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { NotificationDataUpdate } from '../type'

export interface ProgramSelected {
  selectedNivel: number
  selectedWeek: number
  renderTrainingWeek?: number
}

export const useProgramDetails = (program_uuid: string) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [currentActiveProgram] = useAtom(currentActiveProgramAtom)
  const [isCurrentActiveProgram, setIsCurrentActiveProgram] = useState<boolean | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)
  const { colorScheme } = useColorScheme()
  const { handleGetProgramByUuid, program } = useGetProgramByUuid({ populate: true })

  const [nivels, setNivels] = useState<number[] | null>(null)
  const [programSelected, setProgramSelected] = useState<ProgramSelected | null>(null)
  const [newActiveProgramPopUp, setNewActiveProgramPopUp] = useState<boolean>()

  const [, setCalendarData] = useAtom(calendarFitnessDataAtom)

  const { goToFitnessViews } = useNavigateTo()

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!program) {
        await handleGetProgramByUuid(program_uuid)
      }
      console.log('\n[currentActiveProgram in fetchData]', currentActiveProgram)
      if (
        currentActiveProgram &&
        currentActiveProgram.activeProgram?.attributes.uuid === program_uuid
      ) {
        setIsCurrentActiveProgram(true)

        const activeProgramData = {
          selectedNivel: currentActiveProgram.level,
          selectedWeek: currentActiveProgram.numberOfWeeks,
        }
        setProgramSelected(activeProgramData)
      } else {
        setIsCurrentActiveProgram(false)
      }
    } catch (error) {
      setError(true)
      console.error('\n[Error] [fetching data in useTrainerDetailsScreen]:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    if (program) {
      const { attributes } = program
      const nivelData = [
        attributes.beginner_level.length > 0 ? 1 : 0,
        attributes.middle_level.length > 0 ? 2 : 0,
        attributes.advanced_level.length > 0 ? 3 : 0,
      ]
      setNivels(nivelData)
    }
  }, [program])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, height, bottomSheetRef } =
    useBottomSheet({
      titleNode: <Text.H4Bold style={{ textAlign: 'center' }}>Personalizar programa</Text.H4Bold>,
    })

  const handleCloseSheet = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const handleOnPressSheetBtn = (data: ProgramSelected) => {
    const { selectedNivel, selectedWeek, renderTrainingWeek } = data

    setProgramSelected({ selectedNivel, selectedWeek, renderTrainingWeek })
    handleCloseSheet()
  }

  const bottomSheet = bottomSheetComponentRenderFunction(
    <SelecteNivelSheet onPress={handleOnPressSheetBtn} nivels={nivels} program={program} />
  )

  const selectedData = useMemo(() => {
    if (programSelected && program) {
      const { selectedNivel, selectedWeek } = programSelected
      const filterDataByNivel =
        selectedNivel === 1
          ? program.attributes.beginner_level
          : selectedNivel === 2
            ? program.attributes.middle_level
            : program.attributes.advanced_level
      const filterDataByWeek = filterDataByNivel.find(
        (i) => formaingTrainingXWeeks(i.training_x_weeks) === selectedWeek
      )
      return filterDataByWeek ?? null
    }
    return null
  }, [programSelected, program])

  useEffect(() => {
    if (selectedData) {
      const calendarData = handleCalendarData(selectedData)
      calendarData ? setCalendarData(calendarData) : setCalendarData(null)
    }
  }, [selectedData])

  const handleCalendarData = (
    selectedData: ProgramLevel
  ): StoredDataCalendarFitness | undefined => {
    if (!selectedData?.Week || selectedData.Week.length === 0) {
      console.log('No selected data available')
      return
    }

    const trainingDayKeys: Array<keyof ProgramLevelDay> = [
      'trainingDay1',
      'trainingDay2',
      'trainingDay3',
      'trainingDay4',
      'trainingDay5',
      'trainingDay6',
      'trainingDay7',
    ]

    const filteredData: FilteredTrainingDayData[] = selectedData.Week.map(
      (week: ProgramLevelWeek, index: number) => {
        const trainingDays: TrainingDayData[] = trainingDayKeys.map((dayKey) => {
          const trainingDay = week[dayKey]

          if (trainingDay && trainingDay.data) {
            const { Name, uuid, Picture } = trainingDay.data.attributes
            const pictureUrl = Picture?.data?.attributes?.url ?? null

            return {
              data: {
                name: Name,
                training_uuid: uuid,
                image_url: pictureUrl,
              },
            }
          } else {
            return {
              data: null,
            } as TrainingDayData
          }
        })

        return {
          week: index + 1,
          trainingDays: trainingDays,
        } as FilteredTrainingDayData
      }
    )

    return {
      data: filteredData,
      numberOfWeeks: programSelected?.selectedWeek!,
      level: programSelected?.selectedNivel!,
    }
  }

  const handleNewActiveProgramPopUp = () => {
    if (currentActiveProgram) {
      setNewActiveProgramPopUp(true)
    } else {
      goToFitnessViews({
        subView: 'programs',
        nestedView: 'fitness-calendar',
        params: { program_uuid },
      })
    }
  }

  const handleCancelation = async (activeProgram_uuid: string) => {
    setLoading(true)
    setError(false)

    const notifications: NotificationDataUpdate[] = []
    if (currentActiveProgram) {
      currentActiveProgram.activeTraining.forEach((entry) => {
        notifications.push({
          notification_uuid: entry.notification_uuid!,
          data: entry.notificationData!,
        })
      })
    }

    await handleActiveProgramStateUpdate({
      program_uuid: activeProgram_uuid,
      notifications,
      appStore,
    })
      .then(() => {
        // Save operation successful
        setLoading(false)
        // NAVIGATION
        goToFitnessViews({
          subView: 'programs',
          nestedView: 'fitness-calendar',
          params: { program_uuid },
        })
      })
      .catch((error) => {
        // Handle errors here
        console.error('Save failed:', error)
        setLoading(false)
      })
  }

  const handleNewActiveProgram = (action: boolean) => {
    if (!action) {
      setNewActiveProgramPopUp(false)
    } else {
      if (currentActiveProgram) {
        handleCancelation(currentActiveProgram.activeProgram.attributes.uuid)
      }
    }
  }

  return {
    nivels,
    program,
    loading,
    height,
    presentBottomSheet,
    bottomSheet,
    programSelected,
    selectedData,
    isCurrentActiveProgram,
    newActiveProgramPopUp,
    handleNewActiveProgram,
    handleNewActiveProgramPopUp,
    currentActiveProgram,
  }
}
