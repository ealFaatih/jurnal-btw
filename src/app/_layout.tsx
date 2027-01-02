import { getLocales } from 'expo-localization';
import { Tabs } from 'expo-router/js-tabs';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { I18nextProvider, useTranslation } from 'react-i18next';

import { DatabaseGate } from '@/components/DatabaseGate';
import { TabIcon, TabLabel } from '@/components/TabItem';
import { createAppI18n, type TabId } from '@/i18n';
import { AppThemeProvider, useAppTheme } from '@/providers/AppThemeProvider';
import { ProfileProvider, useProfile } from '@/providers/ProfileProvider';
import { spacing } from '@/theme';

const routes = {
  index: 'today',
  journal: 'journal',
  finance: 'finance',
  insights: 'insights',
  settings: 'settings',
} as const satisfies Record<string, TabId>;

export default function RootLayout() {
  const [i18n] = useState(() => {
    const [device] = getLocales();
    return createAppI18n(device?.languageCode ?? device?.languageTag);
  });

  return (
    <I18nextProvider i18n={i18n}>
      <AppThemeProvider>
        <DatabaseGate>
          {({ repository, initialProfile }) => (
            <ProfileProvider repository={repository} initialProfile={initialProfile}>
              <AppTabs />
            </ProfileProvider>
          )}
        </DatabaseGate>
      </AppThemeProvider>
    </I18nextProvider>
  );
}

function AppTabs() {
  const { profile } = useProfile();
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  // Expo Router includes the system inset in a custom tab bar height.
  const verticalPadding = height < 480 ? 0 : spacing.xs;

  return (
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
      <Tabs.Protected guard={!profile} redirectTo={{ name: 'index' }}>
        <Tabs.Screen name="onboarding" options={{ tabBarStyle: { display: 'none' } }} />
      </Tabs.Protected>
      <Tabs.Protected guard={!!profile} redirectTo={{ name: 'onboarding' }}>
        {Object.entries(routes).map(([route, tab]) => {
          const title = t(`tabs.${tab}.title`);
          return (
            <Tabs.Screen
              key={route}
              name={route}
              options={{
                title,
                tabBarAccessibilityLabel: title,
                tabBarIcon: ({ focused, color }) => (
                  <TabIcon tab={tab} focused={focused} color={color} />
                ),
                tabBarLabel: ({ focused, color }) => (
                  <TabLabel focused={focused} color={color} title={title} />
                ),
              }}
            />
          );
        })}
      </Tabs.Protected>
    </Tabs>
  );
}
