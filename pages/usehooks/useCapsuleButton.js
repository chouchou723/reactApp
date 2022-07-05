import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
} from 'react-native';
import {
  Text
} from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { useDarkMode } from 'react-native-dynamic';

import colors from '../config/colors';

const borderRadiusValue = 20

const useCapsuleButton = (data = []) => {
  const navigation = useNavigation();
  const [sindex, setSindex] = useState(0)
  const isDarkMode = useDarkMode()

  const left = {
    borderTopLeftRadius: borderRadiusValue,
    borderBottomLeftRadius: borderRadiusValue,
    backgroundColor: sindex === 0 ? colors.primary2 : isDarkMode?colors.dkGreyBg:colors.pwhite
  }
  const middle = {
    // borderTopLeftRadius: borderRadiusValue,
    // borderBottomLeftRadius: borderRadiusValue,
    backgroundColor: sindex === 1 ? colors.primary2 : isDarkMode?colors.dkGreyBg:colors.pwhite
  }
  const right = {
    borderTopRightRadius: borderRadiusValue,
    borderBottomRightRadius: borderRadiusValue,
    backgroundColor: sindex === 2 ? colors.primary2 : isDarkMode?colors.dkGreyBg:colors.pwhite
  }
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () =>
        <View
          style={{
            width: '80%',
            backgroundColor: isDarkMode?colors.black:colors.pwhite,
          }}>
          <View style={{
            flexDirection: 'row',
            borderRadius: borderRadiusValue,
            alignSelf: 'center',
            borderColor: colors.grey5,
            borderWidth: 1,
          }}>
            {
              data.map((name, index) =>
                <TouchableOpacity onPress={() => setSindex(index)} key={'assetDetail' + index}>
                  <View style={[{
                    width: getWidthDp(160),
                    height: getHeightDp(60),
                    justifyContent: 'center',
                    alignItems: 'center'
                  }, index === 0 ? left : index === 1 ? middle : right,
                  ]}>
                    <Text style={[{ color: sindex === index ? colors.pwhite : colors.primary2 },
                    { fontSize: getFontDp(25) }]}>{name}</Text>
                  </View>
                </TouchableOpacity>
              )
            }
          </View >
        </View>
    });
  }, [navigation, sindex]);

  return sindex
}

export default useCapsuleButton