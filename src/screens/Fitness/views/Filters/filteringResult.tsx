import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import Input from '@Evolui/components/molecules/Field/Inputs'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useMemo, useState } from 'react'
import { ProgramItem } from '../../components/programs/programItem'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedsItem } from '../../components/training-isolateds/trainingIsolatedsItem'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { TextInput } from 'react-native'

export const FilteringResult = () => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  const [searchValue, setSearchValue] = useState('')
  const { view, objetive, style, trainer, place } = useLocalSearchParams()

  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  // Fetch data on mount
  useEffect(() => {
    if (!programs && view === 'programs') handleGetPrograms()
    if (!trainingIsolateds && view === 'training-isolateds') handleGetTrainingIsolateds()
  }, [])

  const switchData = () => {
    if (programs && view === 'programs') {
      return programs
    } else if (trainingIsolateds && view === 'training-isolateds') {
      return trainingIsolateds
    } else {
      return []
    }
  }

  const cleanData = useMemo(
    () =>
      switchData().filter((item) => {
        const name = item.attributes.Name
        return name.toLowerCase().includes(searchValue.toLowerCase())
      }),
    [programs, trainingIsolateds]
  )

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        bkIcon={false}
        title={
          <Text.H3Bold textAlign="center">
            Filtrar {view === 'programs' ? 'programas' : 'treinos'}
          </Text.H3Bold>
        }
      />
      <Box px={16}>
        <Spacer y={16} />
        <Box
          pl={8}
          pr={8}
          style={{ backgroundColor: switchColor(colorScheme, 'body_primary_bg'), borderRadius: 10 }}
        >
          <Row style={{ gap: 8 }} alignItems="center">
            <ButtonAtom variant="ghost" style={{ padding: 8, borderRadius: 18 }}>
              <IconAtom
                name="magnifying-glass-evolui"
                color={switchColor(colorScheme, 'body_primary_text')}
                size={18}
              />
            </ButtonAtom>

            <Column flex={1}>
              <Input.search
                onChange={setSearchValue}
                value={searchValue}
                placeholder={`Pesquisar ${view === 'programs' ? 'programas' : 'treinos'}`}
              />
            </Column>
            <ButtonAtom
              variant="ghost"
              style={{ padding: 8, borderRadius: 18 }}
              onPress={() => goToFitnessViews({ subView: 'filters', params: { view: 'programs' } })}
            >
              <IconAtom
                name="filter-evolui"
                color={switchColor(colorScheme, 'body_primary_text')}
                size={18}
              />
            </ButtonAtom>
          </Row>
        </Box>
        <Spacer y={32} />
      </Box>
      <Row px={16} style={{ gap: 16 }} flexWrap="wrap">
        {cleanData.map((item, index) => {
          if (view === 'programs') {
            return (
              <Box key={index + 1} style={{ flex: 1, width: '100%' }}>
                <ProgramItem data={item as ProgramPopulate} />
              </Box>
            )
          }
          return (
            <Box key={index + 1} style={{ flex: 1, minWidth: '40%' }}>
              <TrainingIsolatedsItem key={index + 1} data={item as TrainingIsolatedPopulate} />
            </Box>
          )
        })}
      </Row>
    </StandardView>
  )
}
