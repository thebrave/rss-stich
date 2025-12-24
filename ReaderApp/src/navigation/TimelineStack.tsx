import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TimelineScreen from '../screens/Timeline';
import ArticleScreen from '../screens/Article';

const Stack = createNativeStackNavigator();

const TimelineStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TimelineList" component={TimelineScreen} />
      <Stack.Screen name="Article" component={ArticleScreen} />
    </Stack.Navigator>
  );
};

export default TimelineStack;
