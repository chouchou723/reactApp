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
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '@config'
const { width, height } = Dimensions.get('window')
import { getHeightDp, getWidthDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { ModalBg } from '@components/Modal'
import RadioPicker from '@/components/Select/RadioPicker';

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
  deviceClassCascade,// 上架位置
  conditions
}, ref) => {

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
      fade(0, 500)
    } else {
      fade(-height, 0)
    }
    if (!isOpen) {
      // 还原值
      manufacturerRef.current.handelSetState(conditions.manufacturer || {})
      deviceTypeRef.current.handelSetState(conditions.deviceType || {})
      assetStatusRef.current.handelSetState(conditions.assetStatus)
    }
  }, [isOpen])


  const handleSubmit = () => {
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
  }

  useImperativeHandle(ref, () => ({
    handleReset,
  }));

  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? 'auto' : 0 },
          { top: fadeAnim }
        ]}
      >
        <View>
          <View style={{
            marginHorizontal: getWidthDp(16),
            flex: 10,
            paddingLeft: getWidthDp(20),
            paddingRight: getWidthDp(20),
          }}>


            <RadioPicker
              ref={assetStatusRef}
              title='资产状态'
              data={assetStatusData}
            />

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
              paddingRight:getWidthDp(10),
            }}>
              <Text style={[styles.title]}>厂商型号</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  manufacturerRef.current.handleClearState()
                }}
                size={getFontDp(35)}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: getHeightDp(30),
              borderColor: colors.blue100,
              borderWidth: 1,
            }}>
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

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
              paddingRight:getWidthDp(10),
            }}>
              <Text style={[styles.title]}>资产类型</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  deviceTypeRef.current.handleClearState()
                }}
                size={getFontDp(35)}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: getHeightDp(15),
              borderColor: colors.blue100,
              borderWidth: 1,
            }}>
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
          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flex: 1,
            marginTop: getHeightDp(80),
            height: getHeightDp(90)
          }}>
            <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
              <View style={{
                flex: 1,
                backgroundColor: colors.blue100,
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <Text style={{ color: colors.primary }}>重置</Text>
              </View>
            </TouchableOpacity>
            <TouchableHighlight
              activeOpacity={0.6}
              underlayColor="#DDDDDD"
              onPress={handleSubmit}
              style={{ flex: 1 }}
            >
              <View style={{
                flex: 1,
                backgroundColor: colors.primary,
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <Text style={{ color: '#fff' }}>确定</Text>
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
    backgroundColor: '#e0ffff',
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
  }

})