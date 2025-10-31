// ここからコードを書いてください
// tabs.js から setupTabs 関数をインポート
import { setupTabs } from "./js/tabs.js";

// DOM の読み込みが完了したら setupTabs を呼び出す
document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
});

import { setupConverter } from "./js/converter.js";

document.addEventListener("DOMContentLoaded", () => {
  setupConverter();
});
