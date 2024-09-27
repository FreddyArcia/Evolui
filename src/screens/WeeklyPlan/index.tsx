import { StandardView } from "@Evolui/design-system/components/StandardView"
import { useColorScheme } from '@Evolui/contexts'
import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, IconAtom } from "@Evolui/components/atoms"


import { Box, Icon, Text, switchColor,  } from '@Evolui/design-system'

const oi = () => {
    console.log("oi")
}

export const WeeklyPlanScreen = () => {

    const { colorScheme } = useColorScheme()

    return(
        <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ gap: 36 }}>
        <LandingHeader
          title={<Text.H1Bold textAlign="center">Plano</Text.H1Bold>}
          tools={
            <ButtonAtom
              variant="icon"
              disabled
              onPress={oi}
            >
              <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
            </ButtonAtom>
          }
        />
      </Box>
        </StandardView>
    )
}