import * as React from 'react';
import {Navigator} from './src/routers/Navigator';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const App = () => {

GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID',
  offlineAccess: true,
});

  return ( <Navigator/>);
};
export default App;
