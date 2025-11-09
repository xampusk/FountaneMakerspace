import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import Splash from '../screens/onboarding/Splash';
import SignUpUsingEmailPhone from '../screens/onboarding/SignUp';
import Home from '../screens/onboarding/Home';

interface componentNameProps {}
export const Navigator = (props: componentNameProps) => {
    const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" >
        <Stack.Screen name="Splash" component={Splash} options={{headerShown:false}} />
        <Stack.Screen name="SignUpUsingEmailPhone" component={SignUpUsingEmailPhone} options={{headerShown:false, animation:'none'}} />
        <Stack.Screen name="Home" component={Home} options={{headerShown:false, animation:'none'}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};


