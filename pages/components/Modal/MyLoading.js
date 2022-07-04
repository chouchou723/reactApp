

import React from "react";
import { ActivityIndicator, StyleSheet, Text, View, Dimensions } from "react-native";

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height


export default class MyLoading extends React.Component {
  constructor(props) {
    super(props);
    this.minShowingTime = 200;
    this.state = {
      isLoading: false,
      loadingText: '请稍后...',
      setIsLoading: (isLoading) => {
        if (isLoading != this.state.isLoading) {
          let curTimeLong = new Date().getTime();
          if (isLoading) {
            this.startTime = curTimeLong;
            this.setState({
              isLoading
            });
          } else {
            // let hasShowingTimeLong = curTimeLong - this.startTime;
            // if (hasShowingTimeLong < this.minShowingTime) {
            //   setTimeout(() => {
            //     this.setState({
            //       isLoading
            //     });
            //   }, this.minShowingTime - hasShowingTimeLong);

            // } else {
            this.setState({
              isLoading
            });
            // }
          }

        }
      },
    };
  }

  showLoading = (loadingText = '请稍后...') => {
    this.setState({
      loadingText: loadingText
    })
    this.state.setIsLoading(true);
  };
  dismissLoading = () => {
    this.state.setIsLoading(false);

  };

  render() {
    if (!this.state.isLoading) {
      return null;
    }
    return (
      <View style={styles.container}>
        <View style={styles.loading}>
          <ActivityIndicator color="white" />
          <Text style={styles.loadingTitle}>{this.state.loadingText}</Text>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
    position: 'absolute',
    // backgroundColor:'red',
    backgroundColor: '#10101099',
  },
  loading: {
    backgroundColor: '#10101099',
    height: 80,
    width: 100,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (height - 80) / 2,
    left: (width - 100) / 2,
  },

  loadingTitle: {
    marginTop: 10,
    fontSize: 14,
    color: 'white'
  }
});