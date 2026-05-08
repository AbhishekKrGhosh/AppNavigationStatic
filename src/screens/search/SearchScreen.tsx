import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SearchStackParamList } from '../../types/navigation';
import { Card, ScreenWrapper } from '../../components';
import { useAppTheme } from '../../hooks';
import { BorderRadius, Spacing, Typography } from '../../theme';

const ALL_ITEMS = [
  {
    id: '1',
    emoji: '📱',
    title: 'Mobile Development',
    subtitle: 'React Native, Flutter, Swift',
  },
  {
    id: '2',
    emoji: '🌐',
    title: 'Web Development',
    subtitle: 'React, Vue, Angular',
  },
  {
    id: '3',
    emoji: '🤖',
    title: 'Machine Learning',
    subtitle: 'TensorFlow, PyTorch',
  },
  {
    id: '4',
    emoji: '☁️',
    title: 'Cloud Computing',
    subtitle: 'AWS, GCP, Azure',
  },
  {
    id: '5',
    emoji: '🔒',
    title: 'Cybersecurity',
    subtitle: 'Encryption, Pentesting',
  },
  { id: '6', emoji: '📊', title: 'Data Science', subtitle: 'Python, R, SQL' },
  {
    id: '7',
    emoji: '🎮',
    title: 'Game Development',
    subtitle: 'Unity, Unreal Engine',
  },
  {
    id: '8',
    emoji: '🧩',
    title: 'DevOps',
    subtitle: 'Docker, Kubernetes, CI/CD',
  },
];

export function SearchScreen() {
  const { colors } = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<SearchStackParamList>>();
  const [query, setQuery] = useState('');

  const filteredItems = ALL_ITEMS.filter(
    item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ScreenWrapper>
      <View
        style={[
          styles.searchContainer,
          {
            backgroundColor: colors.surfaceVariant,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[
            Typography.body1,
            { flex: 1, color: colors.text, padding: 0 },
          ]}
          placeholder="Search topics..."
          placeholderTextColor={colors.textTertiary}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
        />
        {query.length > 0 && (
          <Text style={styles.clearButton} onPress={() => setQuery('')}>
            ✕
          </Text>
        )}
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card
            emoji={item.emoji}
            title={item.title}
            subtitle={item.subtitle}
            onPress={() =>
              navigation.navigate('Details', { title: item.title, id: item.id })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Text
              style={[Typography.subtitle1, { color: colors.textSecondary }]}
            >
              No results found
            </Text>
            <Text style={[Typography.body2, { color: colors.textTertiary }]}>
              Try a different search term
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginTop: Spacing.base,
    marginBottom: Spacing.base,
    gap: Spacing.sm,
  },
  searchIcon: {
    fontSize: 18,
  },
  clearButton: {
    fontSize: 16,
    padding: Spacing.xs,
  },
  list: {
    flexGrow: 1,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: Spacing.sm,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
});
