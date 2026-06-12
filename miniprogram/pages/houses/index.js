Page({
  data: {
    houses: [
      {
        id: 'demo-house',
        name: '电竞民宿样例房源',
        address: '待接入 Hostex 房源接口'
      }
    ]
  },

  goDetail(event) {
    const id = event.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/house-detail/index?id=${id}` });
  }
});
