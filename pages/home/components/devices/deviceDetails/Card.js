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

export default ({ item }) => {
  return (
    <LinearGradient
      key={1}
      colors={['#ffffff', '#ffffff']}
      locations={[0.95, 1]}
      style={[styles.yy, {
        marginBottom: getHeightDp(30),
        width: "90%",
        paddingTop:getHeightDp(30),
        paddingBottom:getHeightDp(30),
        paddingLeft:getWidthDp(30),
        paddingRight:getWidthDp(30),
        // height: getHeightDp(150),
        // flexDirection: 'column',
        // justifyContent: 'space-evenly',
        borderRadius: 5,
        alignSelf: 'center'
        // justi:rowIndex===(length-1)?'red':'blue'
      }]}>
      <View style={{
        flexDirection: 'column',
     
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
      }}>
        <Text style={{
          //  width: '100%',
          fontSize: getFontDp(30),
          // backgroundColor: 'green',
          fontWeight: '500'
        }}>
          {`${item.zname}(${item[1].length})`}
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
            <View key={index + 'aaefje'} style={{ flexDirection: 'row' }}>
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
