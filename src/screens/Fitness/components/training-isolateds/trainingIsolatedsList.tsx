import { useEffect, useMemo } from 'react'
import { TrainingIsolatedsSlider } from './trainingIsolatedsSlider'
import { Box, Column, Row, Spacer, Text, switchColor } from '@Evolui/design-system'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { TrainingIsolatedsItem } from './trainingIsolatedsItem'
import { ActivityIndicator, Dimensions } from 'react-native'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useGetWishedTraining } from '@Evolui/hooks/api/wishedList/useGetWishedTraining'

export const TrainingIsolatedsList = ({
  data,
  seeAll,
}: {
  data: Array<TrainingIsolatedPopulate>
  seeAll?: boolean
}) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { height } = Dimensions.get('window')

  const { handleGetWishedTraining, trainingWished } = useGetWishedTraining()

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

  const filterPopularData = useMemo(() => data.filter((item) => item.attributes.IsPopular), [data])

  const filteredWishedPrograms = useMemo(() => {
    if (!trainingWished) return []

    const wishedUuidsSet = new Set(trainingWished.map((item) => item.training_uuid))
    return data.filter((item) => wishedUuidsSet.has(item.attributes.uuid))
  }, [data, trainingWished])

  useEffect(() => {
    if (!trainingWished) handleGetWishedTraining(appStore?.user?.user_uuid!)
  }, [])

  if (!trainingWished) {
    return (
      <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
        <ActivityIndicator size={'large'} />
      </Box>
    )
  }

  const handleSliderCallBack = () => {
    handleGetWishedTraining(appStore?.user?.user_uuid!)
  }

  const isFavorite = (uuid: string): boolean => {
    return trainingWished?.some((wished) => wished.training_uuid === uuid) ?? false
  }

  const { width } = Dimensions.get('window')
  const baseGap = 16
  const basePaging = 16
  const baseSize = width / 2 - basePaging - baseGap / 2

  if (seeAll) {
    return (
      <Row style={{ flexWrap: 'wrap', gap: baseGap }} p={basePaging}>
        {data?.map((item: TrainingIsolatedPopulate, index: number) => {
          return (
            <Box key={index + 1} style={{ minWidth: baseSize, maxWidth: baseSize, flex: 1 }}>
              <TrainingIsolatedsItem data={item} onCallBack={() => {}} />
            </Box>
          )
        })}
      </Row>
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
                  params: { view: 'training-isolateds' },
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
                    params: { view: 'training-isolateds' },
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
                Pesquisar treinos
              </ButtonAtom>
            </Column>
            <ButtonAtom
              variant="ghost"
              style={{ padding: 8, borderRadius: 18 }}
              onPress={() =>
                goToFitnessViews({ subView: 'filters', params: { view: 'training-isolateds' } })
              }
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
        <TrainingIsolatedsSlider data={data} />
      </Box> */}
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
                  params: { view: 'training-isolateds', listBy: 'wished' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <TrainingIsolatedsSlider
            data={filteredWishedPrograms}
            wishedUuids={trainingWished!}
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
                  params: { view: 'training-isolateds', listBy: 'popular' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <TrainingIsolatedsSlider
            data={filterPopularData}
            wishedUuids={trainingWished!}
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
                  params: { view: 'training-isolateds', Location: 'Ginásio' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <TrainingIsolatedsSlider
            data={filterDataToGym}
            wishedUuids={trainingWished!}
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
                  params: { view: 'training-isolateds', Location: 'Casa' },
                })
              }
            >
              Ver mais
            </ButtonAtom>
          </Row>
          <TrainingIsolatedsSlider
            data={filterDataToHouse}
            wishedUuids={trainingWished!}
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
        <TrainingIsolatedsSlider
          data={data}
          wishedUuids={trainingWished!}
          onCallBack={handleSliderCallBack}
        />
      </Box> */}
    </Box>
  )
}
