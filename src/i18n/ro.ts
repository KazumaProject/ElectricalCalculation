import type { Translation } from "./types";

export const ro: Translation = {
  header: {
    title: "OHM FORMULA",
    subtitle: "Calculator electric",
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
    basicFormulas: "Formule de bază",
    howToUse: "Cum se folosește",
  },
  quantities: {
    power: {
      label: "Putere",
      unit: "W (Watt)",
      inputLabel: "Putere",
      resultLabel: "Putere",
    },
    current: {
      label: "Curent",
      unit: "A (Amper)",
      inputLabel: "Curent",
      resultLabel: "Curent",
    },
    voltage: {
      label: "Tensiune",
      unit: "V (Volt)",
      inputLabel: "Tensiune",
      resultLabel: "Tensiune",
    },
    resistance: {
      label: "Rezistență",
      unit: "Ω (Ohm)",
      inputLabel: "Rezistență",
      resultLabel: "Rezistență",
    },
  },
  calculator: {
    title: "Calculator",
    promptTitle: "Alege o formulă",
    promptBody: "Selectează una dintre formulele numerotate din cerc pentru a începe calculul.",
    selectedFormula: "Formula selectată",
    enterKnownValues: "Introdu cele două valori cunoscute",
    calculate: "Calculează",
    result: "Rezultat",
    substitution: "Înlocuire",
    clear: "Șterge",
    placeholder: "Introdu valoarea",
  },
  errors: {
    emptyValues: "Introdu toate valorile necesare înainte de calcul.",
    invalidNumber: "Folosește doar numere valide.",
    divisionByZero: "Această formulă nu poate împărți la zero.",
    negativeSquareRoot: "Această formulă nu poate calcula rădăcina pătrată a unei valori negative.",
    invalidResult: "Rezultatul nu este un număr valid.",
  },
  howToUse: [
    "Alege formula pe care vrei să o folosești",
    "Introdu cele două valori cunoscute",
    "Calculează și vezi rezultatul",
  ],
};
