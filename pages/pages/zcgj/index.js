import { Tab, TabView, Text, Badge, ListItem, Button, Icon, Header } from 'react-native-elements';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Details from '../components/Details'
import Warnnings from '../components/Warnnings'
const ZcGj = ({ info }) => {
  const [index, setIndex] = useState(1)
  return (
    <>
      <View style={styles.selects}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setIndex(1)}
        >
          <View>
            <Text style={index === 1 ? styles.selected : styles.noselected}>资产信息</Text>
          </View>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setIndex(2)}
        >
          <View>
            <Text style={index === 2 ? styles.selected : styles.noselected}>告警信息</Text>
          </View>
        </TouchableOpacity>
      </View>
      {index === 1 ? <Details info={info} /> : null}
      {index === 2 ? <Warnnings guid={info.guid} /> : null}
    </>
  )
}

export default ZcGj

const styles = StyleSheet.create({
  selects: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  selected: {
    color: 'red',
    borderBottomColor: 'red',
    borderBottomWidth: 1,
    padding: 15
  },
  noselected: {
    color: 'black',
    padding: 15
  },
  container: {
    // flex: 1
  }
})

