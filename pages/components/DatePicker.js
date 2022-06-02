import React, { useEffect, useState, useRef, forwardRef, useImperativeHandle } from 'react';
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

const getDaysInMonth = (year, month) => {
  month = parseInt(month, 10); //parseInt(number,type)这个函数后面如果不跟第2个参数来表示进制的话，默认是10进制。 
  const temp = new Date(year, month, 0);
  return temp.getDate();
}

const y = [
  2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029
  , 2030]
const m = Array.from({ length: 12 }, (v, i) => i + 1)


export default forwardRef(({
  sHeight = 105
}, ref) => {

  const [d, setD] = useState(Array.from({ length: 30 }, (v, i) => i + 1))

  const [curY, setCurY] = useState('')
  const [curM, setCurM] = useState('')
  const [curD, setCurD] = useState('')

  const handleClear = () => {
    setCurY('')
    setCurM('')
    setCurD('')
  }

  const handleSubmit = () => {
    const date = curY && curM && curD ? curY + '-' + curM + '-' + curD : null
    return date
  }

  useImperativeHandle(ref, () => ({
    handleClear,
    handleSubmit
  }));

  useEffect(() => {
    if (curY && curM) {
      const d = Array.from({ length: getDaysInMonth(curY, curM) }, (v, i) => i + 1)
      setD(d)
    }
  }, [curY, curM])


  return (
    <View style={{
      flexDirection: 'row',
      // justifyContent: 'space-between',
      // flex: 1,
      // backgroundColor: 'red',
      // width: 180,
      height: sHeight
    }}>
      {[
        { date: y, setDate: setCurY, curT: curY },
        { date: m, setDate: setCurM, curT: curM },
        { date: d, setDate: setCurD, curT: curD }
      ].map(({ date, setDate, curT }) =>

        <ScrollView style={{ flex: 1, height: sHeight }}>
          {date.map((v, index) =>
            <TouchableOpacity
              key={index}
              onPress={() => setDate(v)}
            >
              <View style={[
                curT === v ? commonSty.selectbydiv1 : commonSty.noselectbydiv1,
                { marginHorizontal: 6, backgroundColor: 'white' }
              ]}>
                <Text style={curT === v ? commonSty.selectbytext1 : commonSty.noselectbytext1}>{v}</Text>
              </View>
            </TouchableOpacity>
          )}
        </ScrollView>

      )}
    </View>
  )
})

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