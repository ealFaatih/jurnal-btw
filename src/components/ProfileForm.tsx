import { useRef, useState, type ComponentRef, type PropsWithChildren } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { maxNameLength, type NameError } from '@/profile/name';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { useProfile } from '@/providers/ProfileProvider';
import { brand, radius, spacing, typography } from '@/theme';

export function ProfileForm({ children }: PropsWithChildren) {
  const { profile, saving, saveName } = useProfile();
  const { palette } = useAppTheme();
  const { t } = useTranslation();
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const [draft, setDraft] = useState(profile?.name ?? '');
  const [error, setError] = useState<NameError>();
  const [feedback, setFeedback] = useState<'saved' | 'saveFailed'>();
  const [focused, setFocused] = useState(false);
  const hint = t('profile.hint', { max: maxNameLength });
  const message = error ? t(`profile.${error}`, { max: maxNameLength }) : hint;

  const action = profile ? 'profile.save' : 'profile.start';
  const label = feedback === 'saveFailed' ? 'database.retry' : action;

  async function submit() {
    setFeedback(undefined);
    const result = await saveName(draft);
    if (!result) return;
    if (result.error === 'saveFailed') {
      setFeedback('saveFailed');
      return;
    }
    if (result.error) {
      setError(result.error);
      input.current?.focus();
      return;
    }
    Keyboard.dismiss();
    setDraft(result.name);
    setFeedback('saved');
  }

  return (
    <View style={styles.form}>
      {profile && (
        <Text accessibilityRole="header" style={[typography.section, { color: palette.text }]}>
          {t('profile.title')}
        </Text>
      )}
      <View style={styles.field}>
        <Text style={[typography.body, { color: palette.text }]}>{t('profile.label')}</Text>
        <TextInput
          ref={input}
          accessibilityLabel={t('profile.label')}
          accessibilityHint={message}
          value={draft}
          editable={!saving}
          onChangeText={(value) => {
            setDraft(value);
            setError(undefined);
            setFeedback(undefined);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={t('profile.placeholder')}
          placeholderTextColor={palette.secondaryText}
          autoComplete="off"
          importantForAutofill="no"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={profile ? submit : undefined}
          style={[
            styles.input,
            {
              backgroundColor: palette.surface,
              color: palette.text,
              borderColor: focused || error ? palette.active : palette.secondaryText,
            },
          ]}
        />
        <Text
          accessibilityLiveRegion="polite"
          style={[typography.caption, { color: error ? palette.text : palette.secondaryText }]}>
          {message}
        </Text>
      </View>
      {children}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ busy: saving, disabled: saving }}
        disabled={saving}
        onPress={submit}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: brand.primary, opacity: pressed ? 0.85 : 1 },
        ]}>
        <Text style={styles.buttonLabel}>{t(saving ? 'profile.saving' : label)}</Text>
      </Pressable>
      {feedback && (
        <Text
          accessibilityLiveRegion="polite"
          style={[typography.caption, { color: feedback === 'saved' ? palette.active : palette.text }]}>
          {t(`profile.${feedback}`)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  field: { gap: spacing.sm },
  input: {
    ...typography.body,
    minHeight: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  button: {
    minHeight: 56,
    justifyContent: 'center',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  buttonLabel: { ...typography.section, color: brand.onPrimary, textAlign: 'center' },
});
