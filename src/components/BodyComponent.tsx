import React, { ReactNode } from 'react'
import { useWindowDimensions, View } from 'react-native'
import { styleGlobal } from '../theme/appTheme'

//Definidir la interfaz para los props del componente
interface Props{
    children: ReactNode; 
}

export const BodyComponent = ({children}: Props) => {
    const {height} = useWindowDimensions();
    return (
        <View style ={{...styleGlobal.containerBody, height: height * 0.85}}>
            {children}
        </View>
    )
}
