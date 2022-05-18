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


export default ({
  name,
  isOpen,
  setIsOpen,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  handSelectSubmit,
  menuLevel
}) => {


  const [selectItem, setSelectItem] = useState({})
  const [selectItem1, setSelectItem1] = useState({})
  const [selectItem2, setSelectItem2] = useState({})
  const [selectItem3, setSelectItem3] = useState({})

  const [list1, setList1] = useState([])
  const [list2, setList2] = useState([])
  const [list3, setList3] = useState([])

  // const [selectWidth, setSelectWidth] = useState('20%')

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const handleReset = () => {
    // setSelectItem({})
    // setSelectItem1({})
    // setSelectItem2({})
    // setSelectItem3({})
    // setList1([])
    // setList2([])
    // setList3([])
  }

  // useEffect(() => {
  //   console.log('options?.length', !!options?.length)
  //   console.log('list1?.length', !!list1?.length)
  //   console.log('list2?.length', !!list2?.length)
  //   console.log('list3?.length', !!list3?.length)
  //   const len = !!options?.length + !!list1?.length + !!list2?.length + !!list3?.length
  //   if (len === 1) {
  //     setSelectWidth('100%')
  //   } else if (len === 2) {
  //     setSelectWidth('50%')
  //   } else if (len === 3) {
  //     setSelectWidth('30%')
  //   } else if (len === 4) {
  //     setSelectWidth('20%')
  //   }
  // }, [
  //   options?.length,
  //   list1?.length,
  //   list2?.length,
  //   list3?.length,
  // ])

  // console.log('selectWidth', selectWidth)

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
      handleReset()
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

  const handleClick2 = (key) => {
    setSelectItem2(item)
    const list = list2.find(obj => obj[value] === item[value])
    setList3(list[children])

    if (item[value] !== selectItem2[value]) {
      setSelectItem3({})
    }
  }
  const handleClick3 = (key) => {
    setSelectItem3(item)
    // const list = list2.find(obj => obj.value === key)
    // setList3(list.children)
  }

  const handleSelectBgColor = (sk, v) => {
    return sk === v ? styles.selected : {}
  }

  const handleSelectTextColor = (sk, v) => {
    return sk === v ? { color: colors.feishu4 } : {}
  }

  return (
    <>
      <View style={{ zIndex: 2 }}>
        <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
          <View style={styles.menuTitle} >
            <Text style={{ color: '#696969', marginRight: 2 }}>{name}</Text>
            <Icon
              name={isOpen ? 'caret-down' : 'caret-up'}
              size={12}
              color='#696969'
            />
          </View>
        </TouchableOpacity>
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
                      style={[styles.selectItem, handleSelectBgColor(it, value)]}
                    >
                      <Text style={handleSelectTextColor(selectItem3, it)}>{it[label]}</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </ScrollView> : null
          }

        </Animated.View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  menuTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectView: {
    width: width,
    backgroundColor: 'white',
    position: 'relative',
    left: 0,
    flexDirection: 'row'
  },
  selectItem: {
    padding: 5
  },
  selected: {
    backgroundColor: colors.grey5,
  }
})