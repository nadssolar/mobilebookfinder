// screens/LibraryScreen.js
// Personal book library with filter tabs and swipe-to-delete

import { useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSelector } from 'react-redux';
import BookCard from '../components/BookCard';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';
import useBooks from '../hooks/useBooks';
import { selectAllBooks } from '../store/slices/librarySlice';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'to_read', label: 'To Read' },
  { key: 'reading', label: 'Reading' },
  { key: 'finished', label: 'Finished' },
];

const LibraryScreen = ({ navigation }) => {
  const allBooks = useSelector(selectAllBooks);
  const { loadBooks } = useBooks();
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    loadBooks();
  }, []);

  const filtered =
    activeFilter === 'all'
      ? allBooks
      : allBooks.filter((b) => b.status === activeFilter);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Library</Text>
        <Text style={styles.count}>{allBooks.length} books</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.filterBtn, activeFilter === f.key && styles.filterBtnActive]}
            onPress={() => setActiveFilter(f.key)}
          >
            <Text
              style={[
                styles.filterBtnText,
                activeFilter === f.key && styles.filterBtnTextActive,
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Book List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            showStatus
            onPress={() => navigation.navigate('BookDetail', { book: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>📭</Text>
            <Text style={styles.emptyText}>No books here yet.</Text>
          </View>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  title: { fontFamily: FONTS.heading, fontSize: 30, fontWeight: '700', color: COLORS.primary },
  count: { fontSize: 14, color: COLORS.textSecondary },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    gap: SPACING.xs,
  },
  filterBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  filterBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterBtnText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '600' },
  filterBtnTextActive: { color: '#fff' },
  list: { paddingBottom: 100 },
  empty: { alignItems: 'center', marginTop: SPACING.xxl },
  emptyText: { fontSize: 16, color: COLORS.textSecondary, marginTop: SPACING.md },
});

export default LibraryScreen;