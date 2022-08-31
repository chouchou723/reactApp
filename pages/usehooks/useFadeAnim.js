import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions
} from 'react-native';

import { getHeightDp, getWidthDp, getFontDp } from '@size'
const { width, height } = Dimensions.get('window')

const useFadeAnim = (isOpen, resetValue) => {
    const scrollRef = useRef(null)
    const heightAnim = useRef(new Animated.Value(0)).current
    const fadeAnim = useRef(new Animated.Value(0)).current
    const opacityAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        const fade = (v, t) => {
            Animated.timing(fadeAnim, {
                toValue: v,
                duration: t,
                useNativeDriver: false
            }).start();
        }
        // const fadeH = (v, t) => {
        //     Animated.timing(heightAnim, {
        //         toValue: v,
        //         duration: t,
        //         useNativeDriver: false
        //     }).start();
        // }
        const fadeOpacity = (v, t) => {
            Animated.timing(opacityAnim, {
                toValue: v,
                duration: t,
                useNativeDriver: false
            }).start();
        }
        if (isOpen) {
            fadeOpacity(1, 100)
            // fadeH(height * 0.5, 500)
            fade(getHeightDp(60), 500)
        } else {
            fadeOpacity(0, 100)
            // fadeH(0, 500)
            fade(-height, 500)
        }

        if (!isOpen) {
            resetValue && resetValue()
            // 还原值
        }

        if (isOpen && scrollRef?.current.scrollTo) {
            scrollRef?.current.scrollTo({ x: 0, y: 0, animated: true })
        }
    }, [isOpen])

    return { heightAnim, fadeAnim, scrollRef, opacityAnim }
}

export default useFadeAnim