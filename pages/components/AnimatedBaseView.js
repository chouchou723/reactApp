
import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { Text } from 'react-native-elements';
import colors from '../config/colors'
import { hdp } from '../../size'
import commonSty from '../config/commonSty';

export default forwardRef(({
  height,
  isOpen,
  label = 'name',
  value = 'id',
  children = 'list',
  options,
  handSelectSubmit,
  menuLevel,
  clearSelectedItem,
  handleClickBySelectSubmit,
  screenStyle = false // 筛选样式
}, ref) => {

  const [selectItem, setSelectItem] = useState({})
  const [selectItem1, setSelectItem1] = useState({})
  const [selectItem2, setSelectItem2] = useState({})
  const [selectItem3, setSelectItem3] = useState({})

  const [list1, setList1] = useState([])
  const [list2, setList2] = useState([])
  const [list3, setList3] = useState([])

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
    // new
    if (selectItem[label] || selectItem1[label] || selectItem2[label] || selectItem3[label]) {
      handleClickBySelectSubmit && handleClickBySelectSubmit([selectItem, selectItem1, selectItem2, selectItem3])
    }

  }, [selectItem[label], selectItem1[label], selectItem2[label], selectItem3[label]])

  const handleClear = () => {
    setSelectItem({})
    setSelectItem1({})
    setSelectItem2({})
    setSelectItem3({})
  }

  useImperativeHandle(ref, () => ({
    handleClear,
  }));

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
    if (screenStyle) {
      return sk[value] === v[value] ? commonSty.cascadeselectbydiv : commonSty.cascadenoselectbydiv
    } else {
      return sk[value] === v[value] ? commonSty.commonselectbydiv : commonSty.commonnoselectbydiv
    }
  }

  const handleSelectTextColor = (sk, v) => {
    if (screenStyle) {
      return sk[value] === v[value] ? commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText
    } else {
      return sk[value] === v[value] ? commonSty.commonselectbytext : commonSty.commonnoselectbytext
    }
  }

  return (
    <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
      <View>
        {
          isOpen && Array.isArray(options) && options.length > 0 ?
            <ScrollView style={{ height: height, width: '100%' }}>
              {options.map((it, index) =>
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    handleClick(it)
                  }}
                >
                  <View
                    style={handleSelectBgColor(selectItem, it)}
                  >
                    <Text style={handleSelectTextColor(selectItem, it)}>
                      {it[label]}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            </ScrollView>
            : null
        }
      </View>
      <View>
        {
          isOpen && Array.isArray(list1) && list1.length > 0 ?
            <ScrollView style={{ height: height, width: '100%' }}>
              {
                list1.map((it, index) => {
                  return <TouchableOpacity
                    key={index}
                    onPress={() => {
                      handleClick1(it)
                    }}
                  >
                    <View
                      style={[styles.selectItem, handleSelectBgColor(selectItem1, it)]}
                    >
                      <Text style={handleSelectTextColor(selectItem1, it)}>{it[label]}</Text>
                    </View>
                  </TouchableOpacity>
                }

                )}
            </ScrollView> : null
        }
      </View>
      <View>
        {
          isOpen && Array.isArray(list2) && list2.length > 0 ?
            <ScrollView style={{ height: height, width: '100%' }}>
              {list2.map((it, index) =>
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    handleClick2(it)
                  }}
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
      </View>
      <View>
        {
          isOpen && Array.isArray(list3) && list3.length > 0 ?
            <ScrollView style={{ height: height, width: '100%' }}>
              {list3.map((it, index) =>
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    handleClick3(it)
                  }}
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
      </View>
    </View>
  )
})

const styles = StyleSheet.create({
  selectItem: {
    padding: hdp(5)
  },
  selected: {
    backgroundColor: colors.grey5,
  }
})