




import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const roleNavigationMap = {
  'Admin': { roleKey: 'Admin', screen: 'Admin' },
  'Data Collector': { roleKey: 'dataCollection', screen: 'DataCollector' },
  'Delivery Handler': { roleKey: 'pending', screen: 'DeliveryHandler' },
  'Receiving Operator': { roleKey: 'received', screen: 'ReceivingOperator' },
  'Buffing Prep Technician': { roleKey: 'buffPrep', screen: 'BuffingPrep' },
  'Buffing Operator': { roleKey: 'buffingoperator', screen: 'BuffingOperator' },
  'Rubber Applicator': { roleKey: 'rubberApp', screen: 'RubberApplicator' },
  'Cure & Finish Supervisor': { roleKey: 'cureFinal', screen: 'CureFinishSupervisor' },
};


const LoginScreen = ({ navigation, route }) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [fadeAnim] = useState(new Animated.Value(0));
  const [passwordVisibility, setPasswordVisibility] = useState(true);
  const selectedRole = route.params?.selectedRole || '';

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const isFormValid = () => {
    let valid = true;
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (email.length < 3) {
      newErrors.email = 'Enter a valid email or username';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const togglePasswordVisibility = () => {
    setPasswordVisibility(!passwordVisibility);
  };







// const onLogin = () => {
//   if (!isFormValid()) return;

//   const roleInfo = roleNavigationMap[selectedRole];

//   if (!roleInfo) {
//     alert('Selected role is invalid.');
//     return;
//   }

//   const normalizedEmail = email.trim().toLowerCase();
//   const normalizedPassword = password.trim();

//   if (normalizedEmail === 'ahmad' && normalizedPassword === '1234') {
//     console.log('Login success');
//     navigation.navigate(roleInfo.screen, {
//       user: { email: 'ahmad', role: roleInfo.roleKey },
//     });
//   } else {
//     alert('Invalid credentials. Use username: ahmad, password: 1234');
//   }
// };














// const onLogin = async () => {

//   console.log("Login Payload =>", {
//   username: email,
//   password: password,
//   role: roleNavigationMap[selectedRole]?.roleKey,
// });

//   if (!isFormValid()) return;

//   const roleInfo = roleNavigationMap[selectedRole];

//   if (!roleInfo) {
//     alert('Selected role is invalid.');
//     return;
//   }

//   const normalizedUsername = email.trim().toLowerCase(); // username input
//   const normalizedPassword = password.trim();
//   const role = roleInfo.roleKey.toLowerCase();

//   try {
//     const response = await fetch('http://192.168.18.14:5000/api/auth/login', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         username: normalizedUsername,
//         password: normalizedPassword,
//         role: role,
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       alert(data.message || 'Login failed');
//       return;
//     }

//     console.log('Login successful:', data.user);

//     // Navigate to the correct screen based on role
//     navigation.navigate(roleInfo.screen, {
//       user: data.user,
//     });
//   } catch (error) {
//     console.error('Login error:', error);
//     alert('Something went wrong during login');
//   }
// };






console.log("🔥 Login button pressed");


const onLogin = async () => {


  console.log("🎯 selectedRole from params:", selectedRole);
console.log("🎯 resolved roleKey:", roleNavigationMap[selectedRole]?.roleKey);

  // ✅ Log the payload only when the function is called (safe & correct)
  console.log("Login Payload =>", {
    username: email,
    password: password ? '[REDACTED]' : '', // 🔐 Never log real passwords
    role: roleNavigationMap[selectedRole]?.roleKey,
  });

  // Validate form input
  if (!isFormValid()) return;

  const roleInfo = roleNavigationMap[selectedRole];
  if (!roleInfo) {
    alert('Selected role is invalid.');
    return;
  }

  const normalizedUsername = email.trim().toLowerCase();
  const normalizedPassword = password.trim();
  const role = roleInfo.roleKey.toLowerCase();

  // 🛑 Optional: Extra validation on role or network
  if (!normalizedUsername || !normalizedPassword) {
    alert('Username and password are required.');
    return;
  }

  try {
    const response = await fetch('http://192.168.100.30:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: normalizedUsername,
        password: normalizedPassword,
        role: role,
      }),
    });

    // 💡 Always check response.ok for HTTP errors
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      alert(errorData.message || 'Login failed. Invalid credentials or role.');
      return;
    }

    const data = await response.json();

    // ✅ Success: Log only non-sensitive data
    console.log('Login successful:', {
      user: data.user,
      token: data.token ? '[JWT RECEIVED]' : null, // If using JWT
    });

    // Navigate based on role
    navigation.navigate(roleInfo.screen, {
      user: data.user,
    });
  } catch (error) {
    // 🔍 Handle common network issues
    if (error instanceof TypeError) {
      console.error('Network error:', error);
      alert('Network error: Unable to connect to the server. Check your connection and IP address.');
    } else {
      console.error('Unexpected login error:', error);
      alert('Something went wrong during login. Please try again.');
    }
  }
};



  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Animated.View style={[styles.inner, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Icon name="arrow-left" size={20} color="#fff" />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Please login to your account</Text>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, email ? styles.labelFocused : null]}>
              Enter Your Username
            </Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, password ? styles.labelFocused : null]}>
              Password
            </Text>
            <View style={styles.passwordInputContainer}>
              <TextInput
                style={styles.passwordInput}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={passwordVisibility}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={togglePasswordVisibility}
              >
                <Icon
                  name={passwordVisibility ? 'eye-slash' : 'eye'}
                  size={20}
                  color="#999"
                />
              </TouchableOpacity>
            </View>
            {errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          <TouchableOpacity
            style={[
              styles.loginButton,
              !email || !password ? styles.loginButtonDisabled : null,
            ]}
            onPress={onLogin}
            disabled={!email || !password}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </Animated.View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const PRIMARY_COLOR = '#4B7BEC';
const SECONDARY_COLOR = '#f8f9fa';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SECONDARY_COLOR,
  },
  inner: {
    padding: 24,
    flex: 1,
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 24,
    backgroundColor: PRIMARY_COLOR,
    padding: 12,
    borderRadius: 20,
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    color: PRIMARY_COLOR,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    position: 'absolute',
    left: 12,
    top: 16,
    fontSize: 16,
    color: '#999',
    zIndex: 1,
  },
  labelFocused: {
    top: -8,
    fontSize: 12,
    color: PRIMARY_COLOR,
    backgroundColor: SECONDARY_COLOR,
    paddingHorizontal: 4,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
  },
  loginButton: {
    backgroundColor: PRIMARY_COLOR,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  loginButtonDisabled: {
    backgroundColor: '#a1c0f7',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  errorText: {
    color: '#ff4d4f',
    marginTop: 4,
    marginLeft: 12,
    fontSize: 13,
  },
});

export default LoginScreen;
