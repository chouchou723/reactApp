import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Modal, Button } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-datepicker'
import { CascadePicker } from "react-native-slidepicker";
import { getFetch } from '../../../../utils'
const warnType = [
  {
    "name": "严重",
    "id": 1
  },
  {
    "name": "告警",
    "id": 2
  },
  {
    "name": "轻微",
    "id": 3
  }
]
const getList = (arr, arrList = []) => {
  arr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.globeId
    arrList.push(obj)
    if (item.children) {
      obj.list = []
      getList(item.children, obj.list)
    }
  })
  return arrList
}
export default () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [type, setType] = useState(1)
  const [conditionIndex, setConditionIndex] = useState(1)
  const [startDate, setStartDate] = useState("2016-05-15") // condition1
  const [endDate, setEndDate] = useState("2016-05-15")
  const [menuLevel, setMenuLevel] = useState(1)
  const [warnList, setWarnList] = useState([])
  const [condition2, setCondition2] = useState({})
  const [condition3, setCondition3] = useState({})

  const handleClick = (t) => {
    setType(t)
  }

  const handleShowSearch = () => {

  }

  const handleClickBtn = (t) => {
    setModalVisible(true)
    setConditionIndex(t)
    if (t === 2) {
      setMenuLevel(1)
    }
    if (t === 3) {
      setMenuLevel(4)
    }
  }

  const onPressLearnMore = (n) => {
    if (n === 1) {
      setModalVisible(false)
    }
    if (n === 0) {
      setModalVisible(false)
    }
  }

  console.log('type', type)

  const handleCancel = () => {
    setModalVisible(false)

  }

  const handleConfirm = (arr) => {
    setModalVisible(false)
    if (conditionIndex === 2) {
      setCondition2(arr)
    }
    if (conditionIndex === 3) {
      setCondition3(arr)
    }
  }

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/assetManagement/queryDeviceCabinetClassify')
      console.log('res', res)
      setWarnList(res)
    }
    getApi()
  }, [])

  const dataSource = {
    2: warnType,
    3: getList(warnList)
  }[conditionIndex]

  console.log('condition', condition2, condition3)

  return (
    <View>

      <View style={styles.selects}>
        <TouchableOpacity onPress={() => handleClick(1)}>
          <Text style={type === 1 ? styles.selected : styles.noselect}>待处理</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleClick(2)}>
          <Text style={type === 2 ? styles.selected : styles.noselect}>已处理</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleClick(3)}>
          <Text style={type === 3 ? styles.selected : styles.noselect}>已屏蔽</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.coditions}>
        <TouchableOpacity onPress={() => handleClickBtn(1)}>
          <Text>发生时间</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleClickBtn(2)}>
          <Text>设备类型</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleClickBtn(3)}>
          <Text>告警级别</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShowSearch}>
          <View>
            <Icon name="ios-search-outline" size={12} />
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <Text>{`${startDate}~${endDate}`}</Text>
        <Text>{condition2[0]?.name}</Text>
        <Text>{condition3.map(item => item.name).join('/')}</Text>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={{ backgroundColor: 'green' }}>
          {conditionIndex === 1 ?
            <>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Button
                  onPress={() => onPressLearnMore(1)}
                  title="确定"
                  color="#841584"
                  accessibilityLabel="Learn more about this purple button"
                />
                <Button
                  onPress={() => onPressLearnMore(0)}
                  title="取消"
                  color="#841584"
                  accessibilityLabel="Learn more about this purple button"
                />
              </View>
              <Text>开始时间</Text>
              <DatePicker
                style={{ width: 200 }}
                date={startDate}
                mode="date"
                placeholder="select date"
                format="YYYY-MM-DD"
                // minDate="2016-05-01"
                // maxDate="2016-06-01"
                confirmBtnText="确定"
                cancelBtnText="取消"
                // customStyles={{
                //   dateIcon: {
                //     position: 'absolute',
                //     left: 0,
                //     top: 4,
                //     marginLeft: 0
                //   },
                //   dateInput: {
                //     marginLeft: 36
                //   }
                //   // ... You can check the source to find the other keys.
                // }}
                onDateChange={(date) => { setStartDate(date) }}
              />
              <Text>结束时间</Text>
              <DatePicker
                style={{ width: 200 }}
                date={endDate}
                mode="date"
                placeholder="select date"
                format="YYYY-MM-DD"
                // minDate="2016-05-01"
                // maxDate="2016-06-01"
                confirmBtnText="确定"
                cancelBtnText="取消"
                // customStyles={{
                //   dateIcon: {
                //     position: 'absolute',
                //     left: 0,
                //     top: 4,
                //     marginLeft: 0
                //   },
                //   dateInput: {
                //     marginLeft: 36
                //   }
                //   // ... You can check the source to find the other keys.
                // }}
                onDateChange={(date) => { setEndDate(date) }}
              />
            </> :
            <CascadePicker
              dataSource={dataSource}
              cancel={handleCancel}
              confirm={handleConfirm}
              pickerDeep={menuLevel}
            />
          }
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  selects: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    margin: 5
  },
  selected: {
    color: 'green'
  },
  noselect: {
    color: 'black'
  },
  coditions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  }
})