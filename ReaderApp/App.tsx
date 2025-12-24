import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import BottomTabBar from './src/navigation/BottomTabBar';

function App() {
  return (
    <NavigationContainer>
      <BottomTabBar />
    </NavigationContainer>
  );
}

export default App;
