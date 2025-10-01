// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   Keyboard,
// } from 'react-native';
// import QRCode from 'react-native-qrcode-svg';

// // Optional: Uncomment if using DatePicker
// // import DateTimePicker from '@react-native-community/datetimepicker';

// const BuffingPrepScreen = () => {
//   const [form, setForm] = useState({
//     name: '',
//     mobile: '',
//     serial: '',
//     okToProcess: '',
//     washedDate: '',
//     cleaningDate: '',
//     inspectionDate: '',
//     referToBuffing: '',
//     tyreSize: '',
//     tyreBrand: '',
//     tyrePly: '',
//     tyrePattern: '',
//   });

//   const [showQR, setShowQR] = useState(false);
//   const [errors, setErrors] = useState({});

//   // Form Fields Config
//   const formFields = [
//     { key: 'name', label: 'Customer Name', required: true },
//     { key: 'mobile', label: 'Mobile Number', required: true },
//     { key: 'serial', label: 'Serial No', required: true },
//     { key: 'okToProcess', label: 'OK to Process (Y/N)', required: true },
//     { key: 'washedDate', label: 'Tyre Washed Date' },
//     { key: 'cleaningDate', label: 'Tyre Cleaning Date' },
//     { key: 'inspectionDate', label: 'Tyre Inspection Date' },
//     { key: 'referToBuffing', label: 'Refer to Buffing (Y/N)' },
//     { key: 'tyreSize', label: 'Tyre Size', required: true },
//     { key: 'tyreBrand', label: 'Tyre Brand', required: true },
//     { key: 'tyrePly', label: 'Tyre Ply', required: true },
//     { key: 'tyrePattern', label: 'Tyre Pattern', required: true },
//   ];

//   const handleChange = (field, value) => {
//     // Mobile validation
//     if (field === 'mobile') {
//       const onlyNums = value.replace(/[^0-9]/g, '');
//       value = onlyNums.slice(0, 10); // limit to 10 digits
//     }

//     setForm((prev) => ({ ...prev, [field]: value }));
//     if (errors[field]) {
//       setErrors((prev) => ({ ...prev, [field]: null }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     let isValid = true;

//     formFields.forEach(({ key, required }) => {
//       if (required && !form[key]?.trim()) {
//         newErrors[key] = `${key} is required`;
//         isValid = false;
//       }
//     });

//     if (form.mobile && form.mobile.length !== 10) {
//       newErrors.mobile = 'Mobile must be 10 digits';
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const generateQRData = () => {
//     const { name, mobile, serial, tyreSize, tyreBrand, tyrePly, tyrePattern } = form;
//     return `Name: ${name}\nMobile: ${mobile}\nSerial: ${serial}\nSize: ${tyreSize}\nBrand: ${tyreBrand}\nPly: ${tyrePly}\nPattern: ${tyrePattern}`;
//   };

//   const handleGenerateQR = () => {
//     if (validateForm()) {
//       Keyboard.dismiss();
//       setShowQR(true);
//     }
//   };

//   const resetForm = () => {
//     setForm({
//       name: '',
//       mobile: '',
//       serial: '',
//       okToProcess: '',
//       washedDate: '',
//       cleaningDate: '',
//       inspectionDate: '',
//       referToBuffing: '',
//       tyreSize: '',
//       tyreBrand: '',
//       tyrePly: '',
//       tyrePattern: '',
//     });
//     setErrors({});
//     setShowQR(false);
//   };

//   return (
//     <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
//       <Text style={styles.header}>🔧 Buffing Process</Text>

//       {formFields.map(({ key, label, required }) => (
//         <View key={key} style={styles.inputGroup}>
//           <Text style={styles.label}>
//             {label} {required && <Text style={styles.required}>*</Text>}
//           </Text>
//           <TextInput
//             value={form[key]}
//             onChangeText={(text) => handleChange(key, text)}
//             style={[styles.input, errors[key] && styles.inputError]}
//             placeholder={label}
//             keyboardType={key === 'mobile' ? 'numeric' : 'default'}
//             placeholderTextColor="#aaa"
//           />
//           {errors[key] && <Text style={styles.errorText}>{errors[key]}</Text>}
//         </View>
//       ))}

//       <TouchableOpacity style={styles.button} onPress={handleGenerateQR}>
//         <Text style={styles.buttonText}>Generate QR</Text>
//       </TouchableOpacity>

//       {showQR && (
//         <View style={styles.qrContainer}>
//           <Text style={styles.qrLabel}>📎 Serial Sticker QR</Text>
//           <QRCode value={generateQRData()} size={200} />
//           <Text style={styles.note}>Laser Mark + Sticker Pic to be applied</Text>
//           <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetForm}>
//             <Text style={styles.buttonText}>Reset Form</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#f4f4f4',
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     textAlign: 'center',
//     color: '#007bff',
//   },
//   inputGroup: {
//     marginBottom: 12,
//   },
//   label: {
//     fontWeight: '600',
//     marginBottom: 4,
//     fontSize: 15,
//   },
//   required: {
//     color: 'red',
//   },
//   input: {
//     backgroundColor: '#fff',
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 10,
//     fontSize: 16,
//   },
//   inputError: {
//     borderColor: 'red',
//   },
//   errorText: {
//     color: 'red',
//     fontSize: 12,
//     marginTop: 4,
//   },
//   button: {
//     backgroundColor: '#2196F3',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginTop: 16,
//     alignItems: 'center',
//   },
//   resetButton: {
//     backgroundColor: '#dc3545',
//     marginTop: 20,
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   qrContainer: {
//     marginTop: 20,
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     padding: 20,
//     borderRadius: 10,
//     elevation: 3,
//   },
//   qrLabel: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   note: {
//     marginTop: 10,
//     fontStyle: 'italic',
//     color: '#555',
//     textAlign: 'center',
//   },
// });

// export default BuffingPrepScreen;


import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import ViewShot from 'react-native-view-shot';
import RNFS from 'react-native-fs';
import { launchImageLibrary } from 'react-native-image-picker';

const BuffingPrepScreen = () => {
  const qrRef = useRef();
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    serial: '',
    beforeBuffWeight: '',
    afterBuffWeight: '',
    okToRemold: '',
    tyreSize: '',
    tyreBrand: '',
    tyrePly: '',
    tyrePattern: '',
  });

  const [refuseForm, setRefuseForm] = useState({
    reason: '',
    report: '',
    pics: [],
  });

  const [showQR, setShowQR] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const requiredFields = [
    'name',
    'mobile',
    'serial',
    'tyreSize',
    'tyreBrand',
    'tyrePly',
    'tyrePattern',
  ];

  const handleChange = (key, value) => {
    if (key === 'mobile') {
      value = value.replace(/[^0-9]/g, '').slice(0, 11);
    }
    if (key === 'okToRemold') {
      value = value.toUpperCase().slice(0, 1);
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
  };

  const validateForm = () => {
    const newErrors = {};
    let valid = true;
    requiredFields.forEach((key) => {
      if (!form[key]?.trim()) {
        newErrors[key] = `${key} is required`;
        valid = false;
      }
    });
    if (form.mobile && form.mobile.length !== 11) {
      newErrors.mobile = 'Mobile must be 11 digits';
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  const generateQRData = () => {
    const { name, mobile, serial, tyreSize, tyreBrand, tyrePly, tyrePattern } = form;
    return JSON.stringify({
      name,
      mobile,
      serial,
      tyreSize,
      tyreBrand,
      tyrePly,
      tyrePattern,
    }, null, 2);
  };

  const handleSaveFinish = () => {
    if (!validateForm()) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (form.okToRemold === 'Y') {
  setShowQR(true); // show QR first
  Alert.alert('Success', 'Tyre marked OK to Remold');

  // Delay form reset until QR is visible
  setTimeout(() => {
    setForm({
      name: '',
      mobile: '',
      serial: '',
      beforeBuffWeight: '',
      afterBuffWeight: '',
      okToRemold: '',
      tyreSize: '',
      tyreBrand: '',
      tyrePly: '',
      tyrePattern: '',
    });
    setRefuseForm({ reason: '', report: '', pics: [] });
    setErrors({});
  }, 2000); // 2 seconds is usually enough
}
}, 500); // Close everything properly
};

  const pickImages = () => {
    const options = {
      mediaType: 'photo',
      selectionLimit: 5,
      includeBase64: false,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('ImagePicker Error', response.errorMessage);
      } else {
        const selectedImages = response.assets.map((asset) => asset.uri);
        setRefuseForm((prev) => ({
          ...prev,
          pics: [...prev.pics, ...selectedImages],
        }));
      }
    });
  };

  const downloadQRImage = async () => {
    try {
      const uri = await qrRef.current.capture();

      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission Required', 'Allow storage permission to save QR');
          return;
        }
      }

      const filePath = `${RNFS.DownloadDirectoryPath}/qr_${Date.now()}.png`;
      await RNFS.copyFile(uri, filePath);
      Alert.alert('Saved', `QR Code saved to Downloads.`);
    } catch (err) {
      console.error('QR Save Error:', err);
      Alert.alert('Error', 'Could not save QR image.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🛠 Buffing Inspection</Text>

      {Object.entries({
        name: 'Customer Name',
        mobile: 'Mobile Number',
        serial: 'Serial No',
        beforeBuffWeight: 'Before Buff Weight (kg)',
        afterBuffWeight: 'After Buff Weight (kg)',
        okToRemold: 'OK to Remold (Yes/No)',
        tyreSize: 'Tyre Size',
        tyreBrand: 'Tyre Brand',
        tyrePly: 'Tyre Ply',
        tyrePattern: 'Tyre Pattern',
      }).map(([key, label]) => (
        <View key={key} style={styles.inputGroup}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            value={form[key]}
            onChangeText={(text) => handleChange(key, text)}
            placeholder={label}
            style={[styles.input, errors[key] && styles.inputError]}
            keyboardType={key.includes('Weight') || key === 'mobile' ? 'numeric' : 'default'}
          />
          {errors[key] && <Text style={styles.errorText}>{errors[key]}</Text>}
        </View>
      ))}

      {form.okToRemold === 'N' && (
        <View style={styles.refuseSection}>
          <Text style={styles.label}>Reason</Text>
          <TextInput
            placeholder="Reason for refusal"
            value={refuseForm.reason}
            onChangeText={(text) => setRefuseForm((prev) => ({ ...prev, reason: text }))}
            style={styles.input}
          />
          <Text style={[styles.label, { marginTop: 8 }]}>Detailed Report</Text>
          <TextInput
            placeholder="Full report"
            value={refuseForm.report}
            onChangeText={(text) => setRefuseForm((prev) => ({ ...prev, report: text }))}
            multiline
            numberOfLines={4}
            style={[styles.input, { height: 80 }]}
          />
          <TouchableOpacity style={styles.buttonWarning} onPress={pickImages}>
            <Text style={styles.buttonText}>📷 Upload Refusal Pics</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={styles.buttonSuccess} onPress={handleSaveFinish} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Processing...' : '✅ Save & Finish'}</Text>
      </TouchableOpacity>

      {showQR && (
        <View style={styles.qrBlock}>
          <Text style={styles.subHeader}>📎 QR Code</Text>
          <ViewShot ref={qrRef} options={{ format: 'png', quality: 1.0 }}>
            <QRCode
              value={generateQRData()}
              size={200}
              logo={{ uri: 'https://via.placeholder.com/40' }}
              logoSize={40}
              logoBackgroundColor="transparent"
            />
          </ViewShot>
          <TouchableOpacity style={styles.buttonPrimary} onPress={downloadQRImage}>
            <Text style={styles.buttonText}>⬇️ Download QR</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F8F9FA' },
  header: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  inputGroup: { marginBottom: 16 },
  label: { fontWeight: '600', marginBottom: 4 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  inputError: { borderColor: 'red' },
  errorText: { color: 'red', marginTop: 4 },
  buttonSuccess: {
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonPrimary: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonWarning: {
    backgroundColor: '#FFC107',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  refuseSection: {
    backgroundColor: '#FFF5F5',
    padding: 14,
    borderRadius: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#DC3545',
  },
  qrBlock: { alignItems: 'center', marginTop: 20 },
  subHeader: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
});

export default BuffingPrepScreen;








