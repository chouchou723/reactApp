import React from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';
import { Text } from '@rneui/themed';
import { getHeightDp } from '@size';
import { colors } from '@config';

const RenderFooter = ({ showFoot,type='' }) => {
    const footHight = type?getHeightDp(60):0;
  if (showFoot === 1) {
    return (
      <View style={[styles.footer,{marginBottom:footHight}]}>
        <Text style={styles.textColor}>没有更多数据了</Text>
      </View>
    );
  } else if (showFoot === 2) {
    return (
        <View style={[styles.footer,{marginBottom:footHight}]}>
        <Text style={styles.textColor}>正在加载更多数据...</Text>
      </View>
    );
  } else if (showFoot === 0) {
    return (
        <View style={[styles.footer,{marginBottom:footHight}]}>
      </View>
    );
  }
}

export default RenderFooter

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    height: getHeightDp(80),
    justifyContent: 'center',
    alignItems: 'center',
    color: colors.grey100
  },
  textColor: {
    color: colors.grey100
  }
});