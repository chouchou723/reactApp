import React from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';
import { Text } from 'react-native-elements';
import { getHeightDp } from '../../size';
const RenderFooter = ({ showFoot }) => {
  if (showFoot === 1) {
    return (
      <View style={styles.footer}>
        <Text>没有更多数据了</Text>
      </View>
    );
  } else if (showFoot === 2) {
    return (
      <View style={styles.footer}>
        <Text>正在加载更多数据...</Text>
      </View>
    );
  } else if (showFoot === 0) {
    return (
      <View style={styles.footer}>
        <Text></Text>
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
    alignItems: 'center'
  }
});