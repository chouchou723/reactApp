// 创建文件 size.js
import { Dimensions } from 'react-native';

const deviceWidthDp = Dimensions.get('window').width;
const deviceHeightDp = Dimensions.get('window').height;

// 这里的uiWidthPx   uiHeightPx  是你的设计稿的宽高尺寸
let uiWidth = 411.4;
let uiHeight = 797.7;

// 如果应用是横屏的用pTd
export const pTd = uiEle => {
  return (uiEle * deviceHeightDp) / uiHeight;
};

// 如果应用是竖屏的用pTx
export const pTx = uiEle => {
  return (uiEle * deviceWidthDp) / uiWidth;
};
