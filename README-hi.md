# dsh-composer-history

> टर्मिनल की तरह पुराने प्रॉम्प्ट वापस लाने के लिए ↑ दबाएँ — बिना उस ड्राफ्ट को खोए जो आप टाइप कर रहे थे।

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **हिन्दी** · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![npm](https://img.shields.io/npm/v/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-composer-history/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-composer-history/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm downloads](https://img.shields.io/npm/dm/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-composer-history?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-composer-history?ref=badge)

```sh
dsh plugin --profile web add dsh-composer-history
```

> सामुदायिक प्लगइन, DeepSeek से असंबद्ध। कैनोनिकल रिपॉज़िटरी: [PerryLink/dsh-composer-history](https://github.com/PerryLink/dsh-composer-history) ([Gitee मिरर](https://gitee.com/perrylink/dsh-composer-history)).

![DSH Web UI real screenshot: Ctrl+R reverse-search overlay opened in a live session listing 6 history entries](docs/assets/dsh-composer-history-hero-real.png)

*वास्तविक DSH Web UI कैप्चर: लाइव सत्र में खुला `Ctrl+R` रिवर्स-सर्च ओवरले जो 6 इतिहास प्रविष्टियाँ सूचीबद्ध करता है (1440×900, DSH `dsh-v0.3.0-rc.1`, 2026-12-13)।*

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **19,901** (2026-08-14 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-08-14:2026-12-21/dsh-composer-history); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## परिचय

`dsh-composer-history` DeepSeek Harness Web GUI कंपोज़र के लिए एक ब्राउज़र-साइड इनपुट इतिहास लेयर है। संदेश प्रेषण को बदले बिना, यह एज-फर्स्ट `ArrowUp` / `ArrowDown` रिकॉल, बिना हानि `{ draft, caret }` स्टैशिंग और `Esc` पुनर्स्थापना, ब्राउज़र `localStorage` पर्सिस्टेंस, `Ctrl+R` रिवर्स सर्च, स्निपेट और टेम्पलेट लाइब्रेरी, पुन: उपयोग अंतर्दृष्टि, कॉम्पैक्शन-जागरूक सारांश और संस्करणित JSON बैकअप जोड़ता है।

## त्वरित शुरुआत

1. प्लगइन को अपने Web प्रोफ़ाइल में इंस्टॉल करें:

```sh
dsh plugin --profile web add dsh-composer-history
```

2. DSH Web GUI को रीलोड या पुनः आरंभ करें; प्लगइन स्वचालित रूप से कंपोज़र इनपुट से जुड़ जाता है।
3. पिछले प्रॉम्प्ट याद करने के लिए पहली पंक्ति पर `↑` दबाएँ, अपने सहेजे गए ड्राफ्ट पर लौटने के लिए `↓` या `Esc` दबाएँ, या रिवर्स-सर्च ओवरले खोलने के लिए `Ctrl+R` दबाएँ।

## मुख्य क्षमताएँ

- **एज-फर्स्ट रिकॉल और बिना हानि ड्राफ्ट स्टैशिंग**: केवल ऊपरी/निचले किनारों पर एरो कुंजियों को इंटरसेप्ट करता है, इतिहास ब्राउज़ करने से पहले `{ draft, caret }` सहेजता है, और नीचे लौटने या `Esc` दबाने पर इसे साफ़ रूप से पुनर्स्थापित करता है।
- **`Ctrl+R` रिवर्स सर्च और स्थानीय पर्सिस्टेंस**: रीलोड के पार लाइव सत्र प्रॉम्प्ट और ब्राउज़र `localStorage` प्रविष्टियों (`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`) को क्रमिक रूप से फ़िल्टर करता है।
- **स्निपेट और डायनामिक टेम्पलेट**: पुन: उपयोग अंतर्दृष्टि के साथ `{{workspace}}`, `{{session}}` और `{{draft}}` चर का समर्थन करते हुए `/save` और `/load` के माध्यम से पुन: प्रयोज्य प्रॉम्प्ट सहेजें और विस्तारित करें।
- **कॉम्पैक्शन जागरूकता और संस्करणित बैकअप**: `/compact` सूचनाओं के साथ `[compacted] …` सारांश पहचानता है और `schemaVersion: 1` JSON बैकअप निर्यात/आयात करता है।

## यह कैसे काम करता है

![dsh-composer-history workflow: key interception, draft stashing, localStorage history/snippet/template stores, and UI-only setDraft writes](docs/assets/dsh-composer-history-flow-v5-light.svg)

यह प्लगइन विशेष रूप से Web क्लाइंट में चलता है: यह कंपोज़र कीस्ट्रोक और स्लैश उपसर्गों को देखता है, इन-मेमोरी सत्र टर्न तथा विभाजित `localStorage` स्टोर से क्वेरी करता है, और चयन को केवल `setDraft` के माध्यम से वापस लिखता है — उपयोगकर्ता की ओर से कभी भी स्वचालित रूप से संदेश नहीं भेजता।

## कमांड, टूल और UI

| प्रविष्टि | ट्रिगर | उद्देश्य |
|---|---|---|
| `ArrowUp` / `ArrowDown` | कंपोज़र एज कुंजियाँ | स्वचालित ड्राफ्ट स्टैश और पुनर्स्थापना के साथ एज-फर्स्ट इतिहास नेविगेशन |
| `Esc` | इतिहास ब्राउज़ करते समय | इतिहास नेविगेशन से बाहर निकलें और सहेजे गए ड्राफ्ट व कैरेट को पुनर्स्थापित करें |
| `Ctrl+R` | कंपोज़र शॉर्टकट | इतिहास और स्निपेट में क्रमिक रिवर्स-सर्च ओवरले खोलें |
| `/save` | कंपोज़र स्लैश कमांड | वर्तमान ड्राफ्ट या दिए गए पाठ को पुन: प्रयोज्य स्निपेट के रूप में सहेजें |
| `/load` | कंपोज़र स्लैश कमांड | सहेजे गए स्निपेट या डायनामिक टेम्पलेट को खोजें और ड्राफ्ट में विस्तारित करें |

## कॉन्फ़िगरेशन

सबसे सामान्य 7 कॉन्फ़िगरेशन कुंजियाँ नीचे सूचीबद्ध हैं। सभी 25 कुंजियों, प्रकारों और डिफ़ॉल्ट के लिए [docs/configuration.md](docs/configuration.md) देखें।

| कुंजी | प्रकार | डिफ़ॉल्ट | विवरण |
|---|---|---|---|
| `recallWithDraft` | `boolean` | `true` | अनभेजे ड्राफ्ट के मौजूद होने पर भी एज-कुंजी इतिहास रिकॉल की अनुमति दें |
| `restoreOnEscape` | `boolean` | `true` | इतिहास ब्राउज़ करते समय `Esc` दबाने पर सहेजा गया ड्राफ्ट पुनर्स्थापित करें |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | एरो-कुंजी रिकॉल ट्रिगर करने के लिए सीमा पहचान नियम |
| `maxHistory` | `number` | `200` | ब्राउज़र स्टोरेज में रखी जाने वाली इतिहास प्रविष्टियों की अधिकतम संख्या |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | सहेजे गए इतिहास और रिकॉल को विभाजित करने के लिए प्रयुक्त दायरा |
| `enableSearch` | `boolean` | `true` | `Ctrl+R` रिवर्स-सर्च ओवरले सक्षम करें |
| `maxSnippets` | `number` | `100` | स्थानीय स्टोरेज में रखे जाने वाले स्निपेट की अधिकतम संख्या |

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **घोषित अनुमतियाँ**: केवल `browser:local-storage`; शून्य आउटबाउंड नेटवर्क कॉल, शून्य होस्ट फ़ाइल सिस्टम लेखन और शून्य सबप्रोसेस स्पॉनिंग।
- **केवल-UI ड्राफ्ट लेखन**: प्रत्येक रिकॉल, खोज चयन और टेम्पलेट विस्तार केवल `setDraft` के माध्यम से लिखता है और कभी भी स्वचालित रूप से संदेश सबमिट नहीं करता।
- **ब्राउज़र स्टोरेज दायरा**: ब्राउज़र साइट डेटा साफ़ करने या निजी/इनकॉग्निटो सत्र में चलाने से `localStorage` हट जाता है; पोर्टेबल प्रतियों के लिए अंतर्निहित JSON बैकअप निर्यात का उपयोग करें।

## संगतता

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Client `web` · Protocol `harness-profile` · License `Apache-2.0`
<!-- automd:compat -->

## विस्तार और उन्नत उपयोग

- **टेम्पलेट रैपिंग**: किसी अधूरे ड्राफ्ट को संरचित समीक्षा या डिबगिंग प्रॉम्प्ट में बदलने के लिए सहेजे गए स्निपेट के भीतर `{{workspace}}`, `{{session}}` और `{{draft}}` का उपयोग करें।
- **क्रॉस-ब्राउज़र पोर्टेबिलिटी**: मशीनों या ब्राउज़र प्रोफ़ाइल के बीच इतिहास, स्निपेट और टेम्पलेट स्थानांतरित करने के लिए `schemaVersion: 1` JSON बैकअप निर्यात करें।

## सामान्य प्रश्न

**प्र: क्या बहु-पंक्ति प्रॉम्प्ट के अंदर `↑` दबाने से गलती से इतिहास खुल जाएगा?**
नहीं। डिफ़ॉल्ट `edgeMode: 'line'` के साथ, रिकॉल तभी ट्रिगर होता है जब कैरेट पहली (या अंतिम) पंक्ति पर हो, जिससे सामान्य बहु-पंक्ति कर्सर गति अछूती रहती है।

**प्र: क्या इतिहास ब्राउज़ करने से मेरा अधूरा लिखा संदेश ओवरराइट हो जाता है?**
नहीं। पहली बार `↑` दबाने पर आपका ड्राफ्ट और कैरेट ऑफ़सेट सहेजा जाता है और नीचे लौटने या `Esc` दबाने पर शब्दशः पुनर्स्थापित हो जाता है।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

`dsh-composer-history` PerryLink DSH प्लगइन परिवार का हिस्सा है और `dsh-output-styles` तथा `dsh-translate` जैसे Web UX प्लगइन के साथ स्वाभाविक रूप से जुड़ता है। सभी 99 प्लगइन की सूची [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

```sh
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
