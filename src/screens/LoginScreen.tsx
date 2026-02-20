import React, { useState } from 'react'
import { StatusBar, Text, View, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../navigator/StackNavigator'
import { styleGlobal } from '../theme/appTheme'
import { ButtonComponent } from '../components/ButtonComponent'
/* import { InputComponent } from '../components/InputComponent' */
import { BodyComponent } from '../components/BodyComponent'
import { PRIMARY_COLOR } from '../commons/constant'
import { TitleComponent } from '../components/TitleComponent'

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>

// Interface define la estructura del objeto del formulario de login
interface FormLogin {
    email: string
    password: string
}

export const LoginScreen = () => {
    const navigation = useNavigation<LoginScreenNavigationProp>()
    const [formLogin, setFormLogin] = useState<FormLogin>({
        email: '',
        password: ''
    })

    // Función para capturar los valores del formulario
    const handleChangeValue = (name: string, value: string): void => {
        console.log(name, " ", value)
        setFormLogin({
        ...formLogin,
        [name]: value
        })
    }

    // Función para navegar a la pantalla de división
    const handleAcceder = (): void => {
        navigation.navigate('Division')
    }

    return (
        <View>
        <StatusBar backgroundColor={PRIMARY_COLOR} />
        <TitleComponent title="Bienvenido" />
        <BodyComponent>
            <Image 
            source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFg-AZK9HZRusKLAjYgSLZWog0AGsjSPs2BQ&s'}} style={styleGlobal.imagenLogin}/>
{/*          View style={styleGlobal.containerInput}>
            <InputComponent 
                placeholder='E-mail' 
                keyboardType='email-address' 
                handleChangeValue={handleChangeValue} 
                name='email'/>
            <InputComponent 
                placeholder='Contraseña' 
                keyboardType='default' 
                handleChangeValue={handleChangeValue} 
                name='password'/>
            </View> */}
            <ButtonComponent buttonText="Acceder" onPress={handleAcceder} />
        </BodyComponent>
        </View>
    )
}