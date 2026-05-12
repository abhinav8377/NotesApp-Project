# Notes App - React Native

A modern, feature-rich notes application built with React Native and Expo, featuring dark/light themes, real-time search, and a clean, intuitive interface.

## 📱 Demo

### Video Demo
![App Demo](./assets/app-images/app-video.mp4)

### Screenshots

#### Light Mode
<p align="center">
  <img src="./assets/app-images/light-mode-1.jpeg" width="250" alt="Light Mode - Notes List" />
  <img src="./assets/app-images/light-mode-2.jpeg" width="250" alt="Light Mode - Editor" />
</p>

#### Dark Mode
<p align="center">
  <img src="./assets/app-images/dark-mode-1.jpeg" width="250" alt="Dark Mode - Notes List" />
  <img src="./assets/app-images/dark-mode-2.jpeg" width="250" alt="Dark Mode - Editor" />
  <img src="./assets/app-images/dark-mode-3.jpeg" width="250" alt="Dark Mode - Search" />
</p>

## ✨ Features

- **Create & Edit Notes** - Add new notes with title and content, edit existing ones
- **Real-time Search** - Filter notes instantly by title or content
- **Dark/Light Theme** - Synchronized theme across all screens with smooth transitions
- **Responsive Design** - Optimized for phones, tablets, and large screens
- **Word & Character Count** - Track your writing progress
- **Date Formatting** - Automatic date stamps in readable format (e.g., "12 May 2026")
- **Safe Area Support** - Proper handling of notches and system UI
- **Keyboard Management** - Smart keyboard avoidance for comfortable typing

## 🛠️ Tech Stack

- **React Native** 0.83.6
- **Expo** ~55.0.23
- **TypeScript** ~5.9.2
- **Expo Router** - File-based navigation
- **Context API** - State management
- **React Hooks** - useState, useEffect, useMemo, useCallback

## 📂 Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── index.tsx          # Notes list screen
│   │   ├── editor.tsx         # Note editor screen
│   │   └── _layout.tsx        # Root layout with providers
│   └── contexts/
│       ├── NotesContext.tsx   # Notes state management
│       └── ThemeContext.tsx   # Global theme management
├── assets/
│   ├── app-images/            # Screenshots and demo video
│   └── images/                # App assets
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo Go app (for mobile testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go (iOS/Android)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

## 📱 Usage

### Creating a Note
1. Tap the **+** button (bottom right)
2. Enter a title (max 100 characters)
3. Write your content
4. Tap **Save** to add the note

### Editing a Note
1. Tap any note card from the list
2. Modify the title or content
3. Tap **Save** to update

### Searching Notes
1. Use the search bar at the top
2. Type to filter by title or content
3. Tap **✕** to clear the search

### Theme Toggle
- Use the **Switch** in the header to toggle between dark and light modes
- Theme syncs across all screens automatically

## 🎨 Key Components

### Core Components Used
- **View** - Layout containers
- **Text** - Text rendering
- **TextInput** - User input fields
- **FlatList** - Efficient scrollable list
- **Pressable** - Touch interactions
- **Switch** - Theme toggle
- **ScrollView** - Scrollable content
- **KeyboardAvoidingView** - Keyboard handling
- **ImageBackground** - Header backgrounds
- **SafeAreaView** - Safe area management

### Hooks Used
- **useState** - Component state
- **useEffect** - Side effects
- **useMemo** - Performance optimization
- **useCallback** - Function memoization
- **useWindowDimensions** - Responsive layouts
- **useRouter** - Navigation
- **Custom Hooks** - useNotes, useTheme

### Styling APIs
- **StyleSheet.create()** - Style definitions
- **StyleSheet.compose()** - Style composition
- **StyleSheet.flatten()** - Style merging

## 🎯 Architecture

### State Management
- **NotesContext** - Manages notes data (CRUD operations)
- **ThemeContext** - Manages global theme state

### Navigation
- **Expo Router** - File-based routing
- Routes: `/` (notes list), `/editor` (note editor)

### Theme System
- Automatic system theme detection
- Manual toggle with global sync
- Dynamic navigation bar color
- Consistent color palette

## 🎨 Design Highlights

### Color Palette

**Light Theme**
- Background: `#F9FAFB`
- Cards: `#FFFFFF`
- Primary Text: `#111827`
- Accent: `#4F46E5`

**Dark Theme**
- Background: `#111827`
- Cards: `#1F2937`
- Primary Text: `#FFFFFF`
- Accent: `#6366F1`

### Responsive Breakpoints
- **Phone**: < 768px (single column)
- **Tablet**: 768px - 1024px (optimized padding)
- **Large Screen**: > 1024px (2-column grid)

## 📝 Code Quality

- ✅ TypeScript for type safety
- ✅ Memoization for performance
- ✅ Clean component structure
- ✅ Consistent naming conventions
- ✅ No inline styles
- ✅ Proper error handling
- ✅ User feedback (alerts, confirmations)

## 🔧 Configuration

### Key Files
- `app.json` - Expo configuration
- `tsconfig.json` - TypeScript settings
- `package.json` - Dependencies and scripts

### Available Scripts
```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm run lint       # Run linter
```

## 🐛 Known Limitations

- Notes are stored in memory (not persisted)
- No authentication system
- No cloud sync
- No note categories/tags
- No rich text formatting

## 🚀 Future Enhancements

- [ ] AsyncStorage for data persistence
- [ ] Note categories and tags
- [ ] Rich text editor
- [ ] Image attachments
- [ ] Cloud sync
- [ ] Biometric authentication
- [ ] Export notes (PDF, TXT)
- [ ] Voice notes

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ using React Native and Expo

---

**Note**: This is a learning project demonstrating React Native best practices, state management, and modern UI/UX design patterns.
