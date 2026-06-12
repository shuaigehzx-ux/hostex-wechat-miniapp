Page({
  data: {
    houseId: ''
  },

  onLoad(query) {
    this.setData({ houseId: query.houseId || '' });
  },

  submitOrder() {
    wx.showToast({
      title: '待接入下单',
      icon: 'none'
    });
  }
});
