

import React, { useEffect, useState, useRef, forwardRef, useImperativeHandle } from 'react';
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
import { colors, commonSty } from '@config'
const { width, height } = Dimensions.get('window')
import { wdp, getHeightDp, getWidthDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { ModalBg } from '@components/Modal'

export default forwardRef(({
  isOpen,
  setIsOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  fadeAnim,
  handleSubmitSearch,
  cascade1, // 厂商型号
  cascade2 // 上架位置
}, ref) => {
  const baseRef1 = useRef();
  const baseRef2 = useRef();
  const conditions = useRef({})
  const [assetStatus, setAssetStatus] = useState('')
  const select1 = useRef({})
  const select2 = useRef({})
  const searchConditions = useRef({})
  const state = useRef({})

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
      baseRef2.current.handelSetState(searchConditions.current.select2 || {})
      setAssetStatus(state.current || null)
    }
  }, [isOpen])

  const handleClickBySelectSubmit1 = (selects) => {
    select1.current = selects
    const [{ id: id1 }, { name: name2 }] = selects
    conditions.current.manufacturerId = id1
    conditions.current.productName = name2
  }

  const handleClickBySelectSubmit2 = (selects) => {
    select2.current = selects
    conditions.current.deviceType = selects.filter(s => s.name).map(it => it.id).join('-')
  }

  const handleSubmit = () => {
    handleSubmitSearch(conditions.current)
    searchConditions.current.select1 = select1.current
    searchConditions.current.select2 = select2.current
    state.current = assetStatus
  }

  const handleReset = () => {
    baseRef1.current.handleClear()
    baseRef2.current.handleClear()
    conditions.current.deviceType = undefined
    conditions.current.manufacturerId = undefined
    conditions.current.productName = undefined
    conditions.current.assetStatus = undefined
    setAssetStatus(null)

    searchConditions.current.select1 = {}
    searchConditions.current.select2 = {}
    select1.current = {}
    select2.current = {}
    state.current = null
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
        <View >
          <View style={{
            marginHorizontal: getWidthDp(16),
            flex: 10,
            paddingLeft: getWidthDp(20),
            paddingRight: getWidthDp(20),
          }}>

            <Text style={[styles.title1]}>资产状态</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                // marginTop: getHeightDp(30)
              }}>
              {[{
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
                .map(({ name, id }) =>
                  <TouchableOpacity key={id} onPress={() => {

                    if (id === assetStatus) {
                      setAssetStatus(null)
                      conditions.current.assetStatus = undefined
                    } else {
                      setAssetStatus(id)
                      conditions.current.assetStatus = id
                    }
                  }}>
                    <View style={[
                      assetStatus === id ?
                        commonSty.gjcascadeselectbydiv : commonSty.gjcascadenoselectbydiv,
                      {
                        width: getWidthDp(200),
                        height: getHeightDp(60),
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginTop: getHeightDp(30)
                      }]}>
                      <Text
                        style={assetStatus === id ?
                          commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText}
                      >
                        {name}</Text>
                      {assetStatus === id ? (<Icon name="ios-checkmark-circle" size={getFontDp(30)} style={{ color: colors.feishu7, position: 'absolute', bottom: 0, right: 0 }}></Icon>) :
                        (null)}

                    </View>
                  </TouchableOpacity>
                )}
              <View style={{
                width: wdp(200),
                height: getHeightDp(60),
              }}></View>
            </View>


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
                  paddingLeft: getWidthDp(30),
                }}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
            }}>
              <Text style={[styles.title]}>资产类型</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef2.current.handleClear()
                  conditions.current.deviceType = undefined
                  searchConditions.current.select2 = {}
                  select2.current = {}
                }}
                size={getFontDp(30)}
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
                ref={baseRef2}
                isOpen={isOpen}
                selectColor={''}
                options={cascade2}
                handleClickBySelectSubmit={handleClickBySelectSubmit2}
                labelWidth1='33%'
                labelWidth2='33%'
                labelWidth3='33%'
                labelSty={{
                  alignItems: 'flex-start',
                  paddingLeft: getWidthDp(30),
                  // backgroundColor: 'red'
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