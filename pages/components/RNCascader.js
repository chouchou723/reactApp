import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Animated,
  ScrollView
} from 'react-native';
import { Text, Overlay, colors } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window')

const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
            children: [
              {
                value: 'zhonghuamen1',
                label: 'Zhong Hua Men1',
              },
              {
                value: 'zhonghuamen2',
                label: 'Zhong Hua Men2',
              },
              {
                value: 'zhonghuamen3',
                label: 'Zhong Hua Men3',
              },
              {
                value: 'zhonghuamen4',
                label: 'Zhong Hua Men4',
              },
              {
                value: 'zhonghuamen5',
                label: 'Zhong Hua Men5',
              },
              {
                value: 'zhonghuamen6',
                label: 'Zhong Hua Men6',
              },
              {
                value: 'zhonghuamen7',
                label: 'Zhong Hua Men7',
              },
              {
                value: 'zhonghuamen8',
                label: 'Zhong Hua Men8',
              },
              {
                value: 'zhonghuamen9',
                label: 'Zhong Hua Men9',
              },
              {
                value: 'zhonghuamen10',
                label: 'Zhong Hua Men10',
              },
              {
                value: 'zhonghuamen11',
                label: 'Zhong Hua Men11',
              },
              {
                value: 'zhonghuamen12',
                label: 'Zhong Hua Men12',
              },
              {
                value: 'zhonghuamen13',
                label: 'Zhong Hua Men13',
              },
              {
                value: 'zhonghuamen14',
                label: 'Zhong Hua Men14',
              },
              {
                value: 'zhonghuamen15',
                label: 'Zhong Hua Men15',
              },
              {
                value: 'zhonghuamen16',
                label: 'Zhong Hua Men16',
              },
              {
                value: 'zhonghuamen17',
                label: 'Zhong Hua Men17',
              },
              {
                value: 'zhonghuamen18',
                label: 'Zhong Hua Men18',
              },
            ],
          },
        ],
      },
    ],
  },
];

export default ({ name = '123' }) => {

  const [isOpen, setIsOpen] = useState(false)
  const [selectKey, setSelectKey] = useState(null)
  const [selectKey1, setSelectKey1] = useState(null)
  const [selectKey2, setSelectKey2] = useState(null)
  const [selectKey3, setSelectKey3] = useState(null)

  const [list1, setList1] = useState([])
  const [list2, setList2] = useState([])
  const [list3, setList3] = useState([])

  console.log('list1', list1)
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: height / 2,
      duration: 500,
      useNativeDriver: false
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false
    }).start();
  };

  useEffect(() => {
    if (isOpen) {
      fadeIn()
    } else {
      fadeOut()
    }
  }, [isOpen])

  const handleClick = (key) => {
    setSelectKey(key)
    const list = options.find(obj => {
      console.log('obj.value', obj.value, key)
      return obj.value === key
    })
    console.log('list', list)
    setList1(list.children)
  }
  const handleClick1 = (key) => {
    setSelectKey1(key)
    const list = list1.find(obj => obj.value === key)
    setList2(list.children)
  }
  const handleClick2 = (key) => {
    setSelectKey2(key)
    const list = list2.find(obj => obj.value === key)
    setList3(list.children)
  }
  const handleClick3 = (key) => {
    setSelectKey3(key)
    // const list = list2.find(obj => obj.value === key)
    // setList3(list.children)
  }

  return (
    <>
      <View style={{ zIndex: 2 }}>
        <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
          <View style={styles.menuTitle} >
            <Text style={{ color: '#696969', marginRight: 2 }}>{name}</Text>
            <Icon
              name={isOpen ? 'caret-down' : 'caret-up'}
              size={12}
              color='#696969'
            />
          </View>
        </TouchableOpacity>
        <Animated.View
          style={[
            styles.selectView,
            {
              height: fadeAnim
            }
          ]}
        >

          <ScrollView style={{ height: height / 2, width: '20%' }}>
            {options?.map(({ label, value }, index) =>
              <TouchableOpacity
                key={index}
                onPress={() => handleClick(value)}
              >
                <View

                  style={[styles.selectItem, selectKey === value ? styles.selected : '']}
                >
                  <Text>{label}</Text>
                </View>
              </TouchableOpacity>
            )}
          </ScrollView>

          <ScrollView style={{ height: height / 2, width: '20%' }}>
            {
              list1?.map(({ label, value }, index) =>
                <TouchableOpacity
                  key={index}
                  onPress={() => handleClick1(value)}
                >
                  <View

                    style={[styles.selectItem, selectKey1 === value ? styles.selected : '']}
                  >
                    <Text>{label}</Text>
                  </View>
                </TouchableOpacity>
              )}
          </ScrollView>

          <ScrollView style={{ height: height / 2, width: '20%' }}>
            {list2?.map(({ label, value }, index) =>
              <TouchableOpacity
                key={index}
                onPress={() => handleClick2(value)}
              >
                <View

                  style={[styles.selectItem, selectKey2 === value ? styles.selected : '']}
                >
                  <Text>{label}</Text>
                </View>
              </TouchableOpacity>
            )}
          </ScrollView>

          <ScrollView style={{ height: height / 2, width: '20%' }}>
            {list3?.map(({ label, value }, index) =>
              <TouchableOpacity
                key={index}
                onPress={() => handleClick3(value)}
              >
                <View

                  style={[styles.selectItem, selectKey3 === value ? styles.selected : '']}
                >
                  <Text>{label}</Text>
                </View>
              </TouchableOpacity>
            )}
          </ScrollView>

        </Animated.View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  menuTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectView: {
    width: width,
    backgroundColor: 'white',
    position: 'relative',
    top: 0,
    left: 0,
    flexDirection: 'row'
  },
  selectItem: {
    padding: 5
  },
  selected: {
    backgroundColor: colors.grey5,
  }
})