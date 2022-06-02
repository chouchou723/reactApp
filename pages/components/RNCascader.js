import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../config/colors';
import commonSty from '../config/commonSty';

export default ({
  name,
  isOpen,
  handleClickMenu,
  filterNum
}) => {

  return (
    <View>
      <TouchableOpacity onPress={handleClickMenu}>
        <View style={[styles.menuTitle, {}]} >
          <Text style={[
            filterNum ? commonSty.selectFilterText : commonSty.noselectFilterText,
            {
              marginRight: 2,
            }
          ]
          }>{name}</Text>

          {filterNum ?
            <Text style={[
              filterNum ? commonSty.selectFilterText : commonSty.noselectFilterText
            ]
            }>{filterNum}</Text> :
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