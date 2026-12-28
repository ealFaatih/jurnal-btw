import { ThemeProvider } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { StatusBar } from 'expo-status-bar';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TabIcon, TabLabel } from '@/components/TabItem';
import { useTabCopy, type TabId } from '@/i18n/tabs';
import { spacing, useAppTheme } from '@/theme';

const routes = {
  index: 'today',
  journal: 'journal',
  finance: 'finance',
  insights: 'insights',
  settings: 'settings',
} as const satisfies Record<string, TabId>;

export default function RootLayout() {
  const { dark, palette, navigation } = useAppTheme();
  const copy = useTabCopy();
  const { bottom } = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  // Expo Router includes the system inset in a custom tab bar height.
  const verticalPadding = height < 480 ? 0 : spacing.xs;

  return (
    <ThemeProvider value={navigation}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Tabs
        backBehavior="firstRoute"
        screenOptions={{
          headerShown: false,
          tabBarLabelPosition: 'below-icon',
          tabBarActiveTintColor: palette.active,
          tabBarInactiveTintColor: palette.secondaryText,
          tabBarStyle: {
            height: 64 + verticalPadding * 2 + bottom,
            paddingTop: verticalPadding,
            paddingBottom: bottom + verticalPadding,
            backgroundColor: palette.surface,
            borderTopColor: palette.border,
            elevation: 0,
          },
          tabBarIconStyle: { width: 48, height: 32 },
        }}>
        {Object.entries(routes).map(([route, tab]) => (
          <Tabs.Screen
            key={route}
            name={route}
            options={{
              title: copy[tab].title,
              tabBarAccessibilityLabel: copy[tab].title,
              tabBarIcon: ({ focused, color }) => (
                <TabIcon tab={tab} focused={focused} color={color} />
              ),
              tabBarLabel: ({ focused, color, children }) => (
                <TabLabel focused={focused} color={color} title={children} />
              ),
            }}
          />
        ))}
      </Tabs>
    </ThemeProvider>
  );
}
