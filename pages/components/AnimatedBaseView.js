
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
import { hdp, wdp } from '../../size'
import commonSty from '../config/commonSty';

const RenderItem = ({
  data,
  selectItem,
  handleClick,
  label,
  value,
  height,
  labelSty
}) => {

  const handleSelectBgColor = (sk, v) => {
    return sk[value] === v[value] ? commonSty.cascadeselectbydiv : commonSty.cascadenoselectbydiv
  }

  const handleSelectTextColor = (sk, v) => {
    return sk[value] === v[value] ? commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText
  }

  //if (isOpen && Array.isArray(data) && data.length > 0) {
  return (
    <ScrollView style={[{
      height: height,
      // width: '98%',
      borderRadius: 10,
    }]}>
      {data?.map((it, index) => {

        return <TouchableOpacity
          key={index}
          onPress={() => {
            handleClick(it)
          }}
        >
          <View
            style={[
              handleSelectBgColor(selectItem, it),
              {
                // marginHorizontal: 2,
                // width: 80,
                // width: labelWidth,
                // backgroundColor: c[index],
                ...labelSty
              },
            ]}
          >
            <Text
              style={[handleSelectTextColor(selectItem, it),
                //{ backgroundColor: 'red' }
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
  //}
  // return null

}

export default forwardRef(({
  height,
  isOpen,
  label = 'name',
  value = 'id',
  children = 'list',
  options,
  handleClickBySelectSubmit,
  labelWidth1 = '25%',
  labelWidth2 = '25%',
  labelWidth3 = '25%',
  labelWidth4 = '25%',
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
      // setList1([])
      setList2([])
      setList3([])
    }
  }
  const handleClick1 = (item) => {
    setSelectItem1(item)
    const list = list1.find(obj => obj[value] === item[value])
    setList2(list[children])

    if (item[value] !== selectItem1[value]) {
      setSelectItem2({})
      setSelectItem3({})
      setList3([])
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

  const labelWidth = {
    0: labelWidth1,
    1: labelWidth2,
    2: labelWidth3,
    3: labelWidth4
  }
  const c = {
    0: 'red',
    1: 'green',
    2: 'blue',
    3: 'black'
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

          return <View style={{
            // backgroundColor: c[index],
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
