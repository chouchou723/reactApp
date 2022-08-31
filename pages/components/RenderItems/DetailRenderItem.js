import React from 'react';
import { Text } from '@rneui/themed';
import {
  View,
  StyleSheet,
} from 'react-native';
import { colors } from '@config';
import { getHeightDp } from '@size';
import { useDarkMode } from 'react-native-dynamic';


const showString = (value) => {
  if (value === 0 || value === '0') {
    return 0
  }
  if (!value) {
    return '-'
  }
  return value
}

export default ({ data = [] ,type=''}) => {
  const isDarkMode = useDarkMode()

  return (
    <View style={[!type?styles.container:styles.container1, !type?{ backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9}:{}]}>
      {data.map(({ name, value, color = '', titleColor = '' }, index) =>
        <View
          key={'zzdl' + index}
          style={{
            marginHorizontal: getHeightDp(30),
            marginTop: getHeightDp(20),
            marginBottom: index === data.length - 1 ? getHeightDp(20) : 0,
            // height: getHeightDp(65),
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              color: titleColor ? titleColor : isDarkMode ? colors.pwhite : colors.grey500
            }}>
            {name}
          </Text>
          <Text style={{
            color: color ? color : colors.grey3, marginTop: getHeightDp(5),
          }}>{showString(value)}</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    margin: getHeightDp(30),
    borderRadius: 10
  },
  container1:{
    marginBottom:getHeightDp(20)
  }
})