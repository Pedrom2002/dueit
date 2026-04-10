import { Redirect } from 'expo-router';

// Redirect to the create tab - the full creation form lives there
export default function NewTaskRedirect() {
  return <Redirect href="/(tabs)/create" />;
}
