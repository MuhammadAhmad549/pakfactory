import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import Toast from 'react-native-toast-message';
import axios from 'axios';

// Reusable Input Component
const InputField = ({ label, placeholder, value, onChangeText, keyboardType = 'default' }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      autoCapitalize="none"
    />
  </View>
);

// Reusable Button Component
const ActionButton = ({ label, icon, color, onPress, disabled }) => (
  <TouchableOpacity
    style={[styles.actionBtn, { backgroundColor: color }]}
    onPress={onPress}
    disabled={disabled}
  >
    <Text style={styles.actionText}>{icon} {label}</Text>
  </TouchableOpacity>
);

const DeliveryHandlerScreen = () => {
  const [tyres, setTyres] = useState([]);
  const [selectedTyre, setSelectedTyre] = useState(null);
  const [expenses, setExpenses] = useState({ local: '', other1: '', other2: '' });
  const [inspectionReport, setInspectionReport] = useState({
    netWeight: '',
    detailsMatch: '',
    diff: '',
    tyreCuts: '',
    sidewallOk: '',
    structureOk: '',
    beadsOk: '',
    okForRemold: '',
  });
  const [images, setImages] = useState([]);
  const [isRefused, setIsRefused] = useState(false);
  const [refuseForm, setRefuseForm] = useState({
    name: '',
    city: '',
    number: '',
    informCustomer: '',
    tyreDisposal: '',
    bilty: '',
  });
  const [loading, setLoading] = useState(false);

  // Fetch pending tyres from API
  const fetchPendingTyres = async () => {
    try {
      const response = await axios.get('http://192.168.100.30:5000/api/tyres/pending');
      setTyres(response.data);
    } catch (err) {
      console.error('Error fetching pending tyres:', err);
      Toast.show({
        type: 'error',
        text1: 'Fetch Failed',
        text2: 'Could not load pending tyres. Check your connection.',
      });
    }
  };

useEffect(() => {
  const fetchPendingTyres = async () => {
    try {
      const response = await axios.get('http://192.168.100.30:5000/api/tyres/pending-deliveries');
      setTyres(response.data);
    } catch (err) {
      console.error('Error fetching pending tyres:', err);
      Toast.show({
        // type: 'error',
        // text1: 'Fetch Failed',
        text2: 'Could not load pending tyres.',
      });
    }
  };
  fetchPendingTyres();
}, []);


// const handleDeliverySubmit = async () => {
//   const formData = new FormData();

//   formData.append('status', isRefused ? 'refused' : 'delivered');

//   if (isRefused) {
//     for (const key in refuseForm) {
//       formData.append(`refusalInfo[${key}]`, refuseForm[key]);
//     }
//     formData.append('refusalInfo[refusedReason]', 'Rejected during inspection');
//   } else {
//     for (const key in inspectionReport) {
//       formData.append(`deliveryInspection[${key}]`, inspectionReport[key]);
//     }
//     for (const key in expenses) {
//       formData.append(`deliveryInspection[expenses][${key}]`, expenses[key]);
//     }
//   }

//   // Append images
//   images.forEach((img, index) => {
//     formData.append('images', {
//       uri: img.uri,
//       type: img.type || 'image/jpeg',
//       name: img.fileName || `image-${index}.jpg`,
//     });
//   });
// }; // 🔥 You were missing this closing brace!
const handleDeliverySubmit = async () => {
  if (!serialNo || images.length === 0) {
    Toast.show({
      type: 'error',
      text1: 'Missing required fields',
      text2: 'Please provide Serial No and at least one image',
    });
    return;
  }

  const formData = new FormData();

  formData.append('status', isRefused ? 'refused' : 'delivered');
  formData.append('serialNo', serialNo);

  if (isRefused) {
    for (const key in refuseForm) {
      formData.append(`refusalInfo[${key}]`, refuseForm[key]);
    }
    formData.append('refusalInfo[refusedReason]', 'Rejected during inspection');
  } else {
    for (const key in inspectionReport) {
      formData.append(`deliveryInspection[${key}]`, inspectionReport[key]);
    }
    for (const key in expenses) {
      formData.append(`deliveryInspection[expenses][${key}]`, expenses[key]);
    }
  }

  // Append images
  images.forEach((img, index) => {
    formData.append('images', {
      uri: img.uri,
      type: img.type || 'image/jpeg',
      name: img.fileName || `image-${index}.jpg`,
    });
  });

  try {
    const res = await axios.post('http://192.168.100.30/api/tyres/delivery', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: isRefused ? 'Tyre refused successfully' : 'Tyre delivered successfully',
    });

    // ✅ Reset form state
    setSerialNo('');
    setImages([]);
    setInspectionReport({});
    setExpenses({});
    setRefuseForm({});
    setIsRefused(false);

    // ✅ Optional navigation
    navigation.goBack(); // Or navigate to 'AdminDashboard' or wherever you want

  } catch (err) {
    console.error('Delivery error:', err?.response?.data || err.message);
    Toast.show({
      type: 'error',
      text1: 'Error submitting delivery',
      text2: err?.response?.data?.message || 'Something went wrong!',
    });
  }
};




  // Upload Handler
  const handleImageUpload = async () => {
    if (images.length >= 5) {
      Toast.show({
        type: 'error',
        text1: 'Limit Reached',
        text2: 'You can only upload up to 5 images.',
      });
      return;
    }
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 5 - images.length,
      });
      if (!result.didCancel && result.assets && result.assets.length > 0) {
        const newImages = result.assets.slice(0, 5 - images.length);
        setImages((prev) => [...prev, ...newImages]);
      }
    } catch (err) {
      console.error('Image upload error:', err);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Image upload failed',
      });
    }
  };

  // Delete image handler
  const handleDeleteImage = (index) => {
    const newImgs = [...images];
    newImgs.splice(index, 1);
    setImages(newImgs);
  };

  // Handle form submission
const handleSubmit = async () => {
  const formData = new FormData();

  // Append inspection report
  formData.append('netWeight', inspectionReport.netWeight);
  formData.append('detailsMatch', inspectionReport.detailsMatch);
  formData.append('diff', inspectionReport.diff);
  formData.append('tyreCuts', inspectionReport.tyreCuts);
  formData.append('sidewallOk', inspectionReport.sidewallOk);
  formData.append('structureOk', inspectionReport.structureOk);
  formData.append('beadsOk', inspectionReport.beadsOk);
  formData.append('okForRemold', inspectionReport.okForRemold);

  // Upload inspection images if any
  deliveryImages.forEach((img, idx) => {
    formData.append('deliveryImages', {
      uri: img.uri,
      name: `delivery_image_${idx}.jpg`,
      type: 'image/jpeg',
    });
  });

  // Append delivery expenses if any
  deliveryExpenses.forEach((expense) => {
    formData.append('deliveryExpenses', expense);
  });

  // Append refusal form if remold not okay
  if (inspectionReport.okForRemold === 'No') {
    formData.append('name', refuseForm.name);
    formData.append('city', refuseForm.city);
    formData.append('mobile', refuseForm.number);
    formData.append('informCustomer', refuseForm.informCustomer);
    formData.append('tyreDisposed', refuseForm.tyreDisposal);
    formData.append('bilty', refuseForm.bilty);

    refusalImages.forEach((img, idx) => {
      formData.append('refusalImages', {
        uri: img.uri,
        name: `refusal_image_${idx}.jpg`,
        type: 'image/jpeg',
      });
    });
  }

  try {
    const response = await axios.post(
      `http://192.168.100.30:5000/api/tyres/delivery/submit/${selectedTyreId}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    console.log('Delivery submitted:', response.data);
    Toast.show({
      type: 'success',
      text1: 'Delivery Submitted Successfully',
    });

    // Reset forms
    setInspectionReport({
      netWeight: '',
      detailsMatch: '',
      diff: '',
      tyreCuts: '',
      sidewallOk: '',
      structureOk: '',
      beadsOk: '',
      okForRemold: '',
    });

    setRefuseForm({
      name: '',
      city: '',
      number: '',
      informCustomer: '',
      tyreDisposal: '',
      bilty: '',
    });

    setDeliveryImages([]);
    setRefusalImages([]);
    setDeliveryExpenses([]);
  } catch (error) {
    console.error('Submission error:', error);
    Toast.show({
      type: 'error',
      text1: 'Submission failed',
      text2: error?.response?.data?.message || 'Something went wrong',
    });
  }
};




  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Delivery Handler Portal</Text>
        <Text style={styles.subHeader}>Manage deliveries & inspect tyres</Text>
      </View>

      {/* Pending Tyres List */}
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>📦 Pending Tyres</Text>
        {tyres.length === 0 ? (
          <Text style={styles.noData}>No pending tyres found.</Text>
        ) : (
          <FlatList
            data={tyres}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => {
              const isSelected = selectedTyre?._id === item._id;
              return (
                <TouchableOpacity
                  style={[styles.pendingCard, isSelected && styles.pendingCardSelected]}
                  onPress={() => setSelectedTyre(item)}
                >
                  <Text style={styles.pendingText}>
                    <Text style={{ fontWeight: 'bold' }}>Serial:</Text> {item.serialNumber}
                  </Text>
                  <Text style={styles.pendingText}>
                    <Text style={{ fontWeight: 'bold' }}>Status:</Text> {item.status}
                  </Text>
                  {item.customerName && (
                    <Text style={styles.pendingText}>
                      <Text style={{ fontWeight: 'bold' }}>Customer:</Text> {item.customerName}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            }}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Expenses Section */}
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>🚚 Expenses Paid</Text>
        <InputField
          label="Local Expense"
          placeholder="Enter amount"
          value={expenses.local}
          onChangeText={(t) => setExpenses({ ...expenses, local: t })}
          keyboardType="numeric"
        />
        <InputField
          label="Other Expense 1"
          placeholder="Enter amount"
          value={expenses.other1}
          onChangeText={(t) => setExpenses({ ...expenses, other1: t })}
          keyboardType="numeric"
        />
        <InputField
          label="Other Expense 2"
          placeholder="Enter amount"
          value={expenses.other2}
          onChangeText={(t) => setExpenses({ ...expenses, other2: t })}
          keyboardType="numeric"
        />
      </View>

      {/* Inspection Section */}
      {!isRefused && (
        <View style={styles.sectionCard}>
          <Text style={styles.cardTitle}>📋 Tyre Inspection Report</Text>
          <InputField
            label="Net Weight (kg)"
            placeholder="Net Weight (kg)"
            value={inspectionReport.netWeight}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, netWeight: t })}
            keyboardType="numeric"
          />
          <InputField
            label="Details Match (Yes/No)"
            placeholder="Yes / No"
            value={inspectionReport.detailsMatch}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, detailsMatch: t })}
          />
          <InputField
            label="Difference if any"
            placeholder="Details"
            value={inspectionReport.diff}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, diff: t })}
          />
          <InputField
            label="Any Tyre Cuts (Yes/No)"
            placeholder="Yes / No"
            value={inspectionReport.tyreCuts}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, tyreCuts: t })}
          />
          <InputField
            label="Tyre Sidewall OK (Y/N)"
            placeholder="Y / N"
            value={inspectionReport.sidewallOk}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, sidewallOk: t })}
          />
          <InputField
            label="Tyre Structure OK (Y/N)"
            placeholder="Y / N"
            value={inspectionReport.structureOk}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, structureOk: t })}
          />
          <InputField
            label="Tyre Beads OK (Y/N)"
            placeholder="Y / N"
            value={inspectionReport.beadsOk}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, beadsOk: t })}
          />
          <InputField
            label="OK for Remold (Y/N)"
            placeholder="Y / N"
            value={inspectionReport.okForRemold}
            onChangeText={(t) => setInspectionReport({ ...inspectionReport, okForRemold: t })}
          />
        </View>
      )}

      {/* Image Upload Section */}
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>📸 Upload Images (5 max)</Text>
        {images.length < 5 && (
          <TouchableOpacity style={styles.uploadBtn} onPress={handleImageUpload}>
            <Text style={styles.uploadBtnText}>+ Add Images</Text>
          </TouchableOpacity>
        )}
        <View style={styles.imagesContainer}>
          {images.map((img, index) => (
            <View key={index} style={styles.imageTileWrapper}>
              <Image source={{ uri: img.uri }} style={styles.uploadedImage} />
              <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteImage(index)}>
                <Text style={styles.deleteButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>

      {/* Actions Section */}
      <View style={styles.sectionCard}>
        <Text style={styles.cardTitle}>🛠 Actions</Text>
        <View style={styles.actionGrid}>
          <ActionButton label="Save" icon="💾" color="#17a2b8" onPress={() => Toast.show({ type: 'info', text1: 'Info', text2: 'Saved locally' })} />
          <ActionButton label="Submit" icon="✅" color="#28a745" onPress={handleSubmit} disabled={loading} />
          <ActionButton label={isRefused ? 'Undo Refuse' : 'Refuse'} icon="❌" color={isRefused ? '#ffc107' : '#dc3545'} onPress={() => setIsRefused(!isRefused)} />
        </View>
      </View>

      {/* Refusal Form Section */}
      {isRefused && (
        <View style={styles.sectionCard}>
          <Text style={styles.cardTitle}>❗ Refusal Information</Text>
          <InputField label="Name" placeholder="Name" value={refuseForm.name} onChangeText={(t) => setRefuseForm({ ...refuseForm, name: t })} />
          <InputField label="City" placeholder="City" value={refuseForm.city} onChangeText={(t) => setRefuseForm({ ...refuseForm, city: t })} />
          <InputField label="Phone Number" placeholder="Phone Number" value={refuseForm.number} onChangeText={(t) => setRefuseForm({ ...refuseForm, number: t })} keyboardType="phone-pad" />
          <InputField label="Inform Customer (Y/N)" placeholder="Y / N" value={refuseForm.informCustomer} onChangeText={(t) => setRefuseForm({ ...refuseForm, informCustomer: t })} />
          <InputField label="Tyre Disposal (Y/N)" placeholder="Y / N" value={refuseForm.tyreDisposal} onChangeText={(t) => setRefuseForm({ ...refuseForm, tyreDisposal: t })} />
          <InputField label="Bilty" placeholder="Bilty" value={refuseForm.bilty} onChangeText={(t) => setRefuseForm({ ...refuseForm, bilty: t })} />
        </View>
      )}

      {/* Submit Button */}
      <TouchableOpacity style={[styles.submitButton, loading && styles.submitButtonDisabled]} onPress={handleSubmit} disabled={!selectedTyre || loading}>
        <Text style={styles.submitButtonText}>{loading ? 'Submitting...' : '📤 Submit Inspection'}</Text>
      </TouchableOpacity>

      {/* Toast */}
      <Toast />
    </ScrollView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
    flex: 1,
  },
  header: {
    backgroundColor: '#007bff',
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  subHeader: {
    fontSize: 14,
    color: '#e0e0e0',
    marginTop: 4,
  },
  sectionCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  noData: {
    textAlign: 'center',
    color: '#888',
    fontStyle: 'italic',
  },
  pendingCard: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  pendingCardSelected: {
    borderColor: '#007bff',
    backgroundColor: '#e6f7ff',
    borderWidth: 2,
  },
  pendingText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  inputContainer: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  uploadBtn: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  uploadBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  imageTileWrapper: {
    width: 100,
    height: 100,
    marginRight: 10,
    marginBottom: 10,
    position: 'relative',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  deleteButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#dc3545',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionBtn: {
    flexBasis: '47%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#28a745',
    margin: 20,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#6c757d',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
export default DeliveryHandlerScreen;