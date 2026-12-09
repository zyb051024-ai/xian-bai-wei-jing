Page({
  data: { width: 0, height: 0, scale: '', lift: '', name: '', message: '正在启动相机…', active: true },

  onLoad(options) {
    const dimensions = [options.w, options.h, options.d].map(Number);
    if (dimensions.some(number => !Number.isFinite(number) || number <= 0 || number > 500)) {
      this.setData({ active: false, message: '物件尺寸缺失，请返回布局页重新选择。' });
      return;
    }
    const { windowWidth, windowHeight } = wx.getWindowInfo();
    if (typeof wx.getXrFrameSystem !== 'function') {
      this.setData({ active: false, message: '当前环境无法启动空间跟踪，可返回查看 2D 布局。' });
      return;
    }
    this.setData({
      name: options.name || '试摆物件',
      dimensionLabel: options.w + ' × ' + options.d + ' × ' + options.h + ' cm',
      width: windowWidth, height: Math.round(windowHeight * 0.64),
      scale: dimensions.map(number => number / 100).join(' '),
      lift: '0 ' + dimensions[1] / 200 + ' 0'
    });
    this.timeout = setTimeout(() => this.setData({
      message: '相机启动较慢。可检查权限，或返回 2D 布局查看尺寸。'
    }), 12000);
  },

  update(event) {
    clearTimeout(this.timeout);
    this.setData({ message: event.detail.message });
  },

  reset() {
    const scene = this.selectComponent('#space-ar');
    if (scene) scene.reset();
  },

  onUnload() {
    clearTimeout(this.timeout);
  },

  back() {
    wx.navigateBack();
  }
});

