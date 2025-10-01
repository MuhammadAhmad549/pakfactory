import React, { useState } from 'react';
import {
  NavigationContainer,
  ParamListBase,
  NavigationProp,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  Text,
  View,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
// screens
import SplashScreen from './src/Screens/SplashScreen';
import HomeScreen from './src/Screens/HomeScreen';
import LoginScreen from './src/Screens/LoginScreen';
import AdminScreen from './src/Screens/roles/AdminScreen';
import BuffingOperatorScreen from './src/Screens/roles/BuffingOperatorScreen';
import CureFinisherScreen from './src/Screens/roles/CureFinisherScreen';
import DataCollectorScreen from './src/Screens/roles/DataCollectorScreen';
import ReceivingOperatorScreen from './src/Screens/roles/ReceivingOperatorScreen';
import RubberApplicationScreen from './src/Screens/roles/RubberApplicationScreen';
import BuffingPrepScreen from './src/Screens/roles/BuffingPrepScreen';
import DeliveryHandlerScreen from './src/Screens/roles/DelieveryHandlerScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 👇 Custom Logout Modal
const LogoutModal = ({
  visible,
  onConfirm,
  onCancel,
}: {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) => (
  <Modal
    animationType="fade"
    transparent
    visible={visible}
    onRequestClose={onCancel}
  >
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Confirm Logout</Text>
        <Text style={styles.modalText}>Are you sure you want to log out?</Text>

        <View style={styles.modalButtons}>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutButton} onPress={onConfirm}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

// 👇 Tabs for roles with Logout modal
const RoleWithTabs = ({
  RoleScreen,
  navigation,
}: {
  RoleScreen: React.ComponentType<any>;
  navigation: NavigationProp<ParamListBase>;
}) => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    navigation.replace('Home');
  };

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: 'blue',
        }}
      >
        <Tab.Screen
          name="RoleHome"
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Icon name="home-outline" color={color} size={size} />
            ),
          }}
        >
          {() => <RoleScreen />}
        </Tab.Screen>

        <Tab.Screen
          name="Logout"
          component={() => null}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              handleLogout();
            },
          }}
          options={{
            tabBarLabel: 'Logout',
            tabBarIcon: ({ color, size }) => (
              <Icon name="log-out-outline" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>

      <LogoutModal
        visible={showLogoutModal}
        onConfirm={confirmLogout}
        onCancel={() => setShowLogoutModal(false)}
      />
    </>
  );
};

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* Role routes */}
        <Stack.Screen name="Admin">
          {({ navigation }) => <RoleWithTabs RoleScreen={AdminScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="DataCollector">
          {({ navigation }) => <RoleWithTabs RoleScreen={DataCollectorScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="DeliveryHandler">
          {({ navigation }) => <RoleWithTabs RoleScreen={DeliveryHandlerScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="ReceivingOperator">
          {({ navigation }) => <RoleWithTabs RoleScreen={ReceivingOperatorScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="BuffingPrep">
          {({ navigation }) => <RoleWithTabs RoleScreen={BuffingPrepScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="BuffingOperator">
          {({ navigation }) => <RoleWithTabs RoleScreen={BuffingOperatorScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="RubberApplicator">
          {({ navigation }) => <RoleWithTabs RoleScreen={RubberApplicationScreen} navigation={navigation} />}
        </Stack.Screen>
        <Stack.Screen name="CureFinishSupervisor">
          {({ navigation }) => <RoleWithTabs RoleScreen={CureFinisherScreen} navigation={navigation} />}
        </Stack.Screen>
      </Stack.Navigator>
      <Toast />
    </NavigationContainer>
  );
}




const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
    gap: 15,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginRight: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    transition: 'background-color 0.3s ease',
  },
  logoutButton: {
    flex: 1,
    backgroundColor: '#ff4d4f',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignItems: 'center',
    // Optional gradient fallback (if using react-native-linear-gradient)
    // backgroundColor: 'linear-gradient(to right, #ff4d4f, #cc0000)',
    shadowColor: '#ff4d4f',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  cancelText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
export default App;
