import React from 'react'
import { PRIMARY_COLOR } from '../commons/constant';
import { LoginScreen } from '../screens/LoginScreen';
import { DivisionScreen } from '../screens/DivisionScreen';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
    Login: undefined
    Division: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export const StackNavigator = () =>{
    return (
        <Stack.Navigator screenOptions={{
            contentStyle:{
                backgroundColor: PRIMARY_COLOR
            }
        }}>
        <Stack.Screen name="Login" options={{headerShown: false}} component={LoginScreen} />
        <Stack.Screen name="Division" options={{headerShown: false}} component={DivisionScreen} />
        </Stack.Navigator>
    );
}