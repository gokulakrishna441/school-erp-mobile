import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { requestOtpSchema, tokens } from '@gokulakrishna441/school-shared';

const c = tokens.color;

/**
 * Parent / student sign-in with mobile number + OTP.
 * Validation uses the shared Zod schema; the API call is added in Sprint 2.
 */
export function OtpLogin() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  function onContinue() {
    const result = requestOtpSchema.safeParse({ phone });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Enter a valid mobile number');
      return;
    }
    setError(null);
    setSentTo(result.data.phone);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.body}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Text style={styles.brand}>School ERP</Text>
        <Text style={styles.title}>Sign in with your mobile number</Text>
        <Text style={styles.hint}>
          Use the number the school has for you. We will send a 6-digit code.
        </Text>

        <View style={styles.field}>
          <Text style={styles.prefix}>+91</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="98765 43210"
            keyboardType="phone-pad"
            autoComplete="tel"
            textContentType="telephoneNumber"
            maxLength={14}
            accessibilityLabel="Mobile number"
            style={styles.input}
          />
        </View>
        {error && (
          <Text accessibilityRole="alert" style={styles.error}>
            {error}
          </Text>
        )}

        <Pressable
          onPress={onContinue}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Send code</Text>
        </Pressable>

        {sentTo && (
          <Text style={styles.hint}>
            Number accepted: {sentTo}. OTP sending connects to the API next sprint.
          </Text>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.neutral[0] },
  body: { flex: 1, padding: tokens.space[6], justifyContent: 'center', gap: tokens.space[3] },
  brand: { color: c.brand[500], fontWeight: '700', fontSize: tokens.font.size.sm },
  title: { color: c.neutral[900], fontWeight: '700', fontSize: tokens.font.size['2xl'] },
  hint: { color: c.neutral[500], fontSize: tokens.font.size.sm, lineHeight: 20 },
  field: {
    marginTop: tokens.space[4],
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: c.neutral[300],
    borderRadius: tokens.radius.md,
    paddingHorizontal: tokens.space[3],
  },
  prefix: { color: c.neutral[700], fontSize: tokens.font.size.md, marginRight: tokens.space[2] },
  input: {
    flex: 1,
    paddingVertical: tokens.space[3],
    fontSize: tokens.font.size.md,
    color: c.neutral[900],
  },
  error: { color: c.danger, fontSize: tokens.font.size.sm },
  button: {
    marginTop: tokens.space[2],
    backgroundColor: c.brand[500],
    borderRadius: tokens.radius.md,
    paddingVertical: tokens.space[3] + 2,
    alignItems: 'center',
  },
  buttonPressed: { backgroundColor: c.brand[600] },
  buttonText: { color: c.neutral[0], fontWeight: '700', fontSize: tokens.font.size.md },
});
