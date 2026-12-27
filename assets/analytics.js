/* content-platform アクセス計測プレースホルダ
 *
 * 使い方:
 *   1. 計測を始めるときに window.CP_MEASUREMENT_ID へ計測IDを設定する
 *      （例: 各ページの <head> で analytics.js より前に
 *        <script>window.CP_MEASUREMENT_ID = "G-XXXXXXXXXX";</script> と書く、
 *        またはこのファイルの DEFAULT_MEASUREMENT_ID を書き換える）。
 *   2. IDが未設定（null）の間は、このスクリプトは何も読み込まず・何も送信しない。
 *
 * 方針:
 *   - 現時点では外部送信は一切しない（プレースホルダ）。
 *   - 将来 Google Analytics 等を差し込む場合は、このファイル1箇所だけを変更する。
 *   - 個人を特定する情報は送らない。送るのはページビューと任意のイベント名のみ。
 */
(function () {
  "use strict";

  var DEFAULT_MEASUREMENT_ID = null; // ← 計測開始時にここへIDを入れる
  var measurementId = window.CP_MEASUREMENT_ID || DEFAULT_MEASUREMENT_ID;

  // ID未設定なら完全に無効（ネットワークリクエストなし）
  if (!measurementId) {
    window.cpTrack = function () { /* no-op until configured */ };
    return;
  }

  // --- 以下はID設定後にのみ有効になる差し込みポイント ---
  // 例（Google Analytics 4 の場合）:
  //   var s = document.createElement("script");
  //   s.async = true;
  //   s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  //   document.head.appendChild(s);
  //   window.dataLayer = window.dataLayer || [];
  //   window.gtag = function () { window.dataLayer.push(arguments); };
  //   window.gtag("js", new Date());
  //   window.gtag("config", measurementId);
  //
  // 汎用イベント送信API（生成物側からはこれだけを使う）:
  window.cpTrack = function (eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  };
})();
