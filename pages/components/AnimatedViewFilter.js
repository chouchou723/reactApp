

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
import colors from '../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../size'
import AnimatedBaseView from './AnimatedBaseView';
import commonSty from '../config/commonSty';
import DatePicker from 'react-native-date-picker'
import moment from 'moment'
import { Background } from '@react-navigation/elements';

export default ({
  isOpen,
  setIsOpen4,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  fadeAnim,
  handleSubmitSearch,
  handleSubmitReset
}) => {
  const baseRef = useRef();
  const deviceType = useRef(null)
  const [gjType, setgjType] = useState(null)

  const [date1, setDate1] = useState(new Date())
  const [date2, setDate2] = useState(new Date())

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

  const handleClickBySelectSubmit = (obj) => {
    deviceType.current = obj
  }

  const handleSubmit = () => {
    const startDate = moment(date1).format('YYYY-MM-DD');
    const endDate = moment(date2).format('YYYY-MM-DD');
    handleSubmitSearch(gjType, deviceType.current, startDate, endDate)
  }

  const handleReset = () => {
    setgjType(null)
    baseRef.current.handleClear()
    deviceType.current = null
    handleSubmitReset()
  }

  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? height * 0.65 : 0 },
          { top: fadeAnim }
        ]}
      >
        <View style={{ height: height * 0.65, width: '100%' }}>
          <View style={{ margin: wdp(15), flex: 10 }}>
            <Text style={[styles.title, { marginTop: 10 }]}>告警级别</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 10
              }}>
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

                      gjType === id ?
                        commonSty.cascadeselectbydiv : commonSty.cascadenoselectbydiv,
                      {
                        width: wdp(100),
                        height: hdp(30),
                        //  borderRadius: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: colors.grey5
                      }]}>
                      <Text
                        style={gjType === id ?
                          commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText}
                      >
                        {name}</Text>
                    </View>
                  </TouchableOpacity>
                )}
            </View>


            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 10,

            }}>
              <Text h5 style={[styles.title]}>设备类型</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef.current.handleClear()
                }}
                size={15}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: 10,
              borderColor: colors.grey4,
              borderWidth: 1,
            }}>
              <AnimatedBaseView
                screenStyle={true}
                ref={baseRef}
                height={hdp(90)}
                isOpen={isOpen}
                selectColor={''}
                options={options}
                handleClickBySelectSubmit={handleClickBySelectSubmit}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 10,
            }}>
              <Text h5 style={[styles.title]}>发生时间</Text>
            </View>

            <View style={{
              marginTop: 10,
              flexDirection: 'row',
              justifyContent: 'space-evenly',
              height: hdp(150) * 0.7
            }}>

              <View
                key={1}
                style={{
                  transform: [{ scale: 0.65 }],
                  alignSelf: 'center'
                  // borderColor: colors.grey4,
                  // borderWidth: 1
                }}>
                <DatePicker
                  date={date1}
                  onDateChange={setDate1}
                  mode='date'
                  locale='zh-Hans'
                  style={{ height: hdp(150), width: wdp(230) }}
                />
              </View>

              <View
                style={{
                  height: hdp(150 * 0.65),
                  width: wdp(20),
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


              <View
                key={2}
                style={{
                  transform: [{ scale: 0.65 }],
                  alignSelf: 'center'
                  // borderColor: colors.grey4,
                  // borderWidth: 1
                }}>
                <DatePicker
                  date={date2}
                  onDateChange={setDate2}
                  mode='date'
                  locale='zh-Hans'
                  style={{ height: hdp(150), width: wdp(230) }}
                />
              </View>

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
            onPress={() => setIsOpen4(false)}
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
            <View
            //  onPress={() => setIsOpen4(true)}
            // style={{
            //   flex: 1,
            //   width: Dimensions.get('screen').width,
            //   height: Dimensions.get('screen').height,
            //   position: 'absolute',
            //   // backgroundColor:'red',
            //   backgroundColor: '#10101099',
            // }}
            >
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
    //  fontWeight: 700

  },
  datepicks: {
    flexDirection: 'row',
    height: hdp(110),
    flex: 5,
    justifyContent: 'space-between'
  }

})