import { useColorScheme } from '@Evolui/contexts'
import { Text, useBottomSheet } from '@Evolui/design-system'
import { useGetProgramByUuid } from '@Evolui/hooks/api/programs/useGetProgramByUuid'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { SelecteNivelSheet } from '../components/programs/selectNevelSheet'
import { formaingTrainingXWeeks } from '../libs/formaingTrainingXWeeks'

export interface ProgramSelected {
  selectedNivel: number
  selectedWeek: number
  renderTrainingWeek?: number
}

export const useProgramDetails = (program_uuid: string) => {
  const { colorScheme } = useColorScheme()
  const { handleGetProgramByUuid, program, loading } = useGetProgramByUuid({ populate: true })

  const [nivels, setNivels] = useState<number[] | null>(null)
  const [programSelected, setProgramSelected] = useState<ProgramSelected | null>(null)

  useEffect(() => {
    if (!program) {
      handleGetProgramByUuid(program_uuid)
    }
  }, [])

  useEffect(() => console.log('[nivels]', nivels), [nivels])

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
    console.log(
      '[selectedNivel:]',
      selectedNivel,
      '[selectedWeek:]',
      selectedWeek,
      '[renderTrainingWeek:]',
      renderTrainingWeek
    )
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
  return {
    nivels,
    program,
    loading,
    height,
    presentBottomSheet,
    bottomSheet,
    programSelected,
    selectedData,
  }
}
