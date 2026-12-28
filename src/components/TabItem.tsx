import { StyleSheet, Text, View, type ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import type { TabId } from '@/i18n/tabs';
import { brand, radius, typography } from '@/theme';

const icons: Record<TabId, string> = {
  today: 'M7 3v4m10-4v4M3 10h18M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z M9 15l2 2 4-4',
  journal: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14',
  finance: 'M4 7l12-4a1 1 0 0 1 1.3 1v3M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm16 4h-5a2.5 2.5 0 0 0 0 5h5',
  insights: 'M4 20v-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6H4Zm6 0V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v15h-4Zm6 0V10a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v10h-4Z',
  settings: 'M3 6h3m5 0h10M3 12h10m5 0h3M3 18h3m5 0h10M6 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m7 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M6 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
};

type TabState = { focused: boolean; color: ColorValue };

export function TabIcon({ tab, focused, color }: TabState & { tab: TabId }) {
  return (
    <View style={[styles.icon, focused && styles.selected]} aria-hidden>
      <Svg width={24} height={24} viewBox="0 0 24 24">
        <Path
          d={icons[tab]}
          stroke={focused ? brand.onAccent : color}
          strokeWidth={focused ? 2 : 1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
    </View>
  );
}

export function TabLabel({ focused, color, title }: TabState & { title: string }) {
  return (
    <Text
      numberOfLines={1}
      adjustsFontSizeToFit
      maxFontSizeMultiplier={1.3}
      style={[styles.label, { color }, focused && styles.activeLabel]}>
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 48,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  selected: { backgroundColor: brand.accent },
  label: { ...typography.tab, width: '100%', textAlign: 'center' },
  activeLabel: { fontWeight: '700' },
});
