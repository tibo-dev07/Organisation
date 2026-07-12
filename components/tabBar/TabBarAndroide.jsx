import { View, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useState, useEffect } from 'react';

import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import TabButton from '../tabBar/TabBarButton';

export default function TabBarAndroid({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets(); // donne bottom, top, left, right en pixels

  const ICONS = {
    index: <AntDesign name="home" size={24} color="black" />,
    create: <MaterialIcons name="add-circle-outline" size={24} color="black" />,
    profile: <Feather name="user" size={24} color="black" />,
    stats: <Ionicons name="stats-chart-outline" size={24} color="black" />,
  };

  const [tabLength, setTabLength] = useState(0);

  const getTotalLength = (event) => {
    const totalLength = event.nativeEvent.layout.width;
    setTabLength(totalLength / state.routes.length);
  };

  const position = useSharedValue(0);

  const animatedTranslate = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value }],
  }));

  useEffect(() => {
    position.value = withTiming(state.index * tabLength, { duration: 200 });
  }, [tabLength, state.index]);

  const focusedOptions = descriptors[state.routes[state.index].key].options;
  if (focusedOptions.tabBarStyle?.display === 'none') return null;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.tabBarContainer} onLayout={getTotalLength}>
        <Animated.View
          style={[styles.activeIndicator, animatedTranslate, { width: tabLength - 16 }]}
        />
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const onPress = () => {
            if (!isFocused) navigation.navigate(route.name);
          };

          return (
            <TabButton
              key={route.key}
              isFocused={isFocused}
              onPress={onPress}
              handelPressIn={() => {}}
              handelPressOut={() => {}}
              icon={ICONS[route.name]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  tabBarContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  activeIndicator: {
    position: 'absolute',
    height: 40,
    marginHorizontal: 8,
    backgroundColor: 'rgba(163, 134, 134, 0.34)',
    borderRadius: 20,
    left: 0,
  },
});