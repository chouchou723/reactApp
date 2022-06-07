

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
  ScrollView,
  TouchableHighlight,

} from 'react-native';
import { Text, Chip, Button, Card } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../../../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../../../size'
import AnimatedBaseView from '../../../components/AnimatedBaseView';
import commonSty from '../../../config/commonSty';
import DatePicker from 'react-native-date-picker'
import moment from 'moment'





export default ({
  isOpen,
  setIsOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  fadeAnim,
  handleSubmitSearch,
  handleSubmitReset,
  cascade1, // 厂商型号
  cascade3 // 上架位置
}) => {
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
    console.log('selects', selects)
    const [{ id: id1 }, { name: name2 }] = selects
    console.log('id1++', id1)
    conditions.current.manufacturerId = id1
    conditions.current.productName = name2
  }

  const handleClickBySelectSubmit3 = (selects) => {
    console.log('selects', selects)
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
    conditions.current.fid = undefined
    conditions.current.manufacturerId = undefined
    conditions.current.productName = undefined
    handleSubmitReset()
  }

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
          <View style={{ marginHorizontal: wdp(16), marginTop: hdp(15), flex: 10 }}>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: hdp(30),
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
              marginTop: 15,
              borderColor: colors.grey5,
              borderWidth: 1,
            }}>
              <AnimatedBaseView
                //  labelWidth1={wdp(150)}
                labelWidth2={wdp(150)}
                screenStyle={true}
                ref={baseRef1}
                height={hdp(90)}
                isOpen={isOpen}
                selectColor={''}
                options={cascade1}
                handleClickBySelectSubmit={handleClickBySelectSubmit1}
                labelSty={{
                  alignItems: 'flex-start',
                  marginLeft: 5,
                  // backgroundColor: 'red'
                }}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: hdp(30),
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
                height={hdp(90)}
                isOpen={isOpen}
                selectColor={''}
                options={cascade3}
                handleClickBySelectSubmit={handleClickBySelectSubmit3}
                labelSty={{
                  alignItems: 'flex-start',
                  marginLeft: 5,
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
          <TouchableOpacity
            onPress={() => setIsOpen(false)}
            style={{
              width: Dimensions.get('screen').width,
              height: Dimensions.get('screen').height,
              position: 'absolute',
              backgroundColor: colors.grey4,
              opacity: 0.8,
              zIndex: 2,
              flex: 1
            }}
          >
            <View>
            </View>
          </TouchableOpacity>
          : null
      }
    </>
  )
}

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
    padding: hdp(5)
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
    height: hdp(110),
    flex: 5,
    justifyContent: 'space-between'
  }

})