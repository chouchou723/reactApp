
import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

import colors from '../config/colors'

const ModalBg = ({ setIsOpen }) => {
  return (
    <TouchableOpacity
      onPress={() => setIsOpen(false)}
      style={{
        width: Dimensions.get('screen').width,
        height: Dimensions.get('screen').height,
        position: 'absolute',
        backgroundColor: colors.grey4,
        opacity: 0.8,
        zIndex: 2,
        flex: 1
      }}
    >
      <View>
      </View>
    </TouchableOpacity>
  )
}

export default ModalBg