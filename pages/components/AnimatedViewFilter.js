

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
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../size'
import AnimatedBaseView from './AnimatedBaseView';
import DatePicker from './DatePicker';

const y = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030]
const m = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]


export default ({
  isOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  menuLevel,
  fadeAnim,
  handleSubmitSearch,
  handleSubmitReset
}) => {
  const baseRef = useRef();
  const deviceType = useRef(null)
  const [handleType, setHandleType] = useState(null)
  const [gjType, setgjType] = useState(null)

  const [y1, sety1] = useState(null)
  const [m1, setm1] = useState(null)
  const [d1, setd1] = useState(null)
  const [y2, sety2] = useState(null)
  const [m2, setm2] = useState(null)
  const [d2, setd2] = useState(null)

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

  const handSelectSubmit = () => {

  }

  const clearSelectedItem = () => {

  }

  const handleClickBySelectSubmit = (obj) => {
    deviceType.current = obj
  }

  const handleSubmit = () => {
    const startDate = y1 && m1 && d1 ? y1 + '-' + m1 + '-' + d1 : null
    const endDate = y2 && m2 && d2 ? y2 + '-' + m2 + '-' + d2 : null
    handleSubmitSearch(handleType, gjType, deviceType.current, startDate, endDate)
  }

  const handleReset = () => {
    setHandleType(null)
    setgjType(null)
    baseRef.current.handleClear()
    deviceType.current = null
    handleClearGroup1()
    handleClearGroup2()
    handleSubmitReset()
  }

  const handleClearGroup1 = () => {
    sety1(null)
    setm1(null)
    setd1(null)
  }
  const handleClearGroup2 = () => {
    sety2(null)
    setm2(null)
    setd2(null)
  }
  return (
    <>
      {
        isOpen || true ?
          <Animated.View
            style={[
              styles.selectView,
              { height: isOpen ? height * 0.7 : 0 },
              { top: fadeAnim }
            ]}
          >
            <View style={{ height: height * 0.7, width: '100%' }}>
              <View style={{ margin: 10, flex: 10 }}>
                <Text style={styles.title}>处理级别</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                  {[
                    { name: '待处理', id: 'untreated' },
                    { name: '已处理', id: 'processed' },
                    { name: '已屏蔽', id: 'masked' }
                  ].map(({ name, id }) =>
                    <TouchableOpacity key={id} onPress={() => {
                      if (id === handleType) {
                        setHandleType(null)
                      } else {
                        setHandleType(id)
                      }
                    }}>
                      <View style={[
                        handleType === id ? styles.selectedbg : styles.noselectbg,
                        {
                          width: 100,
                          height: 30,
                          borderRadius: 10,
                          justifyContent: 'center',
                          alignItems: 'center'
                        }]}>
                        <Text
                          style={handleType === id ? styles.selectText : styles.noselectText}>
                          {name}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  )}
                </View>

                <Text style={[styles.title, { marginTop: 10 }]}>告警级别</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                  {[{ name: "严重", id: 'Critical' },
                  { name: "警告", id: 'Warning' },
                  { name: "轻微", id: 'Minor' }]
                    .map(({ name, id }) =>
                      <TouchableOpacity key={id} onPress={() => {
                        if (id === gjType) {
                          setgjType(null)
                        } else {
                          setgjType(id)
                        }
                      }}>
                        <View style={[
                          gjType === id ? styles.selectedbg : styles.noselectbg,
                          {
                            width: 100,
                            height: 30,
                            borderRadius: 10,
                            justifyContent: 'center',
                            alignItems: 'center'
                          }]}>
                          <Text
                            style={gjType === id ? styles.selectText : styles.noselectText}
                          >
                            {name}</Text>
                        </View>
                      </TouchableOpacity>
                    )}
                </View>

                <Text style={[styles.title, { marginTop: 10 }]}>设备类型</Text>
                <View style={{ flexDirection: 'row', marginTop: 10 }}>
                  <AnimatedBaseView
                    screenStyle={true}
                    ref={baseRef}
                    height={110}
                    isOpen={isOpen}
                    selectColor={''}
                    options={options}
                    handSelectSubmit={handSelectSubmit}
                    menuLevel={4}
                    clearSelectedItem={clearSelectedItem}
                    handleClickBySelectSubmit={handleClickBySelectSubmit}
                  />
                </View>
                <Text h5 style={[styles.title, { marginTop: 10 }]}>发生时间</Text>

                <View style={{
                  flexDirection: 'row',
                  // justifyContent: 'space-between',
                  marginTop: 10
                }}>

                  <View style={styles.datepicks}>
                    <View><DatePicker data={y} curDate={y1} setCurDate={sety1} handleClearGroup1={handleClearGroup1} /></View>
                    <View><DatePicker data={m} curDate={m1} setCurDate={setm1} /></View>
                    <View><DatePicker data={d} curDate={d1} setCurDate={setd1} /></View>
                  </View>

                  <View style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 110,
                  }}>
                    <Text>到</Text>
                  </View>

                  <View style={styles.datepicks}>
                    <View><DatePicker data={y} curDate={y2} setCurDate={sety2} handleClearGroup2={handleClearGroup2} /></View>
                    <View><DatePicker data={m} curDate={m2} setCurDate={setm2} /></View>
                    <View><DatePicker data={d} curDate={d2} setCurDate={setd2} /></View>
                  </View>
                </View>

              </View>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                flex: 1
              }}>

                <TouchableOpacity onPress={handleSubmit} style={{ flex: 1 }}>
                  <View style={{
                    flex: 1,
                    backgroundColor: colors.grey4,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <Text>确定</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
                  <View style={{
                    flex: 1,
                    backgroundColor: colors.grey5,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <Text>重置</Text>
                  </View>
                </TouchableOpacity>

              </View>
            </View>

          </Animated.View> : null
      }
      {
        isOpen ?
          <View
            style={{
              width: width,
              height: height,
              position: 'absolute',
              backgroundColor: colors.grey4,
              opacity: 0.2,
              zIndex: 2
            }}>
          </View> : null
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
    flexDirection: 'row'
  },
  selectItem: {
    padding: hdp(5)
  },
  selectText: {
    color: colors.feishu7,
  },
  noselectText: {
    color: 'black',
  },
  selectedbg: {
    backgroundColor: '#e0ffff',
  },
  noselectbg: {
    backgroundColor: colors.grey5,
  },
  title: {
    //  fontWeight: 700
  },
  datepicks: {
    flexDirection: 'row',
    height: 110,
    flex: 5,
    justifyContent: 'space-between'
  }

})