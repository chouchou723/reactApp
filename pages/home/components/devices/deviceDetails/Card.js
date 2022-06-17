import React from 'react';
import {
  View,
  StyleSheet
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text, Badge } from 'react-native-elements';
import { getFontDp, getWidthDp, getHeightDp } from '@size';
import { colors } from '@config';

const total = (list) => {
  if (Array.isArray(list)) {
    return list.reduce((t, cur) => {
      if (cur.health === "OK") {
        t++
      }
      return t
    }, 0)
  }
  return 0
}

function change() {
  var color = "#";
  var randomArr = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];//这是颜色构成的所有情况
  for (var i = 0; i < 6; i++) {
    color += randomArr[parseInt(Math.random() * 15)];
  }
  return color;
}

export default ({ item }) => {
  return (
    <LinearGradient
      key={1}
      colors={['#ffffff', '#ffffff', change()]}
      locations={[0.1, 0.95, 1]}
      style={[styles.yy, {
        paddingLeft: getWidthDp(30),
        marginBottom: '4%',
        width: "45%",
        height: getHeightDp(150),
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        borderRadius: 5
      }]}>
      <View style={{
        flexDirection: 'column',
        paddingRight: getWidthDp(40),
        paddingBottom: getHeightDp(10),
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
      }}>
        <Text style={{ fontSize: getFontDp(30), fontWeight: '500' }}>{item[0]}</Text>
        {[
          { name: '总数', value: item[1].length, state: 'primary', color: '' },
          { name: '正常', value: total(item[1]), state: 'success', color: colors.ok },
          { name: '异常', value: item[1].length - total(item[1]), state: 'error', color: 'red' },
        ].map(it =>
          <View style={{ flexDirection: 'row' }}>
            <Text style={[styles.item, { color: it.color }]}>
              <Badge status={it.state} />&nbsp;{it.name}: </Text>
            <Text>{it.value}</Text>
          </View>
        )}
      </View>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  yy: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 15,
  },
  item: {
    // fontSize: getFontDp(20)
  }
});
