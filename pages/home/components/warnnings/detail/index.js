import React, { useEffect, useState } from 'react';
import { Text, BottomSheet, ListItem, Icon, Button } from 'react-native-elements';
import {
  TextInput,
  View,
  Image,
  StyleSheet,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { postFetch } from '../../../../../utils'
import { getHeightDp } from '../../../../../size';
import colors from '../../../../config/colors'

const warnType = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}
export default (props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [value, onChangeText] = React.useState('');
  const [isVisible, setIsVisible] = useState(false);
  const { route, navigation } = props
  const { item } = route.params.item
  const state = item?.state //untreated待处理 processe已处理 masked已屏蔽
  const { severity, message, handlingSuggestion, createTime, id } = item



  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Icon
          name="list"
          size={24}
          color='black'
          onPress={() => setIsVisible(true)}
        />
      ),
    });
  }, [navigation]);

  const onPressLearnMore = () => {
    Alert.alert(
      "提示",
      "确定要屏蔽吗?",
      [
        {
          text: "取消",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel"
        },
        {
          text: "确定", onPress: async () => {
            let formdata = new FormData();
            formdata.append("ruleName", '默认');
            formdata.append("warnId", id);
            formdata.append("effectiveDateType", 'allDay');
            formdata.append("effectiveTimeType", 'byDay');
            const res = await postFetch('/warning/addUpdateShieldingRules', formdata, navigation)
            if (res?.resultDesc === 'success') {
              Alert.alert('屏蔽成功！')
              navigation.navigate('warnnings', { opt: String(+new Date()) })
            } else {
              Alert.alert(res?.resultDesc)
            }
          }
        }
      ]
    );
  }
  const jiepingbi = () => {
    Alert.alert(
      "提示",
      "确定要取消屏蔽吗?",
      [
        {
          text: "取消",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel"
        },
        {
          text: "确定", onPress: async () => {
            let formdata = new FormData();

            formdata.append("id", id);
            const res = await postFetch('/warning/cancelMasked', formdata, navigation)
            if (res?.resultDesc === 'success') {
              Alert.alert('取消屏蔽成功！')
              navigation.navigate('warnnings', { opt: String(+new Date()) })
            } else {
              Alert.alert(res?.resultDesc)
            }
          }
        }
      ]
    );
  }

  const list = []
  if (state === 'untreated') {
    list.push(
      {
        title: '处理',
        containerStyle: { backgroundColor: '#AAAAAA' },
        titleStyle: { color: 'white' },
        onPress: () => setModalVisible(true),
      },
      {
        title: '屏蔽',
        containerStyle: { backgroundColor: '#AAAAAA' },
        titleStyle: { color: 'white' },
        onPress: () => onPressLearnMore(),
      },
      {
        title: '取消',
        containerStyle: { backgroundColor: '#DDDDDD' },
        titleStyle: { color: 'white' },
        onPress: () => setIsVisible(false),
      }
    )
  }
  if (state === 'masked') {
    list.push(
      {
        title: '取消屏蔽',
        containerStyle: { backgroundColor: '#AAAAAA' },
        titleStyle: { color: 'white' },
        onPress: () => jiepingbi(),
      },
      {
        title: '取消',
        containerStyle: { backgroundColor: '#DDDDDD' },
        titleStyle: { color: 'white' },
        onPress: () => setIsVisible(false),
      },
    )
  }

  return (

    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1, color: 'black' }}>
      <View style={styles.container}>
        <View>
          <View style={styles.row}>
            <Text style={styles.textFont}>流水号</Text>
            <Text>{id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>告警等级</Text>
            <Text>{warnType[severity]}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>告警信息</Text>
            <Text>{message}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>来自数据中心</Text>
            <Text>123</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>处理建议</Text>
            <Text>{handlingSuggestion}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont} >发生时间</Text>
            <Text>{createTime}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>持续时间</Text>
            <Text>{1}</Text>
          </View>
        </View>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={{ flex: 1 }}>
          <View style={{
            backgroundColor: 'white',
            flex: 1
          }}>

            <View style={{ flex: 5 }}>
              <Text style={{ margin: getHeightDp(10), marginTop: getHeightDp(50) }}>处理建议</Text>
              <TextInput
                style={{ height: getHeightDp(200), margin: getHeightDp(10), borderColor: 'gray', borderWidth: 1 }}
                onChangeText={text => onChangeText(text)}
                value={value}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginBottom: getHeightDp(10)
            }}>
              <Button
                onPress={() => {
                  setModalVisible(false);
                }}
                title="取消"
              />
              <Button
                onPress={async () => {
                  let formdata = new FormData();
                  formdata.append("TreatmentPlan", value);
                  formdata.append("id", id);
                  formdata.append("type", 'add');
                  const res = await postFetch('/warning/addTreatmentPlan', formdata, navigation)
                  if (res?.resultDesc === 'success') {
                    setModalVisible(false);
                    onChangeText('')
                    Alert.alert('处理成功！')
                    navigation.navigate('warnnings', { opt: +new Date() })
                    setV
                  } else {
                    Alert.alert(res?.resultDesc)
                  }
                }}
                title="确定"
              />
            </View>

          </View>
        </View>
      </Modal>
      <BottomSheet
        isVisible={isVisible}
        containerStyle={{ backgroundColor: 'rgba(0.5, 0.25, 0, 0.2)' }}
      >
        {list.map((l, i) => (
          <ListItem key={i} containerStyle={l.containerStyle} onPress={l.onPress}>
            <ListItem.Content>
              <ListItem.Title style={l.titleStyle}>{l.title}</ListItem.Title>
            </ListItem.Content>
          </ListItem>
        ))}
      </BottomSheet>
    </ScrollView >
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
  },
  title: {
    color: 'blue',
    margin: getHeightDp(5)
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: getHeightDp(5),
    backgroundColor: 'white'
  },
  textFont: {
    color: 'black'
  }
})