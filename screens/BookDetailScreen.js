// screens/BookDetailScreen.js
// Full book info with add-to-library, rating, and status controls

import { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { StarRating } from '../components/index';
import { COLORS, FONTS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import useBooks from '../hooks/useBooks';
import { selectBookById } from '../store/slices/librarySlice';

const STATUS_OPTIONS = [
  { key: 'to_read', emoji: '🔖', label: 'To Read' },
  { key: 'reading', emoji: '📖', label: 'Reading' },
  { key: 'finished', emoji: '✅', label: 'Finished' },
];

const BookDetailScreen = ({ route, navigation }) => {
  const { book: routeBook } = route.params;

  const savedBook = useSelector(selectBookById(routeBook.id));
  const book = savedBook || routeBook; // prefer saved (has note/rating/status)

  const { saveBook, updateBook, deleteBook, isInLibrary } = useBooks();
  const inLibrary = isInLibrary(book.id);

  const [status, setStatus] = useState(book.status || 'to_read');
  const [rating, setRating] = useState(book.rating || 0);

  // Animate cover on mount
  const coverScale = useRef(new Animated.Value(0.85)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(coverScale, { toValue: 1, friction: 6, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  // ── Handlers ──

  const handleAddToLibrary = async () => {
    await saveBook({ ...book, status, rating });
    Alert.alert('Added! 🎉', `"${book.title}" has been added to your library.`);
  };

  const handleStatusChange = async (newStatus) => {
    setStatus(newStatus);
    if (inLibrary) await updateBook(book.id, { status: newStatus });
  };

  const handleRatingChange = async (newRating) => {
    setRating(newRating);
    if (inLibrary) await updateBook(book.id, { rating: newRating });
  };

  const handleRemove = () => {
    Alert.alert('Remove Book', `Remove "${book.title}" from your library?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await deleteBook(book.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ── Cover ── */}
      <View style={styles.coverSection}>
        <Animated.View style={[styles.coverShadow, { transform: [{ scale: coverScale }] }]}>
          {book.thumbnail ? (
            <Image source={{ uri: book.thumbnail }} style={styles.cover} />
          ) : (
            <View style={styles.coverPlaceholder}>
              <Text style={{ fontSize: 60 }}>📚</Text>
            </View>
          )}
        </Animated.View>
      </View>

      {/* ── Info ── */}
      <Animated.View style={[styles.infoSection, { opacity: fadeAnim }]}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.authors}>by {book.authors}</Text>

        {/* Meta row */}
        <View style={styles.metaRow}>
          {book.publishedDate ? (
            <View style={styles.metaBadge}>
              <Text style={styles.metaText}>📅 {book.publishedDate.slice(0, 4)}</Text>
            </View>
          ) : null}
          {book.pageCount ? (
            <View style={styles.metaBadge}>
              <Text style={styles.metaText}>📄 {book.pageCount} pages</Text>
            </View>
          ) : null}
          {book.categories ? (
            <View style={styles.metaBadge}>
              <Text style={styles.metaText}>🏷️ {book.categories.split(',')[0]}</Text>
            </View>
          ) : null}
        </View>

        {/* Google average rating */}
        {book.averageRating ? (
          <View style={styles.googleRating}>
            <Text style={styles.googleRatingText}>
              ⭐ {book.averageRating}/5 on Google Books
            </Text>
          </View>
        ) : null}

        {/* ── Status Selector ── */}
        <Text style={styles.sectionLabel}>Reading Status</Text>
        <View style={styles.statusRow}>
          {STATUS_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={[
                styles.statusBtn,
                status === opt.key && styles.statusBtnActive,
              ]}
              onPress={() => handleStatusChange(opt.key)}
            >
              <Text style={styles.statusBtnEmoji}>{opt.emoji}</Text>
              <Text
                style={[
                  styles.statusBtnLabel,
                  status === opt.key && styles.statusBtnLabelActive,
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── My Rating ── */}
        <Text style={styles.sectionLabel}>My Rating</Text>
        <StarRating rating={rating} onRate={handleRatingChange} size={32} />

        {/* ── Library Actions ── */}
        <View style={styles.actionsRow}>
          {!inLibrary ? (
            <TouchableOpacity style={styles.addBtn} onPress={handleAddToLibrary}>
              <Text style={styles.addBtnText}>+ Add to Library</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={styles.noteBtn}
                onPress={() => navigation.navigate('BookNote', { book })}
              >
                <Text style={styles.noteBtnText}>✍️ My Note</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.removeBtn} onPress={handleRemove}>
                <Text style={styles.removeBtnText}>🗑️ Remove</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* ── Description ── */}
        {book.description ? (
          <>
            <Text style={styles.sectionLabel}>About this Book</Text>
            <Text style={styles.description}>{book.description}</Text>
          </>
        ) : null}

        {/* ── Preview Link ── */}
        {book.previewLink ? (
          <TouchableOpacity
            style={styles.previewLink}
            onPress={() => Linking.openURL(book.previewLink)}
          >
            <Text style={styles.previewLinkText}>📖 Preview on Google Books →</Text>
          </TouchableOpacity>
        ) : null}

        <View style={{ height: 80 }} />
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  coverSection: {
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 50,
  },
  coverShadow: {
    ...SHADOW.medium,
  },
  cover: {
    width: 140,
    height: 200,
    borderRadius: RADIUS.sm,
  },
  coverPlaceholder: {
    width: 140,
    height: 200,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoSection: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
    lineHeight: 30,
  },
  authors: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    fontStyle: 'italic',
  },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs, marginBottom: SPACING.md },
  metaBadge: {
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  metaText: { fontSize: 12, color: COLORS.textSecondary },
  googleRating: { marginBottom: SPACING.md },
  googleRatingText: { fontSize: 13, color: COLORS.textSecondary },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  statusRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.sm },
  statusBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  statusBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  statusBtnEmoji: { fontSize: 18 },
  statusBtnLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2, fontWeight: '600' },
  statusBtnLabelActive: { color: '#fff' },
  actionsRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.lg },
  addBtn: {
    flex: 1,
    backgroundColor: COLORS.accent,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    alignItems: 'center',
  },
  addBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 15 },
  noteBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
    alignItems: 'center',
  },
  noteBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  removeBtn: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.danger,
    alignItems: 'center',
  },
  removeBtnText: { color: COLORS.danger, fontWeight: '700', fontSize: 14 },
  description: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  previewLink: {
    marginTop: SPACING.md,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  previewLinkText: { color: COLORS.accent, fontWeight: '600', fontSize: 14 },
});

export default BookDetailScreen;