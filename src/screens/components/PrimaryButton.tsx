import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../config/Colors';
import { AutoScaledFont } from '../../config/Size';
import { Constants } from '../../config/Constants';

interface PrimaryButtonProps {
  onPressBtn: () => void;
  isCounting: boolean;
  timeLeft: number;
  loading: boolean;
}

const PrimaryButton = (props: PrimaryButtonProps) => {
  let { onPressBtn, isCounting, timeLeft, loading } = props;
  return (
    <Pressable onPress={onPressBtn}>
      <LinearGradient
        colors={isCounting ? Colors.WhiteGradient : Colors.NextButtonGradient}
        useAngle={true}
        angle={90}
        style={[
          styles.nextButtonLG,
          {
            borderWidth: isCounting ? 0.5 : 0,
            borderColor: isCounting ? Colors.headerThreeColor : 'transparent',
          },
        ]}
      >
        <View>
          {loading ? (
            <ActivityIndicator
              size={'small'}
              color={Colors.White}
            ></ActivityIndicator>
          ) : (
            <Text
              style={[
                styles.signUpText,
                { color: isCounting ? Colors.Black : Colors.GhostWhite },
              ]}
            >
              {isCounting
                ? `${Constants.ResendOtpIn} ${timeLeft}s`
                : Constants.sendOtp}
            </Text>
          )}
        </View>
      </LinearGradient>
    </Pressable>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  container: {},
  nextButtonLG: {
    height: AutoScaledFont(50),
    borderRadius: AutoScaledFont(10),
    marginVertical: AutoScaledFont(3),
    width: '85%',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  signUpText: {
    alignSelf: 'center',
    color: Colors.White,
    letterSpacing: 1,
    fontSize: AutoScaledFont(16),
    fontWeight: '500',
  },
});
