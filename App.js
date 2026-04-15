import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppRegistry } from 'react-native';
import { Provider } from 'react-redux';
import { initDB } from './database/db';
import AppNavigator from './navigation/AppNavigator';
import store from './store/index';

const App = () => {
  useEffect(() => {
    initDB()
      .then(() => console.log('DB ready'))
      .catch((e) => console.error('DB error:', e));
  }, []);

  return (
    <Provider store={store}>
      <StatusBar style="dark" />
      <AppNavigator />
    </Provider>
  );
};

AppRegistry.registerComponent('main', () => App);