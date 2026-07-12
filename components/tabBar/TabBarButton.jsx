import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export default function TabButton({ onPress, icon, isFocused, handelPressIn, handelPressOut }) {

    const Scale = useSharedValue(1)

    const animateScale = useAnimatedStyle(() => {
        return {
            transform: [{ scale: Scale.value }]
        }
    })


    const PressIn = () => {
        Scale.value = withTiming(1.5, { duration: 80 })
    }


    const PressOut = () => {
        Scale.value = withTiming(1, { duration: 80 })
    }

    return (
        <Pressable
            onPress={onPress}
            onPressIn={() => { handelPressIn(); PressIn() }}
            onPressOut={() => { handelPressOut(); PressOut() }}
            style={styles.tab}
        >
            <Animated.View style={animateScale}>
                {icon}
            </Animated.View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    tab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
    }
})