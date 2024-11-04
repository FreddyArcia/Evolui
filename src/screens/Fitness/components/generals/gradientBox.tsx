import { useColorScheme } from "@Evolui/contexts"
import { Absolute, GradientBox, addAlphaToColor, themeColors } from "@Evolui/design-system"

export const GradientBoxItem = () => {
  const { colorScheme } = useColorScheme()

    return (
        <Absolute bottom={0} left={0} zIndex={1} style={{ height: '80%', width: '100%' }}>
          <GradientBox
            height={'100%'}
            width={'100%'}
            colors={[
              addAlphaToColor(themeColors.gray[900], 'transparent'),
              addAlphaToColor(themeColors.black, 20),
              addAlphaToColor(themeColors.black, 50),
            ]}
          />
        </Absolute>
    )
}