import { useEffect, useMemo } from 'react'
import { ProgramSlider } from './programSlider'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { Box, Column, Row, Spacer, Text, switchColor } from '@Evolui/design-system'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import React from 'react'
import { ActivityIndicator, Dimensions } from 'react-native'
import { useGetWishedProgram } from '@Evolui/hooks/api/wishedList/useGetWishedProgram'
import { ProgramItem } from './programItem'

export const ProgramsList = ({
  data,
  seeAll,
  activeProgram,
}: {
  data: Array<ProgramPopulate>
  seeAll?: boolean
  activeProgram?: ProgramPopulate | undefined
}) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { height } = Dimensions.get('window')

  const { handleGetWishedProgram, programWished } = useGetWishedProgram()

  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  const filterDataToGym = useMemo(
    () => data.filter((item) => item.attributes.Location === 'Ginásio'),
    [data]
  )

  const filterDataToHouse = useMemo(
    () => data.filter((item) => item.attributes.Location === 'Casa'),
    [data]
  )

  const filterPopularData = useMemo(
    () => data.filter((item) => item.attributes?.IsPopular!),
    [data]
  )

  const filteredWishedPrograms = useMemo(() => {
    if (!programWished) return []

    const wishedUuidsSet = new Set(programWished.map((item) => item.program_uuid))
    return data.filter((item) => wishedUuidsSet.has(item.attributes.uuid))
  }, [data, programWished])

  useEffect(() => {
    if (!programWished) handleGetWishedProgram(appStore?.user?.user_uuid!)
  }, [])

  if (!programWished) {
    return (
      <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
        <ActivityIndicator size={'large'} />
      </Box>
    )
  }

  const handleSliderCallBack = () => {
    handleGetWishedProgram(appStore?.user?.user_uuid!)
  }

  const isFavorite = (uuid: string): boolean => {
    return programWished?.some((wished) => wished.program_uuid === uuid) ?? false
  }

  if (seeAll) {
    return (
      <Box style={{ padding: 16, gap: 16 }}>
        {data?.map((item: ProgramPopulate, index: number) => {
          return (
            <Box key={index + 1} style={{ width: '100%' }}>
              <ProgramItem
                data={item}
                isFavorite={isFavorite(item.attributes.uuid)}
                onCallBack={handleSliderCallBack}
              />
            </Box>
          )
        })}
      </Box>
    )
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
      {activeProgram && (
        <Box>
          <Row px={16} pb={8} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Ativo</Text.H4Bold>
          </Row>
          <Column px={16} pb={24}>
            <ProgramItem
              data={activeProgram}
              onCallBack={handleSliderCallBack}
              isFavorite={isFavorite(activeProgram.attributes.uuid)}
            ></ProgramItem>
          </Column>
        </Box>
      )}
      {filteredWishedPrograms.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Favoritos</Text.H4Bold>
            <ButtonAtom
              variant="link"
              styleText={{ color: '#ABABA9', padding: 8 }}
              onPress={() =>
                goToFitnessViews({
                  subView: 'filters',
                  nestedView: 'filtering-result',
                  params: { view: 'programs', listBy: 'wished' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filteredWishedPrograms}
            wishedUuids={programWished!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      {filterPopularData.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Mais populares</Text.H4Bold>
            <ButtonAtom
              variant="link"
              styleText={{ color: '#ABABA9', padding: 8 }}
              onPress={() =>
                goToFitnessViews({
                  subView: 'filters',
                  nestedView: 'filtering-result',
                  params: { view: 'programs', listBy: 'popular' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filterPopularData}
            wishedUuids={programWished!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      {filterDataToGym.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Treina no ginásio</Text.H4Bold>
            <ButtonAtom
              variant="link"
              styleText={{ color: '#ABABA9', padding: 8 }}
              onPress={() =>
                goToFitnessViews({
                  subView: 'filters',
                  nestedView: 'filtering-result',
                  params: { view: 'programs', Location: 'Ginásio' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filterDataToGym}
            wishedUuids={programWished!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      {filterDataToHouse.length > 0 && (
        <Box>
          <Row px={16} justifyContent="space-between" alignItems="center">
            <Text.H4Bold>Treina em casa</Text.H4Bold>
            <ButtonAtom
              variant="link"
              styleText={{ color: '#ABABA9', padding: 8 }}
              onPress={() =>
                goToFitnessViews({
                  subView: 'filters',
                  nestedView: 'filtering-result',
                  params: { view: 'programs', Location: 'Casa' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <ProgramSlider
            data={filterDataToHouse}
            wishedUuids={programWished!}
            onCallBack={handleSliderCallBack}
          />
        </Box>
      )}
      {/* <Box>
        <Row px={16} justifyContent="space-between" alignItems="center">
          <Text.H4Bold>Desafios</Text.H4Bold>
          <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
            Ver mais
          </ButtonAtom>
        </Row>
        <ProgramSlider data={data} wishedUuids={programWished!} onCallBack={handleSliderCallBack} />
      </Box> */}
    </Box>
  )
}
