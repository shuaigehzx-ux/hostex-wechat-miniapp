Page({
  data: {
    houseId: ''
  },

  onLoad(query) {
    this.setData({ houseId: query.id || '' });
  },

  goConfirm() {
    wx.navigateTo({ url: `/pages/order-confirm/index?houseId=${this.data.houseId}` });
  }
});
