import React from 'react';
import { Divider } from 'react-native-elements'
import { View, StyleSheet } from 'react-native';
import { pTx } from '../../../size';

const DividerCom = ({ title }) => {
  return <View style={styles.title}>
    <Divider
      width={5}
      orientation="horizontal"
      subHeader={title}
      subHeaderStyle={{ color: '#969696' }}
    />
  </View>
}

const styles = StyleSheet.create({
  title: {
    flexDirection: "row",
    paddingLeft: pTx(15),
    fontWeight: 'bold',
    marginTop: 10
  }
});

export default DividerCom; 