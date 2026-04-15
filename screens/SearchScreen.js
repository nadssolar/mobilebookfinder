// screens/SearchScreen.js
// Search Google Books API with animated results

import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BookCard from '../components/BookCard';
import { SearchBar } from '../components/index';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';
import useSearch from '../hooks/useSearch';

const SearchScreen = ({ navigation }) => {
  const [inputValue, setInputValue] = useState('');
  const { results, loading, error, search, clear } = useSearch();

  const handleSearch = useCallback(() => {
    if (inputValue.trim()) search(inputValue.trim());
  }, [inputValue, search]);

  const handleClear = () => {
    setInputValue('');
    clear();
  };

  const renderEmpty = () => {
    if (loading) return null;
    if (results.length === 0 && inputValue) {
      return (
        <View style={styles.centered}>
          <Text style={styles.emptyEmoji}>🔎</Text>
          <Text style={styles.emptyText}>No books found for "{inputValue}"</Text>
        </View>
      );
    }
    if (results.length === 0) {
      return (
        <View style={styles.centered}>
          <Text style={styles.emptyEmoji}>📚</Text>
          <Text style={styles.emptyTitle}>Discover your next book</Text>
          <Text style={styles.emptySubtext}>
            Search by title, author, or ISBN
          </Text>

          {/* Quick genre chips */}
          <View style={styles.chips}>
            {['Fiction', 'Science', 'History', 'Philosophy', 'Art'].map((genre) => (
              <TouchableOpacity
                key={genre}
                style={styles.chip}
                onPress={() => {
                  setInputValue(genre);
                  search(genre);
                }}
              >
                <Text style={styles.chipText}>{genre}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <SearchBar
          value={inputValue}
          onChangeText={setInputValue}
          onSubmit={handleSearch}
          placeholder="Title, author, ISBN…"
          autoFocus={false}
        />
        {inputValue.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Error */}
      {error ? (
        <Text style={styles.error}>⚠️ {error}</Text>
      ) : null}

      {/* Loading spinner */}
      {loading && (
        <ActivityIndicator
          size="large"
          color={COLORS.accent}
          style={{ marginTop: SPACING.xl }}
        />
      )}

      {/* Results */}
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            onPress={() => navigation.navigate('BookDetail', { book: item })}
          />
        )}
        ListEmptyComponent={renderEmpty}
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
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.background,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  clearBtn: {
    alignSelf: 'flex-end',
    marginRight: SPACING.lg,
    marginTop: SPACING.xs,
  },
  clearBtnText: { color: COLORS.accent, fontWeight: '600', fontSize: 13 },
  list: { paddingTop: SPACING.sm, paddingBottom: 100 },
  error: { color: COLORS.danger, textAlign: 'center', margin: SPACING.md },
  centered: { alignItems: 'center', paddingTop: SPACING.xxl, paddingHorizontal: SPACING.xl },
  emptyEmoji: { fontSize: 60, marginBottom: SPACING.md },
  emptyTitle: {
    fontFamily: FONTS.heading,
    fontSize: 22,
    color: COLORS.text,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  emptyText: { fontSize: 15, color: COLORS.textSecondary },
  emptySubtext: { fontSize: 14, color: COLORS.textLight, textAlign: 'center' },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  chip: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  chipText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});

export default SearchScreen;