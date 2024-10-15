import { LandingHeader } from '@Evolui/components'
import { ButtonAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useEffect, useState } from 'react'
import { FilterGrupTags } from './filterGrupTags'
import {
  trainingIsolatedsItialFilterData,
  objertiveData,
  placeData,
  trainerData,
  levelData,
  styleData,
} from '../../views/Filters/libs'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { FitnessPlace } from '@Evolui/api/strapi/programs/type'
import { TrainingLevel } from '@Evolui/api/strapi/training-isolateds/type'

export const TrainingIsolatedsFilters = () => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  const [canContinue, setCanContinue] = useState(false)
  const [canReset, setCanReset] = useState(false)
  const [filterData, setFilterData] = useState(trainingIsolatedsItialFilterData)
  const [selectedFilterData, setSelectedFData] = useState(trainingIsolatedsItialFilterData)

  const handleReset = () => {
    setFilterData(trainingIsolatedsItialFilterData)
    setSelectedFData(trainingIsolatedsItialFilterData)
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
      params: { view: 'training-isolateds', ...selectedFilterData },
    })
  }

  useEffect(() => {
    if (
      selectedFilterData.Location !== 'all' ||
      selectedFilterData.level !== 'all' ||
      selectedFilterData.Style !== 'all' ||
      selectedFilterData.Objective !== 'all' ||
      selectedFilterData.trainer !== 'all'
    ) {
      setCanReset(true)
    }
    if (
      selectedFilterData.Location !== filterData.Location ||
      selectedFilterData.level !== filterData.level ||
      selectedFilterData.Style !== filterData.Style ||
      selectedFilterData.Objective !== filterData.Objective ||
      selectedFilterData.trainer !== filterData.trainer
    ) {
      setCanContinue(true)
    }
  }, [selectedFilterData])

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ gap: 8 }}>
        <LandingHeader
          bkIcon={false}
          title={<Text.H3Bold textAlign="center">Filtrar treinos</Text.H3Bold>}
        />
        <Box p={16} style={{ gap: 32 }}>
          <FilterGrupTags
            title="Local"
            data={placeData}
            currentValue={selectedFilterData.Location!}
            onPress={(value) =>
              setSelectedFData((pref) => ({ ...pref, Location: value as FitnessPlace }))
            }
          />
          <FilterGrupTags
            title="Nível de atividade"
            data={levelData}
            currentValue={selectedFilterData.level!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, level: value as TrainingLevel }))}
          />
          <FilterGrupTags
            title="Estilo"
            data={styleData}
            currentValue={selectedFilterData.Style!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, Style: value }))}
          />
          <FilterGrupTags
            title="Tempo"
            data={objertiveData}
            currentValue={selectedFilterData.Objective!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, Objective: value }))}
          />
          {/* <FilterGrupTags
            title="Treinadora"
            data={trainerData}
            currentValue={selectedFilterData.trainer!}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, trainer: value }))}
          /> */}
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
