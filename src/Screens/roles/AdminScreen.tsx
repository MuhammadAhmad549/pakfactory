// AdminScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal, ActivityIndicator } from 'react-native';
// import { useConfirmBack } from '../../Components/backButton';
const AdminScreen = ({ route, navigation }) => {
  // Add this line near the top of your AdminScreen component
// useConfirmBack('Leaving now will discard your  data. Continue?');
  const user = route?.params?.user || {
    email: 'Muhammad Ahmad',
    role: 'Admin',
    lastLogin: 'Never',
    permissions: [],
    
  };

  const [overview, setOverview] = useState({
    dataCollected: 18,
    pendingDeliveries: 7,
    receivedProducts: 15,
    buffingPrep: 12,
    buffingDone: 10,
    rubberApplied: 8,
    curingCompleted: 5,
  });

  const [roles, setRoles] = useState([]);
  const [newRole, setNewRole] = useState('');
  const [showRoles, setShowRoles] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedRoleForPwChange, setSelectedRoleForPwChange] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchRoles = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://192.168.18.14:5000/api/auth/roles');
      const data = await response.json();
      if (data?.roles) {
        setRoles(data.roles);
      }
    } catch (err) {
      console.error('Error fetching roles:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  const handleReplace = () => {
    navigation.replace('HomeScreen');
  };

  const handleAddRole = async () => {
    if (!newRole.trim()) {
      Alert.alert('Error', 'Role name cannot be empty.');
      return;
    }

    const exists = roles.some(role => role.name.toLowerCase() === newRole.toLowerCase());
    if (exists) {
      Alert.alert('Error', 'Role already exists.');
      return;
    }

    try {
      const response = await fetch('http://192.168.100.120/api/auth/roles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newRole }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add role');
      }

      const roleKey = newRole.toLowerCase().replace(/\s+/g, '');
      setRoles([...roles, { name: newRole, key: roleKey }]);
      setNewRole('');
      Alert.alert('Success', 'Role & user created successfully!');
    } catch (error) {
      Alert.alert('Error adding role', error.message);
    }
  };

  const handleDeleteRole = (key) => {
    Alert.alert('Confirm', 'Delete this role?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await fetch(`http://192.168.100.120:5000/api/auth/roles/${key}`, {
              method: 'DELETE',
            });
            setRoles(roles.filter(role => role.key !== key));
          } catch (err) {
            Alert.alert('Error', 'Failed to delete role');
          }
        },
      },
    ]);
  };

  const handleOpenPasswordChange = (role) => {
    setSelectedRoleForPwChange(role);
    setShowModal(true);
  };

  const handleChangePassword = async () => {
    if (!newPassword.trim()) {
      Alert.alert('Error', 'Password cannot be empty.');
      return;
    }

    try {
      const res = await fetch('http://192.168.0.105:5000/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRoleForPwChange.key,
          newPassword,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to update password');
      }

      Alert.alert('Success', `Password updated!`);
      setNewPassword('');
      setShowModal(false);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const renderStage = (label, value) => (
    <View style={styles.card} key={label}>
      <Text style={styles.cardLabel}>{label.replace(/([A-Z])/g, ' $1')}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Welcome,</Text>
        <Text style={styles.headerEmail}>{user.email}</Text>
        <Text style={styles.headerRole}>Role: {user.role}</Text>
        <Text style={styles.headerInfo}>Last Login: {user.lastLogin}</Text>
        <Text style={styles.headerInfo}>
          Permissions: {Array.isArray(user.permissions) ? user.permissions.join(', ') : 'None'}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Factory Workflow Overview</Text>
      <View style={styles.cardsContainer}>
        {Object.entries(overview).map(([label, value]) => renderStage(label, value))}
      </View>

      <TouchableOpacity style={styles.toggleButton} onPress={() => setShowRoles(!showRoles)}>
        <Text style={styles.buttonText}>{showRoles ? 'Hide' : 'Manage'} Roles</Text>
      </TouchableOpacity>

      {showRoles && (
        <View style={styles.manageRolesContainer}>
          <Text style={styles.sectionTitle}>Manage Roles</Text>

          <View style={styles.addRoleContainer}>
            <TextInput
              placeholder="Enter new role name"
              value={newRole}
              onChangeText={setNewRole}
              style={styles.input}
            />
            <TouchableOpacity
              style={[styles.addButton, !newRole.trim() && { opacity: 0.5 }]}
              onPress={handleAddRole}
              disabled={!newRole.trim()}
            >
              <Text style={styles.buttonText}>Add Role</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <ActivityIndicator size="large" color="#007bff" />
          ) : (
            <View style={styles.roleListContainer}>
              {roles.map((role, index) => (
                <View key={index} style={styles.roleCard}>
                  <View style={styles.roleHeader}>
                    <Text style={styles.roleText}>👤 {role.name}</Text>
                  </View>
                  <View style={styles.roleActions}>
                    <TouchableOpacity
                      style={styles.passwordButton}
                      onPress={() => handleOpenPasswordChange(role)}
                    >
                      <Text style={styles.buttonText}>🔐 Change Password</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => handleDeleteRole(role.key)}
                    >
                      <Text style={styles.buttonText}>🗑️ Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      )}

      <TouchableOpacity style={styles.goHomeButton} onPress={handleReplace}>
        <Text style={styles.buttonText}>Go Home</Text>
      </TouchableOpacity>

      <Modal visible={showModal} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Change Password</Text>
            <Text style={styles.modalSubtitle}>{selectedRoleForPwChange?.name}</Text>
            <TextInput
              placeholder="New Password"
              secureTextEntry={true}
              value={newPassword}
              onChangeText={setNewPassword}
              style={styles.modalInput}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setShowModal(false)} style={styles.modalCancelButton}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleChangePassword} style={styles.modalSaveButton}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f8f9fa',
  },
  headerContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 18,
    color: '#444',
    fontWeight: '600',
    marginBottom: 4,
  },
  headerEmail: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 6,
  },
  headerRole: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  headerInfo: {
    fontSize: 14,
    color: '#888',
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 10,
    color: '#007bff',
  },
  cardsContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardLabel: {
    fontSize: 16,
    color: '#444',
  },
  cardValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007bff',
  },
  toggleButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
  },
  goHomeButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    marginLeft: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ced4da',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '90%',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalInput: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ced4da',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  modalCancelButton: {
    backgroundColor: '#6c757d',
    padding: 10,
    borderRadius: 5,
    width: '40%',
    alignItems: 'center',
  },
  modalSaveButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    width: '40%',
    alignItems: 'center',
  },
  manageRolesContainer: {
    marginTop: 10,
  },
  addRoleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  roleListContainer: {
    marginTop: 10,
  },
  roleHeader: {
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#dee2e6',
    paddingBottom: 4,
  },
  roleText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
  },
  roleCard: {
    backgroundColor: '#f1f3f5',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  roleActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  passwordButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 6,
    flex: 0.48,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 6,
    flex: 0.48,
    alignItems: 'center',
  },
});

export default AdminScreen;
