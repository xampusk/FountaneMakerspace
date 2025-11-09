import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Text,
  StatusBar,
  Pressable,
} from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { Colors } from '../../config/Colors';
import { floatingUpward } from '../../anim/AnimUtils';
import { AutoScaledFont } from '../../config/Size';
import { Constants } from '../../config/Constants';

const Home = () => {
  const navigation = useNavigation<any>();
  let viewTranslate = React.useRef(new Animated.Value(200))?.current;
  let viewTranslate1 = React.useRef(new Animated.Value(100))?.current;
  const [isAppnameVisible, setAppnameVisible] = useState<boolean>(false);

  React.useEffect(() => {
    let startAnimateText = setTimeout(() => {
      setAppnameVisible(true);
      floatingUpward(viewTranslate, 150, 1500);
    }, 1000);
    let startAnimate = setTimeout(() => {
      floatingUpward(viewTranslate1, 10, 1000);
    }, 3000);
    return () => {
      clearInterval(startAnimateText);
      clearInterval(startAnimate);
    };
  }, []);

  const logout = async () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Splash' }],
      }),
    );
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
              <Text style={styles.appname}>{Constants.Welcome}</Text>
              <Text style={styles.craftedText}>{Constants.Home}</Text>
            </View>
          )}
        </Animated.View>
      </View>
      <Pressable onPress={() => logout()}>
        <View style={styles.logoutView}>
          <Text style={styles.logoutText}>{Constants.LogOut}</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  MainView: {
    flex: 1,
    backgroundColor: Colors.Primary,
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
    color: Colors.White,
    letterSpacing: 1,
    fontWeight: 'bold',
    fontSize: AutoScaledFont(40),
  },
  craftedText: {
    alignSelf: 'center',
    color: Colors.KindOfGolden,
    letterSpacing: 0.6,
    fontWeight: '500',
    fontSize: AutoScaledFont(35),
    marginTop: 1,
  },
  logoutText: {
    alignSelf: 'center',
    color: Colors.Red,
    letterSpacing: 1,
    fontWeight: '400',
    fontSize: AutoScaledFont(20),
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
  logoutView: {
    height: AutoScaledFont(80),
    borderTopWidth: AutoScaledFont(0.5),
    borderTopColor: Colors.headerThreeColor,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: AutoScaledFont(20),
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
