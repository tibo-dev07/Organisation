import { useEffect, useState } from "react"
import { useRouter, Stack } from "expo-router"
import { SafeAreaProvider } from "react-native-safe-area-context"

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="login" />
        <Stack.Screen name="create" options={{ presentation: 'modal' }} />
      </Stack>
    </SafeAreaProvider>
  )
}