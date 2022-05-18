import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';

export default ({
  name,
  isOpen,
  handleClickMenu
}) => {
  return (
    <View>
      <TouchableOpacity onPress={handleClickMenu}>
        <View style={[styles.menuTitle, {}]} >
          <Text style={{ color: '#696969', marginRight: 2 }}>{name}</Text>
          <Icon
            name={isOpen ? 'caret-down' : 'caret-up'}
            size={12}
            color='#696969'
          />
        </View>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  menuTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  }
})