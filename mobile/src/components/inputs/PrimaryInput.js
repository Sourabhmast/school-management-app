import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { NEUTRAL_100, NEUTRAL_500, NEUTRAL_900, ERROR, PRIMARY } from '../../utils/colors';

export default function PrimaryInput({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  error, 
  secureTextEntry, 
  keyboardType,
  ...props 
}) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={NEUTRAL_500}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: NEUTRAL_900,
    marginBottom: 6,
  },
  input: {
    height: 48,
    backgroundColor: NEUTRAL_100,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: NEUTRAL_900,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: ERROR,
  },
  errorText: {
    color: ERROR,
    fontSize: 12,
    marginTop: 4,
  },
});
