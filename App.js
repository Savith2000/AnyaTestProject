import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';

import { COLORS, FONTS } from './src/theme';

import HomeScreen from './src/screens/HomeScreen';
import FlightsScreen from './src/screens/FlightsScreen';
import TrackerScreen from './src/screens/TrackerScreen';
import RebookScreen from './src/screens/RebookScreen';
import ChatScreen from './src/screens/ChatScreen';
import CrewOpsScreen from './src/screens/CrewOpsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const tabConfig = {
  Home: { icon: 'home', iconOutline: 'home-outline' },
  Flights: { icon: 'airplane', iconOutline: 'airplane-outline' },
  Tracker: { icon: 'navigate', iconOutline: 'navigate-outline' },
  Rebook: { icon: 'swap-horizontal', iconOutline: 'swap-horizontal-outline' },
  'AI Chat': { icon: 'chatbubble', iconOutline: 'chatbubble-outline' },
  CrewOps: { icon: 'people', iconOutline: 'people-outline' },
  Profile: { icon: 'person', iconOutline: 'person-outline' },
};

export default function App() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: COLORS.bg,
        }}
      >
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={
                focused
                  ? tabConfig[route.name].icon
                  : tabConfig[route.name].iconOutline
              }
              size={22}
              color={color}
            />
          ),
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textMuted,
          tabBarStyle: {
            backgroundColor: COLORS.card,
            borderTopColor: COLORS.border,
            height: 60,
            paddingBottom: 8,
          },
          tabBarLabelStyle: {
            fontFamily: FONTS.medium,
            fontSize: 10,
          },
          headerStyle: {
            backgroundColor: COLORS.card,
            shadowColor: 'transparent',
          },
          headerTitleStyle: {
            fontFamily: FONTS.bold,
            color: COLORS.text,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Flights" component={FlightsScreen} />
        <Tab.Screen name="Tracker" component={TrackerScreen} />
        <Tab.Screen name="Rebook" component={RebookScreen} />
        <Tab.Screen name="AI Chat" component={ChatScreen} />
        <Tab.Screen name="CrewOps" component={CrewOpsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
