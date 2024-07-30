import { Dispatch, SetStateAction } from 'react'
import { TabViewData } from '../type'
import { Box } from '@Evolui/design-system'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'

export const TabViewHeader = ({
  step,
  data,
  setStep,
}: {
  step: number
  setStep: Dispatch<SetStateAction<number>>
  data: Array<TabViewData>
}) => {
  const { colorScheme } = useColorScheme()
  return (
    <Box flexDirection="row" style={styles(colorScheme).headerBox}>
      {data.map((item, index) => {
        return (
          <Box flex={1} key={index}>
            {item.title.length > 0 && (
              <ButtonAtom
                style={{ padding: 12, borderRadius: 22 }}
                variant={`${step === index ? 'primary' : 'ghost'}`}
                onPress={() => {
                  setStep(index)
                }}
              >
                {item.title}
              </ButtonAtom>
            )}
          </Box>
        )
      })}
    </Box>
  )
}
