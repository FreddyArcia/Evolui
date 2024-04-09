import { useColorScheme } from '@Evolui/contexts'
import { Icon } from '@Evolui/design-system'
import cssStyles from '@Evolui/styles'
import { Platform, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { TabBarItemWrapper } from './TabBarItemWrapper'
import { bottomTabs, TabColors, TabColorsStrings } from '../navigation-config'
import { cns } from '../utils'

export function BottomBar({ visible }: Readonly<{ visible: boolean }>) {
  const { colorScheme } = useColorScheme()
  return (
    <View
      style={[
        {
          paddingBottom: useSafeAreaInsets().bottom,
        },
        Platform.select({
          default: {
            display: visible ? 'flex' : 'none',
          },
          web: cns(cssStyles.smallVisible),
        }),
      ]}
    >
      <View style={jsStyles.nav}>
        {bottomTabs.map((tab, i) => (
          <TabBarItemWrapper key={i + 1} name={tab.name} id={tab.id} params={tab.params}>
            {({ focused, pressed, hovered }) => (
              <Icon
                name={focused ? tab.iconFocused : tab.icon}
                size={30}
                color={colorScheme === 'light' ? TabColors.tabIconDark : TabColors.tabIconLight}
                style={[
                  jsStyles.tabIcon,
                  pressed && jsStyles.tabIconPressed,
                  Platform.select({
                    web: {
                      transitionDuration: '200ms',
                      transform: hovered ? [{ scale: 1.2 }] : [{ scale: 1 }],
                    },
                  }),
                ]}
              />
            )}
          </TabBarItemWrapper>
        ))}
      </View>
    </View>
  )
}

const jsStyles = StyleSheet.create({
  nav: {
    backgroundColor: TabColorsStrings.backgroundColor,
    alignItems: 'center',
    borderTopColor: TabColorsStrings.lightGray,
    borderTopWidth: 1,
    flexDirection: 'row',
    height: 50,
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    elevation: TabColorsStrings.elevation
  },

  tabIcon: {
    paddingHorizontal: 8,
  },
  tabIconPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.9 }],
  },
})
