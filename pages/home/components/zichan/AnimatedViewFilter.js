import React, {
  useEffect,
  useState,
  useRef,
  forwardRef,
  useImperativeHandle
} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  TouchableHighlight,
  ScrollView,
} from 'react-native';

import { Text } from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '@config'
const { width, height } = Dimensions.get('window')
import { getHeightDp, getWidthDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { ModalBg } from '@components/Modal'
import RadioPicker from '@/components/Select/RadioPicker';
import { useDarkMode } from 'react-native-dynamic';
import { ShelfPosition } from '@/components/Select';

const assetStatusData =
  [{
    "name": "已接受",
    "id": 'receive'
  },
  {
    "name": "已入库",
    "id": 'reserve'
  },
  {
    "name": "已上架",
    "id": 'onShelf'
  },
  {
    "name": "已下架",
    "id": 'offShelf'
  },
  {
    "name": "已迁出",
    "id": 'emigrate'
  }]


export default forwardRef(({
  isOpen,
  setIsOpen,
  fadeAnim,
  handleSubmitSearch,
  manufacturerCascade, // 厂商型号
  deviceClassCascade,// 资产类型
  dataCenterTreeCascade,
  conditions
}, ref) => {
  const isDarkMode = useDarkMode()
  const locationRef = useRef();
  const assetStatusRef = useRef();
  const manufacturerRef = useRef();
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
    }
    if (!isOpen) {
      // 还原值
      manufacturerRef.current.handelSetState(conditions.manufacturer || {})
      deviceTypeRef.current.handelSetState(conditions.deviceType || {})
      assetStatusRef.current.handelSetState(conditions.assetStatus)
      locationRef.current.handelSetState(conditions.location || {})
    }
  }, [isOpen])


  const handleSubmit = () => {
    //
    conditions.location = locationRef.current.handleGetState()
    // 资产状态
    conditions.assetStatus = assetStatusRef.current.handleGetState()
    // 厂商型号
    conditions.manufacturer = manufacturerRef.current.handleGetState()
    // 资产类型
    conditions.deviceType = deviceTypeRef.current.handleGetState()
    // 赋值search
    handleSubmitSearch()
  }

  const handleReset = () => {
    manufacturerRef.current.handleClearState()
    deviceTypeRef.current.handleClearState()
    assetStatusRef.current.handleClearState()
    locationRef.current.handleClearState()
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
          <ScrollView style={{ height: height * 0.6 }}>
            <View style={styles.container}>

              <RadioPicker
                ref={assetStatusRef}
                title='资产状态'
                data={assetStatusData}
              />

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
                    paddingLeft: getWidthDp(30),
                  }}
                />
              </View>

              <View style={styles.deviceTypeView}>
                <Text style={[styles.title, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>资产类型</Text>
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
                  labelWidth3='34%'
                  labelSty={{
                    alignItems: 'flex-start',
                    paddingLeft: getWidthDp(30),
                  }}
                />
              </View>

              <ShelfPosition
                locationRef={locationRef}
                options={dataCenterTreeCascade}
                isOpen={isOpen}
              />

            </View>

          </ScrollView>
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

    zIndex: 9,
    flexDirection: 'row',
    borderTopColor: colors.grey5,
    borderTopWidth: 1,
  },
  selectedbg: {
    backgroundColor: colors.selectedbg
    // borderColor: colors.feishu9,
    // borderWidth: 1
  },
  noselectbg: {
    backgroundColor: colors.grey5,
    // borderColor: colors.grey5,
    // borderWidth: 1
  },
  title1: {
    fontSize: getFontDp(32),
    marginTop: getHeightDp(30)
  },
  title: {
    // fontWeight: '500',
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
    marginTop: getHeightDp(30),
    paddingRight: getWidthDp(10),
  },
  manufacturerSelectView: {
    flexDirection: 'row',
    marginTop: getHeightDp(15),

    borderWidth: 1,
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
    marginTop: getHeightDp(40),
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
  }

})