import React, { useEffect } from 'react';
import {
  Animated,
  Easing
} from 'react-native';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const name = {
  0: 'home-sharp',
  1: 'layers-sharp',
  2: 'help-buoy-sharp',
  3: 'notifications-sharp'
}

const useBottomAnimatedHooks = (indexTab = 0) => {
  const index = useNavigationState(state => state.index);
  const navigation = useNavigation()
  let compositeAnim = new Animated.Value(0);
  const animatedStyles = [{ translateY: compositeAnim }]

  const run = () => {
    Animated.sequence([
      Animated.timing(compositeAnim, {
        toValue: -10,
        easing: Easing.linear,
        useNativeDriver: true
      }),

      Animated.timing(compositeAnim, {
        toValue: 0,
        easing: Easing.elastic(2),
        useNativeDriver: true
      }),
    ]).start();
  }

  useEffect(() => {// 第一次执行
    run()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', (e) => {
      run()
    });

    return unsubscribe;
  }, [navigation, compositeAnim])

  const TabBarIcon = ({ size, color }) =>
    <Animated.View style={animatedStyles} >
      <Icon name={name[indexTab]} size={size} color={color} />
    </Animated.View>

  return { compositeAnim, TabBarIcon }
}

export default useBottomAnimatedHooks