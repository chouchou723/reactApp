import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Text } from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors, commonSty } from '@config';
import { DynamicValue, useDarkMode } from 'react-native-dynamic';
import { getFontDp } from '@size';
export default ({
  name,
  isOpen,
  handleClickMenu,
  filterNum
}) => {
  const isDarkMode = useDarkMode()

  return (
    <View>
      <TouchableOpacity onPress={handleClickMenu}>
        <View style={[styles.menuTitle, {}]} >
          <Text style={
            filterNum ? {
              color: colors.feishu7,
              fontWeight: 'bold',
              fontSize: getFontDp(32), marginRight: 2,
            } : {
              color: isDarkMode ? colors.pwhite : colors.pblack,
              fontSize: getFontDp(32), marginRight: 2,
            }

          }>{name}</Text>

          {filterNum ?
            <Text style={[
              filterNum ? {
                color: colors.feishu7,
                fontWeight: 'bold',
                fontSize: getFontDp(32)
              } : {
                color: isDarkMode ? colors.pwhite : colors.pblack,
                fontSize: getFontDp(32)
              }
            ]
            }>{filterNum}</Text> :
            <Icon
              name={isOpen ? 'caret-up': 'caret-down'}
              size={getFontDp(24)}
              color={isDarkMode?colors.pwhite:colors.grey500}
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