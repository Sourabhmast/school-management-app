import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { PRIMARY, NEUTRAL_0 } from '../../utils/colors';

export default function PrimaryButton({ title, onPress, loading, style, textStyle }) {
  return (
    <TouchableOpacity 
      style={[styles.button, style, loading && styles.disabled]} 
      onPress={onPress}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color={NEUTRAL_0} />
      ) : (
        <Text style={[styles.text, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    backgroundColor: PRIMARY,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  disabled: {
    opacity: 0.7,
  },
  text: {
    color: NEUTRAL_0,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
