import { ProgramLevel, ProgramLevelWeek } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { Box, Column, Row, Text } from '@Evolui/design-system'
import { Image } from 'react-native'

export const RenderWeekList = (selectedData: ProgramLevel | null) => {
  const renderTrainingDay = (dayData: TrainingIsolatedPopulate | null, dayIndex: number) => {
    if (!dayData) return null
    return (
      <Box p={8} style={{ gap: 16 }}>
        {dayIndex > 1 && <Box style={{ borderTopWidth: 1, borderColor: '#E3E2DF' }} />}
        <Row style={{ gap: 16 }} alignItems="center">
          <Column flex={3}>
            <Image
              style={{ borderRadius: 8 }}
              source={{ uri: dayData.attributes.Picture.data?.attributes.url }}
              width={74}
              height={74}
            />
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
