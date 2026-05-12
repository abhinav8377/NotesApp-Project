import { Stack } from "expo-router";
import { NotesProvider } from "@/contexts/NotesContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <NotesProvider>
        <Stack screenOptions={{
          headerShown: false
        }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="editor" />
        </Stack>
      </NotesProvider>
    </ThemeProvider>
  );
}
