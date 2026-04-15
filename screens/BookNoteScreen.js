// screens/BookNoteScreen.js
// Write/edit a personal note for a saved book — satisfies form + validation requirement

import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { COLORS, FONTS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import useBooks from '../hooks/useBooks';
import { selectBookById } from '../store/slices/librarySlice';

const MAX_NOTE_LENGTH = 1000;

const BookNoteScreen = ({ route, navigation }) => {
  const { book } = route.params;
  const savedBook = useSelector(selectBookById(book.id));
  const { updateBook } = useBooks();

  const [note, setNote] = useState(savedBook?.note || '');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  // Validation
  const validate = () => {
    if (note.trim().length < 3) {
      setError('Note must be at least 3 characters.');
      return false;
    }
    if (note.length > MAX_NOTE_LENGTH) {
      setError(`Note cannot exceed ${MAX_NOTE_LENGTH} characters.`);
      return false;
    }
    setError('');
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;
    await updateBook(book.id, { note: note.trim() });
    setSaved(true);
    Alert.alert('Note saved! ✅', '', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  const handleClear = () => {
    Alert.alert('Clear note?', 'This will delete your note for this book.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          setNote('');
          await updateBook(book.id, { note: '' });
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.bookTitle}>{book.title}</Text>
        <Text style={styles.label}>Your personal note</Text>

        <View style={[styles.inputWrapper, error ? styles.inputError : null]}>
          <TextInput
            style={styles.input}
            value={note}
            onChangeText={(t) => {
              setNote(t);
              if (error) setError('');
            }}
            placeholder="Write your thoughts about this book…"
            placeholderTextColor={COLORS.textLight}
            multiline
            textAlignVertical="top"
            maxLength={MAX_NOTE_LENGTH + 10}
          />
        </View>

        {/* Character count & error */}
        <View style={styles.footer}>
          {error ? <Text style={styles.errorText}>{error}</Text> : <View />}
          <Text style={styles.charCount}>
            {note.length}/{MAX_NOTE_LENGTH}
          </Text>
        </View>

        {/* Actions */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Note</Text>
        </TouchableOpacity>

        {note.trim().length > 0 && (
          <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
            <Text style={styles.clearBtnText}>Clear Note</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  bookTitle: {
    fontFamily: FONTS.heading,
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: '700',
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  inputWrapper: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    ...SHADOW.small,
  },
  inputError: { borderColor: COLORS.danger },
  input: {
    padding: SPACING.md,
    fontSize: 15,
    color: COLORS.text,
    minHeight: 200,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  errorText: { color: COLORS.danger, fontSize: 13 },
  charCount: { fontSize: 12, color: COLORS.textLight },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  clearBtn: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  clearBtnText: { color: COLORS.danger, fontWeight: '600', fontSize: 14 },
});

export default BookNoteScreen;