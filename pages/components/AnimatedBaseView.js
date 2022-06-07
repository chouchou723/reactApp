
import React, {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle
} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { Text } from 'react-native-elements';
import colors from '../config/colors'
import { hdp, wdp } from '../../size'
import commonSty from '../config/commonSty';
import { colorsDark } from 'react-native-elements/dist/config';

const CommonBySty = ({ screenStyle, children }) => {
  if (screenStyle) {
    return <View>{children}</View>
  }
  return children
}

const RenderItem = ({
  isOpen,
  data,
  selectItem,
  handleClick,
  label,
  value,
  height,
  screenStyle,
  labelWidth,
  labelSty
}) => {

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



  if (isOpen && Array.isArray(data) && data.length > 0) {
    return (
      <ScrollView style={[{
        height: height,
        width: '98%',
        borderRadius: 10,
      }]}>
        {data.map((it, index) =>
          <TouchableOpacity
            key={index}
            onPress={() => {
              handleClick(it)
            }}
          >
            <View
              style={[
                handleSelectBgColor(selectItem, it),
                {
                  marginHorizontal: 1,
                  // width: 80,
                  width: labelWidth,
                  // backgroundColor: 'red',
                  ...labelSty
                },
              ]}
            >
              <Text style={handleSelectTextColor(selectItem, it)} numberOfLines={1}>
                {it[label]}
              </Text>
            </View>
          </TouchableOpacity>
        )
        }
      </ScrollView >
    )
  }
  return null

}

const IsArr = (arr) => {
  if (Array.isArray(arr) && arr.length > 0) {
    return true
  }
  return false
}

export default forwardRef(({
  height,
  isOpen,
  label = 'name',
  value = 'id',
  children = 'list',
  options,
  handSelectSubmit,
  clearSelectedItem,
  handleClickBySelectSubmit,
  screenStyle = false, // 筛选样式
  labelWidth1 = wdp(80),
  labelWidth2 = wdp(80),
  labelWidth3 = wdp(80),
  labelWidth4 = wdp(80),
  labelSty = {}
}, ref) => {

  const [selectItem, setSelectItem] = useState({})
  const [selectItem1, setSelectItem1] = useState({})
  const [selectItem2, setSelectItem2] = useState({})
  const [selectItem3, setSelectItem3] = useState({})

  const [list1, setList1] = useState([])
  const [list2, setList2] = useState([])
  const [list3, setList3] = useState([])

  useEffect(() => {
    if (selectItem[label] && !IsArr(selectItem[children])) {
      setList1([])
      setList2([])
      setList3([])
      handSelectSubmit && handSelectSubmit([selectItem])
    }
    if (selectItem[label] && selectItem1[label] && !IsArr(selectItem1[children])) {
      setList2([])
      setList3([])
      handSelectSubmit && handSelectSubmit([selectItem, selectItem1])
    }
    if (selectItem[label] && selectItem1[label] && selectItem2[label] && !IsArr(selectItem2[children])) {
      setList3([])
      handSelectSubmit && handSelectSubmit([selectItem, selectItem1, selectItem2])
    }
    if (selectItem[label] && selectItem1[label] && selectItem2[label] && selectItem3[label] && !IsArr(selectItem3[children])) {
      handSelectSubmit && handSelectSubmit([selectItem, selectItem1, selectItem2, selectItem3])
    }
    // new
    if (selectItem[label] || selectItem1[label] || selectItem2[label] || selectItem3[label]) {
      handleClickBySelectSubmit && handleClickBySelectSubmit([selectItem, selectItem1, selectItem2, selectItem3])
    }


  }, [selectItem[label], selectItem1[label], selectItem2[label], selectItem3[label]])


  const handleClear = () => {
    setSelectItem && setSelectItem({})
    setSelectItem1 && setSelectItem1({})
    setSelectItem2 && setSelectItem2({})
    setSelectItem3 && setSelectItem3({})
    setList1 && setList1([])
    setList2 && setList2([])
    setList3 && setList3([])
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

      clearSelectedItem && clearSelectedItem()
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

  const w = {
    0: labelWidth1,
    1: labelWidth2,
    2: labelWidth3,
    3: labelWidth4
  }
  return (
    <View style={{
      width: '100%',
      flexDirection: 'row',
      // justifyContent: 'space-between',
    }}>
      {
        [
          { selectItem: selectItem, data: options, handleClick: handleClick },
          { selectItem: selectItem1, data: list1, handleClick: handleClick1 },
          { selectItem: selectItem2, data: list2, handleClick: handleClick2 },
          { selectItem: selectItem3, data: list3, handleClick: handleClick3 },
        ].map(({ selectItem, data, handleClick }, index) => {
          if (!Array.isArray(data) || data.length < 1) {
            return null
          }
          return <CommonBySty screenStyle={screenStyle}>
            <RenderItem
              isOpen={isOpen}
              selectItem={selectItem}
              data={data}
              handleClick={handleClick}
              label={label}
              value={value}
              height={height}
              screenStyle={screenStyle}
              labelWidth={w[index]}
              labelSty={labelSty}
            />
          </CommonBySty>
        })
      }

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