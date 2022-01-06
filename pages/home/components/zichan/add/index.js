import * as React from 'react';
import {
  View,
  StyleSheet,
  TextInput
} from 'react-native';
import { Text, Input, Button } from 'react-native-elements'
import Icon from 'react-native-vector-icons/Ionicons';

const ZhiChanAdd = () => {
  return <View style={{ margin: 10 }}>
    <View style={styles.inputSty}>
      <Text>资产名称</Text>
      <TextInput
        style={styles.inputBorder}
        placeholder='BASIC INPUT'
      //  errorMessage='ENTER A VALID ERROR HERE'
      />
    </View>

    <View style={styles.inputSty}>
      <Text>序列号</Text>
      <TextInput
        style={{
          height: 40,
          width: 255,
          borderColor: 'gray',
          borderBottomColor: '#000000',
          borderBottomWidth: 1,
        }}
        placeholder='BASIC INPUT'
      // errorMessage='ENTER A VALID ERROR HERE'
      />
      <Icon
        name="scan-outline"
        size={24}
        color='black'
        style={{ alignSelf: 'flex-end' }}
      />
    </View>

    <View style={styles.inputSty}>
      <Text>资产IP</Text>
      <TextInput
        style={styles.inputBorder}
        placeholder='BASIC INPUT'
      // errorMessage='ENTER A VALID ERROR HERE'
      />
    </View>

    <View style={styles.selectSty}>
      <Text>资产类型</Text>
      <Text style={{ color: '#888888' }}>请选择</Text>
      <Icon
        name="chevron-forward-outline"
        size={24}
        color='black'
        style={{ alignSelf: 'flex-end' }}
      />
    </View>

    <View style={styles.selectSty}>
      <Text>资产厂商</Text>
      <Text style={{ color: '#888888' }}>请选择</Text>
      <Icon
        name="chevron-forward-outline"
        size={24}
        color='black'
        style={{ alignSelf: 'flex-end' }}
      />
    </View>

    <View style={{ marginTop: 50 }}>
      <Text style={styles.fontSty}>说明:</Text>
      <Text style={styles.fontSty}>1.为保证后续可识别该资产,建议序列号和资产IP必填一个</Text>
      <Text style={styles.fontSty}>2.此处添加的资产默认状态为已接收</Text>
    </View>

    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 10
    }}>
      <Button
        title="添加"
      />
      <Button
        title="取消"
        type="outline"
      />
    </View>
  </View >
}

export default ZhiChanAdd

const styles = StyleSheet.create({
  inputSty: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  inputBorder: {
    height: 40,
    width: 300,
    borderColor: 'gray',
    borderBottomColor: '#000000',
    borderBottomWidth: 1,
  },
  selectSty: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  fontSty: {
    fontSize: 10,
    color: '#888888'
  }
})