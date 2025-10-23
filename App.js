import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GalleryScreen from './GalleryScreen';
import ImageViewScreen from './ImageViewScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Galeria" component={GalleryScreen} />
        <Stack.Screen name="Imagem" component={ImageViewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
