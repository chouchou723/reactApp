import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet
} from 'react-native';
import {
  Text,
  Avatar
} from 'react-native-elements'
import { useNavigation } from '@react-navigation/native';
import { colors } from '@config';
import { getWidthDp, getFontDp, getHeightDp } from '@size';
import { userInfohooks } from '@usehooks';

export default ({ title = '' }) => {

  const navigation = useNavigation();

  const userInfo = userInfohooks()
  const { userName = '' } = userInfo

  return (
    <View style={styles.container}>
      <Avatar
        titleStyle={styles.avatarTitleSty}
        onPress={() => navigation.openDrawer()}
        rounded
        title={userName.slice(0, 1)}
        containerStyle={{ backgroundColor: colors[userInfo.color] }}
      />
      <Text h4 style={styles.textSty}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: 'space-around',
  },
  avatarTitleSty: {
    fontSize: getFontDp(50),
    marginTop: -getHeightDp(10)
  },
  textSty: {
    marginLeft: getWidthDp(20)
  }
});