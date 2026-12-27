import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { T } from '../texts';

type Props = {
  value: string;
  onChange: (v: string) => void;
  editable?: boolean;
};

export function formatDateInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const sep = T.dateInput.separator;
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)}${sep}${digits.slice(4)}`;
  return `${digits.slice(0, 4)}${sep}${digits.slice(4, 6)}${sep}${digits.slice(6)}`;
}

export function isValidDate(value: string): boolean {
  const sep = T.dateInput.separator;
  const re = new RegExp(`^\\d{4}${sep}\\d{2}${sep}\\d{2}$`);
  if (!re.test(value)) return false;
  const [y, m, d] = value.split(sep).map(Number);
  if (y < 1900 || y > 2100) return false;
  if (m < 1 || m > 12) return false;
  if (d < 1 || d > 31) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function remainingMask(value: string): string {
  const { yearChar: A, monthChar: M, dayChar: D, separator: sep } = T.dateInput;
  const d = value.replace(/\D/g, '');
  if (d.length === 0) return `${A}${A}${A}${A}${sep}${M}${M}${sep}${D}${D}`;
  if (d.length < 4) return A.repeat(4 - d.length) + `${sep}${M}${M}${sep}${D}${D}`;
  if (d.length === 4) return `${sep}${M}${M}${sep}${D}${D}`;
  if (d.length === 5) return `${M}${sep}${D}${D}`;
  if (d.length === 6) return `${sep}${D}${D}`;
  if (d.length === 7) return D;
  return '';
}

export default function DateInput({ value, onChange, editable }: Props) {
  const remaining = remainingMask(value);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.display} pointerEvents="none" numberOfLines={1}>
        <Text style={styles.typed}>{value}</Text>
        <Text style={styles.mask}>{remaining}</Text>
      </Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={(t) => onChange(formatDateInput(t))}
        editable={editable}
        keyboardType="number-pad"
        selectionColor="#1e40af"
        underlineColorAndroid="transparent"
        maxLength={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  display: {
    position: 'absolute',
    top: 10,
    left: 12,
    right: 12,
    fontSize: 16,
    lineHeight: 20,
  },
  typed: { color: '#111' },
  mask: { color: '#bbb' },
  input: {
    padding: 0,
    margin: 0,
    fontSize: 16,
    lineHeight: 20,
    height: 20,
    color: 'transparent',
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
});
