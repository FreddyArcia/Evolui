import { LandingHeader } from '@Evolui/components'
import { ButtonAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useEffect, useState } from 'react'
import { FilterGrupTags } from '../../components/filters/filterGrupTags'
import {
  programsItialFilterData,
  objertiveData,
  placeData,
  styleData,
} from '../../views/Filters/libs'
import { FitnessPlace, useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useGetTrainers } from '@Evolui/hooks/api/trainers/useGetTrainers'
import { Trainer, TrainerPopulate } from '@Evolui/api/strapi/trainers/type'

export const ProgramsFilters = () => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  const [canContinue, setCanContinue] = useState(false)
  const [trainerData, setTrainerData] = useState([{ option: 'Todo', value: 'all' }])
  const [canReset, setCanReset] = useState(false)
  const [filterData, setFilterData] = useState(programsItialFilterData)
  const [selectedFilterData, setSelectedFData] = useState(programsItialFilterData)

  const handleReset = () => {
    setFilterData(programsItialFilterData)
    setSelectedFData(programsItialFilterData)
    setCanContinue(false)
    setCanReset(false)
  }

  const handleContinue = () => {
    setFilterData(selectedFilterData)
    setCanContinue(false)
    setCanReset(false)
    goToFitnessViews({
      subView: 'filters',
      nestedView: 'filtering-result',
      params: { view: 'programs', ...selectedFilterData },
    })
  }

  useEffect(() => {
    if (
      selectedFilterData.place !== 'all' ||
      selectedFilterData.style !== 'all' ||
      selectedFilterData.objective !== 'all' ||
      selectedFilterData.trainer !== 'all'
    ) {
      setCanReset(true)
    }
    if (
      selectedFilterData.place !== filterData.place ||
      selectedFilterData.style !== filterData.style ||
      selectedFilterData.objective !== filterData.objective ||
      selectedFilterData.trainer !== filterData.trainer
    ) {
      setCanContinue(true)
    }
  }, [selectedFilterData])

  const { handleGetTrainers, trainers } = useGetTrainers({ populate: false })

  const handleCreateTrainerData = (trainers: TrainerPopulate[] | Trainer[] | null) => {
    if (trainers) {
      const transfData = trainers.map((t, i) => ({
        option: t.attributes.name,
        value: String(t.attributes.createdBy.id),
      }))
      setTrainerData((prev) => {
        const newData = prev.concat(transfData)
        return newData
      })
    }
  }

  useEffect(() => {
    if (!trainers) {
      handleGetTrainers().then((r) => handleCreateTrainerData(r))
    } else {
      handleCreateTrainerData(trainers)
    }
  }, [])

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ gap: 8 }}>
        <LandingHeader
          bkIcon={false}
          title={<Text.H3Bold textAlign="center">Filtrar programas</Text.H3Bold>}
        />
        <Box p={16} style={{ gap: 32 }}>
          <FilterGrupTags
            title="Local"
            data={placeData}
            currentValue={selectedFilterData.place!}
            onPress={(value) =>
              setSelectedFData((pref) => ({ ...pref, place: value as FitnessPlace }))
            }
          />
          <FilterGrupTags
            title="Estilo"
            data={styleData}
            currentValue={selectedFilterData.style!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, style: value }))}
          />
          <FilterGrupTags
            title="Objetivo"
            data={objertiveData}
            currentValue={selectedFilterData.objective!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, objective: value }))}
          />
          <FilterGrupTags
            title="Treinadora"
            data={trainerData}
            currentValue={selectedFilterData.trainer!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, trainer: value }))}
          />
          <Box style={{ gap: 8 }}>
            <ButtonAtom onPress={handleContinue} disabled={!canContinue}>
              Aplicar
            </ButtonAtom>

            <ButtonAtom
              onPress={handleReset}
              disabled={!canReset}
              variant="ghost"
              style={{ padding: 8 }}
            >
              Limpar Filtros
            </ButtonAtom>
          </Box>
          <Spacer y={8} />
        </Box>
      </Box>
    </StandardView>
  )
}
