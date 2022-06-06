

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
  TouchableHighlight
} from 'react-native';
import { Text, Chip, Button, Card } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../size'
import AnimatedBaseView from './AnimatedBaseView';
import DatePicker from './DatePicker';
import commonSty from '../config/commonSty';



export default ({
  isOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  fadeAnim,
  handleSubmitSearch,
  handleSubmitReset
}) => {
  const baseRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();
  const deviceType = useRef(null)
  const [gjType, setgjType] = useState(null)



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
    const startDate = startDateRef.current.handleSubmit()
    const endDate = endDateRef.current.handleSubmit()
    handleSubmitSearch(gjType, deviceType.current, startDate, endDate)
  }

  const handleReset = () => {
    setgjType(null)
    baseRef.current.handleClear()
    deviceType.current = null
    startDateRef.current.handleClear()
    endDateRef.current.handleClear()
    handleSubmitReset()
  }


  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? height * 0.6 : 0 },
          { top: fadeAnim }
        ]}
      >
        <View style={{ height: height * 0.6, width: '100%' }}>
          <View style={{ margin: 10, flex: 10 }}>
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

                      gjType === id ?
                        commonSty.cascadeselectbydiv : commonSty.cascadenoselectbydiv,
                      {
                        width: wdp(100),
                        height: hdp(30),
                        //  borderRadius: 10,
                        justifyContent: 'center',
                        alignItems: 'center'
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
              <Icon onPress={() => {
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
              borderWidth: 1
            }}>
              <AnimatedBaseView
                screenStyle={true}
                ref={baseRef}
                height={hdp(110)}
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
              <Icon onPress={() => {
                startDateRef.current.handleClear()
                endDateRef.current.handleClear()
              }}
                size={15}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 10,
              height: 110,
              borderColor: colors.grey4,
              borderWidth: 1
            }}>

              <View style={{ width: '45%', }}>
                <DatePicker ref={startDateRef} />
              </View>

              <View style={{
                width: '10%',
                justifyContent: 'center',
                alignItems: 'center',
                // backgroundColor: colors.grey5
              }}>

                <Icon
                  name='chevron-forward-outline'
                  size={12}
                  color='#696969'
                />
              </View>

              <View style={{ width: '45%' }}>
                <DatePicker ref={endDateRef} />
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