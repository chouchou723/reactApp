
import React, { useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import {
  View,
  TouchableHighlight,
  StyleSheet
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '@config/colors'
import { getWidthDp, getHeightDp, getFontDp } from '@size'
import DatePicker from 'react-native-date-picker'
import moment from 'moment'

const DatePickerInput = ({ date, setDate, curDate, isShowDateSelect }) => {
  return (
    <TouchableHighlight
      style={{ width: '45%', zIndex: 99 }}
      activeOpacity={0.6}
      underlayColor="#DDDDDD"
      onPress={() => {
        console.log('curDate', curDate)
        setDate(curDate)
      }}
    >
      <View
        style={{
          width: '100%',
          height: getHeightDp(60),
          borderBottomColor: isShowDateSelect ? colors.primary : colors.grey5,
          borderBottomWidth: 1,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
        <Text style={{
          fontSize: getFontDp(34),
          color: colors.primary
        }}>
          {date ? moment(date).format('YYYY-MM-DD') : ''}
        </Text>
      </View>
    </TouchableHighlight>
  )
}

const DatePickerSelect = ({ date, setDate, maximumDate = new Date(), minimumDate = new Date("1900-01-01") }) => {
  return (
    <View
      style={{
        transform: [{ scale: 0.65 }],
        alignSelf: 'center',

      }}>
      <DatePicker
        date={date}
        onDateChange={setDate}
        mode='date'
        locale='zh-Hans'

        // textColor={colors.grey500}
        maximumDate={maximumDate}
        minimumDate={minimumDate}
        style={{ height: getHeightDp(300), width: getWidthDp(500), marginTop: getHeightDp(120) }}
      />
    </View>
  )
}


export default forwardRef(({

}, ref) => {

  const [date1, setDate1] = useState(new Date())
  const [date2, setDate2] = useState(new Date())

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [isShowDateSelect, setIsShowDateSelect] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setStartDate('')
      setEndDate('')
    }, 100)
  }, [])

  useEffect(() => {
    setStartDate(date1)
  }, [date1])

  useEffect(() => {
    setEndDate(date2)
  }, [date2])

  useEffect(() => {
    if (startDate || endDate) {
      setIsShowDateSelect(true)
    } else {
      setIsShowDateSelect(false)
    }
  }, [startDate, endDate])


  const handelSetState = (start_date, end_date) => {

    if (!start_date && !end_date) {
      setIsShowDateSelect(false)
    }

    if (start_date) {
      // setStartDate(start_date)
      setDate1(start_date)
    } else {
      setStartDate(undefined)
    }


    if (end_date) {
      //  setEndDate(end_date)
      setDate2(end_date)
    } else {
      setEndDate(undefined)
    }

  }

  const handleClearState = () => {
    setIsShowDateSelect(false)
    setStartDate(undefined)
    setEndDate(undefined)

  }

  const handleGetState = () => {
    return [startDate, endDate]
  }

  useImperativeHandle(ref, () => ({
    handleClearState,
    handelSetState,
    handleGetState
  }))

  return (
    <View style={{ marginTop: getHeightDp(30), height: getHeightDp(360) }}>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingRight:getWidthDp(10),
      }}>
        <Text style={[styles.title]}>发生时间</Text>
        <Icon
          style={{ color: 'black' }}
          onPress={() => {
            setIsShowDateSelect(false)
            setStartDate(undefined)
            setEndDate(undefined)
          }}
          size={getFontDp(35)}
          name="trash-outline"
        />
      </View>

      <View
        style={{
          marginTop: getHeightDp(30),
          height: getHeightDp(30),
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center'
        }}>

        <DatePickerInput
          curDate={date1}
          date={startDate}
          setDate={setStartDate}
          isShowDateSelect={isShowDateSelect}
        />


        <Text style={{ fontSize: getFontDp(30) }}>到</Text>

        <DatePickerInput
          curDate={date2}
          date={endDate}
          setDate={setEndDate}
          isShowDateSelect={isShowDateSelect}
        />

      </View>

      {isShowDateSelect ?
        <View style={{
          marginTop: getHeightDp(10),
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          height: getHeightDp(150)
        }}>

          <DatePickerSelect
            date={date1}
            setDate={setDate1}
            maximumDate={new Date(moment(date2).format('YYYY-MM-DD'))}
          />


          <View
            style={{
              height: getHeightDp(200),
              width: getWidthDp(20),
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Icon
              style={{ color: 'black' }}
              size={15}
              name="chevron-forward-outline"
            />
          </View>

          <DatePickerSelect
            date={date2}
            setDate={setDate2}
            minimumDate={new Date(moment(date1).format('YYYY-MM-DD'))}
          />


        </View> : null
      }
    </View>
  )
})

const styles = StyleSheet.create({
  selectView: {
    position: "absolute",
    width: '100%',
    backgroundColor: 'white',
    zIndex: 9,
    flexDirection: 'row',
    borderTopColor: colors.grey5,
    borderTopWidth: 1,

  },
  selectItem: {
    padding: getHeightDp(5)
  },
  selectText: {
    color: colors.feishu7,
    fontSize: 12
  },
  noselectText: {
    color: 'black',
    fontSize: 12
  },
  selectedbg: {
    backgroundColor: '#e0ffff',
  },
  noselectbg: {
    backgroundColor: colors.grey5,
  },
  title1: {
    fontSize: getFontDp(32),
    marginTop: getHeightDp(30)
  },
  title: {
    fontSize: getFontDp(32),
  },
  datepicks: {
    flexDirection: 'row',
    height: getHeightDp(110),
    flex: 5,
    justifyContent: 'space-between'
  }

})