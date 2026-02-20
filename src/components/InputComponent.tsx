import React, { useState } from 'react'
import { KeyboardTypeOptions, TextInput, View } from 'react-native'
import { styleGlobal } from '../theme/appTheme'

interface Props {
    placeholder: string
    keyboardType:KeyboardTypeOptions
    handleChangeValue: (name: string, value: string) => void
    name: string
}

export const InputComponent = ({ placeholder, keyboardType, handleChangeValue, name }: Props) => {
    return (
        <View>
            <TextInput 
            placeholder={placeholder} 
            keyboardType={keyboardType} 
            onChangeText={(value)=> handleChangeValue(name, value)}
            style={styleGlobal.input} 
            />

        </View>
    )
}