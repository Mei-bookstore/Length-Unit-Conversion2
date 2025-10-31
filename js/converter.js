// ここからコードを書いてください
// setupConverter 関数を定義し、他のファイルからインポートできるように export
export function setupConverter() {
  // --- 必要な要素を取得 ---
  const converterForm = document.querySelector(".converter-form");
  const converterInput = document.querySelector(".converter-input");
  const converterFrom = document.querySelector(".converter-from");
  const converterTo = document.querySelector(".converter-to");
  const converterResult = document.querySelector(".converter-result");

  // --- 単位データを定義 ---
  const lengthUnit = [
    { name: "meter", base: 1 },
    { name: "kilometer", base: 1000 },
    { name: "centimeter", base: 0.01 },
    { name: "millimeter", base: 0.001 },
    { name: "inch", base: 0.0254 },
    { name: "foot", base: 0.3048 },
    { name: "yard", base: 0.9144 },
    { name: "mile", base: 1609.344 },
  ];

  // --- 単位選択欄（From / To）を初期化 ---
  lengthUnit.forEach((unit) => {
    const optionFrom = document.createElement("option");
    optionFrom.value = unit.base;
    optionFrom.textContent = unit.name;
    converterFrom.appendChild(optionFrom);

    const optionTo = document.createElement("option");
    optionTo.value = unit.base;
    optionTo.textContent = unit.name;
    converterTo.appendChild(optionTo);
  });

  // 初期選択値を設定（From: meter / To: kilometer）
  converterFrom.selectedIndex = 0; // meter
  converterTo.selectedIndex = 1; // kilometer

  // --- 変換処理を行う関数を定義 ---
  const convert = () => {
    const inputValue = parseFloat(converterInput.value);

    // 数値チェック
    if (isNaN(inputValue)) {
      converterResult.textContent = "Please enter a valid number";
      return;
    }

    // 単位（base値）を取得
    const fromBase = parseFloat(converterFrom.value);
    const toBase = parseFloat(converterTo.value);

    // 変換後の値を計算
    const convertedValue = (inputValue * fromBase) / toBase;

    // 結果を表示
    const fromUnitName =
      converterFrom.options[converterFrom.selectedIndex].text;
    const toUnitName = converterTo.options[converterTo.selectedIndex].text;

    converterResult.textContent = `${inputValue} ${fromUnitName} = ${convertedValue.toFixed(
      3
    )} ${toUnitName}`;
  };

  // --- イベントリスナーを設定（リアルタイム変換） ---
  converterForm.addEventListener("input", convert);

  // --- ページ読み込み時にも初回計算を実行 ---
  convert();
}
