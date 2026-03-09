import './global.css';

import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [selectedTheme, setSelectedTheme] = useState<'ocean' | 'sunset'>(
    'ocean',
  );
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const heroAccentClass =
    selectedTheme === 'ocean' ? 'bg-cyan-400' : 'bg-amber-400';
  const heroTextClass =
    selectedTheme === 'ocean' ? 'text-cyan-300' : 'text-amber-300';
  const badgeClass =
    notificationsEnabled
      ? 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200'
      : 'border-slate-700 bg-slate-900 text-slate-400';

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ flexGrow: 1 }}
      style={{
        paddingTop: safeAreaInsets.top,
        paddingBottom: safeAreaInsets.bottom,
      }}
    >
      <View className="flex-1 px-6 py-8">
        <View className="rounded-[28px] border border-white/10 bg-slate-900 p-6">
          <View className="flex-row items-center justify-between">
            <Text className={`text-sm font-medium uppercase tracking-[3px] ${heroTextClass}`}>
              NativeWind Home
            </Text>
            <View className={`rounded-full px-3 py-1 ${badgeClass}`}>
              <Text className="text-xs font-semibold">
                {notificationsEnabled ? 'alerts on' : 'alerts off'}
              </Text>
            </View>
          </View>

          <View className={`mt-5 h-2 w-24 rounded-full ${heroAccentClass}`} />

          <Text className="mt-5 text-4xl font-bold leading-tight text-white">
            Utility classes are styling this home screen.
          </Text>
          <Text className="mt-4 text-base leading-6 text-slate-300">
            Theme cards, badges, spacing, arbitrary values, and conditional
            state are all driven through
            {' '}
            className
            {' '}
            strings.
          </Text>
        </View>

        <Text className="mt-8 text-xs font-semibold uppercase tracking-[2px] text-slate-500">
          Theme preset
        </Text>

        <View className="mt-3 flex-row gap-3">
          <Pressable
            onPress={() => setSelectedTheme('ocean')}
            className={`flex-1 rounded-3xl px-4 py-5 ${
              selectedTheme === 'ocean'
                ? 'border border-cyan-300/40 bg-cyan-400'
                : 'border border-slate-700 bg-slate-900'
            }`}
          >
            <Text
              className={`text-xs font-semibold uppercase tracking-[2px] ${
                selectedTheme === 'ocean' ? 'text-slate-950' : 'text-cyan-300'
              }`}
            >
              Ocean
            </Text>
            <Text
              className={`mt-2 text-lg font-bold ${
                selectedTheme === 'ocean' ? 'text-slate-950' : 'text-white'
              }`}
            >
              Cyan accent
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setSelectedTheme('sunset')}
            className={`flex-1 rounded-3xl px-4 py-5 ${
              selectedTheme === 'sunset'
                ? 'border border-amber-200/40 bg-amber-400'
                : 'border border-slate-700 bg-slate-900'
            }`}
          >
            <Text
              className={`text-xs font-semibold uppercase tracking-[2px] ${
                selectedTheme === 'sunset' ? 'text-slate-950' : 'text-amber-300'
              }`}
            >
              Sunset
            </Text>
            <Text
              className={`mt-2 text-lg font-bold ${
                selectedTheme === 'sunset' ? 'text-slate-950' : 'text-white'
              }`}
            >
              Amber accent
            </Text>
          </Pressable>
        </View>

        <View className="mt-6 rounded-[24px] border border-slate-800 bg-slate-900/80 p-5">
          <Text className="text-sm font-semibold uppercase tracking-[2px] text-slate-400">
            Interactive state
          </Text>
          <Text className="mt-2 text-2xl font-bold text-white">
            Notifications {notificationsEnabled ? 'enabled' : 'muted'}
          </Text>
          <Text className="mt-3 text-base leading-6 text-slate-300">
            Press the button below to update colors and labels through dynamic
            utility classes.
          </Text>

          <Pressable
            onPress={() => setNotificationsEnabled(value => !value)}
            className={`mt-5 rounded-2xl px-4 py-4 ${
              notificationsEnabled ? 'bg-emerald-400' : 'bg-slate-800'
            }`}
          >
            <Text
              className={`text-center text-sm font-bold uppercase tracking-[2px] ${
                notificationsEnabled ? 'text-slate-950' : 'text-white'
              }`}
            >
              {notificationsEnabled ? 'Turn alerts off' : 'Turn alerts on'}
            </Text>
          </Pressable>
        </View>

        <View className="mt-6 flex-row gap-3">
          <View className="flex-1 rounded-[22px] border border-white/10 bg-slate-900 px-4 py-5">
            <Text className={`text-xs font-semibold uppercase tracking-[2px] ${heroTextClass}`}>
              Active palette
            </Text>
            <Text className="mt-2 text-lg font-bold text-white">
              {selectedTheme === 'ocean' ? 'Cool and focused' : 'Warm and bold'}
            </Text>
          </View>
          <View className="flex-1 rounded-[22px] border border-white/10 bg-slate-900 px-4 py-5">
            <Text className="text-xs font-semibold uppercase tracking-[2px] text-slate-400">
              NativeWind
            </Text>
            <Text className="mt-2 text-lg font-bold text-white">
              Conditional classes
            </Text>
          </View>
        </View>

        <View className="mt-6 rounded-[24px] bg-slate-900 px-5 py-5">
          <Text className="text-xs font-semibold uppercase tracking-[2px] text-slate-500">
            NativeWind
          </Text>
          <Text className="mt-2 text-lg font-bold text-white">
            Features in use
          </Text>
          <View className="mt-4 flex-row flex-wrap gap-2">
            {['state-driven classes', 'arbitrary radius', 'opacity tokens', 'layout utilities'].map(
              item => (
                <View
                  key={item}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-2"
                >
                  <Text className="text-sm text-slate-200">{item}</Text>
                </View>
              ),
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default App;
