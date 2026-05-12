import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Switch,
  StyleSheet,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useNotes } from '@/contexts/NotesContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function NotesListingScreen() {
  const router = useRouter();
  const { notes } = useNotes();
  const { isDarkMode, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const { width } = useWindowDimensions();

  const isTablet = useMemo(() => width >= 768, [width]);
  const isLargeScreen = useMemo(() => width >= 1024, [width]);

  const filteredNotes = useMemo(() => {
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, notes]);

  const themedStyles = useMemo(
    () => createThemedStyles(isDarkMode, isTablet, isLargeScreen),
    [isDarkMode, isTablet, isLargeScreen]
  );

  const composedContainerStyle = [styles.container, themedStyles.container];

  const renderNoteCard = useCallback(({ item }: { item: typeof notes[0] }) => {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.noteCard,
          themedStyles.noteCard,
          isTablet && styles.noteCardTablet,
          pressed && themedStyles.noteCardPressed,
        ]}
        onPress={() => router.push(`/editor?id=${item.id}`)}
      >
        <View style={styles.noteCardContent}>
          <Text style={[styles.noteTitle, themedStyles.noteTitle]} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={[styles.notePreview, themedStyles.notePreview]} numberOfLines={2}>
            {item.content}
          </Text>
          <Text style={[styles.noteDate, themedStyles.noteDate]}>{item.date}</Text>
        </View>
      </Pressable>
    );
  }, [themedStyles, isTablet, router]);

  const renderHeader = useCallback(() => {
    const composedSearchStyle = StyleSheet.compose(
      styles.searchContainer,
      themedStyles.searchContainer
    );

    const flattenedStatsStyle = StyleSheet.flatten([
      styles.statsText,
      themedStyles.statsText,
    ]);

    return (
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <Text style={[styles.headerTitle, themedStyles.headerTitle]}>My Notes</Text>
          <View style={styles.themeToggleContainer}>
            <Text style={[styles.themeLabel, themedStyles.themeLabel]}>
              {isDarkMode ? '🌙' : '☀️'}
            </Text>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: '#D1D5DB', true: '#6366F1' }}
              thumbColor={isDarkMode ? '#FFFFFF' : '#F3F4F6'}
              ios_backgroundColor="#D1D5DB"
            />
          </View>
        </View>

        <View style={[styles.searchContainer, themedStyles.searchContainer]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={[styles.searchInput, themedStyles.searchInput]}
            placeholder="Search notes..."
            placeholderTextColor={isDarkMode ? '#9CA3AF' : '#6B7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>✕</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.statsContainer}>
          <Text style={flattenedStatsStyle}>
            {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
          </Text>
        </View>
      </View>
    );
  }, [isDarkMode, searchQuery, filteredNotes.length, themedStyles]);

  const renderEmptyState = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={[styles.emptyText, themedStyles.emptyText]}>
        {searchQuery ? 'No notes found' : 'No notes yet'}
      </Text>
      <Text style={[styles.emptySubtext, themedStyles.emptySubtext]}>
        {searchQuery ? 'Try a different search term' : 'Tap + to create your first note'}
      </Text>
    </View>
  ), [searchQuery, themedStyles]);

  return (
    <View style={composedContainerStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#111827' : '#FFFFFF'}
      />
      
      {renderHeader()}
      
      <FlatList
        data={filteredNotes}
        renderItem={renderNoteCard}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={[
          styles.listContent,
          filteredNotes.length === 0 && styles.listContentEmpty,
        ]}
        showsVerticalScrollIndicator={false}
      />

      <Pressable
        style={({ pressed }) => [
          styles.fab,
          themedStyles.fab,
          pressed && styles.fabPressed,
        ]}
        onPress={() => router.push('/editor')}
      >
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 100,
    paddingTop: 0,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  themeToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  themeLabel: {
    fontSize: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  clearButton: {
    padding: 4,
  },
  clearButtonText: {
    fontSize: 18,
    color: '#9CA3AF',
  },
  statsContainer: {
    marginBottom: 8,
  },
  statsText: {
    fontSize: 14,
    fontWeight: '600',
  },
  noteCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  noteCardTablet: {
    marginHorizontal: 8,
    flex: 1,
  },
  noteCardContent: {
    gap: 8,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  notePreview: {
    fontSize: 14,
    lineHeight: 20,
  },
  noteDate: {
    fontSize: 12,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabPressed: {
    transform: [{ scale: 0.95 }],
  },
  fabIcon: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '300',
  },
});

function createThemedStyles(isDark: boolean, isTablet: boolean, isLargeScreen: boolean) {
  return StyleSheet.create({
    container: {
      backgroundColor: isDark ? '#111827' : '#F9FAFB',
    },
    headerTitle: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    themeLabel: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    searchContainer: {
      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
      borderWidth: 1,
      borderColor: isDark ? '#374151' : '#E5E7EB',
    },
    searchInput: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    statsText: {
      color: isDark ? '#9CA3AF' : '#6B7280',
    },
    noteCard: {
      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    },
    noteCardPressed: {
      backgroundColor: isDark ? '#374151' : '#F3F4F6',
      transform: [{ scale: 0.98 }],
    },
    noteTitle: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    notePreview: {
      color: isDark ? '#D1D5DB' : '#4B5563',
    },
    noteDate: {
      color: isDark ? '#9CA3AF' : '#6B7280',
    },
    emptyText: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    emptySubtext: {
      color: isDark ? '#9CA3AF' : '#6B7280',
    },
    fab: {
      backgroundColor: isDark ? '#6366F1' : '#4F46E5',
    },
  });
}
