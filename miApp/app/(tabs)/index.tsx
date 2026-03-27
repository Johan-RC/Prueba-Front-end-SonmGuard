// app/(tabs)/index.tsx
// ─── SomnGuard — Auth Flow ────────────────────────────────────────────────────
// Coloca este archivo en: app/(tabs)/index.tsx
// Asegúrate de tener instalado: npx expo install react-native-svg
// ─────────────────────────────────────────────────────────────────────────────
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import SomnGuardLogo from '@/components/SomnGuardLogo';
import CustomInput   from '@/components/CustomInput';
import { theme }     from '@/constants/theme';
import {
  validateLoginForm,
  validateRegisterForm,
  LoginErrors,
  RegisterErrors,
} from '@/utils/validation';

// ─── Mock credentials (sustituye por tu llamada real a la API) ────────────────
const MOCK_USER = { email: 'admin@somnguard.com', password: 'Admin123!' };

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen = 'login' | 'register';

interface RegisterForm {
  nombres: string;
  apellidos: string;
  email: string;
  password: string;
  confirmPassword: string;
  telefono: string;
}

const INITIAL_REG_FORM: RegisterForm = {
  nombres: '', apellidos: '', email: '',
  password: '', confirmPassword: '', telefono: '+57',
};

// ─────────────────────────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────────────────────────
function LoginView({ onGoRegister }: { onGoRegister: () => void }) {
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [errors,    setErrors]    = useState<LoginErrors>({});
  const [authError, setAuthError] = useState('');
  const [loading,   setLoading]   = useState(false);

  const handleLogin = useCallback(async () => {
    const errs = validateLoginForm({ email, password });
    if (Object.keys(errs).length) { setErrors(errs); setAuthError(''); return; }

    setErrors({});
    setAuthError('');
    setLoading(true);

    try {
      // ── Reemplaza con tu fetch/axios real ─────────────────────────────────
      await new Promise<void>(r => setTimeout(r, 1300));

      if (email === MOCK_USER.email && password === MOCK_USER.password) {
        Alert.alert('¡Bienvenido!', `Inicio de sesión exitoso.\n${email}`);
        // router.replace('/home'); ← usa expo-router aquí cuando lo necesites
      } else {
        setAuthError('Correo o contraseña incorrectos');
      }
      // ─────────────────────────────────────────────────────────────────────
    } catch {
      setAuthError('Error de conexión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, [email, password]);

  const handleForgot = () => {
    Alert.alert(
      'Recuperar contraseña',
      'Te enviaremos instrucciones a tu correo.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Enviar', onPress: () => Alert.alert('✅ Correo enviado') },
      ],
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={styles.logoArea}>
        <SomnGuardLogo size={80} />
      </View>

      {/* Error de autenticación */}
      {!!authError && (
        <View style={styles.authErrBox}>
          <Text style={styles.authErrText}>{authError}</Text>
        </View>
      )}

      {/* Campos */}
      <CustomInput
        label="Correo electrónico"
        value={email}
        onChangeText={v => { setEmail(v); setErrors(e => ({ ...e, email: '' })); }}
        placeholder="correo@ejemplo.com"
        keyboardType="email-address"
        error={errors.email}
      />

      <CustomInput
        label="Contraseña"
        value={password}
        onChangeText={v => { setPassword(v); setErrors(e => ({ ...e, password: '' })); }}
        placeholder="••••••••"
        secureTextEntry
        error={errors.password}
      />

      {/* Botón login */}
      <TouchableOpacity
        style={[styles.btn, loading && styles.btnDisabled]}
        onPress={handleLogin}
        disabled={loading}
        activeOpacity={0.75}
      >
        {loading
          ? <ActivityIndicator color={theme.colors.accent} />
          : <Text style={styles.btnText}>Inicio sesión</Text>
        }
      </TouchableOpacity>

      {/* Links */}
      <View style={styles.linksBox}>
        <Text style={styles.mutedText}>
          ¿No tienes cuenta?{' '}
          <Text style={styles.link} onPress={onGoRegister}>Regístrate</Text>
        </Text>
        <TouchableOpacity onPress={handleForgot} style={{ marginTop: 8 }}>
          <Text style={styles.link}>¿Ha olvidado su contraseña?</Text>
        </TouchableOpacity>
      </View>

      {/* Hint demo */}
      <View style={styles.hintBox}>
        <Text style={styles.hintText}>
          Demo: <Text style={{ color: theme.colors.accent }}>{MOCK_USER.email}</Text>
          {'  /  '}
          <Text style={{ color: theme.colors.accent }}>{MOCK_USER.password}</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REGISTER
// ─────────────────────────────────────────────────────────────────────────────
function RegisterView({ onBack }: { onBack: () => void }) {
  const [form,    setForm]    = useState<RegisterForm>(INITIAL_REG_FORM);
  const [errors,  setErrors]  = useState<RegisterErrors>({});
  const [loading, setLoading] = useState(false);

  const update = (field: keyof RegisterForm) => (value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: '' }));
  };

  const handleTelefono = (value: string) => {
    if (!value.startsWith('+57')) value = '+57';
    update('telefono')(value);
  };

  const handleRegister = useCallback(async () => {
    const errs = validateRegisterForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setErrors({});
    setLoading(true);

    try {
      // ── Reemplaza con tu fetch/axios real ─────────────────────────────────
      await new Promise<void>(r => setTimeout(r, 1400));

      Alert.alert(
        '¡Registro exitoso!',
        `Bienvenido, ${form.nombres} ${form.apellidos}.\nTu cuenta ha sido creada.`,
        [{ text: 'Iniciar sesión', onPress: () => { setForm(INITIAL_REG_FORM); onBack(); } }],
      );
      // ─────────────────────────────────────────────────────────────────────
    } catch {
      Alert.alert('Error', 'No se pudo completar el registro. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, [form, onBack]);

  return (
    <ScrollView
      contentContainerStyle={[styles.screen, { paddingTop: 30 }]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>

      {/* Header */}
      <Text style={styles.regTitle}>Registrarse</Text>
      <Text style={styles.regSub}>Completa la siguiente información</Text>

      {/* Nombres + Apellidos */}
      <View style={styles.row}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <CustomInput
            value={form.nombres}
            onChangeText={update('nombres')}
            placeholder="Nombres"
            autoCapitalize="words"
            error={errors.nombres}
          />
        </View>
        <View style={{ width: 10 }} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <CustomInput
            value={form.apellidos}
            onChangeText={update('apellidos')}
            placeholder="Apellidos"
            autoCapitalize="words"
            error={errors.apellidos}
          />
        </View>
      </View>

      <CustomInput
        value={form.email}
        onChangeText={update('email')}
        placeholder="Correo@gmail.com"
        keyboardType="email-address"
        error={errors.email}
      />

      <CustomInput
        value={form.password}
        onChangeText={update('password')}
        placeholder="Contraseña"
        secureTextEntry
        error={errors.password}
      />

      <CustomInput
        value={form.confirmPassword}
        onChangeText={update('confirmPassword')}
        placeholder="Confirmación de contraseña"
        secureTextEntry
        error={errors.confirmPassword}
      />

      <CustomInput
        labelSmall="TELÉFONO"
        value={form.telefono}
        onChangeText={handleTelefono}
        placeholder="+57 300 000 0000"
        keyboardType="phone-pad"
        error={errors.telefono}
      />

      <TouchableOpacity
        style={[styles.btn, loading && styles.btnDisabled]}
        onPress={handleRegister}
        disabled={loading}
        activeOpacity={0.75}
      >
        {loading
          ? <ActivityIndicator color={theme.colors.accent} />
          : <Text style={styles.btnText}>Enviar</Text>
        }
      </TouchableOpacity>

      <View style={[styles.linksBox, { marginTop: 20 }]}>
        <Text style={styles.mutedText}>
          ¿Ya tienes cuenta?{' '}
          <Text style={styles.link} onPress={onBack}>Inicia sesión</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function AuthScreen() {
  const [screen, setScreen] = useState<Screen>('login');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {screen === 'login'
          ? <LoginView    onGoRegister={() => setScreen('register')} />
          : <RegisterView onBack={() => setScreen('login')} />
        }
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: { flex: 1 },
  screen: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 52,
    paddingBottom: 36,
  },

  // Logo
  logoArea: {
    alignItems: 'center',
    marginBottom: 40,
  },

  // Auth error banner
  authErrBox: {
    backgroundColor: theme.colors.errorBg,
    borderWidth: 1,
    borderColor: theme.colors.errorBorder,
    borderRadius: theme.radius.small,
    padding: 12,
    marginBottom: 14,
  },
  authErrText: {
    color: theme.colors.error,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
  },

  // Button
  btn: {
    backgroundColor: theme.colors.accentLight,
    borderWidth: 1.5,
    borderColor: theme.colors.accent,
    borderRadius: theme.radius.button,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    minHeight: 50,
  },
  btnDisabled: { opacity: 0.55 },
  btnText: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  // Links
  linksBox: {
    marginTop: 24,
    alignItems: 'center',
  },
  mutedText: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
  },
  link: {
    color: theme.colors.textLink,
    fontWeight: '600',
    textDecorationLine: 'underline',
    fontSize: theme.fontSize.sm,
  },

  // Hint
  hintBox: {
    marginTop: 24,
    padding: 10,
    borderRadius: theme.radius.small,
    backgroundColor: 'rgba(0,200,200,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(0,200,200,0.10)',
  },
  hintText: {
    color: theme.colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },

  // Register header
  regTitle: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  regSub: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
    marginBottom: 24,
  },

  // Back
  backBtn: { marginBottom: 14 },
  backText: {
    color: theme.colors.textLink,
    fontSize: theme.fontSize.sm,
  },

  // Row
  row: { flexDirection: 'row' },
});