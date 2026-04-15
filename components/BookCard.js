// components/BookCard.js
import { useRef } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOW, SPACING, STATUS_COLORS, STATUS_LABELS } from '../constants/theme';

const StatusBadge = ({ status }) => {
  const color = STATUS_COLORS[status] || COLORS.textLight;
  const label = STATUS_LABELS[status] || status;
  return (
    <View style={[badgeStyles.badge, { backgroundColor: color + '22', borderColor: color }]}>
      <Text style={[badgeStyles.label, { color }]}>{label}</Text>
    </View>
  );
};

const badgeStyles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 99,
    borderWidth: 1,
  },
  label: { fontSize: 11, fontWeight: '600' },
});

const BookCard = ({ book, onPress, showStatus = false }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true, speed: 20 }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 20 }).start();
  };

  return (
    <TouchableOpacity onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} activeOpacity={1}>
      <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.coverContainer}>
          {book.thumbnail ? (
            <Image source={{ uri: book.thumbnail }} style={styles.cover} />
          ) : (
            <View style={styles.coverPlaceholder}>
              <Text style={styles.coverPlaceholderText}>📚</Text>
            </View>
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
          <Text style={styles.authors} numberOfLines={1}>{book.authors}</Text>
          {book.publishedDate ? (
            <Text style={styles.date}>{book.publishedDate.slice(0, 4)}</Text>
          ) : null}
          {showStatus && book.status ? (
            <StatusBadge status={book.status} />
          ) : null}
        </View>
        <View style={styles.accentLine} />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    alignItems: 'center',
    ...SHADOW.small,
    overflow: 'hidden',
  },
  coverContainer: { marginRight: SPACING.md },
  cover: { width: 60, height: 88, borderRadius: RADIUS.sm, backgroundColor: COLORS.surfaceAlt },
  coverPlaceholder: {
    width: 60, height: 88, borderRadius: RADIUS.sm,
    backgroundColor: COLORS.accentLight, alignItems: 'center', justifyContent: 'center',
  },
  coverPlaceholderText: { fontSize: 28 },
  info: { flex: 1, justifyContent: 'center' },
  title: {
    fontFamily: FONTS.heading, fontSize: 15, color: COLORS.text,
    fontWeight: '700', marginBottom: 4, lineHeight: 20,
  },
  authors: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 2 },
  date: { fontSize: 12, color: COLORS.textLight },
  accentLine: {
    position: 'absolute', left: 0, top: 0, bottom: 0, width: 4,
    backgroundColor: COLORS.accent,
    borderTopLeftRadius: RADIUS.md, borderBottomLeftRadius: RADIUS.md,
  },
});

export default BookCard;