import React from 'react';
import {
  View,
  StyleSheet
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text, Badge } from 'react-native-elements';
import { getFontDp, getWidthDp, getHeightDp } from '@size';
import { colors } from '@config';
import { DynamicStyleSheet, useDynamicValue, useDarkMode } from 'react-native-dynamic';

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
  const isdarkMode = useDarkMode();
  return (
    <LinearGradient
      key={1}
      colors={[useDynamicValue(colors.pwhite, colors.dkGreyBg), colors.unknow]}
      locations={[0.95, 1]}
      style={[styles.yy, styles.LinearGradientSty]}>
      <View style={styles.LinearGradientView}>
        <Text style={[styles.LinearGradientText, { color: isdarkMode ? colors.pwhite : colors.pblack }]}>
          {`${item.zname}(${item[1].length})`}
        </Text>
        <View style={styles.BadgeView}>
          {[
            { name: '正常', value: total(item[1]), state: 'success', color: colors.ok },
            { name: '异常', value: item[1].length - total(item[1]), state: 'error', color: colors.critical },
          ].map((it, index) =>
            <View key={index + 'aaefje'} style={{ flexDirection: 'row' }}>
              <Text style={[styles.item, { color: it.color }]}>
                <Badge status={it.state} badgeStyle={{ borderColor: it.color }} />&nbsp;{it.name}: </Text>
              <Text style={{ color: isdarkMode ? colors.pwhite : colors.pblack }}>{it.value}</Text>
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
  },
  LinearGradientSty: {
    marginBottom: getHeightDp(30),
    width: "90%",
    paddingTop: getHeightDp(30),
    paddingBottom: getHeightDp(30),
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
    borderRadius: 5,
    alignSelf: 'center'
  },
  LinearGradientView: {
    flexDirection: 'column',
    // backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  LinearGradientText: {
    //  width: '100%',
    fontSize: getFontDp(30),
    // backgroundColor: 'green',
    fontWeight: '500'
  },
  BadgeView: {
    marginTop: getHeightDp(20),
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around'
  }
});
