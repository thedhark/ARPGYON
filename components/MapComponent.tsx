import { Platform } from 'react-native';

// This file satisfies TypeScript module resolution while letting Metro 
// handle the .native and .web extensions at runtime.
let MapComponent: any;

if (Platform.OS === 'web') {
  MapComponent = require('./MapComponent.web').default;
} else {
  MapComponent = require('./MapComponent.native').default;
}

export default MapComponent;
