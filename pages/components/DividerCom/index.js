import React from 'react';
import { Divider,Text } from 'react-native-elements'
import { View, StyleSheet } from 'react-native';
import { getWidthDp,getFontDp,getHeightDp } from '../../../size';
import colors from '../../config/colors';

const DividerCom = ({ title,ps }) => {
  return <View style={styles.title}>
    <Divider
      width={getWidthDp(5)}
      orientation="horizontal"
      subHeader={title}
      subHeaderStyle={{ color: colors.grey1, fontSize: getFontDp(40)  ,fontWeight: 'bold',}}
    />
    {
        ps?(  <Text style={styles.ps}>
            {ps}
                </Text>):null
    }
  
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
  },
  ps:{
      color:colors.grey300,
      fontSize:getFontDp(24),
      alignSelf:'center',
      marginLeft:getWidthDp(10)
  }
});

export default DividerCom; 