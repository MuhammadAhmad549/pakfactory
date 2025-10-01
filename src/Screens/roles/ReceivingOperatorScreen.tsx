import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { getTyresByStatus, updateTyreStatus } from '../api/tyreApi';

// Custom Toast Component
const CustomToast = ({ text1, text2, type }) => {
  const styles = StyleSheet.create({
    container: {
      padding: 16,
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 32,
      backgroundColor: type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#2196F3',
      flexDirection: 'row',
      alignItems: 'center',
    },
    text1: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16,
    },
    text2: {
      color: 'white',
      fontSize: 14,
      marginTop: 4,
    },
  });

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.text1}>{text1}</Text>
        {text2 ? <Text style={styles.text2}>{text2}</Text> : null}
      </View>
    </View>
  );
};

const DeliveryCard = React.memo(({ item, onReceive, onReport }) => {
  const statusColor = {
    Pending: '#ffc107',
    Received: '',
    Delayed: '#F44336',
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>{item.customer}</Text>
        <Text style={[styles.status, { color: statusColor[item.status] }]}>
          {item.status}
        </Text>
      </View>
      <Text style={styles.detail}>ID: {item.id}</Text>
      <Text style={styles.detail}>Tyres: {item.tyres}</Text>
      <Text style={styles.step}>📦 Progress Step: {item.step} / 3</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.btnGreen}
          onPress={() => onReceive(item.id)}
          accessibilityLabel={`Mark delivery ${item.id} as received`}
          accessibilityHint={`Double-tap to confirm that the delivery from ${item.customer} has been successfully received.`}
          accessibilityRole="button"
          activeOpacity={0.7}>
          <Text style={styles.btnText}>Receive</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btnRed}
          onPress={() => onReport(item)}
          accessibilityLabel={`Report an issue with delivery ${item.id}`}
          accessibilityHint={`Double-tap to open a form to report an issue with the delivery from ${item.customer}.`}
          accessibilityRole="button"
          activeOpacity={0.7}>
          <Text style={styles.btnText}>⚠️ Report</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

const ReceivingOperatorScreen = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [issueText, setIssueText] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const fetchData = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      try {
        const data = [
          { id: 'DLV-001', customer: 'Ali Tyres', tyres: 20, status: 'Pending', step: 1 },
          { id: 'DLV-002', customer: 'Speed Rubber', tyres: 15, status: 'Pending', step: 2 },
          { id: 'DLV-003', customer: 'Zahid Traders', tyres: 10, status: 'Delayed', step: 1 },
        ];
        setDeliveries(data);
        setFilteredDeliveries(data);
      } catch (error) {
        showToast('error', 'Error', 'Failed to fetch deliveries');
      } finally {
        setLoading(false);
      }
    }, 1000);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const showToast = useCallback((type, text1, text2) => {
    Toast.show({
      type: 'customToast',
      text1,
      text2,
      position: 'top',
      visibilityTime: 4000,
      autoHide: true,
      props: { type },
    });
  }, []);

  const handleSearch = useCallback((text) => {
    setSearch(text);
    if (text.trim() === '') {
      setFilteredDeliveries(deliveries);
    } else {
      const filtered = deliveries.filter(d =>
        d.customer.toLowerCase().includes(text.toLowerCase()) ||
        d.id.toLowerCase().includes(text.toLowerCase()) ||
        d.status.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredDeliveries(filtered);
    }
  }, [deliveries]);

  const handleSort = useCallback((key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sortedDeliveries = [...filteredDeliveries].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredDeliveries(sortedDeliveries);
  }, [filteredDeliveries, sortConfig]);

  const handleReceive = async (tyreId, issue) => {
  try {
    const response = await fetch(`http://192.168.18.30:5000/api/tyres/${tyreId}/receive`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        received: true,
        receivedAt: new Date(),
        issueReported: issue
      }),
    });

    const result = await response.json();
    if (response.ok) {
      Toast.show({ text1: 'Tyre received!' });
      fetchPendingReceived(); // refetch
    }
  } catch (error) {
    console.error(error);
    alert('Error in receiving tyre');
  }
};


  const handleSubmitIssue = useCallback(() => {
    if (!issueText) {
      showToast('error', 'Empty', 'Please describe the issue');
      return;
    }

    showToast('success', `Issue reported for ${selectedDelivery.id}`, 'Your issue has been submitted successfully.');
    setShowModal(false);
    setIssueText('');
  }, [issueText, selectedDelivery, showToast]);

  const toastConfig = {
    customToast: ({ text1, text2, props }) => (
      <CustomToast text1={text1} text2={text2} type={props.type} />
    ),
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛠 Pending Deliveries</Text>
      <TextInput
        value={search}
        onChangeText={handleSearch}
        placeholder="🔍 Search by name, ID, or status..."
        style={styles.searchInput}
      />

      <View style={styles.sortContainer}>
        <TouchableOpacity onPress={() => handleSort('customer')}>
          <Text style={styles.sortText}>Sort by Customer</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleSort('tyres')}>
          <Text style={styles.sortText}>Sort by Tyres</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleSort('status')}>
          <Text style={styles.sortText}>Sort by Status</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={filteredDeliveries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <DeliveryCard
              item={item}
              onReceive={handleReceive}
              onReport={(item) => {
                setSelectedDelivery(item);
                setShowModal(true);
              }}
            />
          )}
          ListEmptyComponent={<Text style={styles.empty}>No deliveries found.</Text>}
          onRefresh={fetchData}
          refreshing={loading}
        />
      )}

      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Report Issue for {selectedDelivery?.id}</Text>
            <TextInput
              placeholder="Please describe the issue in detail..."
              style={styles.textArea}
              value={issueText}
              onChangeText={setIssueText}
              multiline
            />
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmitIssue}
              activeOpacity={0.7}>
              <Text style={styles.submitButtonText}>Submit Issue</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Toast config={toastConfig} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', paddingTop: 50, paddingHorizontal: 14 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', color: '#2196F3' },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  sortContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  sortText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 18, fontWeight: 'bold' },
  status: { fontWeight: 'bold', fontSize: 14 },
  detail: { fontSize: 14, color: '#555', marginTop: 4 },
  step: { marginTop: 6, fontSize: 13, fontStyle: 'italic', color: '#6c757d' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  btnGreen: {
    backgroundColor: '#2196F3', // Changed to blue
    padding: 12,
    borderRadius: 6,
    flex: 1,
    marginRight: 6,
    elevation: 2,
  },
  btnRed: {
    backgroundColor: '#3F51B5', // Changed to a different shade of blue
    padding: 12,
    borderRadius: 6,
    flex: 1,
    marginLeft: 6,
    elevation: 2,
  },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    fontStyle: 'italic',
    color: '#aaa',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  textArea: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    height: 100,
    textAlignVertical: 'top',
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },
  submitButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cancelText: {
    color: '#777',
    marginTop: 10,
    textAlign: 'center',
    fontSize: 16,
  },
});

export default ReceivingOperatorScreen;
