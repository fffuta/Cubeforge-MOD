// 鏡MOD：「鏡」ブロック（アイテム）を追加する。
// 鏡は光を映す。影MOD（リアル表現）を有効にすると、周りの景色が映る。
// 注意：鏡の反射には Cubeforge の最新版（v1.4 以降）が必要です。古い版では普通の銀色のブロックになります。
const mirror = api.registerBlock({ key: 'mirror', name: '鏡', color: 0xdfe8ef, mirror: true });

api.on('place', function (x, y, z, id) {
  if (id === mirror) api.message('鏡を置きました');
});
