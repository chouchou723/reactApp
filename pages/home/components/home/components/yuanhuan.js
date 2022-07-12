import colors from "@config/colors";
import { getWidthDp, getHeightDp } from '@size';
import { color } from "react-native-reanimated";
// import { first } from "lodash";

function Ring(radius, lineWidth, strokeStyle, fillStyleArray, capType, total, healthCnt, isDarkMode, os) {
  this.radius = radius;    // 圆环半径
  this.lineWidth = lineWidth;  // 圆环边的宽度
  this.strokeStyle = strokeStyle; //边的颜色
  this.fillStyle = os === 'android' ? fillStyleArray : fillStyleArray.slice(1);  //填充色ios时去掉透明颜色配置
  this.lineCap = capType;
  this.total = total;
  this.healthCnt = healthCnt
  this.isDarkMode = isDarkMode
  this.os = os
}
Ring.prototype.drawRing = function (ctx, startAngle, percentArray, criclex, cricley) {
  startAngle = 0//startAngle || 3 * Math.PI / 2;
  percentArray = percentArray || [];
  //   percentArray=[2,1,1,1,82,4]
  let less4Length = percentArray.filter(item => (item <= 4) && (item > 0)).length;
  let more4Length = percentArray.filter(item => item > 4);
  let remainTotal = 0;
  for (let index = 0; index < more4Length.length; index++) {
    remainTotal += more4Length[index];
  }
  //[2,0,0,9.8,88.2,0]
  let remainPercent = 100 - (2 + 4 * (less4Length - 1));
  //[2,4,4,9,99,4]  86
  if (this.os === 'android') {//安卓才需要进行原点配置
    percentArray = percentArray.map((item, index) => {
      if (index !== 0) {
        if (item <= 4 && (item > 0)) {
          return 4
        } else {
          return remainPercent * (item / remainTotal)
        }
      } else {
        return item
      }
    })
  }

  console.log(percentArray, 'testcircle')
  let firstEle = null;
  ctx.lineWidth = this.lineWidth;

  // angle
  percentArray.forEach((item, index) => {
    if (item > 0) {
      // let x1 = criclex + this.radius * Math.cos(startAngle *Math.PI / 180)
      // let y1 = cricley + this.radius * Math.sin(startAngle *Math.PI / 180)
      index !== 0 && !firstEle && (firstEle = { color: this.fillStyle[index][1], startAngle, anglePerSec: 2 * Math.PI * (item / 100) })
      // !firstEle&&(firstEle = {x1,y1,color:this.fillStyle[index+2][1],startAngle,anglePerSec:2 * Math.PI * (item / 100)})
      ctx.createLinearGradient(0, 0, 500, 500).then(gradient => {
        ctx.beginPath();
        var anglePerSec = 2 * Math.PI * ((item) / 100) // 2 * Math.PI / (100 / item); //弧度
        ctx.arc(criclex, cricley, this.radius, startAngle, startAngle + anglePerSec, false); //这里的圆心坐标要和cirle的保持一致
        startAngle = startAngle + anglePerSec;
        gradient.addColorStop(0, this.fillStyle[index][0]);
        // gradient.addColorStop(0.5, 'red');
        // gradient.addColorStop(0.9,this.fillStyle[index][1]);
        gradient.addColorStop(0.2, this.fillStyle[index][1]);
        ctx.shadowOffsetX = 5;
        ctx.shadowOffsetY = 5;
        ctx.shadowColor = this.fillStyle[index][0];
        ctx.shadowBlur = 20;
        // ctx.fillStyle=gradient;
        ctx.strokeStyle = gradient//this.fillStyle[index][0];
        // ctx.globalAlpha=1-(index+1)*(0.1); 
        ctx.lineCap = this.lineCap;
        ctx.stroke();
        // ctx.closePath();
      })
        .then(() => {
          if (firstEle && this.os === 'android') {
            ctx.beginPath();
            console.log(firstEle.anglePerSec, 'firstEle.anglePerSec')
            ctx.arc(criclex, cricley, this.radius, 0, firstEle.anglePerSec * 0.4, false); //这里的圆心坐标要和cirle的保持一致
            // const first_color = this.fillStyle[percentArray.findIndex(p => p > 0)][1];
            ctx.strokeStyle = firstEle.color;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            ctx.shadowColor = firstEle.color;
            ctx.shadowBlur = 0;
            // ctx.lineCap = this.lineCap;
            ctx.stroke();
            // ctx.fill();
            ctx.closePath();

          }
        })
    }
  })

  // setTimeout(() => {
  // if (percentArray.some(p => p > 0)) {
  //小圆圈覆盖

  // }
  // }, 100)

  if (this.total === 0) { // 无数值
    ctx.beginPath();
    ctx.arc(criclex, cricley, this.radius, 0, 360, false);
    ctx.strokeStyle = colors.grey4;
    ctx.lineCap = this.lineCap;
    ctx.stroke();
    ctx.closePath();

  }

  ctx.beginPath();
  ctx.arc(criclex, cricley, getWidthDp(100), 0, 2 * Math.PI, false); //这里的圆心坐标要和cirle的保持一致
  //   ctx.strokeStyle = '#fff';// colors.grey4;
  ctx.fillStyle = this.isDarkMode ? colors.dkGreyBg : colors.pwhite;// colors.grey4;

  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 5;
  ctx.shadowColor = this.isDarkMode ? colors.dkGreyBg : colors.grey4;
  ctx.shadowBlur = 20;
  ctx.lineCap = this.lineCap;
  //   ctx.stroke();
  ctx.fill();
  ctx.closePath();
  ctx.font = 'bold 28px Helvetica';
  let colorSt = (((this.healthCnt) / (this.total)) * 100).toFixed(0);
  colorSt = (colorSt === 'NaN') ? 0 : colorSt;
  ctx.fillStyle = colorSt >= 60 ? colors.ok : colorSt >= 50 ? colors.minor : colorSt >= 40 ? colors.warning : colors.critical//colors.blue200;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(colorSt + '%', criclex, cricley - 10);

  ctx.font = 'bold 14px Helvetica';
  ctx.fillStyle = this.isDarkMode ? colors.pwhite : colors.grey200;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('设备健康率', criclex, cricley + 20);

}
export default Ring