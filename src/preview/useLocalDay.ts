import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState } from 'react-native';

import { localDay } from './calendar';

export function useLocalDay() {
  const [day, setDay] = useState(() => localDay(new Date()));
  useFocusEffect(useCallback(() => {
    let timer: ReturnType<typeof setTimeout>;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setDay(localDay(now));
      const tomorrow = new Date(now);
      tomorrow.setHours(24, 0, 0, 0);
      timer = setTimeout(refresh, tomorrow.getTime() - now.getTime());
    }
    refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => {
      subscription.remove();
      clearTimeout(timer);
    };
  }, []));
  return day;
}
