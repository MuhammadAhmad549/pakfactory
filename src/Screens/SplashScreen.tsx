import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator,
  Image,
} from 'react-native';

const SplashScreen = ({ navigation }) => {
  const logoAnim = useRef(new Animated.Value(0)).current;
  const textFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations
    Animated.sequence([
      Animated.timing(logoAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.bounce),
        useNativeDriver: true,
      }),
      Animated.timing(textFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true, // fine for opacity
      }),
    ]).start();

    // Move to Home screen after delay
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3500);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/logo.jpg')} // Make sure this file exists!
        style={[
          styles.logo,
          {
            opacity: logoAnim,
            transform: [
              {
                scale: logoAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1],
                }),
              },
            ],
          },
        ]}
      />

      <Animated.Text style={[styles.text, { opacity: textFade }]}>
       Welcome to {"\n"} Pak Tyres&Factory
      </Animated.Text>

      <Animated.Text style={[styles.tagline, { opacity: textFade }]}>
        Powering Production, Step by Step
      </Animated.Text>

      <ActivityIndicator size="large" color="#007BFF" style={styles.activityIndicator} />

      <Animated.Text style={[styles.loadingText, { opacity: textFade }]}>
        Loading your App...
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#007BFF',
  },
  tagline: {
    fontSize: 16,
    color: '#444',
    marginTop: 5,
    marginBottom: 20,
  },
  activityIndicator: {
    marginTop: 30,
  },
  loadingText: {
    marginTop: 15,
    color: '#888',
    fontSize: 15,
    fontStyle: 'italic',
  },
});

export default SplashScreen;
