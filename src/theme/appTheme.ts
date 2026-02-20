import { StyleSheet } from "react-native";
import { SECONDARY_COLOR, TERTIARY_COLOR, QUATERNARY_COLOR } from "../commons/constant";



export const styleGlobal =StyleSheet.create ({
    title:{
        color: SECONDARY_COLOR,
        fontSize: 30,
        fontWeight: 'bold',
        paddingHorizontal: 20,
        paddingTop: 60
    },
    containerBody:{
        backgroundColor: SECONDARY_COLOR,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 30,
        paddingTop: 40
    },
    titleWelcome:{
        fontSize: 17,
        fontWeight: 'bold',
    },
    input:{
        backgroundColor: SECONDARY_COLOR,
        borderRadius: 10,
        paddingHorizontal: 20,
        marginTop: 20,
        color: QUATERNARY_COLOR
    },
    containerInput:{
        marginVertical: 20
    },
    button:{
        backgroundColor: TERTIARY_COLOR,
        paddingVertical: 15,
        marginTop: 15
    },
    buttonText:{
        textAlign: 'center',
        color: SECONDARY_COLOR,
        fontWeight: 'bold',
        fontSize: 16
    },
    resultadoText:{
        marginTop: 20,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    imagenLogin:{
        width: 300,
        height: 200,
        alignSelf: 'center',
        marginBottom: 20
    }
})