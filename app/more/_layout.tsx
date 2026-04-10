import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function MoreLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        title: '',
        headerTintColor: theme.colors.primary,
        headerStyle: { backgroundColor: theme.colors.background },
        headerShadowVisible: false,
      }}
    />
  );
}
