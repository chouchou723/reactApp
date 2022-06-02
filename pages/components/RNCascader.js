import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../config/colors';

export default ({
  name,
  isOpen,
  handleClickMenu,
  filterNum
}) => {

  const colorSty = {
    color: filterNum ? colors.feishu7 : '#696969'
  }

  return (
    <View>
      <TouchableOpacity onPress={handleClickMenu}>
        <View style={[styles.menuTitle, {}]} >
          <Text style={{
            ...colorSty,
            marginRight: 2
          }}>{name}</Text>

          {filterNum ?
            <Text style={colorSty}>{filterNum}</Text> :
            <Icon
              name={isOpen ? 'caret-down' : 'caret-up'}
              size={12}
              color='#696969'
            />
          }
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