

import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Animated,
  ScrollView
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../size'
import AnimatedBaseView from './AnimatedBaseView';
export default ({
  isOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  handSelectSubmit,
  menuLevel,
  fadeAnim,
  clearSelectedItem
}) => {

  useEffect(() => {
    const fade = (v, t) => {
      Animated.timing(fadeAnim, {
        toValue: v,
        duration: t,
        useNativeDriver: false
      }).start();
    }

    if (isOpen) {
      fade(0, 500)
    } else {
      fade(-height, 0)
      //  handleReset()
    }
  }, [isOpen])

  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? height / 2 : 0 },
          { top: fadeAnim },

        ]}
      >
        <AnimatedBaseView
          height={height / 2}
          isOpen={isOpen}
          label={label}
          value={value}
          children={children}
          options={options}
          handSelectSubmit={handSelectSubmit}
          menuLevel={menuLevel}
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem}
        />
      </Animated.View>

      {isOpen ?
        <View
          style={{
            width: width,
            height: height,
            position: 'absolute',
            backgroundColor: colors.grey4,
            opacity: 0.2,
            zIndex: 2
          }}>
        </View> : null}
    </>
  )
}

const styles = StyleSheet.create({
  selectView: {
    position: 'absolute',
    width: '100%',
    backgroundColor: 'white',
    zIndex: 9,
    flexDirection: 'row'
  },
  selectItem: {
    padding: hdp(5)
  },
  selected: {
    backgroundColor: colors.grey5,
  }
})