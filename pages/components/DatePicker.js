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
import commonSty from '../config/commonSty'

export default ({
  handleClearGroup1,
  handleClearGroup2,
  data,
  curDate,
  setCurDate
}) => {

  const handleTimeClick = (v) => {
    if (v === curDate && handleClearGroup1) {
      handleClearGroup1()
    }
    if (v === curDate && handleClearGroup2) {
      handleClearGroup2()
    }
    if (v !== curDate) {
      setCurDate(v)
    }
  }


  return (

    <ScrollView>
      <View>
        {data.map((v, index) =>
          <TouchableOpacity
            key={index}
            onPress={() => handleTimeClick(v)}
          >
            <View style={curDate === v ? commonSty.selectbydiv1 : commonSty.noselectbydiv1}>
              <Text style={curDate === v ? commonSty.selectbytext1 : commonSty.noselectbytext1}>{v}</Text>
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