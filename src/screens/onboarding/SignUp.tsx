import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  StatusBar,
  ActivityIndicator,
  TextInput,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../config/Colors';
import { AutoScaledFont } from '../../config/Size';
import LinearGradient from 'react-native-linear-gradient';
import { Constants } from '../../config/Constants';
import { generateOTP, validateEmailOrPhone } from '../../config/Utils';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const SignUpUsingEmailPhone = () => {
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState<boolean>(false);
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [error, setError] = useState(false);
  const [otpError, setOtpError] = useState(false);
  const [currentOTP, setCurrentOTP] = useState<string>('');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [isOtpSent, setIsOtpSent] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isCounting, setIsCounting] = useState(false);

  const handleNext = () => {
    if (isCounting) {
      return;
    }
    const result = validateEmailOrPhone(emailOrPhone);

    if (!result.valid) {
      setError(true);
      return;
    }
    setError(false);
    setCurrentOTP(generateOTP());
    setIsOtpSent(true);
    setIsCounting(true);
    setTimeLeft(60);
  };

  const clearAll = () => {
    setError(false);
    setCurrentOTP('');
    setIsOtpSent(false);
    setEmailOrPhone('');
  };

  useEffect(() => {
    if (emailOrPhone?.length === 0) {
      setError(false);
    }
  }, [emailOrPhone]);

  useEffect(() => {
    if (enteredOtp?.length === 6) {
      enteredOtp === currentOTP
        ? navigation.navigate('Home')
        : setOtpError(true);
    } else {
      setOtpError(false);
    }
  }, [enteredOtp]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;

    if (isCounting && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsCounting(false);
    }

    return () => clearInterval(timer);
  }, [timeLeft, isCounting]);

  const handleResendOtp = () => {
    console.log('🔁 OTP resent!');
    setTimeLeft(60);
    setIsCounting(true);
  };

  return (
    <View style={styles.MainView}>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor={Colors.Primary}
        barStyle={'light-content'}
        hidden={false}
      />

      <View style={styles.contentView}>
        <View style={{ marginBottom: AutoScaledFont(100) }}>
          <Text style={styles.appname}>{Constants.Welcome}</Text>
          <Text style={styles.craftedText}>{Constants.Back}</Text>

          {isOtpSent && (
            <Text
              style={[
                styles.textinputTitle,
                { color: Colors.Primary, marginTop: AutoScaledFont(10) },
              ]}
            >
              {Constants.weHaveSentAnOtp} {currentOTP}
              {' to '}
              <Text
                style={[
                  styles.textinputTitle,
                  { color: Colors.Primary, fontWeight: 'bold' },
                ]}
              >
                {emailOrPhone}
              </Text>
            </Text>
          )}
        </View>

        {!isOtpSent && (
          <View>
            <Text style={styles.textinputTitle}>{Constants.EmailPhone}</Text>

            <View style={[styles.textinputView_Pass]}>
              <TextInput
                style={styles.input_pass}
                value={emailOrPhone}
                onChangeText={setEmailOrPhone}
                placeholder={Constants.EnterYourEmail}
                placeholderTextColor={Colors.headerThreeColor}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {error && (
              <Text style={[styles.textinputTitle, { color: Colors.Red }]}>
                {Constants.PleaseEnterValidEmailOrPhone}
              </Text>
            )}
          </View>
        )}

        {isOtpSent && (
          <View>
            <Text style={styles.textinputTitle}>{Constants.EnterOTP}</Text>

            <View style={[styles.textinputView_Pass]}>
              <TextInput
                style={styles.input_passOTP}
                value={enteredOtp}
                onChangeText={setEnteredOtp}
                placeholder={Constants.EnterOTP}
                maxLength={6}
                placeholderTextColor={Colors.headerThreeColor}
                keyboardType="number-pad"
                autoCapitalize="none"
              />
            </View>

            {error && (
              <Text style={[styles.textinputTitle, { color: Colors.Red }]}>
                {Constants.PleaseEnterValidEmailOrPhone}
              </Text>
            )}

            {otpError && (
              <Text
                style={[
                  styles.textinputTitle,
                  { color: Colors.Red, marginBottom: AutoScaledFont(10) },
                ]}
              >
                {Constants.PleaseEnterValidOTP}
              </Text>
            )}
          </View>
        )}

        <Pressable onPress={() => handleNext()}>
          <LinearGradient
            colors={
              isCounting ? Colors.WhiteGradient : Colors.NextButtonGradient
            }
            useAngle={true}
            angle={90}
            style={[
              styles.nextButtonLG,
              {
                borderWidth: isCounting ? 0.5 : 0,
                borderColor: isCounting
                  ? Colors.headerThreeColor
                  : 'transparent',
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

        {isOtpSent && (
          <Pressable onPress={() => clearAll()}>
            <LinearGradient
              colors={Colors.WhiteGradient}
              useAngle={true}
              angle={90}
              style={[
                styles.nextButtonLG,
                { borderWidth: 0.3, borderColor: Colors.Black },
              ]}
            >
              <View>
                {loading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={Colors.White}
                  ></ActivityIndicator>
                ) : (
                  <Text style={[styles.signUpText, { color: Colors.Black }]}>
                    {Constants.ClearAll}
                  </Text>
                )}
              </View>
            </LinearGradient>
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default SignUpUsingEmailPhone;

const styles = StyleSheet.create({
  MainView: {
    flex: 1,
    backgroundColor: Colors.White,
  },
  contentView: {
    paddingHorizontal: AutoScaledFont(20),
    marginTop: AutoScaledFont(30),
    position: 'absolute',
    bottom: AutoScaledFont(30),
    flex: 1,
    alignSelf: 'center',
    width: '95%',
  },
  bottomView: {
    marginBottom: AutoScaledFont(40),
  },
  headerTwo: {
    alignSelf: 'center',
    fontSize: AutoScaledFont(30),
    fontFamily: 'Poppins-SemiBold',
    marginVertical: AutoScaledFont(20),
    textAlign: 'center',
    color: Colors.Primary,
  },
  textinputTitle: {
    alignSelf: 'flex-start',
    fontSize: AutoScaledFont(16),
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    color: Colors.Primary,
  },
  grayedText: {
    alignSelf: 'flex-start',
    fontSize: AutoScaledFont(14),
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    color: Colors.headerThreeColor,
  },
  orText: {
    alignSelf: 'flex-start',
    fontSize: AutoScaledFont(16),
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    marginHorizontal: AutoScaledFont(2),
    color: Colors.headerThreeColor,
  },
  timerText: {
    fontSize: 16,
    color: '#555',
  },
  resendText: {
    fontSize: 16,
    color: '#139AFD',
    fontWeight: '600',
  },
  bluedText: {
    alignSelf: 'flex-start',
    fontSize: AutoScaledFont(14),
    marginStart: AutoScaledFont(5),
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    color: Colors.shiningBlue,
  },
  nextButtonLG: {
    height: AutoScaledFont(50),
    borderRadius: AutoScaledFont(10),
    marginVertical: AutoScaledFont(4),
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  },
  signUpButtonLG: {
    height: AutoScaledFont(50),
    marginBottom: AutoScaledFont(10),
    borderRadius: 10,
    shadowRadius: 1,
    alignSelf: 'center',
    justifyContent: 'center',
    width: '90%',
    alignContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.Primary,
  },
  textinputView_: {
    marginTop: AutoScaledFont(10),
    marginBottom: AutoScaledFont(20),
  },
  textinputView_Pass: {
    marginTop: AutoScaledFont(10),
    marginBottom: AutoScaledFont(20),
    flexDirection: 'row',
    borderWidth: AutoScaledFont(0.5),
    borderRadius: AutoScaledFont(5),
    borderColor: Colors.headerThreeColor,
  },
  signUpText: {
    fontFamily: 'Roboto-Bold',
    alignSelf: 'center',
    color: Colors.GhostWhite,
    letterSpacing: 1,
    fontSize: AutoScaledFont(16),
  },
  GoogleText: {
    fontFamily: 'Poppins-Medium',
    alignSelf: 'center',
    color: Colors.GhostWhite,
    letterSpacing: 1,
    fontSize: AutoScaledFont(16),
  },
  appIcon: {
    width: AutoScaledFont(50),
    height: AutoScaledFont(50),
    alignSelf: 'center',
    borderRadius: AutoScaledFont(10),
  },
  eyeIcon: {
    width: AutoScaledFont(18),
    height: AutoScaledFont(18),
    padding: AutoScaledFont(10),
    alignSelf: 'center',
  },
  eyeIconView: {
    width: AutoScaledFont(40),
    height: AutoScaledFont(40),
    marginEnd: AutoScaledFont(16),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  input: {
    height: AutoScaledFont(55),
    paddingStart: AutoScaledFont(5),
    color: Colors.Primary,
    fontSize: AutoScaledFont(16),
    borderRadius: AutoScaledFont(5),
    fontFamily: 'Poppins-Medium',
    borderWidth: AutoScaledFont(0.5),
    borderColor: Colors.headerThreeColor,
  },
  input_pass: {
    height: AutoScaledFont(55),
    marginStart: AutoScaledFont(10),
    color: Colors.Primary,
    fontSize: AutoScaledFont(16),
    flex: 1,
    borderRadius: AutoScaledFont(5),
    fontFamily: 'Poppins-Medium',
  },
  input_passOTP: {
    height: AutoScaledFont(55),
    marginStart: AutoScaledFont(10),
    color: Colors.Primary,
    letterSpacing: 8,
    fontSize: AutoScaledFont(16),
    flex: 1,
    borderRadius: AutoScaledFont(5),
    fontFamily: 'Poppins-Medium',
  },

  deviderView: {
    height: AutoScaledFont(1),
    backgroundColor: Colors.headerThreeColor,
    flex: 1,
    alignSelf: 'center',
  },
  loginIconView: {
    width: AutoScaledFont(60),
    alignSelf: 'center',
    marginStart: AutoScaledFont(-20),
  },
  loginIcon: {
    width: AutoScaledFont(25),
    height: AutoScaledFont(25),
    alignSelf: 'center',
  },
  appname: {
    color: Colors.Primary,
    letterSpacing: 1,
    fontWeight: 'bold',
    fontSize: AutoScaledFont(40),
  },
  craftedText: {
    color: Colors.Red,
    letterSpacing: 0.6,
    fontWeight: '500',
    fontSize: AutoScaledFont(35),
    marginTop: 1,
  },
});
