import { useEffect, useMemo, useState } from 'react'
import { ProgramSlider } from './programSlider'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { Box, Column, Row, Spacer, Text, switchColor } from '@Evolui/design-system'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { getWishedProgram } from '@Evolui/api/firestore/wished'
import { WishedProgramData } from '@Evolui/api/firestore/wished/type'
import React from 'react'
import { ActivityIndicator, Dimensions } from 'react-native'

export const ProgramsList = ({ data }: { data: Array<ProgramPopulate> }) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [wishedUuids, setWishedUuids] = useState<WishedProgramData[] | null>(null)
  const { height } = Dimensions.get('window')

  const handleGetWishedList = () => {
    getWishedProgram(appStore?.user?.user_uuid!).then((response) => {
      console.log('[getWishedProgram]:', response)
      setWishedUuids(response ?? [])
    })
  }

  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  const filterDataToGym = useMemo(
    () => data.filter((item) => item.attributes?.Location! === 'Ginásio'),
    [data]
  )

  const filterDataToHouse = useMemo(
    () => data.filter((item) => item.attributes?.Location! === 'Casa'),
    [data]
  )

  const filterPopularData = useMemo(
    () => data.filter((item) => item.attributes?.IsPopular!),
    [data]
  )

  const filteredWishedPrograms = useMemo(() => {
    if (!wishedUuids) return []

    const wishedUuidsSet = new Set(wishedUuids.map((item) => item.program_uuid))
    return data.filter((item) => wishedUuidsSet.has(item.attributes.uuid))
  }, [data, wishedUuids])

  useEffect(() => {
    if (!wishedUuids) handleGetWishedList()
  }, [])

  if (!wishedUuids) {
    return (
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
    )
  }

  const handleSliderCallBack = () => {
    handleGetWishedList()
  }

  return (
    <Box>
      <Box px={16}>
        <Spacer y={16} />
        <Box
          pl={8}
          pr={8}
          style={{ backgroundColor: switchColor(colorScheme, 'body_primary_bg'), borderRadius: 10 }}
        >
          <Row style={{ gap: 8 }} alignItems="center">
            <ButtonAtom
              variant="ghost"
              style={{ padding: 8, borderRadius: 18 }}
              onPress={() =>
                goToFitnessViews({
                  subView: 'filters',
                  nestedView: 'filtering-result',
                  params: { view: 'programs' },
                })
              }
            >
              <IconAtom
                name="magnifying-glass-evolui"
                color={switchColor(colorScheme, 'body_primary_text')}
                size={18}
              />
            </ButtonAtom>

            <Column flex={1}>
              <ButtonAtom
                onPress={() =>
                  goToFitnessViews({
                    subView: 'filters',
                    nestedView: 'filtering-result',
                    params: { view: 'programs' },
                  })
                }
                variant="ghost"
                style={{
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  width: '100%',
                  height: 44,
                  flex: 1,
                }}
                styleText={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#91918E',
                }}
              >
                Pesquisar programas
              </ButtonAtom>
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
      {/* <Box>
        <Row px={16} justifyContent="space-between" alignItems="center">
          <Text.H4Bold>Ativo</Text.H4Bold>
          <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
            Ver mais
          </ButtonAtom>
        </Row>
        <ProgramSlider data={data} wishedUuids={wishedUuids!} onCallBack={handleSliderCallBack} />
      </Box> */}
      {filteredWishedPrograms.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Favoritos</Text.H4Bold>
            <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filteredWishedPrograms}
            wishedUuids={wishedUuids!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      {filterPopularData.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Mais populares</Text.H4Bold>
            <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filterPopularData}
            wishedUuids={wishedUuids!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      {filterDataToGym.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Treina no ginásio</Text.H4Bold>
            <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider data={data} wishedUuids={wishedUuids!} onCallBack={handleSliderCallBack} />
        </Box>
      )}
      {filterDataToHouse.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Treina em casa</Text.H4Bold>
            <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filterDataToHouse}
            wishedUuids={wishedUuids!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      <Box>
        <Row px={16} justifyContent="space-between" alignItems="center">
          <Text.H4Bold>Desafios</Text.H4Bold>
          <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
            Ver mais
          </ButtonAtom>
        </Row>
        <ProgramSlider data={data} wishedUuids={wishedUuids!} onCallBack={handleSliderCallBack} />
      </Box>
    </Box>
  )
}
