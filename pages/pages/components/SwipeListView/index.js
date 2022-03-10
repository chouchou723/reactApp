import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableHighlight,
  View,
  TextInput
} from 'react-native';
import { getFetch } from '../../../../utils'
import { Tab, TabView, Text, Badge, Overlay, Button, Icon, Header } from 'react-native-elements';
import { SwipeListView } from 'react-native-swipe-list-view';

export default function SwipeListViewCom() {
  const [visible, setVisible] = useState(false);
  const [value, onChangeText] = useState('')
  const [listData, setListData] = useState(
    Array(20)
      .fill('')
      .map((_, i) => ({ key: `${i}`, text: `item #${i}` }))
  );

  useEffect(() => {
    const getData = async () => {
      const res = await getFetch('/warning/showAllWarningByPage?page=1&limit=10&deviceGuid=45a0818d-5bc3-4c55-99cb-f169269bae4f')
      console.log('res', res)
      // http://172.16.5.241:8080/warning/showAllWarningByPage?page=1&limit=10&state=untreated&simpleGroup=&simpleBussiness=&machineroomId=&cabinetId=&dataceterId=&deviceGuid=65d61277-b740-44ef-baaf-62db24c80e41
    }
    getData()
  }, [])


  const closeRow = (rowMap, rowKey) => {
    if (rowMap[rowKey]) {
      rowMap[rowKey].closeRow();
    }
  };

  const deleteRow = (rowMap, rowKey) => {
    setVisible(true)
    closeRow(rowMap, rowKey);
    const newData = [...listData];
    const prevIndex = listData.findIndex(item => item.key === rowKey);
    newData.splice(prevIndex, 1);
    setListData(newData);
  };

  const onRowDidOpen = rowKey => {
    console.log('This row opened', rowKey);
  };

  const toggleOverlay = () => {
    setVisible(!visible);
  };

  const handleCancle = () => {
    onChangeText('')
    setVisible(false);
  }

  const handleOk = () => {
    setVisible(false);
    onChangeText('')
  }

  const renderItem = data => (
    <TouchableHighlight
      onPress={() => console.log('You touched me')}
      style={styles.rowFront}
      underlayColor={'#AAA'}
    >
      <View style={{ justifyContent: 'space-around', height: 50 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Badge status="success" />
          <Text>&nbsp;机柜机柜机柜机柜机柜机柜机柜</Text>
        </View>

        <View>
          <Text style={{ fontSize: 12, color: '#888888' }}>2021-1-1 23:12</Text>
          <View></View>
        </View>
      </View>
    </TouchableHighlight>
  );

  const renderHiddenItem = (data, rowMap) => (
    <View style={styles.rowBack}>
      <Text>Left</Text>
      <TouchableOpacity
        style={[styles.backRightBtn, styles.backRightBtnLeft]}
        onPress={() => closeRow(rowMap, data.item.key)}
      >
        <Text style={styles.backTextWhite}>屏蔽</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.backRightBtn, styles.backRightBtnRight]}
        onPress={() => deleteRow(rowMap, data.item.key)}
      >
        <Text style={styles.backTextWhite}>处理</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Overlay isVisible={visible} onBackdropPress={toggleOverlay}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: 250
        }}>
          <Button
            title="取消"
            type="clear"
            onPress={handleCancle}

          />
          <Text>处理方案</Text>
          <Button
            title="确认"
            type="clear"
            onPress={handleOk}
          />
        </View>
        <View
          style={{
            // backgroundColor: value,
            borderColor: '#000000',
            borderWidth: 1,
          }}>

          <TextInput
            multiline
            numberOfLines={5}
            editable
            maxLength={100}
            onChangeText={onChangeText}
            value={value}
          />
        </View>

      </Overlay>
      <SwipeListView
        data={listData}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        leftOpenValue={75}
        rightOpenValue={-150}
        previewRowKey={'0'}
        previewOpenValue={-40}
        previewOpenDelay={3000}
        onRowDidOpen={onRowDidOpen}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  backTextWhite: {
    color: '#FFF',
  },
  rowFront: {
    // alignItems: 'center',
    backgroundColor: 'white',
    borderBottomColor: '#DDDDDD',
    borderBottomWidth: 1,
    justifyContent: 'center',
    height: 60,
    padding: 15
  },
  rowBack: {
    height: 60,
    alignItems: 'center',
    backgroundColor: '#DDD',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 15,
  },
  backRightBtn: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    width: 75,
  },
  backRightBtnLeft: {
    backgroundColor: 'blue',
    right: 75,
  },
  backRightBtnRight: {
    backgroundColor: 'red',
    right: 0,
  },
});