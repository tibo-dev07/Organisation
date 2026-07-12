import { View, Tex, StyleSheet, Pressable } from 'react-native'

import React from 'react'
import { useState, useEffect } from 'react';

import { BlurView } from "expo-blur"
import Animated, { useAnimatedStyle, useSharedValue, withTiming, withSpring } from 'react-native-reanimated';

import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import TabButton from '../tabBar/TabBarButton'

export default function TabBar({ state, descriptors, navigation }) {

    const ICONS = {
        index: <AntDesign name="home" size={24} color="black" />,
        create: <MaterialIcons name="add-circle-outline" size={24} color="black" />,
        explore: <AntDesign name="compass" size={24} color="black" />,
        profile: <Feather name="user" size={24} color="black" />,
        stats: <Ionicons name="stats-chart-outline" size={24} color="black" />,
    }


    //partie pastille
    const [TabLength, setTabLength] = useState(0)

    const getTotalLenght = (event) => {
        const totalLenght = event.nativeEvent.layout.width
        const amountOfTabs = state.routes.length
        setTabLength(totalLenght / amountOfTabs)
    }

    const position = useSharedValue(0)

    const animatedTranslate = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: position.value }]
        }
    })

    useEffect(() => {
        position.value = withSpring(state.index * TabLength,
            {
                damping: 40,
                stiffness: 250
            })
    }, [TabLength, state.index])


    //partie grossissement
    const Scale = useSharedValue(1)

    const animateScale = useAnimatedStyle(() => {
        return {
            transform: [{ scale: Scale.value }]
        }
    })

    const handelPressIn = () => {
        Scale.value = withTiming(1.05, { duration: 70 })
    }

    const handelPressOut = () => {
        Scale.value = withTiming(1, { duration: 70 })
    }


    //partie affichage ou non 
    const focusedOptions = descriptors[state.routes[state.index].key].options;

    if (focusedOptions.tabBarStyle?.display === 'none') {
        return null;
    }

    
    return (
        <View style={styles.shadow}>
            <Animated.View
                style={[animateScale, styles.tabBarContainer]}
                onLayout={getTotalLenght}
            >
                <BlurView
                    style={StyleSheet.absoluteFill}
                    intensity={25}
                    tint='light'
                />
                <Animated.View
                    style={[styles.activeIndicator, animatedTranslate, { width: TabLength - 16 }]}
                />
                {state.routes.map((route, index) => {

                    const isFocused = state.index === index;
                    const onPress = () => {
                        if (!isFocused) {
                            navigation.navigate(route.name)
                            position.value = withSpring(state.index * TabLength,
                                {
                                    damping: 40,
                                    stiffness: 250
                                })
                        }
                    }

                    return (
                        <TabButton
                            key={route.key}
                            isFocused={isFocused}
                            onPress={onPress}
                            handelPressIn={handelPressIn}
                            handelPressOut={handelPressOut}
                            icon={ICONS[route.name]}
                        />
                    )
                })}
            </Animated.View>
        </View>
    )
}


const styles = StyleSheet.create({
    shadow: {
        height: 65,
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        borderRadius: 35,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
    },
    tabBarContainer: {
        height: 65,
        backgroundColor: '#d0d5d600',
        borderRadius: 35,
        borderCurve: 'continuous',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        overflow: 'hidden',
    },
    activeIndicator: {
        position: 'absolute',
        height: 48,
        marginHorizontal: 8,
        backgroundColor: 'rgba(163, 134, 134, 0.34)',
        borderRadius: 24,
        borderCurve: 'continuous',
        left: 0,
    },
})