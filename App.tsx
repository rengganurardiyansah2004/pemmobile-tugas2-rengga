import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  Alert,
  Text,
  StatusBar,
} from 'react-native';

import Card from './src/components/Card';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Alert.alert(
      'Login Berhasil',
      `Selamat datang ${nama}`
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>
        Zenith Access
      </Text>

      <Text style={styles.subtitle}>
        Silakan login untuk melanjutkan
      </Text>

      <Card>
        <CustomInput
          label="Nama"
          placeholder="Masukkan nama"
          value={nama}
          onChangeText={setNama}
        />

        <CustomInput
          label="Password"
          placeholder="Masukkan password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <CustomButton
          title="Login"
          onPress={handleLogin}
        />

        <CustomButton
          title="Register"
          variant="secondary"
          onPress={() =>
            Alert.alert('Menu Register')
          }
        />

        <CustomButton
          title="Delete"
          variant="danger"
          onPress={() =>
            Alert.alert('Data Dihapus')
          }
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e32b90',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },

  subtitle: {
    textAlign: 'center',
    color: '#cbd5e1',
    marginBottom: 25,
    marginTop: 8,
    fontSize: 15,
  },
});