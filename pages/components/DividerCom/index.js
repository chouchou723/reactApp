import React from 'react';
import { Divider } from 'react-native-elements'
import { View, StyleSheet } from 'react-native';
import { getWidthDp } from '../../../size';
import colors from '../../config/colors';

const DividerCom = ({ title }) => {
  return <View style={styles.title}>
    <Divider
      width={getWidthDp(5)}
      orientation="horizontal"
      subHeader={title}
      subHeaderStyle={{ color: colors.grey1, fontSize: 16 }}
    />
  </View>
}

const styles = StyleSheet.create({
  title: {
    flexDirection: "row",
    fontWeight: 'bold',
    margin: '5%'
  }
});

export default DividerCom; 