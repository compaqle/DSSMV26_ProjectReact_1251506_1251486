/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

function obterApp() {
  return App;
}

AppRegistry.registerComponent(appName, obterApp);
