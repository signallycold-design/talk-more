import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import {
  MessageCircle,
  Phone,
  Sparkles,
  Gamepad2,
  Users,
} from 'lucide-react-native';

const COLORS = {
  bgPrimary: '#09070A',
  bgSecondary: '#120D14',
  crimson: '#D9264B',
  crimsonBright: '#F43F5E',
  crimsonSoft: 'rgba(217, 38, 75, 0.16)',
  crimsonBorder: 'rgba(244, 63, 94, 0.45)',
  glassSurface: 'rgba(24, 18, 26, 0.78)',
  glassBorder: 'rgba(255, 255, 255, 0.10)',
  textPrimary: '#F8F5F7',
  textSecondary: '#B3A6AE',
  textMuted: '#7C6F78',
};

const Tab = createBottomTabNavigator();

const NavTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.bgPrimary,
    card: COLORS.bgSecondary,
    text: COLORS.textPrimary,
    border: COLORS.glassBorder,
    primary: COLORS.crimson,
  },
};

function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const dropY = useRef(new Animated.Value(-180)).current;
  const dropOpacity = useRef(new Animated.Value(1)).current;
  const rippleScale = useRef(new Animated.Value(0.1)).current;
  const rippleOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textScale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.sequence([
      // 1. Liquid droplet descends
      Animated.timing(dropY, {
        toValue: 0,
        duration: 550,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      // 2. Impact ripple + identity reveal
      Animated.parallel([
        Animated.timing(dropOpacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(rippleOpacity, {
          toValue: 0.9,
          duration: 120,
          useNativeDriver: true,
        }),
        Animated.timing(rippleScale, {
          toValue: 3.4,
          duration: 750,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(rippleOpacity, {
          toValue: 0,
          duration: 750,
          delay: 120,
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 550,
          delay: 100,
          useNativeDriver: true,
        }),
        Animated.spring(textScale, {
          toValue: 1,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(550),
    ]).start(() => onFinish());
  }, [dropOpacity, dropY, onFinish, rippleOpacity, rippleScale, textOpacity, textScale]);

  return (
    <View style={styles.splashContainer}>
      <LinearGradient
        colors={['#120810', '#09070A', '#09070A']}
        style={StyleSheet.absoluteFill}
      />

      {/* Ripple */}
      <Animated.View
        style={[
          styles.ripple,
          {
            opacity: rippleOpacity,
            transform: [{ scale: rippleScale }],
          },
        ]}
      />

      {/* Descending Liquid Crimson Droplet */}
      <Animated.View
        style={[
          styles.droplet,
          {
            opacity: dropOpacity,
            transform: [{ translateY: dropY }],
          },
        ]}
      />

      {/* Identity Reveal */}
      <Animated.View
        style={[
          styles.splashTextWrap,
          {
            opacity: textOpacity,
            transform: [{ scale: textScale }],
          },
        ]}
      >
        <Text style={styles.splashTitle}>TALK MORE</Text>
        <Text style={styles.splashSignature}>crafted by Venny</Text>
      </Animated.View>
    </View>
  );
}

function ScreenShell({
  title,
  subtitle,
  badge,
  children,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  children?: React.ReactNode;
}) {
  return (
    <LinearGradient
      colors={['#140A12', '#09070A', '#09070A']}
      style={styles.screenContainer}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>{title}</Text>
            <Text style={styles.headerSubtitle}>{subtitle}</Text>
          </View>
          {badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ready for Phase 1</Text>
          <Text style={styles.cardBody}>
            No fake conversations or placeholder data. Connect Supabase next to activate real accounts, permanent TM-######## Talk IDs, and live sync.
          </Text>
          {children}
        </View>

        <Text style={styles.footerSignature}>crafted by Venny</Text>
      </SafeAreaView>
    </LinearGradient>
  );
}

function ChatsScreen() {
  return (
    <ScreenShell
      title="Chats"
      subtitle="Private conversations & message requests"
      badge="TALK MORE"
    />
  );
}

function CallsScreen() {
  return (
    <ScreenShell
      title="Calls"
      subtitle="Voice & video call history"
    />
  );
}

function UpdatesScreen() {
  return (
    <ScreenShell
      title="Updates"
      subtitle="Temporary moments & friends' status"
    />
  );
}

function GamesScreen() {
  return (
    <ScreenShell
      title="Games"
      subtitle="Mini-games, invites & challenges"
      badge="Challenges inside"
    />
  );
}

function CommunityScreen() {
  return (
    <ScreenShell
      title="Community"
      subtitle="Groups, channels & shared discussions"
    />
  );
}

function GlassTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const icons: Record<string, React.ComponentType<{ color?: string; size?: number; strokeWidth?: number }>> = {
    Chats: MessageCircle,
    Calls: Phone,
    Updates: Sparkles,
    Games: Gamepad2,
    Community: Users,
  };

  return (
    <View style={styles.tabBarOuter}>
      <BlurView
        intensity={Platform.OS === 'ios' ? 40 : 25}
        tint="dark"
        style={styles.tabBarBlur}
      >
        <View style={styles.tabBarInner}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const IconComponent = icons[route.name] || MessageCircle;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TouchableOpacity
                key={route.key}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel ?? route.name}
                onPress={onPress}
                activeOpacity={0.75}
                style={[styles.tabItem, isFocused && styles.tabItemActive]}
              >
                <IconComponent
                  size={20}
                  strokeWidth={isFocused ? 2.3 : 1.8}
                  color={isFocused ? COLORS.crimsonBright : COLORS.textMuted}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: isFocused ? COLORS.textPrimary : COLORS.textMuted },
                  ]}
                  numberOfLines={1}
                >
                  {route.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgPrimary} />
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <NavigationContainer theme={NavTheme}>
          <Tab.Navigator
            tabBar={(props) => <GlassTabBar {...props} />}
            screenOptions={{ headerShown: false }}
          >
            <Tab.Screen name="Chats" component={ChatsScreen} />
            <Tab.Screen name="Calls" component={CallsScreen} />
            <Tab.Screen name="Updates" component={UpdatesScreen} />
            <Tab.Screen name="Games" component={GamesScreen} />
            <Tab.Screen name="Community" component={CommunityScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  droplet: {
    position: 'absolute',
    width: 24,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.crimson,
    borderWidth: 1,
    borderColor: COLORS.crimsonBorder,
  },
  ripple: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: COLORS.crimsonBright,
    backgroundColor: 'rgba(217, 38, 75, 0.12)',
  },
  splashTextWrap: {
    alignItems: 'center',
  },
  splashTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 4,
    color: COLORS.textPrimary,
  },
  splashSignature: {
    marginTop: 10,
    fontSize: 12,
    letterSpacing: 1.5,
    color: COLORS.textMuted,
  },
  screenContainer: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 104,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: COLORS.crimsonSoft,
    borderWidth: 1,
    borderColor: COLORS.crimsonBorder,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.crimsonBright,
  },
  card: {
    backgroundColor: COLORS.glassSurface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    padding: 20,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  footerSignature: {
    textAlign: 'center',
    fontSize: 11,
    letterSpacing: 1.2,
    color: COLORS.textMuted,
  },
  tabBarOuter: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 16,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    backgroundColor: COLORS.glassSurface,
  },
  tabBarBlur: {
    borderRadius: 28,
    overflow: 'hidden',
  },
  tabBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 20,
    gap: 3,
  },
  tabItemActive: {
    backgroundColor: COLORS.crimsonSoft,
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.30)',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
});
