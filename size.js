// 创建文件 size.js
import { Dimensions } from 'react-native';

const deviceWidthDp = Dimensions.get('window').width;
const deviceHeightDp = Dimensions.get('window').height;

// 这里的uiWidthPx   uiHeightPx  是你的设计稿的宽高尺寸
let uiWidth = 411.4;
let uiHeight = 797.7;


export const hdp = uiEle => {
  return (uiEle * deviceHeightDp) / uiHeight;
};

export const wdp = uiEle => {
  return (uiEle * deviceWidthDp) / uiWidth;
};

export const pTd = uiEle => {
  return (uiEle * deviceHeightDp) / uiHeight;
};

export const pTx = uiEle => {
  return (uiEle * deviceWidthDp) / uiWidth;
};
