import { createContext, useContext, useState, type PropsWithChildren, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';
import type { TabId } from '@/i18n';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { radius, spacing, typography } from '@/theme';

const PreviewContext = createContext(false);

export function usePreview() {
  return useContext(PreviewContext);
}

type TabProps = PropsWithChildren<{ tab: Exclude<TabId, 'settings'>; intro?: ReactNode }>;

export function TabScreen({ tab, intro, children }: TabProps) {
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const [preview, setPreview] = useState(false);

  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.heading}>
          <Text accessibilityRole="header" style={[typography.title, { color: palette.text }]}>
            {t(`tabs.${tab}.title`)}
          </Text>
          {__DEV__ && (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: preview }}
              onPress={() => setPreview(!preview)}
              style={({ pressed }) => [
                styles.toggle,
                { backgroundColor: pressed || preview ? palette.selectedSurface : palette.surface,
                  borderColor: palette.active },
              ]}>
              <Text style={[typography.caption, { color: palette.active, fontWeight: '700' }]}>
                {t(preview ? 'hide' : 'show')}
              </Text>
            </Pressable>
          )}
        </View>
        {intro}
        {preview && (
          <Text accessibilityLiveRegion="polite" style={[typography.body, { color: palette.active }]}>
            {t('preview')} · {t('sampleHint')}
          </Text>
        )}
        <PreviewContext.Provider value={preview}>{children}</PreviewContext.Provider>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: spacing.sm, paddingBottom: spacing.xl, gap: spacing.md },
  heading: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  toggle: {
    borderRadius: radius.pill,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
});
