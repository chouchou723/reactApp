// 创建文件 size.js
import { Dimensions,PixelRatio } from 'react-native';

// const deviceWidthDp = Dimensions.get('window').width;
// const deviceHeightDp = Dimensions.get('window').height;

// // 这里的uiWidthPx   uiHeightPx  是你的设计稿的宽高尺寸
// let uiWidth = 411.4;
// let uiHeight = 797.7;

//定义设计稿总宽高 单位是px
const uiWidthPx = 750;
const uiHeightPx = 1334;
//获取屏幕宽度
const deviceWidthDp = Dimensions.get('window').width;
// console.log(deviceWidthDp,uiWidthPx,PixelRatio.get(),PixelRatio.getFontScale())
//获取屏幕高度
const deviceHeightDp = Dimensions.get('window').height;
export const hdp = uiEle => {
  return (uiEle * deviceHeightDp) / uiHeightPx;
};

export const wdp = uiEle => {
  return (uiEle * deviceWidthDp) / uiWidthPx;
};

export const pTd = uiEle => {
  return (uiEle * deviceHeightDp) / uiHeightPx;
};

export const pTx = uiEle => {
  return (uiEle * deviceWidthDp) / uiWidthPx;
};

//获取字体大小缩放比例
let fontScale = PixelRatio.getFontScale();
//获取当前设备像素密度
// let pixelRatio = PixelRatio.get();
//iphone6像素密度
let defaultPixel = 2;
//单位转换成dp
const uiWidthDp = uiWidthPx / defaultPixel;
const uiHeightDp = uiHeightPx / defaultPixel;
//现在设计稿一般都用iphone6的尺寸750*1334来做，如果你的设计稿不是按照这个来，就改一下设计稿总宽高以及像素密度
//获取缩放比例
let scale = Math.min(deviceHeightDp / uiHeightDp, deviceWidthDp / uiWidthDp)
//直接传设计稿元素宽度
export const getWidthDp = (uiEleWidthPx) => {
    return (uiEleWidthPx * deviceWidthDp) / uiWidthPx;
}
//直接传设计稿元素高度 (当是正方形元素的时候用一个比例来算)
export const getHeightDp = (uiEleHeightPx) => {
    return (uiEleHeightPx * deviceHeightDp) / uiHeightPx;
}
//直接传设计稿字体大小
export const getFontDp = (number) => {
    number = Math.round((number * scale) / fontScale / defaultPixel);
    return number;
}
