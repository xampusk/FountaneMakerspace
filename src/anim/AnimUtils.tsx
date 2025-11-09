import { Animated } from "react-native";

export const floatingUpward = (AnimatedValue : Animated.Value, toValue:number, duration:number, nonNegativeValue:boolean= true )=>{
    Animated.timing(AnimatedValue, {
        toValue: nonNegativeValue ? -toValue : toValue,
        duration: duration,
        useNativeDriver: true,
      }).start();
}
