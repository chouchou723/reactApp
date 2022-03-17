import { Tab, TabView, Text, Badge, ListItem, Button, Icon, Header } from 'react-native-elements';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import SwipeListViewCom from '../SwipeListView'

const Warnnings = ({ guid }) => {

  return (
    <SwipeListViewCom guid={guid} />
  )
}

export default Warnnings

const styles = StyleSheet.create({
  container: {
    // flex: 1
  }
})