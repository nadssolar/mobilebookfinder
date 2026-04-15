// screens/MapScreen.js
import {
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOW, SPACING } from '../constants/theme';

const LIBRARIES = [
  { id: '1', name: 'City Public Library', address: '123 Main St' },
  { id: '2', name: 'Community Book Center', address: '456 Oak Ave' },
  { id: '3', name: 'University Library', address: '789 Campus Rd' },
];

const MapScreen = () => {
  const openMaps = (name) => {
    const url = `https://www.google.com/maps/search/${encodeURIComponent(name)}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nearby Libraries</Text>
        <Text style={styles.subtitle}>Tap a library to open in Google Maps</Text>
      </View>

      <View style={styles.list}>
        {LIBRARIES.map((lib) => (
          <TouchableOpacity
            key={lib.id}
            style={styles.card}
            onPress={() => openMaps(lib.name)}
            activeOpacity={0.7}
          >
            <Text style={styles.cardEmoji}>🏛️</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{lib.name}</Text>
              <Text style={styles.cardAddress}>{lib.address}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.note}>
        <Text style={styles.noteText}>
          📍 Full interactive map available in the production build
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.primary,
  },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  list: { paddingHorizontal: SPACING.md, gap: SPACING.sm },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    ...SHADOW.small,
  },
  cardEmoji: { fontSize: 32, marginRight: SPACING.md },
  cardInfo: { flex: 1 },
  cardName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  cardAddress: { fontSize: 13, color: COLORS.textSecondary },
  arrow: { fontSize: 18, color: COLORS.accent, fontWeight: '700' },
  note: {
    margin: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.accentLight,
    borderRadius: RADIUS.md,
  },
  noteText: { fontSize: 13, color: COLORS.primary, textAlign: 'center' },
});

export default MapScreen;