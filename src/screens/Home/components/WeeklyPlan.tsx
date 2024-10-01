import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { t } from 'i18next'
import { useAtom } from 'jotai'
import { Pressable } from 'react-native'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

export const WeeklyPlan = () => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const { goToHomeViews } = useNavigateTo()

  const daysOfMonth = [7, 8, 9, 10, 11, 12, 13]

  const teste = "teste"

  return (
    <Pressable
      onPress={() =>
        goToHomeViews({ subView: 'weeklyPlan', params: { daysOfMonth } })
      }
    >
      <Box p={20} style={{ gap: 32 }}>
        <Text.H4Bold>
          {t('hello')} {appStore?.user?.person?.first_name} 👋
        </Text.H4Bold>
        <Box
          p={8}
          style={{ gap: 8, borderRadius: 16 }}
          backgroundColor={switchColor(colorScheme, 'body_primary_bg')}
        >
          <Row justifyContent="space-between" alignItems="center">
            <Column>
              <Text.H4Bold>Plano Semanal</Text.H4Bold>
              <Text.Small>Janeiro 2025</Text.Small>
            </Column>
            <Column px={8}>
              <Icon name="calendar-line" size={24} />
            </Column>
          </Row>
          <Row justifyContent="space-between">
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: switchColor(colorScheme, 'btn_primary_bg'),
              }}
            >
              <Text.SmallBold style={{ color: switchColor(colorScheme, 'btn_primary_text') }}>
                Seg
              </Text.SmallBold>
              <Icon
                color={switchColor(colorScheme, 'btn_primary_text')}
                name="check-line"
                size={12}
              />
              <Text.SmallBold style={{ color: switchColor(colorScheme, 'btn_primary_text') }}>
                07
              </Text.SmallBold>
            </Column>
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: 'transparent',
              }}
            >
              <Text.SmallBold>Ter</Text.SmallBold>
              <Icon name="checkbox-blank-circle-fill" size={6} />
              <Text.SmallBold>08</Text.SmallBold>
            </Column>
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: 'transparent',
              }}
            >
              <Text.SmallBold>Qua</Text.SmallBold>
              <Text.SmallBold>09</Text.SmallBold>
            </Column>
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: 'transparent',
              }}
            >
              <Text.SmallBold>Qui</Text.SmallBold>
              <Icon name="checkbox-blank-circle-fill" size={6} />
              <Text.SmallBold>10</Text.SmallBold>
            </Column>
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: 'transparent',
              }}
            >
              <Text.SmallBold>Sex</Text.SmallBold>
              <Text.SmallBold>11</Text.SmallBold>
            </Column>
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: 'transparent',
              }}
            >
              <Text.SmallBold>Sáb</Text.SmallBold>
              <Icon name="check-line" size={12} />
              <Text.SmallBold>12</Text.SmallBold>
            </Column>
            <Column
              alignItems="center"
              justifyContent="space-between"
              style={{
                height: 98,
                borderRadius: 56,
                paddingHorizontal: 6,
                gap: 4,
                flex: 1,
                paddingVertical: 16,
                backgroundColor: 'transparent',
              }}
            >
              <Text.SmallBold>Dom</Text.SmallBold>
              <Text.SmallBold>13</Text.SmallBold>
            </Column>
          </Row>
        </Box>
      </Box>
    </Pressable>
  )
}
