import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ImageBackground,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useNotes } from '@/contexts/NotesContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function NoteEditorScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { notes, addNote, updateNote } = useNotes();
  const { isDarkMode } = useTheme();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { width } = useWindowDimensions();

  const noteId = params.id as string | undefined;
  const isEditing = !!noteId;

  useEffect(() => {
    if (isEditing) {
      const existingNote = notes.find((note) => note.id === noteId);
      if (existingNote) {
        setTitle(existingNote.title);
        setContent(existingNote.content);
      }
    }
  }, [isEditing, noteId, notes]);

  const isTablet = width >= 768;
  const isLargeScreen = width >= 1024;

  const themedStyles = useMemo(
    () => createThemedStyles(isDarkMode, isTablet, isLargeScreen),
    [isDarkMode, isTablet, isLargeScreen]
  );

  const composedContainerStyle = [styles.container, themedStyles.container];

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Please fill in both title and content');
      return;
    }

    if (isEditing && noteId) {
      updateNote(noteId, title.trim(), content.trim());
      Alert.alert('Success', 'Note updated successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } else {
      addNote(title.trim(), content.trim());
      Alert.alert('Success', 'Note created successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    }
  };

  const handleBack = () => {
    if (title.trim() || content.trim()) {
      Alert.alert(
        'Discard changes?',
        'You have unsaved changes. Are you sure you want to go back?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: () => router.back() }
        ]
      );
    } else {
      router.back();
    }
  };

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const charCount = content.length;

  return (
    <SafeAreaView style={composedContainerStyle} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={isDarkMode ? '#111827' : '#FFFFFF'}
        />

        <ImageBackground
          source={require('@/assets/images/logo-glow.png')}
          style={[styles.headerBackground, themedStyles.headerBackground]}
          imageStyle={styles.headerBackgroundImage}
          resizeMode="cover"
        >
          <View style={[styles.headerOverlay, themedStyles.headerOverlay]}>
            <View style={styles.headerContent}>
              <Pressable
                style={({ pressed }) => [
                  styles.headerButton,
                  themedStyles.headerButton,
                  pressed && themedStyles.headerButtonPressed,
                ]}
                onPress={handleBack}
              >
                <Text style={[styles.headerButtonIcon, themedStyles.headerButtonIcon]}>
                  ←
                </Text>
                <Text style={[styles.headerButtonText, themedStyles.headerButtonText]}>
                  Back
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.saveButton,
                  themedStyles.saveButton,
                  pressed && styles.saveButtonPressed,
                  (!title.trim() || !content.trim()) && styles.saveButtonDisabled,
                ]}
                onPress={handleSave}
                disabled={!title.trim() || !content.trim()}
              >
                <Text style={styles.saveButtonIcon}>💾</Text>
                <Text style={styles.saveButtonText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </ImageBackground>

        <ScrollView
          style={styles.editorContainer}
          contentContainerStyle={[
            styles.editorContent,
            isTablet && styles.editorContentTablet,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, themedStyles.inputLabel]}>Title</Text>
            <TextInput
              style={[
                styles.titleInput,
                themedStyles.titleInput,
                isTablet && styles.titleInputTablet,
              ]}
              placeholder="Enter note title..."
              placeholderTextColor={isDarkMode ? '#6B7280' : '#9CA3AF'}
              value={title}
              onChangeText={setTitle}
              maxLength={100}
              autoFocus
            />
            <Text style={[styles.characterCount, themedStyles.characterCount]}>
              {title.length}/100
            </Text>
          </View>

          <View style={[styles.inputGroup, styles.contentInputGroup]}>
            <Text style={[styles.inputLabel, themedStyles.inputLabel]}>Content</Text>
            <TextInput
              style={[
                styles.contentInput,
                themedStyles.contentInput,
                isTablet && styles.contentInputTablet,
              ]}
              placeholder="Start writing your note..."
              placeholderTextColor={isDarkMode ? '#6B7280' : '#9CA3AF'}
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
              scrollEnabled={false}
            />
          </View>

          <View style={styles.statsFooter}>
            <View style={styles.statItem}>
              <Text style={[styles.statLabel, themedStyles.statLabel]}>Words</Text>
              <Text style={[styles.statValue, themedStyles.statValue]}>{wordCount}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statLabel, themedStyles.statLabel]}>Characters</Text>
              <Text style={[styles.statValue, themedStyles.statValue]}>{charCount}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statLabel, themedStyles.statLabel]}>Last edited</Text>
              <Text style={[styles.statValue, themedStyles.statValue]}>Just now</Text>
            </View>
          </View>

          {content.length === 0 && (
            <View style={[styles.tipsContainer, themedStyles.tipsContainer]}>
              <Text style={[styles.tipsTitle, themedStyles.tipsTitle]}>✨ Writing Tips</Text>
              <Text style={[styles.tipText, themedStyles.tipText]}>
                • Keep your thoughts organized with clear headings
              </Text>
              <Text style={[styles.tipText, themedStyles.tipText]}>
                • Use bullet points for lists and action items
              </Text>
              <Text style={[styles.tipText, themedStyles.tipText]}>
                • Write freely - you can always edit later
              </Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  headerBackground: {
    height: 120,
    justifyContent: 'center',
  },
  headerBackgroundImage: {
    opacity: 0.15,
  },
  headerOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 4,
  },
  headerButtonIcon: {
    fontSize: 20,
    fontWeight: '600',
  },
  headerButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    gap: 6,
  },
  saveButtonPressed: {
    transform: [{ scale: 0.96 }],
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonIcon: {
    fontSize: 18,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  editorContainer: {
    flex: 1,
  },
  editorContent: {
    padding: 20,
    paddingBottom: 40,
  },
  editorContentTablet: {
    paddingHorizontal: 40,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  inputGroup: {
    marginBottom: 24,
  },
  contentInputGroup: {
    flex: 1,
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '700',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  titleInputTablet: {
    fontSize: 28,
  },
  characterCount: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 4,
  },
  contentInput: {
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    minHeight: 300,
  },
  contentInputTablet: {
    fontSize: 18,
    lineHeight: 28,
    minHeight: 400,
  },
  statsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 24,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E5E7EB',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  tipsContainer: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 6,
  },
});

function createThemedStyles(isDark: boolean, isTablet: boolean, isLargeScreen: boolean) {
  return StyleSheet.create({
    container: {
      backgroundColor: isDark ? '#111827' : '#F9FAFB',
    },
    headerBackground: {
      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    },
    headerOverlay: {
      backgroundColor: isDark ? 'rgba(17, 24, 39, 0.7)' : 'rgba(255, 255, 255, 0.7)',
    },
    headerButton: {
      backgroundColor: isDark ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
    },
    headerButtonPressed: {
      backgroundColor: isDark ? '#374151' : '#E5E7EB',
    },
    headerButtonIcon: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    headerButtonText: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    saveButton: {
      backgroundColor: isDark ? '#6366F1' : '#4F46E5',
    },
    inputLabel: {
      color: isDark ? '#9CA3AF' : '#6B7280',
    },
    titleInput: {
      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#111827',
      borderColor: isDark ? '#374151' : '#E5E7EB',
    },
    characterCount: {
      color: isDark ? '#6B7280' : '#9CA3AF',
    },
    contentInput: {
      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#111827',
      borderColor: isDark ? '#374151' : '#E5E7EB',
    },
    statLabel: {
      color: isDark ? '#9CA3AF' : '#6B7280',
    },
    statValue: {
      color: isDark ? '#FFFFFF' : '#111827',
    },
    tipsContainer: {
      backgroundColor: isDark ? '#1F2937' : '#FEF3C7',
      borderColor: isDark ? '#374151' : '#FCD34D',
    },
    tipsTitle: {
      color: isDark ? '#FFFFFF' : '#92400E',
    },
    tipText: {
      color: isDark ? '#D1D5DB' : '#78350F',
    },
  });
}
