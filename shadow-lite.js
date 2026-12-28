// 影MODの軽量版：影MODが有効なとき、影を弱め、描画距離を少し縮めてFPSを上げる。
// 影MOD（api.setRealism）と一緒に使う。MODを外すと、設定は次回の読み込みから元に戻る。
// 注意：この設定は画面の設定メニューの値を変えず、読み込みのたびに適用されます。
(function () {
  if (!CF.realism) { api.message('影MODが無効なので、軽量化は適用していません'); return; }

  CF.settings.shadows = 'low';   // 影の品質：標準
  CF.settings.renderChunks = Math.min(CF.settings.renderChunks, 4); // 描画距離を4チャンクまで
  CF.settings.showFps = true;    // FPSを表示して効果を確かめられるようにする

  CF.applyShadows();
  CF.applyFog();
  CF.rebuildAll();
  CF.updateFps && CF.updateFps();
  api.message('影MODを軽量化しました（影：標準、描画距離：4）');
})();
