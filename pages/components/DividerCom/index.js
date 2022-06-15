import React from 'react';
import { Divider } from 'react-native-elements'
import { View, StyleSheet } from 'react-native';
import { getWidthDp,getFontDp,getHeightDp } from '../../../size';
import colors from '../../config/colors';

const DividerCom = ({ title }) => {
  return <View style={styles.title}>
    <Divider
      width={getWidthDp(5)}
      orientation="horizontal"
      subHeader={title}
      subHeaderStyle={{ color: colors.grey1, fontSize: getFontDp(30)  ,fontWeight: 'bold',}}
    />
  </View>
}

const styles = StyleSheet.create({
  title: {
    flexDirection: "row",
    marginTop:getHeightDp(40),
    marginBottom:getHeightDp(30),
    paddingLeft:getWidthDp(40),
    // fontWeight: 'bold',
    // margin: '5%'
  }
});

export default DividerCom; 