import React, { useEffect, useState, useRef, forwardRef, useImperativeHandle } from 'react';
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
import { ModalBg } from '@components/Modal'
import { useDarkMode } from 'react-native-dynamic';

export default forwardRef(({
  isOpen,
  setIsOpen,
  fadeAnim,
  handleSubmitSearch,
  manufacturerCascade, // 厂商型号
  dataCenterTreeCascade, // 上架位置
  deviceClassCascade,
  conditions
}, ref) => {
  const isDarkMode = useDarkMode()

  const manufacturerRef = useRef();
  const locationRef = useRef();
  const deviceTypeRef = useRef();

  useEffect(() => {
    const fade = (v, t) => {
      Animated.timing(fadeAnim, {
        toValue: v,
        duration: t,
        useNativeDriver: false
      }).start();
    }

    if (isOpen) {
      fade(getHeightDp(60), 500)
    } else {
      fade(-height, 0)
      //  handleReset()
    }
    if (!isOpen) {
      // 还原值
      manufacturerRef.current.handelSetState(conditions.manufacturer || {})
      locationRef.current.handelSetState(conditions.location || {})
      deviceTypeRef.current.handelSetState(conditions.deviceType || {})
    }
  }, [isOpen])

  const handleSubmit = () => {
    conditions.manufacturer = manufacturerRef.current.handleGetState()
    conditions.location = locationRef.current.handleGetState()
    conditions.deviceType = deviceTypeRef.current.handleGetState()
    handleSubmitSearch()
  }

  const handleReset = () => {
    manufacturerRef.current.handleClearState()
    locationRef.current.handleClearState()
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
          { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite, },
          { height: isOpen ? 'auto' : 0 },
          { top: fadeAnim }
        ]}
      >
        <View>
          <View style={styles.container}>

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
                options={deviceClassCascade}
                labelWidth1='33%'
                labelWidth2='33%'
                labelWidth3='33%'
                labelSty={{
                  alignItems: 'flex-start',
                  paddingLeft: getWidthDp(30),
                }}
              />
            </View>

            <View style={styles.manufacturerView}>
              <Text style={[styles.title, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>厂商型号</Text>
              <Icon
                style={{ color: isDarkMode ? colors.pwhite : colors.pblack }}
                onPress={() => {
                  manufacturerRef.current.handleClearState()
                }}
                size={getFontDp(35)}
                name="trash-outline"
              />
            </View>

            <View style={[styles.manufacturerSelectView, { borderColor: isDarkMode ? colors.greysearch : colors.blue100, }]}>
              <AnimatedBaseView
                screenStyle={true}
                ref={manufacturerRef}
                isOpen={isOpen}
                selectColor={''}
                options={manufacturerCascade}
                labelWidth1='33%'
                labelWidth2='67%'
                labelSty={{
                  alignItems: 'flex-start',
                  paddingLeft: getWidthDp(60),
                }}
              />
            </View>

            <View style={styles.dcView}>
              <Text style={[styles.title, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>上架位置</Text>
              <Icon
                style={{ color: isDarkMode ? colors.pwhite : colors.pblack }}
                onPress={() => {
                  locationRef.current.handleClearState()
                }}
                size={getFontDp(35)}
                name="trash-outline"
              />
            </View>

            <View style={[styles.dcSelectView, { borderColor: isDarkMode ? colors.greysearch : colors.blue100, }]}>
              <AnimatedBaseView
                screenStyle={true}
                ref={locationRef}
                isOpen={isOpen}
                selectColor={''}
                options={dataCenterTreeCascade}
                labelWidth1='33%'
                labelWidth2='33%'
                labelWidth3='34%'
                labelSty={{
                  alignItems: 'flex-start',
                  paddingLeft: getWidthDp(60),
                }}
              />
            </View>
          </View>
          <View style={styles.operationView}>
            <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
              <View style={styles.resetView}>
                <Text style={styles.resetText}>重置</Text>
              </View>
            </TouchableOpacity>
            <TouchableHighlight
              activeOpacity={0.6}
              underlayColor={colors.underlayColor}
              onPress={handleSubmit}
              style={{ flex: 1 }}
            >
              <View style={styles.submitView}>
                <Text style={styles.submitText}>确定</Text>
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
    backgroundColor: colors.selectedbg,
  },
  noselectbg: {
    backgroundColor: colors.grey5,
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
  manufacturerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: getHeightDp(20),
    paddingRight: getWidthDp(10),
  },
  manufacturerSelectView: {
    flexDirection: 'row',
    marginTop: getHeightDp(15),
    // borderColor: colors.blue100,
    borderWidth: 1,
  },
  dcView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: getHeightDp(30),
    paddingRight: getWidthDp(10),
  },
  dcSelectView: {
    flexDirection: 'row',
    marginTop: getHeightDp(15),
    // borderColor: colors.blue100,
    borderWidth: 1,
  },
  operationView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
    marginTop: getHeightDp(80),
    height: getHeightDp(90)
  },
  resetView: {
    flex: 1,
    backgroundColor: colors.blue100,
    justifyContent: 'center',
    alignItems: 'center'
  },
  resetText: {
    color: colors.primary
  },
  submitView: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center'
  },
  submitText: {
    color: colors.pwhite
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
})