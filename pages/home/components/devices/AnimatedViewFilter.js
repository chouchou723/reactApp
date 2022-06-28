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
import { colors } from '@config'
const { width, height } = Dimensions.get('window')
import { getWidthDp, getHeightDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { ModalBg } from '@components/Modal'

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
  const select1 = useRef({})
  const select3 = useRef({})
  const searchConditions = useRef({})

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
    if (!isOpen) {
      // 还原值
      baseRef1.current.handelSetState(searchConditions.current.select1 || {})
      baseRef2.current.handelSetState(searchConditions.current.select3 || {})
    }
  }, [isOpen])

  const handleClickBySelectSubmit1 = (selects) => {
    select1.current = selects
    const [{ id: id1 }, { name: name2 }] = selects
    conditions.current.manufacturerId = id1
    conditions.current.productName = name2
  }

  const handleClickBySelectSubmit3 = (selects) => {
    select3.current = selects
    const [{ id: gid }, { id: fid }, { id: pid }] = selects
    conditions.current.gid = gid
    conditions.current.fid = fid
    conditions.current.pid = pid
  }

  const handleSubmit = () => {
    handleSubmitSearch(conditions.current)
    searchConditions.current.select1 = select1.current
    searchConditions.current.select3 = select3.current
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
    searchConditions.current.select1 = {}
    searchConditions.current.select3 = {}
    select1.current = {}
    select3.current = {}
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

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(20),
            }}>
              <Text style={[styles.title]}>厂商型号</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef1.current.handleClear()
                  conditions.current.manufacturerId = undefined
                  conditions.current.productName = undefined

                  searchConditions.current.select1 = {}
                  select1.current = {}
                }}
                size={getFontDp(30)}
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
                //  labelWidth1={getWidthDp(150)}
                screenStyle={true}
                ref={baseRef1}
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
                  searchConditions.current.select3 = {}
                  select3.current = {}
                }}
                size={getFontDp(30)}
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
                ref={baseRef2}
                isOpen={isOpen}
                selectColor={''}
                options={cascade3}
                handleClickBySelectSubmit={handleClickBySelectSubmit3}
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
    // paddingLeft: getWidthDp(20),
    // paddingRight: getWidthDp(20),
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