const form = document.querySelector("#trial-form");
const result = document.querySelector("#judgment");
const error = document.querySelector("#form-error");
const sentencingFile = document.querySelector("#sentencing-file");
const loadSentencingFileButton = document.querySelector("#load-sentencing-file");
const datasetStatus = document.querySelector("#dataset-status");
const precedentPanel = document.querySelector("#precedent-panel");
const precedentSummary = document.querySelector("#precedent-summary");
const precedentList = document.querySelector("#precedent-list");
let sentencingCases = [];

const caseTypeLabels = {
  property: "器物損壊・物の破損",
  theft: "窃盗・強盗",
  fraud: "詐欺・横領",
  assault: "暴行・傷害",
  murder: "殺人・殺人未遂",
  intrusion: "住居侵入",
  drugs: "薬物事件",
  otherCrime: "その他の刑事事件",
  traffic: "交通事故・損害",
  contract: "契約・約束のトラブル",
  consumer: "消費者トラブル",
  labor: "労働問題",
  housing: "賃貸・不動産",
  neighbor: "近隣トラブル",
  defamation: "名誉毀損・ネット上のトラブル",
  family: "家族・相続",
  school: "学校・職場のトラブル",
  other: "その他の争い",
};

const criminalCaseTypes = [
  "property",
  "theft",
  "fraud",
  "assault",
  "murder",
  "intrusion",
  "drugs",
  "otherCrime",
];

const legalBasisByType = {
  property:
    "日本法の一般的な手がかりとして、他人の物を故意に損壊した場合は刑法261条の器物損壊等罪が問題になり得ます。同罪は刑法264条の親告罪です。修理費などの賠償を求める民事の場面では、民法709条等が問題になることもあります。刑事と民事は別の手続です。故意の有無、物の所有者、行為の内容など個別の事実確認が必要で、この模擬表示は成立や処罰、賠償額を判断するものではありません。",
  theft:
    "日本法の一般的な手がかりとして、他人の財物を窃取した場合は刑法235条の窃盗罪、暴行・脅迫を用いた場合は刑法236条の強盗罪が問題になり得ます。民事では、損害の賠償を求める場面で民法709条（不法行為）が問題になることがあります。",
  fraud:
    "日本法の一般的な手がかりとして、人を欺いて財物を交付させた場合は刑法246条の詐欺罪、預かった物を横領した場合は刑法252条の横領罪が問題になり得ます。民事では民法709条（不法行為）や民法703条（不当利得）が問題になることがあります。",
  assault:
    "日本法の一般的な手がかりとして、人の身体を傷つけた場合は刑法204条の傷害罪、暴行にとどまる場合は刑法208条の暴行罪が問題になり得ます。民事では民法709条（不法行為）が問題になることがあります。",
  murder:
    "日本法の一般的な手がかりとして、人を殺した場合は刑法199条の殺人罪、殺意をもって実行に着手したが死亡に至らなかった場合は刑法203条・199条の殺人未遂罪が問題になり得ます。殺人罪の法定刑は死刑、無期、または5年以上の有期懲役で、執行猶予は付けられません。この模擬表示の刑期は学習用の仮の数字で、実際の量刑を示すものではありません。殺意の有無や正当防衛などは専門家の判断が必要です。",
  intrusion:
    "日本法の一般的な手がかりとして、正当な理由なく人の住居等に立ち入った場合は刑法130条の住居侵入罪が問題になり得ます。民事では民法709条（不法行為）が問題になることがあります。",
  drugs:
    "日本法の一般的な手がかりとして、覚醒剤取締法・大麻取締法などの薬物規制法が問題になり得ます。所持・使用・譲渡・輸入など行為ごとに規制と罰則が異なり、営利目的か、量や再犯の有無によって重さが変わります。具体的な条番号は、公的な法令情報で必ず確認してください。",
  otherCrime:
    "日本法の一般的な手がかりとして、刑法や特別法など行為ごとに異なる罰則が問題になり得ます。どの規定に当たるかは、公的な法令情報や専門家に確認してください。",
  traffic:
    "日本法の一般的な手がかりとして、交通事故では自動車損害賠償保障法3条（運行供用者の責任）や民法709条（不法行為）が問題になることがあります。刑事では自動車運転死傷行為処罰法などが関係する場合があります。",
  contract:
    "日本法の一般的な手がかりとして、契約の不履行については民法415条（債務不履行による損害賠償）、541条（催告による解除）が問題になり得ます。契約書の内容や約束の有無が重要です。",
  consumer:
    "日本法の一般的な手がかりとして、事業者との契約では消費者契約法4条（誤認・困惑による取消し）や民法96条（詐欺・強迫）が問題になり得ます。消費者契約法は、事業者と消費者の契約に適用されます。",
  labor:
    "日本法の一般的な手がかりとして、解雇や労働条件では労働契約法16条（解雇権濫用の法理）、労働基準法などが問題になり得ます。雇用形態や就業規則の内容によって結論が変わります。",
  housing:
    "日本法の一般的な手がかりとして、賃貸借では民法601条以下の賃貸借の規定や、借地借家法が問題になり得ます。契約書と居住の事情を確認してください。",
  neighbor:
    "日本法の一般的な手がかりとして、近隣トラブルでは民法709条（不法行為）や、隣地との関係に関する民法209条以下が問題になり得ます。騒音・越境などは、程度や態様が判断されます。",
  defamation:
    "日本法の一般的な手がかりとして、名誉を傷つけた場合は刑法230条の名誉毀損罪、民法709条・710条（不法行為）が問題になり得ます。公共性や真実性が判断に影響します。発信者情報の開示にはプロバイダ責任制限法が関係する場合があります。",
  family:
    "日本法の一般的な手がかりとして、家族・相続では民法の親族・相続の規定（相続は民法882条以下）が問題になり得ます。遺言や戸籍などの書類と、親族関係の事実を確認してください。",
  school:
    "日本法の一般的な手がかりとして、学校・職場の措置では民法415条・709条が問題になることがあります。公立機関の場合は国家賠償法1条も関係します。",
  other:
    "このサイトは法令データベースを参照せず、法律の適用や条文番号を自動判定しません。テーマに応じた法令・手続は、公的な法令情報や専門家に確認してください。",
};

// 法定刑の懲役の上限・下限（月）。刑法の条文に基づく目安で、罰金刑は懲役として扱わない。
const criminalLimits = {
  property: { min: 1, max: 36 },
  theft: { min: 1, max: 120 },
  fraud: { min: 1, max: 120 },
  assault: { min: 1, max: 180 },
  murder: { min: 60, max: 240 },
  intrusion: { min: 1, max: 36 },
  drugs: { min: 1, max: 120 },
  otherCrime: { min: 1, max: 60 },
};

// 初犯・標準的な事案を想定した出発点（月）。
const criminalBaseMonths = {
  property: 6,
  theft: 12,
  fraud: 18,
  assault: 12,
  murder: 60,
  intrusion: 6,
  drugs: 24,
  otherCrime: 12,
};

const formatYen = (amount) => `${amount.toLocaleString("ja-JP")}円`;

function formatMonths(months) {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return `${years ? `${years}年` : ""}${rest ? `${rest}か月` : ""}`;
}

// 刑事: 合理的な疑いを容れない証明が必要。自白だけでは足りず補強証拠が要る（刑訴法319条2項）。
function isProvenCriminal(values) {
  return values.evidence === "strong" || (values.evidence === "some" && values.fault === "admitted");
}

// 民事: 責任の証明は高度の蓋然性で足り、自認があれば認められる。
function isLiable(values) {
  return (
    values.fault === "admitted" ||
    values.evidence === "strong" ||
    (values.evidence === "some" && values.fault === "unclear")
  );
}

function decideCriminal(values) {
  if (!isProvenCriminal(values)) {
    return {
      outcome: "無罪",
      verdict: "主文：被告人は無罪。",
      reasoning:
        "実際の刑事裁判では、合理的な疑いを容れない程度の証明が必要です。自白だけで有罪にはできず（補強法則、刑訴法319条2項）、客観的な補強証拠が足りないため無罪としました。",
      calc: ["補強証拠が不十分（自白のみ、または証拠が弱い）のため無罪。"],
    };
  }

  const limit = criminalLimits[values.caseType];
  let months = criminalBaseMonths[values.caseType];
  const calc = [`法定刑の上限の目安：${formatMonths(limit.max)}（懲役）`, `基準の刑期（目安）：${formatMonths(months)}`];
  const factors = [
    [values.planning === "planned", 1.25, "計画的な犯行（+25%）"],
    [values.harm === "severe", 1.5, "被害が重大（+50%）"],
    [values.social === "wide", 1.2, "社会的影響が大きい（+20%）：同種の犯罪への不安を広げ、一般予防の必要が高い"],
    [values.social === "local", 1.1, "地域に不安を広げた（+10%）"],
    [values.harm === "minor", 0.75, "被害が軽微（−25%）"],
    [values.record === "has", 1.5, "前科・前歴あり（+50%）"],
    [values.settlement === "resolved", 0.7, "示談・弁償が成立（−30%）"],
    [values.settlement === "partial", 0.9, "一部対応・話し合い中（−10%）"],
    [values.remorse === "yes", 0.9, "反省している（−10%）"],
  ];
  for (const [applies, factor, label] of factors) {
    if (!applies) continue;
    months *= factor;
    calc.push(label);
  }
  months = Math.max(limit.min, Math.min(limit.max, Math.round(months)));
  calc.push(`合計：${formatMonths(months)}`);

  if (values.caseType === "murder") {
    calc.push("殺人は法定刑が重く、執行猶予は付けられない（刑法25条の要件を満たさない）。");
    return {
      outcome: "有罪",
      verdict: `主文：被告人を懲役${formatMonths(months)}に処する。`,
      reasoning:
        "殺人罪（刑法199条）の法定刑は懲役5年以上で、執行猶予の対象になりません。事情を踏まえて刑期を決めました。",
      calc,
    };
  }

  const fineEligible = ["theft", "assault", "intrusion", "property"].includes(values.caseType);
  if (fineEligible && values.harm === "minor" && values.record !== "has" && months <= 12) {
    calc.push("被害が軽く前科もないため、罰金刑（模擬）も選択肢になる。");
    return {
      outcome: "有罪",
      verdict: "主文：被告人を罰金刑に処する（金額は裁判官が決める。模擬では懲役に代えて罰金を選択）。",
      reasoning:
        "被害が軽く前科もないため、懲役ではなく罰金が選ばれる典型的な事案として判断しました。罰金は法定刑の上限の範囲内です。",
      calc,
    };
  }

  const suspended = months <= 36 && values.record !== "has";
  if (values.record === "has" && months <= 36) {
    calc.push("前科があるため、刑法25条の執行猶予の要件（前に禁錮以上の刑を受けていないこと）を満たさない可能性が高い。");
  }
  const sentence = suspended
    ? `懲役${formatMonths(months)}、3年間その刑の執行を猶予する`
    : `懲役${formatMonths(months)}（実刑）`;
  return {
    outcome: "有罪",
    verdict: `主文：被告人を${sentence}。`,
    reasoning:
      "法定刑の範囲内で、事情を踏まえて刑期を決めました。執行猶予は、刑が3年以下で、前に禁錮以上の刑を受けていない場合に付けられます（刑法25条）。",
    calc,
  };
}

function decideCivil(values) {
  if (!isLiable(values)) {
    return {
      outcome: "請求棄却",
      verdict: "主文：申立人の請求を棄却する。",
      reasoning:
        "模擬ルールでは、責任を認める条件を満たさないと判定しました。",
      calc: ["責任の条件（認めている、または証拠が強い）を満たさないため棄却。"],
    };
  }

  const damage = Number(values.damage) || 0;
  if (damage === 0) {
    return {
      outcome: "請求認容（金額未定）",
      verdict: "主文：相手方は申立人に対し、損害を賠償する。金額は損害額の入力後に計算します。",
      reasoning:
        "模擬ルールでは、責任の条件を満たすと判定しました。損害額が未入力のため、支払額は計算していません。",
      calc: ["損害額が未入力のため、支払額は計算できません。"],
    };
  }

  const faultRate = Math.min(100, Math.max(0, Number(values.claimantFault) || 0));
  const payable = Math.round((damage * (100 - faultRate)) / 100);
  const calc = [`請求額：${formatYen(damage)}`];
  if (faultRate > 0) {
    calc.push(`申立人側の過失割合 ${faultRate}% を差し引く（過失相殺）`);
  }
  if (values.settlement === "resolved") {
    calc.push("既に弁償・合意済みの分は、この計算に含めていません。");
  }
  calc.push(`支払額：${formatYen(payable)}`);
  return {
    outcome: "請求認容",
    verdict: `主文：相手方は申立人に対し、${formatYen(payable)}を支払え。`,
    reasoning:
      "模擬ルールでは、責任の条件を満たすと判定し、請求額から申立人側の過失割合を差し引いて支払額を計算しました。",
    calc,
  };
}

function decideOutcome(values) {
  return criminalCaseTypes.includes(values.caseType)
    ? decideCriminal(values)
    : decideCivil(values);
}

function updateDetailFields() {
  const criminal = criminalCaseTypes.includes(
    document.querySelector("#case-type").value,
  );
  for (const element of document.querySelectorAll(".criminal-only")) {
    element.hidden = !criminal;
  }
  for (const element of document.querySelectorAll(".civil-only")) {
    element.hidden = criminal;
  }
}

function buildJudgment(values) {
  const evidenceLabels = {
    weak: "少ない・はっきりしない",
    some: "一部ある",
    strong: "複数あり、具体的",
  };
  const responsibilityLabels = {
    admitted: "行為・責任を認めている",
    denied: "行為・責任を争っている",
    unclear: "まだ分からない",
  };
  const settlementLabels = {
    none: "まだしていない",
    partial: "一部対応・話し合い中",
    resolved: "弁償・合意ができている",
    unknown: "分からない・該当しない",
  };

  const decided = decideOutcome(values);
  const verdict = decided.verdict;
  let reasoning = decided.reasoning;

  if (values.settlement === "resolved") {
    reasoning +=
      " 弁償・合意ができている設定は、問題解決の状況として考慮できますが、それだけで責任や刑事手続の結論が決まるわけではありません。";
  } else if (values.settlement === "partial") {
    reasoning += " 一部対応・話し合い中のため、合意の範囲と残っている争点を確認します。";
  }

  if (criminalCaseTypes.includes(values.caseType)) {
    const notes = [];
    if (values.fault === "admitted") notes.push("行為を認めている");
    if (values.fault === "denied") notes.push("行為を争っているため、反省の有無は確認が必要");
    if (values.settlement === "resolved") notes.push("弁償・合意ができている");
    if (values.settlement === "none") notes.push("弁償・合意はまだない");
    if (values.social === "wide") notes.push("全国的に報道され社会の不安を大きく招いた");
    if (values.social === "local") notes.push("地域に不安を広げた");
    if (values.damage) {
      notes.push(`損害額は${Number(values.damage).toLocaleString("ja-JP")}円`);
    }
    reasoning +=
      " 刑事の量刑では一般に、犯行の動機・計画性、被害の大きさ、社会的影響（同種犯罪への不安や一般予防の必要性）、前科・前歴、示談・弁償の状況、認否・反省の有無、共犯の場合の役割などが考慮されます。" +
      (notes.length > 0
        ? `この設定では、${notes.join("、")}という事情があります。`
        : "この設定では量刑に関わる事情が入力されていないため、前科や動機を確認してください。");
  }

  const nextSteps = [
    "いつ・どこで・誰が何をしたかを、時系列で確認する。",
    "写真、メッセージ、契約書、見積書など、主張を裏付ける資料を確認する。",
    "相手側の説明や、食い違っている点も同じように整理する。",
  ];
  if (values.damage) {
    nextSteps.push(
      `入力された損害額（${Number(values.damage).toLocaleString("ja-JP")}円）の根拠となる見積書・領収書を確認する。`,
    );
  } else {
    nextSteps.push("損害額が問題になる場合は、見積書・領収書などで金額を確認する。");
  }

  const legalHint = legalBasisByType[values.caseType] || legalBasisByType.other;

  return {
    verdict,
    reasoning,
    calc: decided.calc,
    nextSteps,
    legalHint,
    evidenceLabel: evidenceLabels[values.evidence],
    responsibilityLabel: responsibilityLabels[values.fault],
    settlementLabel: settlementLabels[values.settlement],
  };
}

function addText(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function renderJudgment(values) {
  const judgment = buildJudgment(values);
  document.querySelector("#case-summary-output").textContent = values.summary;
  document.querySelector("#verdict").textContent = judgment.verdict;
  document.querySelector("#reasoning").textContent = judgment.reasoning;
  document.querySelector("#legal-hint").textContent = judgment.legalHint;
  renderActualComparison(values, judgment);
  document.querySelector("#model-note").textContent =
    "※この模擬判決は学習用の簡略モデルです。実際の裁判の結果を予測するものではなく、死刑や無期懲役は扱っていません。";

  const partySummary = document.querySelector("#party-summary");
  partySummary.replaceChildren();
  const claim = values.claim || "入力なし";
  const response = values.response || "入力なし";
  addText(partySummary, "div", "party-line", `申立人の主張：${claim}`);
  addText(partySummary, "div", "party-line", `相手側の主張：${response}`);
  addText(
    partySummary,
    "div",
    "party-line",
    `証拠：${judgment.evidenceLabel}／責任に関する事情：${judgment.responsibilityLabel}`,
  );
  addText(partySummary, "div", "party-line", `弁償・話し合い：${judgment.settlementLabel}`);
  addText(partySummary, "div", "party-line", `テーマ：${caseTypeLabels[values.caseType]}`);

  const nextSteps = document.querySelector("#next-steps");
  nextSteps.replaceChildren();
  for (const step of judgment.nextSteps) addText(nextSteps, "li", "", step);

  const calcList = document.querySelector("#calc-steps");
  calcList.replaceChildren();
  for (const step of judgment.calc) addText(calcList, "li", "", step);

  renderPrecedents(values.offenseKeywords);
  result.hidden = false;
  document.querySelector("#judgment-title").focus({ preventScroll: true });
  result.scrollIntoView({ block: "start" });
}

function renderPrecedents(query) {
  precedentList.replaceChildren();
  if (sentencingCases.length === 0) {
    precedentPanel.hidden = true;
    return;
  }
  precedentPanel.hidden = false;
  const keywords = query
    .split(/[、,，/;；\s]+/)
    .map((keyword) => keyword.trim().toLocaleLowerCase("ja-JP"))
    .filter((keyword) => keyword.length >= 2);
  if (keywords.length === 0) {
    precedentSummary.textContent =
      `Excelから${sentencingCases.length}件の判決例を読み込みました。罪名・検索キーワードを入力すると照合します。`;
    return;
  }

  const matches = sentencingCases
    .map((record) => ({
      record,
      matchedKeywords: keywords.filter((keyword) =>
        record.offense.toLocaleLowerCase("ja-JP").includes(keyword),
      ),
    }))
    .filter((match) => match.matchedKeywords.length > 0)
    .sort(
      (first, second) =>
        second.matchedKeywords.length - first.matchedKeywords.length,
    )
    .slice(0, 3);

  if (matches.length === 0) {
    precedentSummary.textContent =
      "罪名欄に一致する判決例はありません。キーワードを短くするか、表記を変えてください。";
    return;
  }
  precedentSummary.textContent =
    `「${keywords.join("・")}」に一致した判決例（最大3件）。罪名の文字列一致であり、事案の類似性や適切な刑を判定するものではありません。`;
  for (const { record } of matches) {
    const item = document.createElement("article");
    item.className = "precedent-item";
    const heading = record.number
      ? `No.${record.number}　${record.offense}`
      : record.offense;
    addText(item, "h4", "", heading);
    addText(item, "p", "precedent-sentence", record.sentence);
    if (record.facts) {
      const details = document.createElement("details");
      addText(details, "summary", "", "事件の概要");
      addText(details, "p", "", record.facts);
      item.append(details);
    }
    precedentList.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.textContent = "";
  const formData = new FormData(form);
  const values = Object.fromEntries(formData.entries());
  if (!values.summary.trim()) {
    error.textContent = "事件の概要を入力してください。";
    return;
  }
  renderJudgment({
    ...values,
    summary: values.summary.trim(),
    claim: values.claim.trim(),
    response: values.response.trim(),
    offenseKeywords: values.offenseKeywords.trim(),
  });
});

sentencingFile.addEventListener("change", () => {
  const file = sentencingFile.files[0];
  if (file) datasetStatus.textContent = `${file.name} を選択しました。`;
});

loadSentencingFileButton.addEventListener("click", async () => {
  const file = sentencingFile.files[0];
  if (!file) {
    datasetStatus.textContent = "先に .xlsx ファイルを選択してください。";
    return;
  }
  loadSentencingFileButton.disabled = true;
  datasetStatus.textContent = "Excelファイルを端末内で読み込んでいます…";
  try {
    const cases = await window.parseSentencingWorkbook(file);
    if (cases.length === 0) {
      throw new Error("判決主文が記載されたデータ行が見つかりません。");
    }
    sentencingCases = cases;
    datasetStatus.textContent = `${cases.length}件を読み込みました。このページを閉じるとデータは消去されます。`;
    if (!result.hidden) {
      renderPrecedents(
        document.querySelector("#offense-keywords").value.trim(),
      );
    }
  } catch (loadError) {
    console.error("Failed to load local sentencing workbook:", loadError);
    const previousDataNote =
      sentencingCases.length > 0
        ? ` 前回読み込んだ${sentencingCases.length}件は引き続き利用できます。`
        : "";
    datasetStatus.textContent = `読み込みできませんでした。${loadError.message}${previousDataNote}`;
  } finally {
    loadSentencingFileButton.disabled = false;
  }
});

const examplePresets = {
  property: [
    { label: "自転車の破損（器物損壊・損害賠償）", summary: "AがBの自転車を倒し、車輪が曲がった。近くの防犯カメラに倒れる様子が映っている。", claim: "修理代の見積額を支払ってほしい。", response: "自転車に触れたことは認めるが、壊したかどうかは分からない。", evidence: "strong", fault: "denied", damage: "18000", settlement: "partial" },
    { label: "駐車中の車のドアに傷", summary: "駐車場で、通りがかった人が停めてあった車のドアを蹴り、へこみと傷がついた。防犯カメラに蹴る様子が映っている。", claim: "修理費用を支払ってほしい。", response: "蹴ったのは事実だが、既に傷があったと思う。", evidence: "strong", fault: "unclear", damage: "45000", settlement: "none" },
  ],
  theft: [
    { label: "店内での万引き（窃盗）", summary: "店内で商品を鞄に入れ、会計をせずに店を出ようとしたところを店員が確認した。", claim: "商品の代金相当額の支払いと再発防止を求めたい。", response: "会計を忘れていたと説明しており、故意ではないと主張している。", evidence: "strong", fault: "admitted", damage: "5000",     settlement: "resolved", planning: "sudden", harm: "minor", record: "none", remorse: "yes" },
    { label: "上三川強盗殺人事件（2026年・実際の事件）", summary: "2026年5月14日、栃木県河内郡上三川町の民家に、SNSの「闇バイト」で集められた少年らが押し入った。金品を探す途中で住人の女性と鉢合わせし、刃物で刺されて死亡した。住人の息子2人もバールで殴られてけがをした。指示役の夫婦やリクルーター役も逮捕されている。（出典：Wikipedia「上三川強盗殺人事件」。判決は本文で確認してください）", claim: "事実関係を明らかにし、指示役を含めた責任の所在と厳正な処分を求めたい。", response: "実行役の一部は犯行に関与したことを認めていると報じられている。詳しい主張は判決文や報道で確認してください。", evidence: "strong", fault: "admitted", damage: "", settlement: "unknown",     planning: "planned", harm: "severe", social: "local", record: "unknown", remorse: "unknown" },
    { label: "駐輪場の自転車の持ち去り", summary: "駐輪場に停めた自転車がなくなり、後日、別の人が乗っているのを見つけた。相手は譲り受けたと主張している。", claim: "自転車の返還、または代金相当額の支払いを求めたい。", response: "もらったもので、盗んではないと主張している。", evidence: "some", fault: "denied", damage: "30000", settlement: "none" },
  ],
  fraud: [
    { label: "「必ず儲かる」投資の勧誘", summary: "知人から『必ず儲かる』と勧められ出資金を払ったが、その後連絡が取れなくなった。", claim: "出資金の返還を求めたい。", response: "投資は自己責任であり、詐欺ではないと主張している。", evidence: "some", fault: "denied", damage: "200000", settlement: "none" },
    { label: "預かったお金の使い込み", summary: "友人から預かった現金を、返さずに自分の生活費に使ってしまったと本人が認めている。", claim: "預かった金額の返還を求めたい。", response: "一部は返す予定だと話している。", evidence: "strong", fault: "admitted", damage: "300000", settlement: "partial" },
    { label: "ルフィ広域強盗事件（2022〜2023年・実際の事件）", actual: "実行役の判決は、懲役2年1月から無期懲役までと報じられています（人によって大きく異なります）。", summary: "2022年5月から2023年1月にかけて、フィリピンの収容施設にいた指示役らがSNSの「闇バイト」で日本各地の実行犯を集め、連続して強盗を行わせた。狛江市の住宅では90代の女性が死亡した。実行犯を含む26人が検挙され、実行犯22人の判決は懲役2年1月から無期懲役までと報じられている。（出典：Wikipedia「ルフィ広域強盗事件」。個別の判決内容は本文で確認してください）", claim: "事実関係を明らかにし、指示役を含めた責任の所在と厳正な処分を求めたい。", response: "実行役の立場によって関与の程度が異なり、量刑も大きく分かれたと報じられている。詳しい主張は判決文や報道で確認してください。", evidence: "strong", fault: "admitted", damage: "", settlement: "unknown",     planning: "planned", harm: "severe", social: "wide", record: "unknown", remorse: "unknown" },
  ],
  assault: [
    { label: "口論の末の暴行", summary: "飲み会で口論になり、相手の腕を掴んで突き飛ばされ、転倒して腰を痛めた。", claim: "治療費と慰謝料を支払ってほしい。", response: "腕を掴んだが、先に相手が手を出してきたと主張している。", evidence: "some", fault: "denied", damage: "80000", settlement: "none" },
    { label: "駅での接触から殴打", summary: "混雑した駅で肩がぶつかったことをきっかけに殴られ、前歯が折れた。目撃者が一人いる。", claim: "治療費の支払いと処罰を求めたい。", response: "肩が当たったのは認めるが、殴ってはいないと主張している。", evidence: "strong", fault: "denied", damage: "150000", settlement: "none" },
  ],
  murder: [
    { label: "秋葉原通り魔事件（2008年・実際の事件）", actual: "死刑（2015年に確定）。殺人罪などで起訴された事件で、死刑判決が確定したと報じられています。", summary: "2008年6月8日、東京都千代田区外神田でトラックで歩行者をはねた後、ナイフで通行人を次々に襲った。7人が死亡し、10人が重軽傷を負った。（出典：Wikipedia「秋葉原通り魔事件」。実際の判決は死刑で、2015年に確定）", claim: "事実関係を明らかにし、厳正な処分を求めたい。", response: "起訴された事実は大きく争われていない。詳しい主張は判決文や報道で確認してください。", evidence: "strong", fault: "admitted", damage: "", settlement: "unknown",     planning: "planned", harm: "severe", social: "wide", record: "unknown", remorse: "unknown" },
    { label: "京都アニメーション放火殺人事件（2019年・実際の事件）", actual: "死刑（2025年1月に確定）。放火殺人などで起訴された事件で、死刑判決が確定したと報じられています。", summary: "2019年7月18日、京都市伏見区の京都アニメーション第1スタジオにガソリンをまいて放火した。36人が死亡し、34人が負傷した。（出典：Wikipedia「京都アニメーション放火殺人事件」。実際の判決は死刑で、2025年1月に確定）", claim: "事実関係を明らかにし、厳正な処分を求めたい。", response: "犯行の事実は大きく争われていない。詳しい主張は判決文や報道で確認してください。", evidence: "strong", fault: "admitted", damage: "", settlement: "unknown",     planning: "planned", harm: "severe", social: "wide", record: "unknown", remorse: "unknown" },
  ],
  intrusion: [
    { label: "元交際相手の部屋への無断侵入", summary: "別れた相手の部屋に合鍵を使って無断で入った。室内で物を取り出しているところを確認された。", claim: "無断侵入をやめさせ、謝罪をしてほしい。", response: "荷物を取りに来ただけで、勝手に入ったことは認めている。",     evidence: "strong", fault: "admitted", damage: "", settlement: "none", planning: "sudden", harm: "minor", record: "none", remorse: "yes" },
    { label: "隣室のベランダからの侵入疑い", summary: "隣人が、夜にベランダを乗り越えて部屋に入り込んだと主張している。ベランダに足跡のみが残っていた。", claim: "二度と入らないようにしてほしい。", response: "ベランダには入っていないと否定している。", evidence: "weak", fault: "denied", damage: "", settlement: "unknown" },
  ],
  drugs: [
    { label: "所持品からの薬物発見", summary: "職務質問を受けた際、鞄から少量の白い粉が見つかった。本人は知人から預かった物だと説明している。", claim: "事実関係を確認し、適切な判断を求めたい。", response: "自分の物ではなく、預かっただけだと主張している。", evidence: "some", fault: "denied", damage: "", settlement: "unknown" },
    { label: "友人への譲渡", summary: "友人に大麻を譲ったことを本人が認めている。お金は受け取っていないと話している。", claim: "事実関係を明らかにし、適切な処分を求めたい。", response: "譲ったことは認め、反省していると話している。", evidence: "strong", fault: "admitted", damage: "", settlement: "unknown" },
  ],
  otherCrime: [
    { label: "拾った財布の中身の使い込み", summary: "電車内で拾った財布を届けず、中の現金を使ってしまったと本人が話している。", claim: "財布と現金の返還を求めたい。", response: "拾った時点では持ち主が分からなかったと説明している。", evidence: "some", fault: "admitted", damage: "12000", settlement: "none" },
    { label: "学校備品の無断持ち出し", summary: "学校の備品を無断で持ち帰り、返却を求められても応じなかった。", claim: "備品の返却と弁償を求めたい。", response: "借りるつもりだったが、返す機会を逃したと説明している。", evidence: "strong", fault: "admitted", damage: "8000", settlement: "partial" },
  ],
  traffic: [
    { label: "駐車場での接触事故（交通事故）", summary: "駐車場で後退してきた車が、停車中の相手の車の側面に接触し、ドアに傷がついた。", claim: "修理費用を負担してほしい。", response: "接触はしたが、相手の車が近くに停まっていたことも影響したと考えている。", evidence: "strong", fault: "unclear", damage: "120000", settlement: "partial" },
    { label: "池袋暴走事故（2019年・実際の事件）", actual: "実刑判決が確定したと記載されています（刑期の数字は本文で確認してください）。", summary: "2019年4月19日、東京都豊島区の池袋で乗用車が歩道に突っ込み、母娘2人が死亡し、他の人もけがをした。運転者は自動車運転処罰法違反などで起訴され、実刑判決が確定したと記載されている。（出典：Wikipedia「池袋暴走事故 (2019年)」。個別の量刑は本文で確認してください）", claim: "事実関係を明らかにし、被害者への賠償と厳正な処分を求めたい。", response: "運転していたことは争いがないと報じられている。詳しい主張は判決文や報道で確認してください。", evidence: "strong", fault: "admitted", damage: "",     planning: "planned", harm: "severe", social: "wide", record: "unknown", remorse: "unknown" },
  ],
  contract: [
    { label: "口約束の後払いの報酬", summary: "引っ越しの手伝いを頼み、作業後に報酬を払うと約束したが支払いがない。LINEのやり取りが残っている。", claim: "約束した報酬の支払いを求めたい。", response: "作業内容が聞いていたものと違ったので、払えないと主張している。", evidence: "some", fault: "denied", damage: "30000", settlement: "none" },
    { label: "納期の遅れ", summary: "ホームページ制作を頼んだが、約束の期限を大幅に過ぎて納品された。契約書は作成されていない。", claim: "代金の減額と遅延分の補償を求めたい。", response: "作業量が想定より多かったため、遅れは仕方がなかったと説明している。", evidence: "some", fault: "unclear", damage: "50000", settlement: "partial" },
  ],
  consumer: [
    { label: "通販の返品トラブル（消費者）", summary: "通販で購入した商品が説明と違い、返品を申し出たが販売店が応じない。", claim: "商品代金の返金を求めたい。", response: "返品期限を過ぎており、返品はできないと考えている。", evidence: "some", fault: "denied", damage: "15000", settlement: "none" },
    { label: "定期購入の解約トラブル", summary: "定期購入の化粧品を解約しようとしたが電話がつながらず、次の月も料金が引き落とされた。", claim: "引き落とされた料金の返金と解約を求めたい。", response: "定期購入であることは最初に表示したと主張している。", evidence: "some", fault: "denied", damage: "9800", settlement: "none" },
  ],
  labor: [
    { label: "残業代の未払い", summary: "繁忙期に毎日2時間の残業をしたが、残業代が支払われていない。タイムカードの記録は残っている。", claim: "未払いの残業代を支払ってほしい。", response: "残業は本人の判断で行ったもので、指示はしていないと主張している。", evidence: "strong", fault: "denied", damage: "240000", settlement: "none" },
    { label: "寝過ごしを理由とした解雇（判例・1977年）", summary: "放送局のアナウンサーが寝過ごして遅刻したことを理由に解雇された。最高裁は、事情を考慮すると解雇は重すぎ、無効だと判断した。（出典：Wikipedia「高知放送事件」。最判昭和52年1月31日）", claim: "解雇の撤回か、解決金の支払いを求めたい。", response: "遅刻や欠勤を繰り返しており、解雇は仕方がなかったと説明している。", evidence: "some", fault: "denied", damage: "400000", settlement: "none" },
  ],
  housing: [
    { label: "原状回復費用と敷金（判例・2005年）", summary: "賃貸借の退去時に、通常の使用による損耗や経年変化まで借主負担とされた。最高裁は、通常損耗・経年変化は原則として借主の負担に含まれないと判断した。（出典：Wikipedia「敷金」「原状回復に関する判例」。最判平成17年12月16日）", claim: "差し引かれた敷金の返還を求めたい。", response: "通常の使用を超える汚れや傷があったため、費用負担は妥当だと考えている。", evidence: "some", fault: "denied", damage: "80000", settlement: "none" },
    { label: "雨漏りの修繕", summary: "入居後に天井から雨漏りが続いたが、大家が修理をしない。借主は家賃の一部を支払わずにいる。", claim: "修理の実施を求めたい。", response: "建物の劣化によるもので、修理は契約上借主の負担だと主張している。", evidence: "some", fault: "denied", damage: "", settlement: "none" },
  ],
  neighbor: [
    { label: "深夜の騒音", summary: "上階の住人の深夜の足音や物音が続き、眠れない日が続いている。録音が一部残っている。", claim: "騒音をやめてほしい。", response: "生活音の範囲内だと考えており、対応は難しいと話している。", evidence: "some", fault: "denied", damage: "", settlement: "unknown" },
    { label: "隣家の木の枝による被害", summary: "隣の家の木の枝が敷地に大きく張り出し、落ち葉や枝で物置が傷んだ。", claim: "枝を切ることと、物置の修理費用の負担を求めたい。", response: "枝は隣家の木で、切る義務はないと主張している。", evidence: "weak", fault: "denied", damage: "60000", settlement: "none" },
  ],
  defamation: [
    { label: "SNSの投稿をめぐる名誉毀損", summary: "SNSに、特定の人物が不正をしたという投稿がされ、多くの人に拡散された。", claim: "投稿の削除と謝罪を求めたい。", response: "事実に基づく意見だと考えており、削除には応じられないとしている。", evidence: "some", fault: "denied", damage: "", settlement: "none" },
    { label: "口コミサイトへの虚偽の評価", summary: "飲食店が、実際には行っていない衛生問題を口コミサイトに書かれ、客足が落ちた。", claim: "投稿の削除と損害の賠償を求めたい。", response: "実際に体験した内容を書いただけだと主張している。", evidence: "some", fault: "denied", damage: "300000", settlement: "none" },
  ],
  family: [
    { label: "遺産預金の引き出し", summary: "父の死後、兄が遺産の預金を一人で引き出したことが分かった。遺産分割の話し合いはまだ行われていない。", claim: "引き出した分の返還と、遺産分割の話し合いを求めたい。", response: "生活費の立て替えとして使ったと説明している。", evidence: "some", fault: "denied", damage: "1000000", settlement: "none" },
    { label: "親の介護費用の負担", summary: "親の介護費用を一人が長く負担してきたが、他の兄弟は払っていない。領収書は残っている。", claim: "兄弟それぞれに負担分の支払いを求めたい。", response: "同居していない以上、負担する義務はないと主張している。", evidence: "strong", fault: "denied", damage: "600000", settlement: "none" },
  ],
  school: [
    { label: "部活動での嫌がらせ", summary: "部活動で同級生から繰り返し悪口を言われ、部費を隠された。担任に相談したが改善されていない。", claim: "再発防止と、学校による事実確認を求めたい。", response: "冗談のつもりで、いじめではないと説明している。", evidence: "some", fault: "denied", damage: "", settlement: "unknown" },
    { label: "職場の強い叱責（パワハラ）", summary: "上司から人前で何度も強い叱責を受け、体調を崩して休職した。メールに叱責の内容が残っている。", claim: "慰謝料と休職期間の補償を求めたい。", response: "指導の範囲内で、パワハラではないと主張している。", evidence: "strong", fault: "denied", damage: "500000", settlement: "none" },
  ],
  other: [
    { label: "町内会の会費の使い道", summary: "町内会の会費の使い道について、会計担当が説明をしないと住民が不満を持っている。", claim: "会計の内容を公開してほしい。", response: "会計資料は揃っており、問題はないと説明している。", evidence: "weak", fault: "unclear", damage: "", settlement: "unknown" },
    { label: "フリマアプリの中古品トラブル", summary: "フリマアプリでゲーム機を買ったが、届いた品は説明にない傷があった。出品者は現状のままで売ったと主張している。", claim: "一部返金を求めたい。", response: "写真と説明を確認してもらうよう求めている。", evidence: "some", fault: "denied", damage: "8000", settlement: "none" },
  ],
};

const exampleSelect = document.querySelector("#example-select");
const caseTypeSelect = document.querySelector("#case-type");

const exampleSearch = document.querySelector("#example-search");
const sampleButton = document.querySelector("#sample-button");

const allExamples = Object.entries(examplePresets).flatMap(([type, list]) =>
  list.map((preset) => ({ type, preset }))
);

const renderExampleOptions = () => {
  const query = exampleSearch.value.trim().toLowerCase();
  let entries;
  if (query) {
    const terms = query.split(/\s+/);
    entries = allExamples
      .map((item) => {
        const label = `${caseTypeLabels[item.type]} ${item.preset.label}`.toLowerCase();
        const text = [label, item.preset.summary].join(" ").toLowerCase();
        const score = terms.filter((term) => text.includes(term)).length
          + terms.filter((term) => label.includes(term)).length;
        return { ...item, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
  } else {
    entries = allExamples.filter(({ type }) => type === caseTypeSelect.value);
  }
  if (!entries.length) {
    exampleSelect.innerHTML = `<option value="">該当する事例がありません</option>`;
    sampleButton.disabled = true;
    return;
  }
  sampleButton.disabled = false;
  exampleSelect.innerHTML = entries
    .map(({ type, preset }) => {
      const name = query ? `【${caseTypeLabels[type]}】` : "";
      return `<option value="${type}|${examplePresets[type].indexOf(preset)}">${name}${preset.label}</option>`;
    })
    .join("");
};

const applyExamplePreset = () => {
  const [type, index] = exampleSelect.value.split("|");
  const preset = (examplePresets[type] || [])[Number(index)];
  if (!preset) return;
  if (type !== caseTypeSelect.value) {
    caseTypeSelect.value = type;
    updateDetailFields();
  }
  document.querySelector("#case-summary").value = preset.summary;
  document.querySelector("#claim").value = preset.claim;
  document.querySelector("#response").value = preset.response;
  document.querySelector("#evidence").value = preset.evidence;
  document.querySelector("#fault").value = preset.fault;
  document.querySelector("#damage").value = preset.damage;
  document.querySelector("#settlement").value = preset.settlement;
  for (const key of ["planning", "harm", "social", "record", "remorse"]) {
    document.querySelector(`#${key}`).value = preset[key] || "unknown";
  }
  error.textContent = "";
  document.querySelector("#case-summary").focus();
};

const renderActualComparison = (values, judgment) => {
  const box = document.querySelector("#actual-box");
  const matched = Object.values(examplePresets)
    .flat()
    .find((preset) => preset.actual && preset.summary === values.summary);
  box.hidden = !matched;
  if (!matched) return;
  document.querySelector("#actual-text").textContent = matched.actual;
  document.querySelector("#actual-compare").textContent =
    `模擬の結果：${judgment.verdict.replace(/。$/, "")}。実際の判決とは異なる場合があります。`;
};

caseTypeSelect.addEventListener("change", () => {
  renderExampleOptions();
  updateDetailFields();
});
updateDetailFields();
sampleButton.addEventListener("click", applyExamplePreset);
exampleSearch.addEventListener("input", renderExampleOptions);
renderExampleOptions();
