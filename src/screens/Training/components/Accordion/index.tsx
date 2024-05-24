import { TrainingStageType } from '@Evolui/api/training/type'
import { Box, addAlphaToColor, shadows, switchColor } from '@Evolui/design-system'
import { useMemo } from 'react'
import { ItemAccordion } from './ItemAccordion'
import { useColorScheme } from '@Evolui/contexts'

export const Accordion = ({
  data,
  category,
  onCallBack,
  itemOpen,
}: {
  data: TrainingStageType[]
  category: string
  onCallBack: (id: number, category: string) => void
  itemOpen: {id: number, category: string}
}) => {
  const accordionData: TrainingStageType[] | null = useMemo(() => data, [data])
  const { colorScheme } = useColorScheme()

  if (!accordionData) {
    return
  }

  return (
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
      {accordionData.map((item: TrainingStageType, index: number) => {
        if (item.type !== 'rest') {
          return (
            <Box key={item.id}>
              <ItemAccordion
                category={category}
                itemOpen={itemOpen}
                onCallBack={onCallBack}
                id={item.id}
                data={item}
              />
              {index < accordionData.length - 1 && accordionData.length > 0 && (
                <Box
                  mx={8}
                  style={{
                    borderBottomWidth: 1,
                    borderColor: addAlphaToColor(
                      switchColor(colorScheme, 'body_primary_border'),
                      30
                    ),
                  }}
                />
              )}
            </Box>
          )
        }
      })}
    </Box>
  )
}
