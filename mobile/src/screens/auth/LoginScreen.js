import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../redux/slices/authSlice';
import PrimaryInput from '../../components/inputs/PrimaryInput';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { NEUTRAL_0, ERROR } from '../../utils/colors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const { loading, error: authError } = useSelector(state => state.auth);

  const handleLogin = async () => {
    if (!validate()) return;
    
    try {
      await dispatch(login({ email, password })).unwrap();
    } catch (error) {
      setErrors({ submit: error });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.content}>
        <Text style={styles.title}>School Management</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        <PrimaryInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          error={errors.email}
          placeholder="Enter your email"
        />
        <PrimaryInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
          placeholder="Enter your password"
        />

        {(errors.submit || authError) && (
          <Text style={styles.errorText}>{errors.submit || authError}</Text>
        )}

        <PrimaryButton
          title="Login"
          onPress={handleLogin}
          loading={loading}
          style={styles.loginButton}
        />

        <TouchableOpacity onPress={() => console.log('Forgot Password')}>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => console.log('Register')}>
          <Text style={styles.registerLink}>
            Don't have an account? <Text style={styles.registerBold}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NEUTRAL_0,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 32,
    textAlign: 'center',
  },
  loginButton: {
    marginTop: 24,
  },
  forgotPassword: {
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 16,
    fontSize: 14,
  },
  registerLink: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 24,
    fontSize: 14,
  },
  registerBold: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  errorText: {
    color: ERROR,
    marginTop: 12,
    textAlign: 'center',
  },
});
