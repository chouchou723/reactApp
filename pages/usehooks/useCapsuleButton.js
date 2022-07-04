import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
} from 'react-native';
import {
  Text
} from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { getWidthDp, getHeightDp, getFontDp } from '@size';

import colors from '../config/colors';

const borderRadiusValue = 20

const useCapsuleButton = (data = []) => {
  const navigation = useNavigation();
  const [sindex, setSindex] = useState(0)

  const left = {
    borderTopLeftRadius: borderRadiusValue,
    borderBottomLeftRadius: borderRadiusValue,
    backgroundColor: sindex === 0 ? colors.primary2 : colors.white
  }
  const middle = {
    // borderTopLeftRadius: borderRadiusValue,
    // borderBottomLeftRadius: borderRadiusValue,
    backgroundColor: sindex === 1 ? colors.primary2 : colors.white
  }
  const right = {
    borderTopRightRadius: borderRadiusValue,
    borderBottomRightRadius: borderRadiusValue,
    backgroundColor: sindex === 2 ? colors.primary2 : colors.white
  }
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () =>
        <View
          style={{
            width: '80%',
            backgroundColor: 'white',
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
                    <Text style={[{ color: sindex === index ? colors.white : colors.primary2 },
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