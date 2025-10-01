import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { launchImageLibrary, ImageLibraryOptions, Asset } from 'react-native-image-picker';
import Toast from 'react-native-toast-message';

interface BuffingForm {
  customerName: string;
  mobile: string;
  serialNumber: string;
  weightBefore: string;
  weightAfter: string;
  buffMachine: string;
  afterBuffPic: string | null;
  tread1: string | null;
  tread2: string | null;
  side1: string | null;
  side2: string | null;
  refusalReason: string;
  refusalPics: string[];
}

const BuffingOperatorScreen: React.FC = () => {
  const [form, setForm] = useState<BuffingForm>({
    customerName: '',
    mobile: '',
    serialNumber: '',
    weightBefore: '',
    weightAfter: '',
    buffMachine: '',
    afterBuffPic: null,
    tread1: null,
    tread2: null,
    side1: null,
    side2: null,
    refusalReason: '',
    refusalPics: [],
  });

  const [isRefused, setIsRefused] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInput = (key: keyof BuffingForm, value: string | null) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const pickImage = (key: keyof BuffingForm, multiple = false) => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      selectionLimit: multiple ? 3 : 1,
    };

    launchImageLibrary(options, (res) => {
      if (res.didCancel || res.errorCode) return;

      if (multiple && res.assets) {
        const uris = res.assets.map((asset: Asset) => asset.uri as string);
        setForm((prev) => ({ ...prev, [key]: [...prev.refusalPics, ...uris] }));
      } else if (!multiple && res.assets?.[0]?.uri) {
        const uri = res.assets[0].uri as string;
        setForm((prev) => ({ ...prev, [key]: uri }));
      }
    });
  };

  const renderImage = (uri: string | null, onRemove?: () => void) => {
    if (!uri) return null;
    return (
      <View style={styles.imageContainer}>
        <Image source={{ uri }} style={styles.preview} />
        {onRemove && (
          <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
            <Text style={styles.removeText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const handleSaveFinish = () => {
    if (isRefused) {
      if (!form.refusalReason.trim() || form.refusalPics.length < 3) {
        Toast.show({
          type: 'error',
          text1: 'Validation Error',
          text2: 'Please enter a reason and upload at least 3 images.',
        });
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'Saved!',
        text2: 'Data saved successfully.',
      });

      setForm({
        customerName: '',
        mobile: '',
        serialNumber: '',
        weightBefore: '',
        weightAfter: '',
        buffMachine: '',
        afterBuffPic: null,
        tread1: null,
        tread2: null,
        side1: null,
        side2: null,
        refusalReason: '',
        refusalPics: [],
      });
      setIsRefused(false);
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
           <Text style={styles.heading}>BuffingOperator</Text>
          <Text style={styles.section}>🧍 Customer Info</Text>

          <Text style={styles.label}>Customer Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter customer name"
            value={form.customerName}
            onChangeText={(v) => handleInput('customerName', v)}
          />

          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter mobile number"
            keyboardType="numeric"
            value={form.mobile}
            onChangeText={(v) => handleInput('mobile', v)}
          />

          <Text style={styles.label}>Serial Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter serial number"
            value={form.serialNumber}
            onChangeText={(v) => handleInput('serialNumber', v)}
          />

          {!isRefused && (
            <>
              <Text style={styles.section}>⚙️ Buffing Process</Text>

              <Text style={styles.label}>Net Weight Before Buff</Text>
              <TextInput
                style={styles.input}
                placeholder="Weight before buff"
                keyboardType="numeric"
                value={form.weightBefore}
                onChangeText={(v) => handleInput('weightBefore', v)}
              />

              <Text style={styles.label}>Buffing Machine (1–5)</Text>
              <TextInput
                style={styles.input}
                placeholder="Buffing Machine"
                keyboardType="numeric"
                value={form.buffMachine}
                onChangeText={(v) => handleInput('buffMachine', v)}
              />

              <Text style={styles.label}>Net Weight After Buff</Text>
              <TextInput
                style={styles.input}
                placeholder="Weight after buff"
                keyboardType="numeric"
                value={form.weightAfter}
                onChangeText={(v) => handleInput('weightAfter', v)}
              />

              <TouchableOpacity
                style={styles.uploadBtn}
                onPress={() => pickImage('afterBuffPic')}
              >
                <Text style={styles.uploadText}>📸 Upload After Buffing Pic</Text>
              </TouchableOpacity>
              {renderImage(form.afterBuffPic, () => handleInput('afterBuffPic', null))}

              <Text style={styles.section}>🧵 Tread & Side Images</Text>
              {['tread1', 'tread2', 'side1', 'side2'].map((key) => (
                <View key={key}>
                  <TouchableOpacity
                    style={styles.uploadBtn}
                    onPress={() => pickImage(key as keyof BuffingForm)}
                  >
                    <Text style={styles.uploadText}>📷 Upload {key.toUpperCase()}</Text>
                  </TouchableOpacity>
                  {renderImage(form[key as keyof BuffingForm], () =>
                    handleInput(key as keyof BuffingForm, null)
                  )}
                </View>
              ))}
            </>
          )}

          <Text style={styles.section}>🛠 Actions</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btn}
              onPress={handleSaveFinish}
              disabled={loading}
            >
              <Text style={styles.btnText}>{loading ? 'Saving...' : 'Save & Finish'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: '#dc3545' }]}
              onPress={() => setIsRefused(true)}
            >
              <Text style={styles.btnText}>Refuse</Text>
            </TouchableOpacity>
          </View>

          {isRefused && (
  <>
    <Text style={styles.section}>❌ Refusal Details</Text>

    <TextInput
      style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
      placeholder="Reason for refusal"
      multiline
      value={form.refusalReason}
      onChangeText={(v) => handleInput('refusalReason', v)}
    />

    <TouchableOpacity
      style={styles.uploadBtn}
      onPress={() => pickImage('refusalPics', true)}
    >
      <Text style={styles.uploadText}>📎 Upload 3 Refusal Images</Text>
    </TouchableOpacity>

    <View style={styles.imagePreviewContainer}>
      {form.refusalPics.map((uri, index) => (
        <View key={index} style={styles.imageWrapper}>
          {renderImage(uri, () =>
            setForm((prev) => ({
              ...prev,
              refusalPics: prev.refusalPics.filter((_, i) => i !== index),
            }))
          )}
        </View>
      ))}
    </View>

    <View style={styles.refusalBtnRow}>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: '#28a745' }]} // Green for save
        onPress={handleSaveFinish}
        disabled={loading}
      >
        <Text style={styles.btnText}>{loading ? 'Saving...' : '✅ Save Refusal'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: '#6c757d' }]} // Gray for back
        onPress={() => setIsRefused(false)}
      >
        <Text style={styles.btnText}>🔙 Go Back</Text>
      </TouchableOpacity>
    </View>
  </>
)}

        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default BuffingOperatorScreen;

const styles = StyleSheet.create({
  heading: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#007bff', // dark gray
  textAlign: 'center',
  marginBottom: 20,
  // textTransform: 'uppercase',
  letterSpacing: 1.5,
},

  refusalBtnRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 16,
},

  container: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollContent: { padding: 20 },
  section: { fontSize: 18, fontWeight: '700', marginVertical: 12, color: '#007bff' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  label: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 4 },
  uploadBtn: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  uploadText: { color: '#fff', fontWeight: 'bold' },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 10,
  },
  btn: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    margin: 4,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '600' },
  preview: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    marginBottom: 12,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  removeText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  imagePreviewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  imageWrapper: {
    width: '48%',
  },
});
