// ここからコードを書いてください
// setupTabs 関数を定義し、他のファイルからインポートできるようにエクスポート
export function setupTabs() {
  // --- HTML要素の取得 ---
  const homeTab = document.querySelector('[data-tab="home"]');
  const converterTab = document.querySelector('[data-tab="converter"]');
  const homeSection = document.getElementById("home");
  const converterSection = document.getElementById("converter");

  // 要素が存在するか確認（安全対策）
  if (!homeTab || !converterTab || !homeSection || !converterSection) {
    console.error("必要な要素が見つかりません。HTML構造を確認してください。");
    return;
  }

  // --- イベント処理 ---

  // ホームリンクがクリックされたとき
  homeTab.addEventListener("click", () => {
    converterSection.classList.add("hidden"); // 単位変換セクションを非表示
    homeSection.classList.remove("hidden"); // ホームセクションを表示
  });

  // 単位変換タブがクリックされたとき
  converterTab.addEventListener("click", () => {
    homeSection.classList.add("hidden"); // ホームセクションを非表示
    converterSection.classList.remove("hidden"); // 単位変換セクションを表示
  });
}
