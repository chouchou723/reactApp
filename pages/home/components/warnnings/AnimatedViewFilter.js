import React, {
  useEffect,
  useState,
  useRef,
  useImperativeHandle,
  forwardRef
} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  TouchableHighlight,
} from 'react-native';
import { Text } from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '@config'
const { width, height } = Dimensions.get('window')
import { getWidthDp, getHeightDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { ModalBg } from '@components/Modal';
import RadioPicker from '@/components/Select/RadioPicker';
import DatePickers from './components/DatePickers';
import { useDarkMode } from 'react-native-dynamic';
import { useFadeAnim } from '@usehooks';

export default forwardRef(({
  isOpen,
  setIsOpen,
  options,
  handleSubmitSearch,
  conditions
}, ref) => {
  const isDarkMode = useDarkMode()

  const deviceTypeRef = useRef()
  const warnLevelRef = useRef()
  const dateRef = useRef()

  const resetValue = () => {
    deviceTypeRef.current.handelSetState(conditions.deviceType || {})
    dateRef.current.handelSetState(conditions.startDate, conditions.endDate)
    warnLevelRef.current.handelSetState(conditions.warnLevel)
  }

  const { heightAnim, fadeAnim, scrollRef, opacityAnim } = useFadeAnim(isOpen, resetValue)

  const handleSubmit = () => {
    conditions.warnLevel = warnLevelRef.current.handleGetState()
    const [start_Date, end_Date] = dateRef.current.handleGetState()
    conditions.startDate = start_Date
    conditions.endDate = end_Date
    conditions.deviceType = deviceTypeRef.current.handleGetState()
    handleSubmitSearch()
  }

  const handleReset = () => {
    warnLevelRef.current.handleClearState()
    dateRef.current.handleClearState()
    deviceTypeRef.current.handleClearState()
  }

  useImperativeHandle(ref, () => ({
    handleReset,
  }));

  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite, opacity: opacityAnim },
          { top: fadeAnim },
        ]}
      >
        <View>
          <Animated.ScrollView
            ref={scrollRef}
            style={{ height: height*0.62 }}
           
          >
            <View style={styles.container}>
              <RadioPicker
                ref={warnLevelRef}
                title='告警级别'
                data={[{ name: "严重", id: 'Critical' },
                { name: "警告", id: 'Warning' },
                { name: "轻微", id: 'Minor' }]}
              />
           
              <View style={styles.deviceTypeView}>
                <Text style={[styles.title, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>设备类型</Text>
                <Icon
                  style={{ color: isDarkMode ? colors.pwhite : colors.pblack }}
                  onPress={() => {
                    deviceTypeRef.current.handleClearState()
                  }}
                  size={getFontDp(35)}
                  name="trash-outline"
                />
              </View>

              <View style={[styles.deviceTypeSelectView, { borderColor: isDarkMode ? colors.greysearch : colors.blue100, }]}>
                <AnimatedBaseView
                  screenStyle={true}
                  ref={deviceTypeRef}
                  isOpen={isOpen}
                  selectColor={''}
                  options={options}
                />
              </View>

              <DatePickers ref={dateRef} />

            </View>
          </Animated.ScrollView>
          <View style={styles.operationView}>
            <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
              <View style={styles.resetView}>
                <Text style={styles.resetTextColor}>重置</Text>
              </View>
            </TouchableOpacity>
            <TouchableHighlight
              activeOpacity={0.6}
              underlayColor={colors.underlayColor}
              onPress={handleSubmit}
              style={{ flex: 1 }}
            >
              <View style={styles.submitView}>
                <Text style={styles.submitTextColor}>确定</Text>
              </View>
            </TouchableHighlight>
          </View>
        </View>

      </Animated.View>

      {
        isOpen ?
          <ModalBg setIsOpen={setIsOpen} />
          : null
      }
    </>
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
    // paddingLeft: getWidthDp(20),
    // paddingRight: getWidthDp(20),
  },
  selectedbg: {
    backgroundColor: colors.selectedbg,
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
  },
  container: {
    marginHorizontal: getWidthDp(16),
    flex: 10,
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20),
  },
  deviceTypeView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: getHeightDp(30),
    paddingRight: getWidthDp(10),
  },
  deviceTypeSelectView: {
    flexDirection: 'row',
    marginTop: getHeightDp(15),
    // borderColor: colors.blue100,
    borderWidth: 1,
  },
  operationView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
    height: getHeightDp(90)
  },
  resetView: {
    flex: 1,
    backgroundColor: colors.blue100,
    justifyContent: 'center',
    alignItems: 'center'
  },
  resetTextColor: {
    color: colors.primary
  },
  submitView: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center'
  },
  submitTextColor: {
    color: colors.pwhite
  }

})