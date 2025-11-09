import { Dimensions } from "react-native"

export const AutoScaledFont =( value : number = 25)=>{
    return Dimensions?.get('window')?.height * value *0.001
}