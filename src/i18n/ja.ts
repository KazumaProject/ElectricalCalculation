import type { Translation } from "./types";

export const ja: Translation = {
  header: {
    title: "OHM FORMULA",
    subtitle: "電気計算アプリ",
  },
  languageNames: {
    en: "EN",
    ja: "日本語",
    ro: "Română",
  },
  chart: {
    centerTop: "OHM",
    centerBottom: "FORMULA",
  },
  sections: {
    basicFormulas: "基本公式",
    howToUse: "使い方",
  },
  quantities: {
    power: {
      label: "電力",
      unit: "W (ワット)",
      inputLabel: "電力",
      resultLabel: "電力",
    },
    current: {
      label: "電流",
      unit: "A (アンペア)",
      inputLabel: "電流",
      resultLabel: "電流",
    },
    voltage: {
      label: "電圧",
      unit: "V (ボルト)",
      inputLabel: "電圧",
      resultLabel: "電圧",
    },
    resistance: {
      label: "抵抗",
      unit: "Ω (オーム)",
      inputLabel: "抵抗",
      resultLabel: "抵抗",
    },
  },
  calculator: {
    title: "計算",
    promptTitle: "公式を選択",
    promptBody: "円の中にある番号付きの公式を選ぶと、計算フォームが表示されます。",
    selectedFormula: "選択中の公式",
    enterKnownValues: "分かっている2つの値を入力",
    calculate: "計算する",
    result: "結果",
    substitution: "代入式",
    clear: "クリア",
    placeholder: "値を入力",
  },
  errors: {
    emptyValues: "必要な値をすべて入力してください。",
    invalidNumber: "有効な数値だけを入力してください。",
    divisionByZero: "0で割る計算はできません。",
    negativeSquareRoot: "負の値の平方根は計算できません。",
    invalidResult: "結果が有効な数値ではありません。",
  },
  howToUse: [
    "使いたい公式を選ぶ",
    "分かっている2つの値を入力する",
    "計算して結果を見る",
  ],
};
