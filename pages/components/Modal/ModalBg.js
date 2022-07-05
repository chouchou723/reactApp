
import React, { useEffect, useState, useRef } from 'react';
import {
  View,
//   TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';

import { colors } from '@config'

const ModalBg = ({ setIsOpen }) => {
  return (
    <TouchableWithoutFeedback
      onPress={() => setIsOpen(false)}
    >
      <View   style={{
        width: Dimensions.get('screen').width,
        height: Dimensions.get('screen').height,
        position: 'absolute',
        backgroundColor: colors.pblack,
        opacity: 0.6,
        zIndex: 2,
        flex: 1
      }}>
      </View>
    </TouchableWithoutFeedback>
  )
}

export default ModalBg