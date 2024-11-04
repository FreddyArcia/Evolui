import { ProgramTrainingData, WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { ProgramLevel, ProgramLevelWeek, TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useColorScheme } from '@Evolui/contexts'
import {
  Absolute,
  addAlphaToColor,
  Box,
  Center,
  Column,
  Icon,
  Row,
  switchColor,
  Text,
} from '@Evolui/design-system'
import { CurrentActiveProgram } from '@Evolui/store/fitness/currentActiveProgram'
import { Image } from 'react-native'

export const RenderWeekList = ({
  selectedData,
  currentActiveProgram,
  isCurrentActiveProgram,
}: {
  selectedData: ProgramLevel | null
  currentActiveProgram?: CurrentActiveProgram | null
  isCurrentActiveProgram?: boolean | null
}) => {
  const { colorScheme } = useColorScheme()

  const renderTrainingDay = (
    dayData: TrainingIsolatedPopulate | null,
    dayIndex: number,
    currentActiveProgram?: ProgramTrainingData | undefined,
    trainingIndex?: number
  ) => {
    if (!dayData) return null

    const is_done = currentActiveProgram?.data.training.data?.is_done

    return (
      <Box p={8} style={{ gap: 16 }}>
        {dayIndex > 1 && <Box style={{ borderTopWidth: 1, borderColor: '#E3E2DF' }} />}
        <Row style={{ gap: 16 }} alignItems="center">
          <Column flex={3}>
            <Box
              style={{
                position: 'relative',
                width: 74,
                height: 74,
              }}
            >
              <Image
                style={{ borderRadius: 8 }}
                source={{ uri: dayData.attributes.Picture.data?.attributes.url }}
                width={74}
                height={74}
              />
              {isCurrentActiveProgram && is_done && (
                <Absolute zIndex={2} width={'100%'} height={'100%'}>
                  <Center
                    h={'100%'}
                    //w={'97%'}
                    style={{
                      backgroundColor: addAlphaToColor(
                        switchColor(colorScheme, 'body_contrast_bg'),
                        30
                      ),
                      borderRadius: 8,
                    }}
                  >
                    <Icon
                      size={20}
                      name="check-fill"
                      color={switchColor(colorScheme, 'body_primary_bg')}
                    />
                  </Center>
                </Absolute>
              )}
            </Box>
          </Column>
          <Column flex={9}>
            <Text.Small style={{ lineHeight: 16 }}>Dia {dayIndex}</Text.Small>
            <Text.BodyBold style={{ lineHeight: 24 }}>{dayData?.attributes.Name}</Text.BodyBold>
            <Text.Small style={{ lineHeight: 16 }}>{dayData?.attributes.Time} min</Text.Small>
          </Column>
        </Row>
      </Box>
    )
  }

  if (!selectedData || !selectedData?.Week) {
    return
  }
 
  if (isCurrentActiveProgram) {
    let dayIndex = 0
    return (
      <Box p={16} style={{ gap: 24 }}>
        {selectedData?.Week.map((weekData: ProgramLevelWeek, index: number) => {
          return (
            <Box key={index + 1} style={{ gap: 16 }}>
              <Text.H4Bold>Semana {index + 1}</Text.H4Bold>
              <Box p={2} style={{ backgroundColor: '#ffffff', borderRadius: 12 }}>
                {(() => {
                  let dayCounter = 1 // Inicializa el contador de días

                  return (
                    <>
                      {weekData.trainingDay1.data &&
                        renderTrainingDay(
                          weekData.trainingDay1.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                      {weekData.trainingDay2.data &&
                        renderTrainingDay(
                          weekData.trainingDay2.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                      {weekData.trainingDay3.data &&
                        renderTrainingDay(
                          weekData.trainingDay3.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                      {weekData.trainingDay4.data &&
                        renderTrainingDay(
                          weekData.trainingDay4.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                      {weekData.trainingDay5.data &&
                        renderTrainingDay(
                          weekData.trainingDay5.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                      {weekData.trainingDay6.data &&
                        renderTrainingDay(
                          weekData.trainingDay6.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                      {weekData.trainingDay7.data &&
                        renderTrainingDay(
                          weekData.trainingDay7.data,
                          dayCounter++,
                          currentActiveProgram?.activeTraining[dayIndex],
                          dayIndex++
                        )}
                    </>
                  )
                })()}
              </Box>
            </Box>
          )
        })}
      </Box>
    )
  } else {
    return (
      <Box p={16} style={{ gap: 24 }}>
        {selectedData?.Week.map((weekData: ProgramLevelWeek, index: number) => {
          return (
            <Box key={index + 1} style={{ gap: 16 }}>
              <Text.H4Bold>Semana {index + 1}</Text.H4Bold>
              <Box p={2} style={{ backgroundColor: '#ffffff', borderRadius: 12 }}>
                {(() => {
                  let dayCounter = 1 // Inicializa el contador de días

                  return (
                    <>
                      {weekData.trainingDay1.data &&
                        renderTrainingDay(weekData.trainingDay1.data, dayCounter++)}
                      {weekData.trainingDay2.data &&
                        renderTrainingDay(weekData.trainingDay2.data, dayCounter++)}
                      {weekData.trainingDay3.data &&
                        renderTrainingDay(weekData.trainingDay3.data, dayCounter++)}
                      {weekData.trainingDay4.data &&
                        renderTrainingDay(weekData.trainingDay4.data, dayCounter++)}
                      {weekData.trainingDay5.data &&
                        renderTrainingDay(weekData.trainingDay5.data, dayCounter++)}
                      {weekData.trainingDay6.data &&
                        renderTrainingDay(weekData.trainingDay6.data, dayCounter++)}
                      {weekData.trainingDay7.data &&
                        renderTrainingDay(weekData.trainingDay7.data, dayCounter++)}
                    </>
                  )
                })()}
              </Box>
            </Box>
          )
        })}
      </Box>
    )
  }
}
