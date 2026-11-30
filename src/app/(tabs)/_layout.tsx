import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#174D3B',
      tabBarInactiveTintColor: '#49634F',
      tabBarStyle: { backgroundColor: '#F7F8F2', borderTopColor: '#D8E1D7' },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
    </Tabs>
  );
}
