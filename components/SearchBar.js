import { StyleSheet, TextInput, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const SearchBar = ({ value, onChangeText, onSubmit, placeholder }) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
        style={styles.input}
        returnKeyType="search"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  input: {
    fontSize: 16,
    color: COLORS.text,
  },
});

export default SearchBar;