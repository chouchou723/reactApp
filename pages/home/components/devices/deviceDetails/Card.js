import React from 'react';
import {
  View,
  StyleSheet
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text, Badge } from 'react-native-elements';
import { getFontDp, getWidthDp, getHeightDp } from '@size';
import { colors } from '@config';
import { deviceNameZh } from '@utils';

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

export default ({ item,rowIndex,length }) => {
  return (
    <LinearGradient
      key={1}
      colors={['#ffffff', '#ffffff']}
      locations={[0.95, 1]}
      style={[styles.yy, {
        paddingLeft: getWidthDp(30),
        marginBottom: '4%',
        width: "45%",
        height: getHeightDp(150),
        // flexDirection: 'column',
        justifyContent: 'space-evenly',
        borderRadius: 5,
        alignSelf:'center'
        // justi:rowIndex===(length-1)?'red':'blue'
      }]}>
      <View style={{
        flexDirection: 'column',
        paddingRight: getWidthDp(40),
        paddingBottom: getHeightDp(10),
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
      }}>
        <Text style={{
          //  width: '100%',
          fontSize: getFontDp(30),
          // backgroundColor: 'green',
          fontWeight: '500'
        }}>
          {`${deviceNameZh[item[0]]}(${item[1].length})`}
        </Text>
        <View style={{
          marginTop: getHeightDp(20),
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-around'
        }}>
          {[
            { name: '正常', value: total(item[1]), state: 'success', color: colors.ok },
            { name: '异常', value: item[1].length - total(item[1]), state: 'error', color: 'red' },
          ].map((it, index) =>
            <View key={index+'aaefje'} style={{ flexDirection: 'row' }}>
              <Text style={[styles.item, { color: it.color }]}>
                <Badge status={it.state} />&nbsp;{it.name}: </Text>
              <Text>{it.value}</Text>
            </View>
          )}
        </View>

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
