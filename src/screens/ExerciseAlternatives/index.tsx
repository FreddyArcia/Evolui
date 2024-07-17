import React from 'react'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { Box, Spacer, Text, addAlphaToColor, shadows, switchColor } from '@Evolui/design-system'
import { ItemAccordion2Actions } from '../Training/components/Accordion/ItemAccordion2Actions'
import { useExerciseAlternatives } from './hooks/useExerciseAlternatives'
import { useColorScheme } from '@Evolui/contexts'
import { Cta } from './components/cta'

export const ExerciseAlternativesScreen = () => {
  const { colorScheme } = useColorScheme()
  const { trainingData, itemActivated, activatedId, handleIsOpenId, handleSelected } =
    useExerciseAlternatives()

  return (
    <StandardView
      cta={<Cta handleSelected={handleSelected} activatedId={activatedId} />}
      topColor="body_secondary_bg"
    >
      <Box
        backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
        style={{ minHeight: 768 }}
      >
        <LandingHeader
          title={<Text.H2Bold textAlign="center">{trainingData.generalData?.title}</Text.H2Bold>}
        />
        <Box p={20}>
          <Text>Seleciona um exercício para substituir o -nome do exercício- </Text>
          <Spacer y={16} />
          <Box
            style={{
              overflow: 'hidden',
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
              borderWidth: 1,
              borderRadius: 12,
            }}
            {...shadows['1']}
          >
            {itemActivated.exercise?.alternative.map((item) => {
              const round = itemActivated.round
              return (
                <ItemAccordion2Actions
                  key={item.id}
                  alternative={item}
                  onCallBack={handleIsOpenId}
                  round={round!}
                  activatedId={activatedId!}
                />
              )
            })}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
