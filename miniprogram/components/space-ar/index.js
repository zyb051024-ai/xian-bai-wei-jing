Component({
  properties: { width: Number, height: Number, scale: String, lift: String },

  lifetimes: {
    detached() {
      if (this.scene && this.touch && this.scene.event.remove) {
        this.scene.event.remove('touchstart', this.touch);
      }
      this.scene = null;
    }
  },

  methods: {
    sceneReady(event) {
      this.scene = event.detail.value;
    },

    cameraReady() {
      if (!this.scene || this.touch) return;
      this.touch = () => {
        if (!this.scene) return;
        try {
          this.scene.ar.placeHere('storage', true);
        } catch (_) {
          this.triggerEvent('status', { message: '继续缓慢移动手机，找到平面后轻点屏幕。' });
        }
        if (this.scene) this.scene.event.addOnce('touchstart', this.touch);
      };
      this.scene.event.addOnce('touchstart', this.touch);
      this.triggerEvent('status', { message: '缓慢移动手机寻找平面，看到标记后轻点屏幕摆放。' });
    },

    reset() {
      if (!this.scene || !this.scene.ar) return;
      const node = this.scene.getNodeById('storage');
      if (node) node.visible = false;
      this.scene.ar.resetPlane();
      this.triggerEvent('status', { message: '正在重新寻找平面。' });
    }
  }
});

