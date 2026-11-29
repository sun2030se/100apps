// アプリ一覧。新しいアプリを作ったら、ここに1件ずつ追加します(新しいものを下に)。
//   day   : 番号
//   title : アプリ名 / en : 英語名
//   desc  : 一言説明
//   cat   : "tool"(ツール) か "game"(ゲーム)
//   tech  : "HTML" か "Python"
//   thumb : サムネイル画像のパス(例 "day-001/thumb.png")。なければ空でOK
//   x     : X の投稿URL(投稿したら入れる。なければ空でOK)
//   memo  : 「?」を押すと出る、作ったときのひとこと
window.APPS = [
  {
    day: 1, date: "2026-11-29",
    title: "今日の運勢ガチャ", en: "FORTUNE GACHA",
    desc: "ガラガラを回すと玉が出てきて、今日の運勢とラッキーカラーが決まります。",
    cat: "tool", tech: "HTML",
    thumb: "day-001/thumb.png", x: "",
    memo: "100日チャレンジの第1作。最初はボタンだけでしたが、ガラガラの演出に作り直しました。"
  },
];
