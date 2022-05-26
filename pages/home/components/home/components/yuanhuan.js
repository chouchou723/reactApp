import colors from "../../../../config/colors";

function Ring(radius, lineWidth, strokeStyle, fillStyleArray, capType, total) {
  this.radius = radius;    // 圆环半径
  this.lineWidth = lineWidth;  // 圆环边的宽度
  this.strokeStyle = strokeStyle; //边的颜色
  this.fillStyle = fillStyleArray;  //填充色
  this.lineCap = capType;
  this.total = total;
}
Ring.prototype.drawRing = function (ctx, startAngle, percentArray, criclex, cricley) {
  startAngle = 0//startAngle || 3 * Math.PI / 2;
  percentArray = percentArray || [];

  ctx.lineWidth = this.lineWidth;

  // angle
  percentArray.forEach((item, index) => {
    if (item > 0) {
      ctx.beginPath();
      var anglePerSec = 2 * Math.PI * (item / this.total) // 2 * Math.PI / (100 / item); //弧度
      ctx.arc(criclex, cricley, this.radius, startAngle, startAngle + anglePerSec, false); //这里的圆心坐标要和cirle的保持一致
      startAngle = startAngle + anglePerSec;
      ctx.strokeStyle = this.fillStyle[index];
      ctx.lineCap = this.lineCap;
      ctx.stroke();
      ctx.closePath();
    }
  })

  if (percentArray.some(p => p > 0)) {
    //小圆圈覆盖
    ctx.beginPath();
    ctx.arc(criclex, cricley, this.radius, startAngle, startAngle, false); //这里的圆心坐标要和cirle的保持一致
    ctx.strokeStyle = this.fillStyle[percentArray.find(p => p > 0)];
    ctx.lineCap = this.lineCap;
    ctx.stroke();
    ctx.fill();
    ctx.closePath();
  }

  if (this.total === 0) { // 无数值
    ctx.beginPath();
    ctx.arc(criclex, cricley, this.radius, 0, 360, false);
    ctx.strokeStyle = colors.grey4;
    ctx.lineCap = this.lineCap;
    ctx.stroke();
    ctx.closePath();
  }

  ctx.beginPath();
  ctx.arc(criclex, cricley, 20, 0, 360, false); //这里的圆心坐标要和cirle的保持一致
  ctx.strokeStyle = colors.grey4;
  ctx.lineCap = this.lineCap;
  ctx.stroke();
  //ctx.fill();
  ctx.closePath();

  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(this.total, criclex, cricley);

}
export default Ring