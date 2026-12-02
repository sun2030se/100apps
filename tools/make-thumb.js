// サムネイル画像(4:3)を作る道具。
// 使い方: node tools/make-thumb.js day-001 [押すボタンのid] [待つ秒数] [写したい部分のCSSセレクタ]
// 例: node tools/make-thumb.js day-001 btn 4.5 .stage
// 補足: 環境変数 THUMB_JS に、ボタンを押す前に実行したい命令を書ける。THUMB_Y で切り取りの縦位置(既定30)を変えられる。THUMB_HASH でURLの末尾(例 #test)を付けられる。
// THUMB_JS は、結果を返す命令(Promise)なら、終わるまで待ってから撮る。
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [dir, btn, sec, sel] = process.argv.slice(2);
  if (!dir) { console.log('使い方: node tools/make-thumb.js day-001 [ボタンid] [待つ秒数] [セレクタ]'); process.exit(1); }
  const root = path.resolve(__dirname, '..');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 480, height: 800 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(root, dir, 'index.html') + (process.env.THUMB_HASH || ''));
  if (process.env.THUMB_JS) { await p.evaluate(process.env.THUMB_JS); }
  if (btn && btn !== '-') { await p.click('#' + btn); }
  await p.waitForTimeout((Number(sec) || 0) * 1000);
  const out = path.join(root, dir, 'thumb.png');
  if (sel) {
    const box = await (await p.$(sel)).boundingBox();
    const cx = box.x + box.width / 2;
    await p.screenshot({ path: out, clip: { x: Math.max(0, cx - 200), y: Math.max(0, box.y + (process.env.THUMB_Y === undefined ? 30 : Number(process.env.THUMB_Y))), width: 400, height: 300 } });
  } else {
    await p.screenshot({ path: out, clip: { x: 40, y: 0, width: 400, height: 300 } });
  }
  await b.close();
  console.log('作成:', path.join(dir, 'thumb.png'));
})();
