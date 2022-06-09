import React, { useEffect, useState, useRef, forwardRef, useImperativeHandle } from 'react';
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
import colors from '../../../config/colors'
const { width, height } = Dimensions.get('window')
import { getWidthDp, getHeightDp } from '../../../../size'
import AnimatedBaseView from '../../../components/AnimatedBaseView';
import ModalBg from '../../../components/ModalBg'

export default forwardRef(({
  isOpen,
  setIsOpen,
  fadeAnim,
  handleSubmitSearch,
  handleSubmitReset,
  cascade1, // 厂商型号
  cascade3 // 上架位置
}, ref) => {
  const baseRef1 = useRef();
  const baseRef2 = useRef();
  const conditions = useRef({})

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
      //  handleReset()
    }
  }, [isOpen])

  const handleClickBySelectSubmit1 = (selects) => {
    const [{ id: id1 }, { name: name2 }] = selects
    conditions.current.manufacturerId = id1
    conditions.current.productName = name2
  }

  const handleClickBySelectSubmit3 = (selects) => {
    const [{ id: gid }, { id: fid }, { id: pid }] = selects
    conditions.current.gid = gid
    conditions.current.fid = fid
    conditions.current.pid = pid
  }

  const handleSubmit = () => {
    handleSubmitSearch(conditions.current)
  }

  const handleReset = () => {
    baseRef1.current.handleClear()
    baseRef2.current.handleClear()
    conditions.current.gid = undefined
    conditions.current.fid = undefined
    conditions.current.pid = undefined
    conditions.current.manufacturerId = undefined
    conditions.current.productName = undefined
    // handleSubmitReset()
  }
  useImperativeHandle(ref, () => ({
    handleReset,
  }));
  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? height * 0.68 : 0 },
          { top: fadeAnim }
        ]}
      >
        <View style={{ height: height * 0.68, width: '100%' }}>
          <View style={{ marginHorizontal: getWidthDp(16), marginTop: getHeightDp(15), flex: 10 }}>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
            }}>
              <Text style={[styles.title]}>厂商型号</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef1.current.handleClear()
                  conditions.current.manufacturerId = undefined
                  conditions.current.productName = undefined
                }}
                size={15}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: getHeightDp(15),
              borderColor: colors.grey5,
              borderWidth: 1,
            }}>
              <AnimatedBaseView
                //  labelWidth1={getWidthDp(150)}
                screenStyle={true}
                ref={baseRef1}
                height={getHeightDp(180)}
                isOpen={isOpen}
                selectColor={''}
                options={cascade1}
                handleClickBySelectSubmit={handleClickBySelectSubmit1}
                labelWidth1='33%'
                labelWidth2='67%'
                labelSty={{
                  alignItems: 'flex-start',
                  paddingLeft: getWidthDp(60),
                  // backgroundColor: 'red'
                }}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
            }}>
              <Text style={[styles.title]}>上架位置</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef2.current.handleClear()
                  conditions.current.gid = undefined
                  conditions.current.fid = undefined
                  conditions.current.fid = undefined
                }}
                size={15}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: 15,
              borderColor: colors.grey5,
              borderWidth: 1,
            }}>
              <AnimatedBaseView
                screenStyle={true}
                ref={baseRef2}
                height={getHeightDp(180)}
                isOpen={isOpen}
                selectColor={''}
                options={cascade3}
                handleClickBySelectSubmit={handleClickBySelectSubmit3}
                labelWidth1='33%'
                labelWidth2='33%'
                labelWidth3='33%'
                labelSty={{
                  alignItems: 'flex-start',
                  paddingLeft: getWidthDp(60),
                  //backgroundColor: 'red'
                }}
              />
            </View>
          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flex: 1
          }}>
            <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
              <View style={{
                flex: 1,
                backgroundColor: 'rgba(52,123,255,0.2)',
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
    borderTopWidth: 1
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
  title: {
    // fontWeight: 'bold'
    fontSize: 14
  },
  datepicks: {
    flexDirection: 'row',
    height: getHeightDp(110),
    flex: 5,
    justifyContent: 'space-between'
  }

})