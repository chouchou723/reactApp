import React from 'react';
import { Text } from 'react-native-elements';
import {
  View,
  StyleSheet,
} from 'react-native';
import { colors } from '@config';
import { getHeightDp } from '@size';


const showString = (value) => {
  if (value === 0 || value === '0') {
    return 0
  }
  if (!value) {
    return '-'
  }
  return value
}

export default ({ data = [] }) => {

  return (
    <View style={styles.container}>
      {data.map(({ name, value, color = '', titleColor = '' }, index) =>
        <View
          key={index}
          style={{
            marginHorizontal: getHeightDp(20),
            marginTop: getHeightDp(10),
            marginBottom: index === data.length - 1 ? getHeightDp(20) : 0,
            // height: getHeightDp(65),
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              color: titleColor ? titleColor : colors.grey2
            }}>
            {name}
          </Text>
          <Text style={{
            color: color ? color : 'black', marginTop: getHeightDp(5),
          }}>{showString(value)}</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    margin: getHeightDp(30),
    borderRadius: 10
  }
})