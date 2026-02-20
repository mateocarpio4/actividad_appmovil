import React from 'react'
import { Text, useWindowDimensions } from 'react-native'
import { styleGlobal } from '../theme/appTheme';

//Interfaz para definir los props del componente
interface Props{
    title: string; 
}

export const TitleComponent = ({title}: Props) => {
    const {height} = useWindowDimensions();
    return (
        <Text style={{...styleGlobal.title, height: height * 0.15}} >{title}</Text>
    )
}