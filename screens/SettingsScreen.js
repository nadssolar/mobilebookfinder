import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Alert as RNAlert,
  ScrollView as RNScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// ⚠️ Make sure this path is correct in your project
import { COLORS, FONTS, RADIUS, SHADOW, SPACING } from '../constants/theme';

const SETTINGS_KEY = 'bookfinder_settings';

const SettingsScreen = () => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SETTINGS_KEY);
        if (raw) {
          const settings = JSON.parse(raw);
          setName(settings.name || '');
          setGoal(settings.goal || '');
          setNotificationsEnabled(settings.notificationsEnabled || false);
        }
      } catch (e) {
        console.log('No saved settings.');
      }
    })();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Please enter your name.';
    if (goal && (isNaN(Number(goal)) || Number(goal) < 1)) {
      newErrors.goal = 'Reading goal must be a positive number.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    try {
      await AsyncStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          name: name.trim(),
          goal: goal.trim(),
          notificationsEnabled
        })
      );
      setSaved(true);
      RNAlert.alert('Settings saved! ✅');
    } catch (e) {
      RNAlert.alert('Error', 'Could not save settings.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <RNScrollView
        style={settingsStyles.container}
        contentContainerStyle={settingsStyles.content}
      >
        <Text style={settingsStyles.title}>Settings</Text>

        <Text style={settingsStyles.label}>Your Name *</Text>
        <TextInput
          style={[
            settingsStyles.input,
            errors.name && settingsStyles.inputError
          ]}
          value={name}
          onChangeText={(t) => {
            setName(t);
            setErrors((e) => ({ ...e, name: undefined }));
          }}
          placeholder="e.g. Alex Martin"
          placeholderTextColor={COLORS.textLight}
        />
        {errors.name && (
          <Text style={settingsStyles.errorText}>{errors.name}</Text>
        )}

        <Text style={settingsStyles.label}>Yearly Reading Goal</Text>
        <TextInput
          style={[
            settingsStyles.input,
            errors.goal && settingsStyles.inputError
          ]}
          value={goal}
          onChangeText={(t) => {
            setGoal(t);
            setErrors((e) => ({ ...e, goal: undefined }));
          }}
          placeholder="e.g. 24"
          placeholderTextColor={COLORS.textLight}
          keyboardType="numeric"
        />
        {errors.goal && (
          <Text style={settingsStyles.errorText}>{errors.goal}</Text>
        )}

        <View style={settingsStyles.toggleRow}>
          <View style={{ flex: 1 }}>
            <Text style={settingsStyles.toggleLabel}>
              Reading Reminders
            </Text>
            <Text style={settingsStyles.toggleSub}>
              Daily reminder to keep reading
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{
              false: COLORS.border,
              true: COLORS.accent
            }}
            thumbColor={COLORS.surface}
          />
        </View>

        <TouchableOpacity
          style={settingsStyles.saveBtn}
          onPress={handleSave}
        >
          <Text style={settingsStyles.saveBtnText}>
            Save Settings
          </Text>
        </TouchableOpacity>

        <View style={settingsStyles.infoBox}>
          <Text style={settingsStyles.infoTitle}>
            📚 BookFinder
          </Text>
          <Text style={settingsStyles.infoText}>
            Version 1.0.0
          </Text>
          <Text style={settingsStyles.infoText}>
            Built with React Native + Expo
          </Text>
        </View>

        <View style={{ height: 80 }} />
      </RNScrollView>
    </KeyboardAvoidingView>
  );
};

const settingsStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 40,
    marginBottom: SPACING.xl,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: SPACING.xs,
    marginTop: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    fontSize: 15,
    color: COLORS.text,
    ...SHADOW.small,
  },
  inputError: { borderColor: COLORS.danger },
  errorText: { color: COLORS.danger, fontSize: 12, marginTop: 4 },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.lg,
    ...SHADOW.small,
  },
  toggleLabel: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '600',
  },
  toggleSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  infoBox: {
    marginTop: SPACING.xxl,
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
  },
  infoTitle: {
    fontFamily: FONTS.heading,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});

export default SettingsScreen;