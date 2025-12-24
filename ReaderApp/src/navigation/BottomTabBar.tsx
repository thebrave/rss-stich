import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Screens
import TimelineStack from './TimelineStack';
import FavoritesScreen from '../screens/Favorites';
const ExploreScreen = () => <View className="flex-1 justify-center items-center bg-background-light dark:bg-background-dark"><Text className="text-slate-900 dark:text-white">Explore</Text></View>;
import SettingsScreen from '../screens/Settings';

const Tab = createBottomTabNavigator();

const BottomTabBar = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: 'rgba(246, 247, 248, 0.95)', // background-light with opacity
          borderTopColor: '#e5e7eb', // slate-200
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let label;

          if (route.name === 'Timeline') {
            iconName = 'view-agenda';
            label = 'Timeline';
          } else if (route.name === 'Favorites') {
            iconName = 'star';
            label = 'Favorites';
          } else if (route.name === 'Explore') {
            iconName = 'explore';
            label = 'Explore';
          } else if (route.name === 'Settings') {
            iconName = 'settings';
            label = 'Settings';
          }

          return (
            <View className="items-center justify-center w-full h-full gap-1">
              <View className={`px-5 py-1 rounded-full ${focused ? 'bg-primary/10' : ''}`}>
                <Icon name={iconName} size={26} color={focused ? '#137fec' : '#9ca3af'} />
              </View>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Timeline" component={TimelineStack} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabBar;
