// screens/HomeScreen.js
// Dashboard — shows stats and recently added books

import { useEffect, useRef } from 'react';
import {
    Animated,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSelector } from 'react-redux';
import BookCard from '../components/BookCard';
import { COLORS, FONTS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import useBooks from '../hooks/useBooks';
import { selectAllBooks } from '../store/slices/librarySlice';

const HomeScreen = ({ navigation }) => {
  const { loadBooks } = useBooks();
  const allBooks = useSelector(selectAllBooks);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Load books from SQLite on mount
    loadBooks();

    // Animate header in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Statistics
  const toRead = allBooks.filter((b) => b.status === 'to_read').length;
  const reading = allBooks.filter((b) => b.status === 'reading').length;
  const finished = allBooks.filter((b) => b.status === 'finished').length;
  const recentBooks = allBooks.slice(0, 5);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <Animated.View
          style={[
            styles.header,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.greeting}>Good reading! 📖</Text>
          <Text style={styles.appTitle}>BookFinder</Text>
          <Text style={styles.subtitle}>
            {allBooks.length} book{allBooks.length !== 1 ? 's' : ''} in your library
          </Text>
        </Animated.View>

        {/* ── Stats Row ── */}
        <View style={styles.statsRow}>
          <StatCard emoji="🔖" label="To Read" count={toRead} color={COLORS.statusToRead} />
          <StatCard emoji="📖" label="Reading" count={reading} color={COLORS.statusReading} />
          <StatCard emoji="✅" label="Finished" count={finished} color={COLORS.statusFinished} />
        </View>

        {/* ── Quick Actions ── */}
        <View style={styles.actionsRow}>
          <QuickAction
            emoji="🔍"
            label="Search Books"
            onPress={() => navigation.navigate('Search')}
          />
          <QuickAction
            emoji="📷"
            label="Scan ISBN"
            onPress={() => navigation.navigate('Scanner')}
          />
          <QuickAction
            emoji="🗺️"
            label="Find Library"
            onPress={() => navigation.navigate('Map')}
          />
        </View>

        {/* ── Recent Books ── */}
        {recentBooks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recently Added</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Library')}>
                <Text style={styles.seeAll}>See all →</Text>
              </TouchableOpacity>
            </View>
            {recentBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                showStatus
                onPress={() => navigation.navigate('BookDetail', { book })}
              />
            ))}
          </View>
        )}

        {/* ── Empty state ── */}
        {allBooks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>Your library is empty</Text>
            <Text style={styles.emptyText}>
              Search for a book and add it to get started!
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => navigation.navigate('Search')}
            >
              <Text style={styles.emptyButtonText}>Search Books</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </View>
  );
};

// ── Sub-components ──

const StatCard = ({ emoji, label, count, color }) => (
  <View style={[statStyles.card, { borderTopColor: color }]}>
    <Text style={statStyles.emoji}>{emoji}</Text>
    <Text style={[statStyles.count, { color }]}>{count}</Text>
    <Text style={statStyles.label}>{label}</Text>
  </View>
);

const QuickAction = ({ emoji, label, onPress }) => (
  <TouchableOpacity style={actionStyles.card} onPress={onPress} activeOpacity={0.7}>
    <Text style={actionStyles.emoji}>{emoji}</Text>
    <Text style={actionStyles.label}>{label}</Text>
  </TouchableOpacity>
);

// ── Styles ──

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 60,
    paddingBottom: SPACING.lg,
  },
  greeting: { fontSize: 14, color: COLORS.textSecondary },
  appTitle: {
    fontFamily: FONTS.heading,
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: -1,
  },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },

  statsRow: {
    flexDirection: 'row',
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },

  actionsRow: {
    flexDirection: 'row',
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },

  section: { marginTop: SPACING.sm },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontFamily: FONTS.heading,
    fontSize: 18,
    color: COLORS.text,
    fontWeight: '700',
  },
  seeAll: { fontSize: 13, color: COLORS.accent, fontWeight: '600' },

  emptyState: {
    alignItems: 'center',
    paddingTop: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  emptyEmoji: { fontSize: 64, marginBottom: SPACING.md },
  emptyTitle: {
    fontFamily: FONTS.heading,
    fontSize: 22,
    color: COLORS.text,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyButton: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
  },
  emptyButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

const statStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderTopWidth: 3,
    ...SHADOW.small,
  },
  emoji: { fontSize: 20, marginBottom: 4 },
  count: { fontSize: 24, fontWeight: '800', fontFamily: FONTS.heading },
  label: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
});

const actionStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    ...SHADOW.small,
  },
  emoji: { fontSize: 22 },
  label: { fontSize: 11, color: '#fff', fontWeight: '600', marginTop: 4 },
});

export default HomeScreen;