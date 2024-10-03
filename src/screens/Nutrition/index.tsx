import { useColorScheme } from '@Evolui/contexts'
import { Box, Icon, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import Input from '@Evolui/components/molecules/Field/Inputs'
import { useState } from 'react'

export const NutritionScreen = () => {
  const { colorScheme } = useColorScheme()
  const [searchValue, setSearchValue] = useState('')

  return (
    <StandardView
      withBottomBar
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        title={<Text.H1Bold textAlign="center">Nutrition</Text.H1Bold>}
        tools={
          <Box
            style={{
              padding: 8,
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              borderRadius: 24,
            }}
          >
            <Icon name="user-3-fill" size={24} />
          </Box>
        }
      />

      <Input.search onChange={setSearchValue} value={searchValue} placeholder={`Pesquisar`} />
      <Spacer y={50} />
    </StandardView>
  )
}
