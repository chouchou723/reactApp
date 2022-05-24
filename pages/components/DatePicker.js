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
import { Text, Chip, Button, Card } from 'react-native-elements';
import colors from '../config/colors'
import { wdp, hdp } from '../../size'

export default ({
  data,
  curDate,
  setCurDate
}) => {

  const handleTimeClick = (v) => {
    setCurDate(v)
  }

  const handleSelectBgColor = (sk, v) => {
    return sk === v ? styles.selected : {}
  }

  return (

    <ScrollView>
      <View>
        {data.map((v, index) =>
          <TouchableOpacity
            key={index}
            onPress={() => handleTimeClick(v)}
          >
            <View
              style={[styles.selectItem, handleSelectBgColor(v, curDate)]}
            >
              <Text>{v}</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>

  )
}

const styles = StyleSheet.create({
  selectView: {
    width: '100%',
    backgroundColor: 'white',
    zIndex: 9,
    flexDirection: 'row'
  },
  selectItem: {
    padding: hdp(5),
    width: 50
  },
  selected: {
    backgroundColor: colors.grey5,
  },

})