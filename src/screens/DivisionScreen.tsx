import React, { useState } from 'react'
import { StatusBar, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styleGlobal } from '../theme/appTheme'
import { ButtonComponent } from '../components/ButtonComponent'
import { InputComponent } from '../components/InputComponent'
import { BodyComponent } from '../components/BodyComponent'
import { PRIMARY_COLOR } from '../commons/constant'
import { TitleComponent } from '../components/TitleComponent'

export const DivisionScreen = () => {
    const navigation = useNavigation()
    const [campo1, setCampo1] = useState('')
    const [campo2, setCampo2] = useState('')
    const [resultado, setResultado] = useState('')

    const handleDividir = () => {
        const num1 = parseFloat(campo1)
        const num2 = parseFloat(campo2)

        if (num1 === 0 && num2 === 0) {
            setResultado('INDETERMINACIÓN')
        } else if (num2 === 0) {
            setResultado('NO EXISTE DIVISIÓN PARA CERO')
        } else {
            setResultado((num1 / num2).toString())
        }
    }

    const handleRegresar = () => {
        navigation.goBack()
    }

    return (
        <View style={{ flex: 1 }}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <TitleComponent title="Dividir" />
            <BodyComponent>
                <Text style={styleGlobal.titleWelcome}>Ingresa dos números</Text>
                <View style={styleGlobal.containerInput}>
                    <InputComponent 
                        placeholder='Ingrese un número' 
                        keyboardType='numeric' 
                        handleChangeValue={(name, value) => setCampo1(value)} 
                        name='campo1'
                    />
                    <InputComponent 
                        placeholder='Ingrese otro número' 
                        keyboardType='numeric' 
                        handleChangeValue={(name, value) => setCampo2(value)} 
                        name='campo2'
                    />
                </View>
                <ButtonComponent buttonText="Dividir" onPress={handleDividir} />
                <ButtonComponent buttonText="Regresar" onPress={handleRegresar} />
                {resultado && (
                    <Text style={styleGlobal.resultadoText}>
                        Resultado: {resultado}
                    </Text>
                )}
            </BodyComponent>
        </View>
    )
}

