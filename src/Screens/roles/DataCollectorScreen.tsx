import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  PermissionsAndroid,
  Platform,
  KeyboardAvoidingView,
  FlatList,
  Animated,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { createTyre } from '../api/tyreApi';
const allCities = [
  'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad',
  'Multan', 'Peshawar', 'Quetta', 'Gujranwala', 'Sialkot',
  'Hyderabad', 'Bahawalpur', 'Sargodha', 'Sukkur', 'Larkana',
  'Sheikhupura', 'Rahim Yar Khan', 'Jhang', 'Others'
];

const CustomAlert = ({ isVisible, message, onClose }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-100)).current;

  React.useEffect(() => {
    if (isVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
        }),
      ]).start();

      const timer = setTimeout(() => {
        onClose();
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: -100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <Animated.View style={[
      styles.alertContainer,
      {
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }
    ]}>
      <Text style={styles.alertText}>{message}</Text>
    </Animated.View>
  );
};

const DataCollectorScreen = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    mobile:'',
    city: '',
    address: '',
    size: '',
    brand: '',
    ply: '',
    pattern: '',
    serial: '',
    otherInfo: '',
    images: [],
  });

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredCities, setFilteredCities] = useState([]);
  const [alertVisible, setAlertVisible] = useState(false);

  const handleChange = useCallback((key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetForm = () => {
    setFormData({
      customerName: '',
      mobile:'',
      city: '',
      address: '',
      size: '',
      brand: '',
      ply: '',
      pattern: '',
      serial: '',
      otherInfo: '',
      images: [],
    });
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          {
            title: 'Permission Needed',
            message: 'App needs access to your gallery',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const pickImages = async () => {
    const currentCount = formData.images.length;
    if (currentCount >= 5) {
      Alert.alert('Limit Reached', 'You can only upload up to 5 images.');
      return;
    }

    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.5,
        selectionLimit: 5 - currentCount,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          Alert.alert('Error', 'Failed to pick image.');
        } else if (response.assets) {
          const newImages = response.assets.map((asset) => asset.uri);
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, ...newImages],
          }));
        }
      }
    );
  };

  const handleCityChange = (text) => {
    handleChange('city', text);
    if (text.length > 0) {
      const filtered = allCities.filter((city) =>
        city.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredCities(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleCitySelect = (city) => {
    handleChange('city', city);
    setShowSuggestions(false);
  };

const handleSubmit = async () => {
  const data = new FormData();
  data.append('customerName', formData.customerName);
  data.append('mobile', formData.mobile);
  data.append('serialNumber', formData.serial);
  data.append('tyreSize', formData.size);
  data.append('tyreBrand', formData.brand);
  data.append('tyrePly', formData.ply);
  data.append('tyrePattern', formData.pattern);
  data.append('city', formData.city);
  data.append('address', formData.address);
  data.append('otherInfo', formData.otherInfo);

  formData.images.forEach((uri, index) => {
    const image = {
      uri: Platform.OS === 'ios' ? uri.replace('file://', '') : uri,
      name: `image-${index}.jpg`,
      type: 'image/jpeg',
    };
    data.append('images', image);
  });

  try {
    const response = await fetch('http://192.168.100.30:5000/api/Tyres', {
      method: 'POST',
      body: data,
    });

    const result = await response.json();
    if (response.ok) {
      setAlertVisible(true);
      resetForm();
    } else {
      alert(result.message || 'Submission failed.');
    }
  } catch (error) {
    console.error('Submit Error:', error);
    alert('Network error during submission.');
  }
};





const renderHeader = () => (
  <View style={styles.container}>
    <Text style={styles.mainTitle}>🛞 Tyre Data Collection</Text>

    {/* ========== Customer Info Section ========== */}
    <Text style={styles.heading}>Customer Info</Text>
    <View style={styles.section}>
      <Text style={styles.label}>Full Name *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Ali Khan"
        value={formData.customerName}
        onChangeText={(text) => handleChange('customerName', text)}
      />

    <Text style={styles.label}>Mobile Number *</Text>
<TextInput
  style={styles.input}
  placeholder="e.g. 03001234567"
  keyboardType="numeric"
  maxLength={11}
  value={formData.mobile}
  onChangeText={(text) =>
    handleChange('mobile', text.replace(/[^0-9]/g, ''))
  }
/>


      <Text style={styles.label}>City *</Text>
      <View style={styles.autocompleteWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Start typing your city"
          value={formData.city}
          onChangeText={handleCityChange}
        />
        {showSuggestions && filteredCities.length > 0 && (
          <View style={styles.suggestionsBox}>
            <FlatList
              data={filteredCities}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleCitySelect(item)}
                  style={styles.suggestionItem}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>

      <Text style={styles.label}>Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Street, Area, etc."
        value={formData.address}
        onChangeText={(text) => handleChange('address', text)}
      />
    </View>

    {/* ========== Tyre Details Section ========== */}
    <Text style={styles.heading}>Tyre Details</Text>
    <View style={styles.section}>
      {[
        { label: 'Tyre Size *', key: 'size', placeholder: 'e.g. 195/65R15' },
        { label: 'Brand *', key: 'brand', placeholder: 'e.g. Michelin' },
        { label: 'Ply', key: 'ply', placeholder: 'e.g. 8 PR' },
        { label: 'Pattern', key: 'pattern', placeholder: 'e.g. AT601' },
        { label: 'Serial Number *', key: 'serial', placeholder: 'e.g. ABC12345' },
        { label: 'Other Info', key: 'otherInfo', placeholder: 'Optional notes...' },
      ].map(({ label, key, placeholder }) => (
        <View key={key} style={{ marginBottom: 12 }}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            value={formData[key]}
            onChangeText={(text) => handleChange(key, text)}
          />
        </View>
      ))}
    </View>

    {/* ========== Tyre Images Section ========== */}
    <Text style={styles.heading}>Upload Tyre Images ({formData.images.length}/5)</Text>
    <View style={styles.section}>
      <TouchableOpacity style={styles.imageButton} onPress={pickImages}>
        <Text style={styles.imageButtonText}>📸 Pick Images</Text>
      </TouchableOpacity>

      <View style={styles.imagePreviewContainer}>
        {formData.images.map((uri, index) => (
          <View key={index} style={styles.imageWrapper}>
            <Image source={{ uri }} style={styles.imagePreview} />
            <TouchableOpacity
              style={styles.deleteIcon}
              onPress={() => {
                const updated = formData.images.filter((_, i) => i !== index);
                setFormData({ ...formData, images: updated });
              }}
            >
              <Text style={styles.deleteIconText}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>

    {/* ========== Submit Button ========== */}
    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
      <Text style={styles.submitText}>🚀 Submit Tyre Data</Text>
    </TouchableOpacity>
  </View>
);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <FlatList
        data={[]}
        renderItem={null}
        ListHeaderComponent={renderHeader()}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      />
      <CustomAlert
        isVisible={alertVisible}
        message="Tyre data submitted successfully!"
        onClose={() => setAlertVisible(false)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f4f8fb',
    flexGrow: 1,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    marginBottom: 30,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  input: {
    backgroundColor: '#fdfdfd',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  autocompleteWrapper: {
    position: 'relative',
    zIndex: 10,
  },
  suggestionsBox: {
    position: 'absolute',
    top: 56,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    zIndex: 20000,
    elevation: 100,
    maxHeight: 200,
  },
  suggestionItem: {
    padding: 12,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  imageButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  imageButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  imagePreviewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  imageWrapper: {
    position: 'relative',
    marginRight: 10,
    marginBottom: 10,
  },
  imagePreview: {
    width: 70,
    height: 70,
    borderRadius: 6,
  },
  deleteIcon: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: 'red',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteIconText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  alertContainer: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 10000,
  },
  alertText: {
    color: '#28a745',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default DataCollectorScreen;
