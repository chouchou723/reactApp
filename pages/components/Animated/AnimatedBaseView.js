
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle
} from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { Text } from 'react-native-elements';
import { colors, commonSty } from '@config';
import { getHeightDp } from '@size';
import { DynamicValue, useDarkMode } from 'react-native-dynamic';
import { getFontDp } from '@size';
const RenderItem = ({
  data,
  selectItem,
  handleClick,
  label,
  value,
  height,
  labelSty
}) => {
  const isDarkMode = useDarkMode()

  const handleSelectBgColor = (sk, v) => {
    return sk[value] === v[value] ? commonSty.cascadeselectbydiv : commonSty.cascadenoselectbydiv
  }

  const handleSelectTextColor = (sk, v) => {
    return sk[value] === v[value] ? commonSty.cascadeselectbyText : { fontSize: getFontDp(28), color: isDarkMode ? colors.pwhite : colors.pblack }
  }

  return (
    <ScrollView
      snapToInterval={getHeightDp(60)}
      style={[{
        height: height,
      }]}
      showsVerticalScrollIndicator={false}
    >
      {data?.map((it, index) => {

        return <TouchableOpacity
          key={index + 'aane'}
          onPress={() => {
            handleClick(it)
          }}
        >
          <View
            style={[
              handleSelectBgColor(selectItem, it),
              {
                ...labelSty,
              },
            ]}
          >
            <Text
              style={[handleSelectTextColor(selectItem, it),
              ]}
              numberOfLines={1}
            >
              {it[label]}
            </Text>
          </View>
        </TouchableOpacity>
      }

      )
      }
    </ScrollView >
  )
}

export default forwardRef(({
  height = getHeightDp(180),
  isOpen,
  label = 'name',
  value = 'id',
  children = 'list',
  options,
  labelWidth1 = '25%',
  labelWidth2 = '25%',
  labelWidth3 = '25%',
  labelWidth4 = '25%',
  labelSty = {}
}, ref) => {
  const isDarkMode = useDarkMode()

  const [selectItem, setSelectItem] = useState({})
  const [selectItem1, setSelectItem1] = useState({})
  const [selectItem2, setSelectItem2] = useState({})
  const [selectItem3, setSelectItem3] = useState({})

  const [list1, setList1] = useState([])
  const [list2, setList2] = useState([])
  const [list3, setList3] = useState([])

  const handelSetState = (item) => {
    if (!item) {
      return
    }
    setSelectItem(item[0] || {})

    setList1(item[0]?.list || [])
    setList2(item[1]?.list || [])
    setList3(item[2]?.list || [])

    setSelectItem1(item[1] || {})
    setSelectItem2(item[2] || {})
    setSelectItem3(item[3] || {})

  }

  const handleClearState = () => {
    setSelectItem && setSelectItem({})
    setSelectItem1 && setSelectItem1({})
    setSelectItem2 && setSelectItem2({})
    setSelectItem3 && setSelectItem3({})
    setList1 && setList1([])
    setList2 && setList2([])
    setList3 && setList3([])
  }

  const handleGetState = () => {
    return [selectItem, selectItem1, selectItem2, selectItem3]
  }

  useImperativeHandle(ref, () => ({
    handleClearState,
    handelSetState,
    handleGetState
  }));

  const handleClick = (item) => {
    setSelectItem(item)
    const list = options.find(obj => {
      return obj[value] === item[value]
    })

    setList1(list[children])

    if (item[value] === selectItem[value]) {
      setSelectItem({})
      setList1([])
    }
    setSelectItem1({})
    setSelectItem2({})
    setSelectItem3({})
    setList2([])
    setList3([])
  }

  const handleClick1 = (item) => {
    setSelectItem1(item)
    const list = list1.find(obj => obj[value] === item[value])
    setList2(list[children])

    if (item[value] === selectItem1[value]) {
      setSelectItem1({})
      setList2([])
    }
    setSelectItem2({})
    setSelectItem3({})
    setList3([])
  }

  const handleClick2 = (item) => {
    setSelectItem2(item)
    const list = list2.find(obj => obj[value] === item[value])
    setList3(list[children])

    if (item[value] === selectItem2[value]) {
      setSelectItem2({})
      setList3([])
    }
    setSelectItem3({})
  }

  const handleClick3 = (item) => {
    if (item[value] === selectItem3[value]) {
      setSelectItem3({})
    } else {
      setSelectItem3(item)
    }
  }

  const labelWidth = {
    0: labelWidth1,
    1: labelWidth2,
    2: labelWidth3,
    3: labelWidth4
  }

  return (
    <View style={{
      width: '100%',
      flexDirection: 'row',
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

          return <View key={index + "abv"} style={{
            minWidth: labelWidth[index]
          }}>
            <RenderItem
              isOpen={isOpen}
              selectItem={selectItem}
              data={data}
              handleClick={handleClick}
              label={label}
              value={value}
              height={height}
              labelSty={labelSty}
            />
          </View>
        })
      }

    </View>
  )
})
