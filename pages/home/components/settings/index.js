import React from "react";
import { StyleSheet, Text, View, Image, Button } from "react-native";

export default () => {
  const onPressLearnMore = () => {

  }
  return (
    <View style={[styles.container, {
      // Try setting `flexDirection` to `"row"`.
      flexDirection: "column"
    }]}>
      <View style={{ flex: 2, backgroundColor: "red", justifyContent: 'center' }} >
        <View style={{ backgroundColor: "green", width: 50, height: 50, alignSelf: 'center', borderRadius: 50 }} >
          <Image
            style={styles.tinyLogo}
            source={{
              uri: 'https://reactnative.dev/img/tiny_logo.png',
            }}
          />
          <View style={styles.textview}><Text style={styles.textfont}>abc</Text></View>
        </View>
      </View>
      <View style={{ flex: 3, backgroundColor: "darkorange" }} >
        <View style={styles.row}>
          <View><Text>角色</Text></View>
          <View><Text>超级管理员</Text></View>
        </View>
        <View style={styles.row}>
          <View><Text>角色</Text></View>
          <View><Text>超级管理员</Text></View>
        </View>
        <View style={styles.row}>
          <View><Text>角色</Text></View>
          <View><Text>超级管理员</Text></View>
        </View>
      </View>
      <View style={{ marginBottom: 0 }}>
        <Button
          onPress={onPressLearnMore}
          title="退出"
          color="#841584"
          accessibilityLabel="Learn more about this purple button"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: 'space-between',
  },
  container: {
    flex: 1,
  },
  tinyLogo: {
    width: 50,
    height: 50,
  },
  logo: {
    width: 66,
    height: 58,
  },
  textview: {
    marginTop: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: "oldlace",
    alignSelf: "flex-start",
    marginHorizontal: "1%",
    marginBottom: 6,
    minWidth: "40%",
    textAlign: "center",
  },
  textfont: {
    fontSize: 12,
    fontWeight: "500",
    color: "coral",
  }
});
