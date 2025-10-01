import React, { useRef } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
} from 'react-native';
// import { BackHandler } from 'react-native';
// import { useFocusEffect } from '@react-navigation/native';
// useFocusEffect(
//   React.useCallback(() => {
//     const onBackPress = () => {
//       // Return true to prevent going back
//       return true;
//     };

//     BackHandler.addEventListener('hardwareBackPress', onBackPress);

//     return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
//   }, [])
// );
const HomeScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const roles = [
    'Admin',
    'Data Collector',
    'Delivery Handler',
    'Receiving Operator',
    'Buffing Prep Technician',
    'Buffing Operator',
    'Rubber Applicator',
    'Cure & Finish Supervisor',
  ];

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.heading}>Select Your Role</Text>
        <View style={styles.rolesWrapper}>
          {roles.map((role) => (
            <Animated.View key={role} style={styles.roleButtonContainer}>
              <TouchableOpacity
                style={styles.roleButton}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                onPress={() => {
                  console.log(`Selected role: ${role}`);
                  navigation.navigate('Login', { selectedRole: role });
                }}
              >
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                  <Text style={styles.roleText}>{role}</Text>
                </Animated.View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const PRIMARY_COLOR = '#4B7BEC';
const SECONDARY_COLOR = '#f8f9fa';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SECONDARY_COLOR,
  },
  scrollContainer: {
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: PRIMARY_COLOR,
    textAlign: 'center',
  },
  rolesWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  roleButtonContainer: {
    width: '45%',
    marginBottom: 16,
  },
  roleButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 16,
    paddingHorizontal: 9,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 7,
    elevation: 8,
    height: 80, // Fixed height for consistency
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
});

export default HomeScreen;
