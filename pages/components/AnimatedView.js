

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
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../size'

export default ({
  isOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  handSelectSubmit,
  menuLevel,
  fadeAnim,
  clearSelectedItem
}) => {

  const [selectItem, setSelectItem] = useState({})
  const [selectItem1, setSelectItem1] = useState({})
  const [selectItem2, setSelectItem2] = useState({})
  const [selectItem3, setSelectItem3] = useState({})

  const [list1, setList1] = useState([])
  const [list2, setList2] = useState([])
  const [list3, setList3] = useState([])

  console.log('selectItem', selectItem)
  console.log('selectItem1', selectItem1)
  console.log('selectItem2', selectItem2)
  console.log('selectItem3', selectItem3)
  console.log('options', options)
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

  useEffect(() => {
    if (menuLevel === 1 && selectItem[label]) {
      handSelectSubmit([selectItem])
    }
    if (menuLevel === 2 && selectItem[label] && selectItem1[label]) {
      handSelectSubmit([selectItem, selectItem1])
    }
    if (menuLevel === 3 && selectItem[label] && selectItem1[label] && selectItem2[label]) {
      handSelectSubmit([selectItem, selectItem1, selectItem2])
    }
    if (menuLevel === 4 && selectItem[label] && selectItem1[label] && selectItem2[label] && selectItem3[label]) {
      handSelectSubmit([selectItem, selectItem1, selectItem2, selectItem3])
    }

  }, [selectItem[label], selectItem1[label], selectItem2[label], selectItem3[label]])

  const handleClick = (item) => {
    setSelectItem(item)
    const list = options.find(obj => {
      return obj[value] === item[value]
    })

    setList1(list[children])

    if (item[value] !== selectItem[value]) {
      setSelectItem1({})
      setSelectItem2({})
      setSelectItem3({})
    } else {
      setSelectItem({})
      setSelectItem1({})
      setSelectItem2({})
      setSelectItem3({})
      clearSelectedItem()
    }

  }
  const handleClick1 = (item) => {
    setSelectItem1(item)
    const list = list1.find(obj => obj[value] === item[value])
    setList2(list[children])

    if (item[value] !== selectItem1[value]) {
      setSelectItem2({})
      setSelectItem3({})
    }
  }

  const handleClick2 = (item) => {
    setSelectItem2(item)
    const list = list2.find(obj => obj[value] === item[value])
    setList3(list[children])

    if (item[value] !== selectItem2[value]) {
      setSelectItem3({})
    }
  }
  const handleClick3 = (item) => {
    setSelectItem3(item)
    // const list = list2.find(obj => obj.value === key)
    // setList3(list.children)
  }

  const handleSelectBgColor = (sk, v) => {
    console.log('sk, v', sk, v)
    return sk[value] === v[value] ? styles.selected : {}
  }

  const handleSelectTextColor = (sk, v) => {

    return sk[value] === v[value] ? { color: colors.feishu4 } : {}
  }

  return (
    <>
      {
        isOpen ?
          <Animated.View
            style={[
              styles.selectView,
              { height: isOpen ? height / 2 : 0 },
              { top: fadeAnim }
            ]}
          >
            {Array.isArray(options) && options.length > 0 ?
              <ScrollView style={{ height: height / 2, width: '100%' }}>
                {options.map((it, index) =>
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleClick(it)}
                  >
                    <View
                      style={[styles.selectItem, handleSelectBgColor(selectItem, it)]}
                    >
                      <Text style={handleSelectTextColor(selectItem, it)}>{it[label]}</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </ScrollView> : null
            }

            {
              Array.isArray(list1) && list1.length > 0 ? <ScrollView style={{ height: height / 2, width: '100%' }}>
                {
                  list1.map((it, index) =>
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleClick1(it)}
                    >
                      <View
                        style={[styles.selectItem, handleSelectBgColor(selectItem1, it)]}
                      >
                        <Text style={handleSelectTextColor(selectItem1, it)}>{it[label]}</Text>
                      </View>
                    </TouchableOpacity>
                  )}
              </ScrollView> : null
            }
            {
              Array.isArray(list2) && list2.length > 0 ?
                <ScrollView style={{ height: height / 2, width: '100%' }}>
                  {list2.map((it, index) =>
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleClick2(it)}
                    >
                      <View
                        style={[styles.selectItem, handleSelectBgColor(selectItem2, it)]}
                      >
                        <Text style={handleSelectTextColor(selectItem2, it)}>{it[label]}</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                </ScrollView> : null
            }
            {
              Array.isArray(list3) && list3.length > 0 ?
                <ScrollView style={{ height: height / 2, width: '100%' }}>
                  {list3.map((it, index) =>
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleClick3(it)}
                    >
                      <View
                        style={[styles.selectItem, handleSelectBgColor(selectItem3, it)]}
                      >
                        <Text style={handleSelectTextColor(selectItem3, it)}>{it[label]}</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                </ScrollView> : null
            }

          </Animated.View> : null
      }
      {isOpen ?
        <View
          style={{
            width: width,
            height: height,
            position: 'absolute',
            backgroundColor: colors.grey4,
            opacity: 0.2,
            zIndex: 2
          }}>
        </View> : null}
    </>
  )
}

const styles = StyleSheet.create({
  selectView: {
    width: '100%',
    backgroundColor: 'white',
    zIndex: 9,
    flexDirection: 'row'
  },
  selectItem: {
    padding: hdp(5)
  },
  selected: {
    backgroundColor: colors.grey5,
  }
})