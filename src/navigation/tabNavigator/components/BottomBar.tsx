import { useColorScheme } from '@Evolui/contexts'
import { Icon, switchColor, Text } from '@Evolui/design-system'
import cssStyles from '@Evolui/styles'
import { Platform, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { TabBarItemWrapper } from './TabBarItemWrapper'
import { bottomTabs, TabColorsStrings } from '../navigation-config'
import { cns } from '../utils'
import { IconAtom } from '@Evolui/components/atoms'

export function BottomBar({ visible }: Readonly<{ visible: boolean }>) {
  const { colorScheme } = useColorScheme()
  const jsStyles = StyleSheet.create({
    nav: {
      backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
      alignItems: 'center',
      borderTopColor: switchColor(colorScheme, 'btn_secondary_border'),
      borderTopWidth: 1,
      flexDirection: 'row',
      height: 50,
      justifyContent: 'space-around',
      paddingHorizontal: 16,
      elevation: TabColorsStrings.elevation,
    },

    tabIcon: {
      paddingHorizontal: 8,
    },
    tabIconPressed: {
      opacity: 0.8,
      transform: [{ scale: 0.9 }],
    },
  })

  return (
    <View
      style={[
        {
          paddingBottom: useSafeAreaInsets().bottom,
          width: '100%',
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
              <>
                <IconAtom
                  name={focused ? tab.iconFocused : tab.icon}
                  size={24}
                  color={
                    focused
                      ? switchColor(colorScheme, 'body_primary_icon')
                      : switchColor(colorScheme, 'body_secondary_icon')
                  }
                />
                {/* <Icon
                  name={focused ? tab.iconFocused : tab.icon}
                  size={24}
                  color={
                    focused
                      ? switchColor(colorScheme, 'body_primary_icon')
                      : switchColor(colorScheme, 'body_secondary_icon')
                  }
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
                /> */}
                {/* {!!tab.displayedName && <Text textAlign='center'>{tab.displayedName}</Text>} */}
              </>
            )}
          </TabBarItemWrapper>
        ))}
      </View>
    </View>
  )
}
