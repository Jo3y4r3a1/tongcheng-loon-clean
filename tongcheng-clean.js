// 同程旅行小程序订单详情页净化：关掉一方推销弹窗与顺风车广告
// 依据 2026-12-21 真机抓包字段编写，只改响应 JSON，不动订单数据本身。
(function () {
  var url = $request.url;
  var body = $response.body;
  try {
    var j = JSON.parse(body);
    if (url.indexOf("grabMultiAccountNew") !== -1) {
      // 限时免费福利 / 免费升 VIP 弹窗开关
      if (j.data) j.data.popFlag = false;
    } else if (url.indexOf("mihawkapi/ad/info") !== -1) {
      // 抢票详情页口令助力弹窗等广告位
      if (j.data) j.data.advertises = [];
    } else if (url.indexOf("marketing/carClue/queryByTrafficOrder") !== -1) {
      // 顺风车保底广告
      if (j.data && j.data.carClueOrderQueryInfo) {
        j.data.carClueOrderQueryInfo.clueFlag = false;
      }
    }
    body = JSON.stringify(j);
  } catch (e) {
    // 非 JSON 或结构变化时原样放行，绝不弄坏页面
  }
  $done({ body: body });
})();
