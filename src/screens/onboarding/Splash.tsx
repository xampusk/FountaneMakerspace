import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Text,
  StatusBar,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { StackActions, useNavigation } from '@react-navigation/native';
import { Colors } from '../../config/Colors';
import { floatingUpward } from '../../anim/AnimUtils';
import { AutoScaledFont } from '../../config/Size';
import LinearGradient from 'react-native-linear-gradient';
import { Constants } from '../../config/Constants';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const Splash = () => {
  const navigation = useNavigation<any>();
  let viewTranslate = React.useRef(new Animated.Value(200))?.current;
  let viewTranslate1 = React.useRef(new Animated.Value(100))?.current;
  const [isAppnameVisible, setAppnameVisible] = useState<boolean>(false);
  const [bottomView, setBottomView] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  React.useEffect(() => {
    let startAnimateText = setTimeout(() => {
      setAppnameVisible(true);
      floatingUpward(viewTranslate, 150, 1500);
    }, 1000);
    let startAnimate = setTimeout(() => {
      setBottomView(true);
      floatingUpward(viewTranslate1, 10, 1000);
    }, 3000);
    return () => {
      clearInterval(startAnimateText);
      clearInterval(startAnimate);
    };
  }, []);

  const NavigateToSignUpUsingEmailPhone = async () => {
    navigation.dispatch(StackActions.replace('SignUpUsingEmailPhone'));
  };

  const signInWithGoogle = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (userInfo) {
      }
      console.log('Google User Info:', userInfo);
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
    }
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
      <View style={styles.AnimatedView}>
        <Animated.View
          style={[
            styles.CraftedTextView,
            { transform: [{ translateY: viewTranslate }] },
          ]}
        >
          {isAppnameVisible && (
            <View>
              <Text style={styles.appname}>{Constants.Fountane}</Text>
              <Text style={styles.craftedText}>{Constants.Makerspace}</Text>
            </View>
          )}
        </Animated.View>
      </View>
      {bottomView && (
        <Animated.View
          style={[
            styles.bottonViewStyle,
            { transform: [{ translateY: viewTranslate1 }] },
          ]}
        >
          <Pressable onPress={() => NavigateToSignUpUsingEmailPhone()}>
            <LinearGradient
              colors={Colors.NextButtonGradient}
              useAngle={true}
              angle={90}
              style={styles.nextButtonLG}
            >
              <View>
                {loading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={Colors.GhostWhite}
                  ></ActivityIndicator>
                ) : (
                  <Text style={styles.signUpText}>
                    {Constants.emailphonePlaceholder}
                  </Text>
                )}
              </View>
            </LinearGradient>
          </Pressable>

          <Pressable onPress={() => signInWithGoogle()}>
            <LinearGradient
              colors={Colors.GoogleButtonGradient}
              useAngle={true}
              angle={90}
              style={styles.nextButtonLG}
            >
              <View>
                {loading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={Colors.GhostWhite}
                  ></ActivityIndicator>
                ) : (
                  <Text style={styles.signUpText}>{Constants.Google}</Text>
                )}
              </View>
            </LinearGradient>
          </Pressable>

          <Text
            style={{
              textAlign: 'center',
              marginTop: AutoScaledFont(10),
              marginHorizontal: AutoScaledFont(20),
            }}
          >
            <Text style={styles.grayedText}>{Constants.byCreatingAccount}</Text>
            <Text style={[styles.bluedText, { color: Colors.Primary }]}>
              {' '}
              {Constants.termAndConditions}
            </Text>
            <Text style={styles.grayedText}> {Constants.and}</Text>
            <Text style={[styles.bluedText, { color: Colors.Primary }]}>
              {' '}
              {Constants.privacyPolicy}
            </Text>
          </Text>
        </Animated.View>
      )}
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  MainView: {
    flex: 1,
    backgroundColor: Colors.White,
  },
  AnimatedView: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  CraftedTextView: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    alignContent: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    position: 'absolute',
  },
  bottonViewStyle: {
    marginBottom: AutoScaledFont(30),
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  appname: {
    alignSelf: 'center',
    color: Colors.Primary,
    letterSpacing: 1,
    fontWeight: 'bold',
    fontSize: AutoScaledFont(40),
  },
  craftedText: {
    alignSelf: 'center',
    color: Colors.Red,
    letterSpacing: 0.6,
    fontWeight: '500',
    fontSize: AutoScaledFont(35),
    marginTop: 1,
  },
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
  continueText: {
    color: Colors.Black,
    letterSpacing: 0.6,
    fontSize: AutoScaledFont(18),
    marginBottom: AutoScaledFont(5),
    textAlign: 'center',
    fontWeight: '500',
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
  bluedText: {
    alignSelf: 'flex-start',
    fontSize: AutoScaledFont(14),
    marginStart: AutoScaledFont(5),
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    color: Colors.shiningBlue,
  },
});
