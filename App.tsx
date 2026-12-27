import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import RootNavigation from './src/core/navigation/RootNavigation';
import Toast from 'react-native-toast-message';
import { Provider } from 'react-redux';
import { AppStore } from './src/AppStore';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={AppStore}>

    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
        <Toast />
      </SafeAreaProvider>
    </GestureHandlerRootView>
    </Provider>
  );
}

function AppContent() {
  return (
    <SafeAreaView style={styles.container} >
      <RootNavigation/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
