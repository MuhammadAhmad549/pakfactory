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
import { launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker';
import Toast from 'react-native-toast-message';

interface RubberForm {
  customerName: string;
  mobile: string;
  serialNumber: string;
  actualWeightAfterBuff: string;
  cant: string;
  cushion: string;
  treadPatch: string;
  sidePatch: string;
  punctureRepaired: string;
  finalWeight: number | null;
  cantPic: string | null;
  treadPatchPic: string | null;
  sidePatchPic: string | null;
  puncturePics: string[];
}

const RubberApplicationScreen: React.FC = () => {
 const [form, setForm] = useState<RubberForm>({
  customerName: '',
  mobile: '',
  serialNumber: '',
  actualWeightAfterBuff: '',
  cant: '',
  cushion: '',
  treadPatch: '',
  sidePatch: '',
  punctureRepaired: '',
  finalWeight: null,
  cantPic: null,
  cushionPic: null,         // ✅ Now correct
  treadPatchPic: null,
  sidePatchPic: null,
  puncturePics: [],
});

  const [loading, setLoading] = useState(false);

  const handleInput = (key: keyof RubberForm, value: string) => {
    const updatedForm = { ...form, [key]: value };
    const weights = ['actualWeightAfterBuff', 'cant', 'cushion', 'treadPatch', 'sidePatch'].map((k) =>
      parseFloat(updatedForm[k as keyof RubberForm] as string) || 0
    );
    updatedForm.finalWeight = weights.reduce((acc, cur) => acc + cur, 0);
    setForm(updatedForm);
  };

  const pickImage = (key: keyof RubberForm) => {
    const options: ImageLibraryOptions = { mediaType: 'photo', selectionLimit: 1 };
    launchImageLibrary(options, (res) => {
      if (res.didCancel || res.errorCode) return;
      const uri = res.assets?.[0]?.uri;
      if (uri) setForm((prev) => ({ ...prev, [key]: uri }));
    });
  };

 const pickPunctureImage = () => {
  const remaining = 3 - form.puncturePics.length;

  if (remaining <= 0) {
    Toast.show({
      type: 'error',
      text1: 'Limit Reached',
      text2: 'You can only upload up to 3 puncture images.',
    });
    return;
  }

  const options: ImageLibraryOptions = {
    mediaType: 'photo',
    selectionLimit: remaining,
  };

  launchImageLibrary(options, (res) => {
    if (res.didCancel || res.errorCode || !res.assets) return;

    const selectedUris = res.assets.map((asset) => asset.uri).filter(Boolean) as string[];

    setForm((prev) => ({
      ...prev,
      puncturePics: [...prev.puncturePics, ...selectedUris].slice(0, 3), // hard cap at 3
    }));
  });
};


  const removePuncturePic = (index: number) => {
    setForm((prev) => {
      const updated = [...prev.puncturePics];
      updated.splice(index, 1);
      return { ...prev, puncturePics: updated };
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
    if (!form.customerName || !form.mobile || !form.serialNumber || !form.actualWeightAfterBuff) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please fill in all required fields.',
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Toast.show({ type: 'success', text1: 'Success', text2: 'Data saved successfully.' });
      setForm({
        customerName: '',
        mobile: '',
        serialNumber: '',
        actualWeightAfterBuff: '',
        cant: '',
        cushionPic: null,

        treadPatch: '',
        sidePatch: '',
        punctureRepaired: '',
        finalWeight: null,
        cantPic: null,
        treadPatchPic: null,
        sidePatchPic: null,
        puncturePics: [],
      });
    }, 800);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.heading}>🧵 Rubber Application</Text>

          <Text style={styles.section}>🧍 Customer Info</Text>
          {['customerName', 'mobile', 'serialNumber'].map((field, index) => (
            <View key={index}>
              <Text style={styles.label}>{field.replace(/([A-Z])/g, ' $1')}</Text>
              <TextInput
                style={styles.input}
                keyboardType={field === 'mobile' ? 'numeric' : 'default'}
                placeholder={`Enter ${field}`}
                value={form[field as keyof RubberForm] as string}
                onChangeText={(v) => handleInput(field as keyof RubberForm, v)}
              />
            </View>
          ))}

          <Text style={styles.section}>🔧 Application Details</Text>
          {[{ label: 'Actual Weight After Buff', key: 'actualWeightAfterBuff' },
            { label: 'Cant Applied (kg)', key: 'cant', imageKey: 'cantPic' },
            { label: 'Cushion Applied (kg)', key: 'cushion', imageKey: 'cushionPic' },

            { label: 'Tread Patch Applied (kg)', key: 'treadPatch', imageKey: 'treadPatchPic' },
            { label: 'Side Patch Applied (kg)', key: 'sidePatch', imageKey: 'sidePatchPic' },
          ].map(({ label, key, imageKey }, index) => (
            <View key={index}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter weight"
                keyboardType="numeric"
                value={form[key as keyof RubberForm] as string}
                onChangeText={(v) => handleInput(key as keyof RubberForm, v)}
              />
              {imageKey && (
                <>
                  <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage(imageKey as keyof RubberForm)}>
                    <Text style={styles.uploadText}>📷 Upload {label.split(' ')[0]} Pic</Text>
                  </TouchableOpacity>
                  {renderImage(form[imageKey as keyof RubberForm] as string | null, () =>
                    handleInput(imageKey as keyof RubberForm, '')
                  )}
                </>
              )}
            </View>
          ))}

          <Text style={styles.label}>Puncture Repaired</Text>
          <TextInput
            placeholder="Yes/No or details"
            style={styles.input}
            value={form.punctureRepaired}
            onChangeText={(v) => handleInput('punctureRepaired', v)}
          />

          <TouchableOpacity style={styles.uploadBtn} onPress={pickPunctureImage}>
            <Text style={styles.uploadText}>📷 Upload Puncture Pic</Text>
          </TouchableOpacity>

          <View style={styles.punctureImgWrapper}>
            {form.puncturePics.map((pic, i) => (
              <View key={i} style={styles.smallImageContainer}>
                <Image source={{ uri: pic }} style={styles.previewSmall} />
                <TouchableOpacity style={styles.removeButton} onPress={() => removePuncturePic(i)}>
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {form.finalWeight !== null && (
            <View style={styles.finalWeightBox}>
              <Text style={styles.finalWeightText}>📦 Final Weight: {form.finalWeight} kg</Text>
            </View>
          )}

          <Text style={styles.section}>🛠 Actions</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={handleSaveFinish} disabled={loading}>
              <Text style={styles.btnText}>{loading ? 'Saving...' : '✅ Save & Finish'}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default RubberApplicationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F7', // Softer light gray
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#212529',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 1,
  },
  section: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
    color: '#0d6efd', // Bootstrap primary blue
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 16,
    color: '#212529',
  },
  uploadBtn: {
    backgroundColor: '#0d6efd',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  uploadText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  btn: {
    backgroundColor: '#0d6efd',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    elevation: 3,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    resizeMode: 'cover',
    marginBottom: 8,
    backgroundColor: '#dee2e6',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  previewSmall: {
    width: 100,
    height: 100,
    borderRadius: 8,
    resizeMode: 'cover',
    backgroundColor: '#dee2e6',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    marginBottom: 14,
  },
  smallImageContainer: {
    position: 'relative',
    marginRight: 8,
    marginBottom: 8,
  },
  punctureImgWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 12,
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  removeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  finalWeightBox: {
    backgroundColor: '#d1e7dd',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#badbcc',
    alignItems: 'center',
    marginTop: 16,
  },
  finalWeightText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f5132',
  },
});

