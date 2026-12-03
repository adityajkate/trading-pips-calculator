(() => {
  const PRESETS = {
    forex: {
      label: "Forex 4-Dec",
      pipSize: 0.0001,
      tickSize: 0.00001,
      decimals: 5,
      defaultEntry: 1.085,
      defaultSlPips: 20,
      defaultTpPips: 100,
      pipValuePerLot: 10
    },
    jpy: {
      label: "JPY Pairs",
      pipSize: 0.01,
      tickSize: 0.001,
      decimals: 3,
      defaultEntry: 149.5,
      defaultSlPips: 20,
      defaultTpPips: 100,
      pipValuePerLot: 6.69
    },
    gold: {
      label: "Gold XAU",
      pipSize: 0.1,
      tickSize: 0.01,
      decimals: 2,
      defaultEntry: 2650.0,
      defaultSlPips: 50,
      defaultTpPips: 150,
      pipValuePerLot: 10
    },
    indices: {
      label: "Indices",
      pipSize: 1.0,
      tickSize: 0.25,
      decimals: 2,
      defaultEntry: 20500.0,
      defaultSlPips: 25,
      defaultTpPips: 75,
      pipValuePerLot: 1
    },
    crypto: {
      label: "Crypto",
      pipSize: 1.0,
      tickSize: 0.1,
      decimals: 2,
      defaultEntry: 96400.0,
      defaultSlPips: 200,
      defaultTpPips: 600,
      pipValuePerLot: 1
    },
    custom: {
      label: "Custom",
      pipSize: 0.0001,
      tickSize: 0.00001,
      decimals: 5,
      defaultEntry: 1.0,
      defaultSlPips: 20,
      defaultTpPips: 60,
      pipValuePerLot: 10
    }
  };

  const QUICK_CHIPS = {
    pips: {
      sl: [10, 15, 20, 30, 50],
      tp: [20, 40, 60, 100, 150]
    },
    ticks: {
      sl: [50, 100, 200, 300, 500],
      tp: [200, 400, 600, 1000, 1500]
    },
    points: {
      sl: [0.001, 0.002, 0.005, 0.01, 0.02],
      tp: [0.002, 0.005, 0.01, 0.02, 0.05]
    }
  };

  const KILLZONES = [
    { id: "asian", name: "Asian", startHour: 20, startMin: 0, endHour: 24, endMin: 0 },
    { id: "london-open", name: "London Open", startHour: 2, startMin: 0, endHour: 5, endMin: 0 },
    { id: "ny-am", name: "New York AM", startHour: 7, startMin: 0, endHour: 10, endMin: 0 },
    { id: "london-close", name: "London Close", startHour: 10, startMin: 0, endHour: 12, endMin: 0 },
    { id: "ny-pm", name: "New York PM", startHour: 13, startMin: 30, endHour: 16, endMin: 0 }
  ];

  const state = {
    preset: "forex",
    side: "long",
    mode: "pips",
    theme: "dark",
    kzTz: "local"
  };

  const els = {
    root: document.documentElement,
    kzStatusBadge: document.getElementById("kzStatusBadge"),
    kzClockDisplay: document.getElementById("kzClockDisplay"),
    kzTzButtons: Array.from(document.querySelectorAll("[data-kz-tz]")),
    kzGrid: document.getElementById("kzGrid"),
    activeSpecSummary: document.getElementById("activeSpecSummary"),
    directionBadge: document.getElementById("directionBadge"),
    resetBtn: document.getElementById("resetBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeLabel: document.getElementById("themeLabel"),
    themeIcon: document.getElementById("themeIcon"),
    presetButtons: Array.from(document.querySelectorAll("[data-preset]")),
    pipSizeInput: document.getElementById("pipSizeInput"),
    tickSizeInput: document.getElementById("tickSizeInput"),
    decimalsInput: document.getElementById("decimalsInput"),
    sideLongBtn: document.getElementById("sideLongBtn"),
    sideShortBtn: document.getElementById("sideShortBtn"),
    entryInputGroup: document.getElementById("entryInputGroup"),
    entryPriceInput: document.getElementById("entryPriceInput"),
    nudgeDownBtn: document.getElementById("nudgeDownBtn"),
    nudgeUpBtn: document.getElementById("nudgeUpBtn"),
    modeTabs: Array.from(document.querySelectorAll("[data-mode]")),
    slInputLabel: document.getElementById("slInputLabel"),
    tpInputLabel: document.getElementById("tpInputLabel"),
    slUnitTag: document.getElementById("slUnitTag"),
    tpUnitTag: document.getElementById("tpUnitTag"),
    slInput: document.getElementById("slInput"),
    tpInput: document.getElementById("tpInput"),
    slQuickChips: document.getElementById("slQuickChips"),
    tpQuickChips: document.getElementById("tpQuickChips"),
    rrPresetButtons: Array.from(document.querySelectorAll("[data-rr]")),
    lotSizeInput: document.getElementById("lotSizeInput"),
    pipValueInput: document.getElementById("pipValueInput"),
    validationAlert: document.getElementById("validationAlert"),
    validationText: document.getElementById("validationText"),
    copyTpBtn: document.getElementById("copyTpBtn"),
    copySlBtn: document.getElementById("copySlBtn"),
    copySummaryBtn: document.getElementById("copySummaryBtn"),
    tpPriceOutput: document.getElementById("tpPriceOutput"),
    tpMetaOutput: document.getElementById("tpMetaOutput"),
    slPriceOutput: document.getElementById("slPriceOutput"),
    slMetaOutput: document.getElementById("slMetaOutput"),
    rrOutput: document.getElementById("rrOutput"),
    rrQualityBadge: document.getElementById("rrQualityBadge"),
    svgTpRect: document.getElementById("svgTpRect"),
    svgSlRect: document.getElementById("svgSlRect"),
    svgHistoryPath: document.getElementById("svgHistoryPath"),
    svgProjPath: document.getElementById("svgProjPath"),
    svgTpLine: document.getElementById("svgTpLine"),
    svgEntryLine: document.getElementById("svgEntryLine"),
    svgSlLine: document.getElementById("svgSlLine"),
    svgEntryDot: document.getElementById("svgEntryDot"),
    svgTpCaption: document.getElementById("svgTpCaption"),
    svgSlCaption: document.getElementById("svgSlCaption"),
    svgTpTag: document.getElementById("svgTpTag"),
    svgEntryTag: document.getElementById("svgEntryTag"),
    svgSlTag: document.getElementById("svgSlTag"),
    svgTpAxisText: document.getElementById("svgTpAxisText"),
    svgEntryAxisText: document.getElementById("svgEntryAxisText"),
    svgSlAxisText: document.getElementById("svgSlAxisText"),
    riskShareBar: document.getElementById("riskShareBar"),
    rewardShareBar: document.getElementById("rewardShareBar"),
    ladderSlPrice: document.getElementById("ladderSlPrice"),
    ladderEntryPrice: document.getElementById("ladderEntryPrice"),
    ladderTpPrice: document.getElementById("ladderTpPrice"),
    rowTpPrice: document.getElementById("rowTpPrice"),
    rowTpPips: document.getElementById("rowTpPips"),
    rowTpTicks: document.getElementById("rowTpTicks"),
    rowTpPct: document.getElementById("rowTpPct"),
    rowTpPnl: document.getElementById("rowTpPnl"),
    rowEntryPrice: document.getElementById("rowEntryPrice"),
    rowEntryPips: document.getElementById("rowEntryPips"),
    rowEntryTicks: document.getElementById("rowEntryTicks"),
    rowEntryPct: document.getElementById("rowEntryPct"),
    rowEntryPnl: document.getElementById("rowEntryPnl"),
    rowSlPrice: document.getElementById("rowSlPrice"),
    rowSlPips: document.getElementById("rowSlPips"),
    rowSlTicks: document.getElementById("rowSlTicks"),
    rowSlPct: document.getElementById("rowSlPct"),
    rowSlPnl: document.getElementById("rowSlPnl"),
    rowRangePoints: document.getElementById("rowRangePoints"),
    rowRangePips: document.getElementById("rowRangePips"),
    rowRangeTicks: document.getElementById("rowRangeTicks"),
    rowRangePct: document.getElementById("rowRangePct"),
    rowRangeRr: document.getElementById("rowRangeRr")
  };

  function parsePositive(inputEl) {
    const raw = String(inputEl.value).trim();
    if (raw === "") {
      return null;
    }
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      return NaN;
    }
    return num;
  }

  function clampDecimals(val) {
    const n = Math.round(Number(val));
    if (!Number.isFinite(n) || n < 0) {
      return 0;
    }
    if (n > 8) {
      return 8;
    }
    return n;
  }

  function roundTo(num, decimals) {
    if (!Number.isFinite(num)) {
      return NaN;
    }
    const factor = Math.pow(10, clampDecimals(decimals));
    return Math.round((num + Number.EPSILON) * factor) / factor;
  }

  function formatFixed(num, decimals) {
    if (!Number.isFinite(num)) {
      return "—";
    }
    return roundTo(num, decimals).toFixed(clampDecimals(decimals));
  }

  function formatNumber(num, decimals) {
    if (!Number.isFinite(num)) {
      return "—";
    }
    const d = clampDecimals(decimals);
    return roundTo(num, d).toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    });
  }

  function formatSigned(num, decimals, suffix = "") {
    if (!Number.isFinite(num)) {
      return "—";
    }
    const sign = num > 0 ? "+" : num < 0 ? "-" : "";
    return `${sign}${formatNumber(Math.abs(num), decimals)}${suffix}`;
  }

  function formatMoney(num) {
    if (!Number.isFinite(num)) {
      return "—";
    }
    const sign = num > 0 ? "+" : num < 0 ? "-" : "";
    return `${sign}$${formatNumber(Math.abs(num), 2)}`;
  }

  function getStepPrecision(step) {
    if (!Number.isFinite(step) || step <= 0) {
      return 4;
    }
    const str = step.toString();
    if (str.includes("e-")) {
      return Math.min(8, Number(str.split("e-")[1]) || 4);
    }
    const parts = str.split(".");
    return parts.length === 2 ? Math.min(8, parts[1].length) : 0;
  }

  function getSpec() {
    const pipSize = parsePositive(els.pipSizeInput);
    const tickSize = parsePositive(els.tickSizeInput);
    const decimals = clampDecimals(els.decimalsInput.value);
    const lots = parsePositive(els.lotSizeInput);
    const pipValue = parsePositive(els.pipValueInput);
    return {
      pipSize: Number.isFinite(pipSize) && pipSize > 0 ? pipSize : NaN,
      tickSize: Number.isFinite(tickSize) && tickSize > 0 ? tickSize : NaN,
      decimals,
      lots: Number.isFinite(lots) && lots >= 0 ? lots : 0,
      pipValue: Number.isFinite(pipValue) && pipValue >= 0 ? pipValue : 0
    };
  }

  function renderQuickChips() {
    if (state.mode === "price") {
      els.slQuickChips.innerHTML = "";
      els.tpQuickChips.innerHTML = "";
      return;
    }
    const spec = getSpec();
    let chips = QUICK_CHIPS[state.mode];
    if (state.mode === "points" && Number.isFinite(spec.pipSize)) {
      const multipliers = [10, 20, 30, 50, 100];
      const tpMultipliers = [20, 40, 60, 100, 150];
      chips = {
        sl: multipliers.map((m) => roundTo(m * spec.pipSize, spec.decimals)),
        tp: tpMultipliers.map((m) => roundTo(m * spec.pipSize, spec.decimals))
      };
    }

    const renderGroup = (container, values, targetInput, labelPrefix) => {
      container.innerHTML = "";
      values.forEach((v) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "calc-chip";
        btn.textContent = String(v);
        btn.setAttribute("aria-label", `${labelPrefix} ${v}`);
        btn.setAttribute("aria-pressed", Number(targetInput.value) === v ? "true" : "false");
        btn.addEventListener("click", () => {
          targetInput.value = String(v);
          calculate();
        });
        container.appendChild(btn);
      });
    };

    renderGroup(els.slQuickChips, chips.sl, els.slInput, "Set stop loss to");
    renderGroup(els.tpQuickChips, chips.tp, els.tpInput, "Set take profit to");
  }

  function updateModeLabels() {
    const modeConfig = {
      pips: { unit: "PIPS", slLabel: "Stop Loss (Pips)", tpLabel: "Take Profit (Pips)" },
      ticks: { unit: "TICKS", slLabel: "Stop Loss (Ticks)", tpLabel: "Take Profit (Ticks)" },
      points: { unit: "PTS", slLabel: "Stop Loss (Points)", tpLabel: "Take Profit (Points)" },
      price: { unit: "PRICE", slLabel: "Stop Loss Price", tpLabel: "Take Profit Price" }
    };
    const cfg = modeConfig[state.mode];
    els.slUnitTag.textContent = cfg.unit;
    els.tpUnitTag.textContent = cfg.unit;
    els.slInputLabel.lastElementChild.textContent = cfg.slLabel;
    els.tpInputLabel.lastElementChild.textContent = cfg.tpLabel;

    els.modeTabs.forEach((tab) => {
      tab.setAttribute("aria-selected", tab.dataset.mode === state.mode ? "true" : "false");
    });

    renderQuickChips();
  }

  function computeSnapshot() {
    const spec = getSpec();
    const entry = parsePositive(els.entryPriceInput);
    const slRaw = parsePositive(els.slInput);
    const tpRaw = parsePositive(els.tpInput);

    if (!Number.isFinite(spec.pipSize) || !Number.isFinite(spec.tickSize)) {
      return { valid: false, message: "Enter positive Pip Size and Tick Size values." };
    }

    if (entry === null || !Number.isFinite(entry) || entry <= 0) {
      return { valid: false, message: "Enter a valid positive Entry Price to calculate TP and SL." };
    }

    if (slRaw === null && tpRaw === null) {
      return { valid: false, message: "Enter a Stop Loss or Take Profit value." };
    }

    if ((slRaw !== null && !Number.isFinite(slRaw)) || (tpRaw !== null && !Number.isFinite(tpRaw))) {
      return { valid: false, message: "Stop Loss and Take Profit must be valid numbers." };
    }

    if ((slRaw !== null && slRaw < 0) || (tpRaw !== null && tpRaw < 0)) {
      return { valid: false, message: "Values cannot be negative." };
    }

    const isLong = state.side === "long";
    let slPoints = NaN;
    let tpPoints = NaN;
    let slPrice = NaN;
    let tpPrice = NaN;

    if (state.mode === "pips") {
      slPoints = slRaw !== null ? slRaw * spec.pipSize : NaN;
      tpPoints = tpRaw !== null ? tpRaw * spec.pipSize : NaN;
      slPrice = Number.isFinite(slPoints) ? (isLong ? entry - slPoints : entry + slPoints) : NaN;
      tpPrice = Number.isFinite(tpPoints) ? (isLong ? entry + tpPoints : entry - tpPoints) : NaN;
    } else if (state.mode === "ticks") {
      slPoints = slRaw !== null ? slRaw * spec.tickSize : NaN;
      tpPoints = tpRaw !== null ? tpRaw * spec.tickSize : NaN;
      slPrice = Number.isFinite(slPoints) ? (isLong ? entry - slPoints : entry + slPoints) : NaN;
      tpPrice = Number.isFinite(tpPoints) ? (isLong ? entry + tpPoints : entry - tpPoints) : NaN;
    } else if (state.mode === "points") {
      slPoints = slRaw !== null ? slRaw : NaN;
      tpPoints = tpRaw !== null ? tpRaw : NaN;
      slPrice = Number.isFinite(slPoints) ? (isLong ? entry - slPoints : entry + slPoints) : NaN;
      tpPrice = Number.isFinite(tpPoints) ? (isLong ? entry + tpPoints : entry - tpPoints) : NaN;
    } else {
      slPrice = slRaw !== null ? slRaw : NaN;
      tpPrice = tpRaw !== null ? tpRaw : NaN;
      if (Number.isFinite(slPrice)) {
        slPoints = isLong ? entry - slPrice : slPrice - entry;
      }
      if (Number.isFinite(tpPrice)) {
        tpPoints = isLong ? tpPrice - entry : entry - tpPrice;
      }
    }

    const warnings = [];
    if (Number.isFinite(slPrice) && slPrice <= 0) {
      warnings.push("Stop Loss price is at or below zero.");
    }
    if (Number.isFinite(tpPrice) && tpPrice <= 0) {
      warnings.push("Take Profit price is at or below zero.");
    }
    if (state.mode === "price") {
      if (Number.isFinite(slPoints) && slPoints <= 0) {
        warnings.push(isLong ? "For Long, Stop Loss price must be below Entry Price." : "For Short, Stop Loss price must be above Entry Price.");
      }
      if (Number.isFinite(tpPoints) && tpPoints <= 0) {
        warnings.push(isLong ? "For Long, Take Profit price must be above Entry Price." : "For Short, Take Profit price must be below Entry Price.");
      }
    }

    const slPips = Number.isFinite(slPoints) ? slPoints / spec.pipSize : NaN;
    const tpPips = Number.isFinite(tpPoints) ? tpPoints / spec.pipSize : NaN;
    const slTicks = Number.isFinite(slPoints) ? slPoints / spec.tickSize : NaN;
    const tpTicks = Number.isFinite(tpPoints) ? tpPoints / spec.tickSize : NaN;
    const slPct = Number.isFinite(slPoints) ? (slPoints / entry) * 100 : NaN;
    const tpPct = Number.isFinite(tpPoints) ? (tpPoints / entry) * 100 : NaN;

    const rr = Number.isFinite(slPoints) && Number.isFinite(tpPoints) && slPoints > 0 && tpPoints > 0
      ? tpPoints / slPoints
      : NaN;

    const hasSizing = spec.lots > 0 && spec.pipValue > 0;
    const slPnl = hasSizing && Number.isFinite(slPips) ? -(Math.abs(slPips) * spec.lots * spec.pipValue) : NaN;
    const tpPnl = hasSizing && Number.isFinite(tpPips) ? Math.abs(tpPips) * spec.lots * spec.pipValue : NaN;

    return {
      valid: true,
      warnings,
      spec,
      entry,
      slPrice,
      tpPrice,
      slPoints,
      tpPoints,
      slPips,
      tpPips,
      slTicks,
      tpTicks,
      slPct,
      tpPct,
      rr,
      slPnl,
      tpPnl
    };
  }

  function showWarning(message) {
    if (!message) {
      els.validationAlert.classList.add("hidden");
      els.validationText.textContent = "";
      return;
    }
    els.validationAlert.classList.remove("hidden");
    els.validationText.textContent = message;
  }

  function renderSvgBlueprint(snap, tpStr, slStr, entryStr) {
    const topY = 26;
    const bottomY = 198;
    const span = bottomY - topY;
    const minZone = 32;
    const isLong = state.side === "long";

    const hasSl = snap && Number.isFinite(snap.slPoints) && snap.slPoints > 0;
    const hasTp = snap && Number.isFinite(snap.tpPoints) && snap.tpPoints > 0;

    let riskFraction = 0.5;
    if (hasSl && hasTp) {
      riskFraction = snap.slPoints / (snap.slPoints + snap.tpPoints);
    } else if (hasSl && !hasTp) {
      riskFraction = 0.7;
    } else if (!hasSl && hasTp) {
      riskFraction = 0.3;
    }

    const rawRiskH = Math.max(minZone, Math.min(span - minZone, Math.round(span * riskFraction)));
    const rewardH = span - rawRiskH;

    let tpY;
    let entryY;
    let slY;
    let tpRectY;
    let tpRectH;
    let slRectY;
    let slRectH;

    if (isLong) {
      tpY = topY;
      entryY = topY + rewardH;
      slY = bottomY;
      tpRectY = tpY;
      tpRectH = rewardH;
      slRectY = entryY;
      slRectH = rawRiskH;
    } else {
      slY = topY;
      entryY = topY + rawRiskH;
      tpY = bottomY;
      slRectY = slY;
      slRectH = rawRiskH;
      tpRectY = entryY;
      tpRectH = rewardH;
    }

    els.svgTpRect.setAttribute("y", String(tpRectY));
    els.svgTpRect.setAttribute("height", String(tpRectH));
    els.svgSlRect.setAttribute("y", String(slRectY));
    els.svgSlRect.setAttribute("height", String(slRectH));

    els.svgTpLine.setAttribute("y1", String(tpY));
    els.svgTpLine.setAttribute("y2", String(tpY));
    els.svgEntryLine.setAttribute("y1", String(entryY));
    els.svgEntryLine.setAttribute("y2", String(entryY));
    els.svgSlLine.setAttribute("y1", String(slY));
    els.svgSlLine.setAttribute("y2", String(slY));

    els.svgEntryDot.setAttribute("cy", String(entryY));

    const histOffset = isLong ? 14 : -14;
    const histD = `M 202 ${entryY + histOffset} L 222 ${entryY + Math.round(histOffset * 0.25)} L 238 ${entryY + Math.round(histOffset * 0.7)} L 254 ${entryY - Math.round(histOffset * 0.2)} L 268 ${entryY}`;
    const midY = Math.round((entryY + tpY) / 2);
    const pullY = isLong ? midY + 12 : midY - 12;
    const projD = `M 268 ${entryY} L 318 ${midY} L 356 ${pullY} L 414 ${tpY}`;
    els.svgHistoryPath.setAttribute("d", histD);
    els.svgProjPath.setAttribute("d", projD);

    const tpLabelY = isLong ? tpY + 19 : tpY - 10;
    const slLabelY = isLong ? slY - 10 : slY + 19;
    els.svgTpCaption.setAttribute("y", String(tpLabelY));
    els.svgSlCaption.setAttribute("y", String(slLabelY));

    const tpPnlText = snap && Number.isFinite(snap.tpPnl) ? ` · ${formatMoney(snap.tpPnl)}` : "";
    const slPnlText = snap && Number.isFinite(snap.slPnl) ? ` · ${formatMoney(snap.slPnl)}` : "";
    els.svgTpCaption.textContent = snap && Number.isFinite(snap.tpPips)
      ? `▲ TP ${formatSigned(snap.tpPips, 1, " pips")}${tpPnlText}`
      : "▲ TP";
    els.svgSlCaption.textContent = snap && Number.isFinite(snap.slPips)
      ? `▼ SL ${formatSigned(-snap.slPips, 1, " pips")}${slPnlText}`
      : "▼ SL";

    const clampTagY = (lineY) => Math.max(4, Math.min(196, lineY - 12));
    let tpTagY = clampTagY(tpY);
    let entryTagY = clampTagY(entryY);
    let slTagY = clampTagY(slY);

    if (isLong) {
      if (entryTagY - tpTagY < 26) {
        entryTagY = tpTagY + 26;
      }
      if (slTagY - entryTagY < 26) {
        entryTagY = slTagY - 26;
      }
    } else {
      if (entryTagY - slTagY < 26) {
        entryTagY = slTagY + 26;
      }
      if (tpTagY - entryTagY < 26) {
        entryTagY = tpTagY - 26;
      }
    }

    els.svgTpTag.setAttribute("transform", `translate(444, ${tpTagY})`);
    els.svgEntryTag.setAttribute("transform", `translate(444, ${entryTagY})`);
    els.svgSlTag.setAttribute("transform", `translate(444, ${slTagY})`);

    els.svgTpAxisText.textContent = tpStr;
    els.svgEntryAxisText.textContent = entryStr;
    els.svgSlAxisText.textContent = slStr;
  }

  function setEmptyOutputs() {
    els.tpPriceOutput.textContent = "—";
    els.slPriceOutput.textContent = "—";
    els.tpMetaOutput.textContent = "Enter price and target";
    els.slMetaOutput.textContent = "Enter price and stop";
    els.rrOutput.textContent = "—";
    els.rrQualityBadge.textContent = "Pending";
    els.rrQualityBadge.className = "calc-badge-neutral px-2 py-0.5 text-label-sm";
    els.riskShareBar.style.transform = "scaleX(0)";
    els.riskShareBar.style.opacity = "0";
    els.rewardShareBar.style.opacity = "0";
    els.ladderSlPrice.textContent = "—";
    els.ladderEntryPrice.textContent = "—";
    els.ladderTpPrice.textContent = "—";
    els.rowTpPrice.textContent = "—";
    els.rowTpPips.textContent = "—";
    els.rowTpTicks.textContent = "—";
    els.rowTpPct.textContent = "—";
    els.rowTpPnl.textContent = "—";
    els.rowEntryPrice.textContent = "—";
    els.rowSlPrice.textContent = "—";
    els.rowSlPips.textContent = "—";
    els.rowSlTicks.textContent = "—";
    els.rowSlPct.textContent = "—";
    els.rowSlPnl.textContent = "—";
    els.rowRangePoints.textContent = "—";
    els.rowRangePips.textContent = "—";
    els.rowRangeTicks.textContent = "—";
    els.rowRangePct.textContent = "—";
    els.rowRangeRr.textContent = "—";
    renderSvgBlueprint(null, "—", "—", "—");
  }

  function updateSpecBanner(spec) {
    const presetLabel = PRESETS[state.preset] ? PRESETS[state.preset].label : "Custom";
    const pipText = Number.isFinite(spec.pipSize) ? spec.pipSize : "—";
    const tickText = Number.isFinite(spec.tickSize) ? spec.tickSize : "—";
    els.activeSpecSummary.textContent = `${presetLabel} · 1 pip = ${pipText} · 1 tick = ${tickText}`;
  }

  function syncActiveQuickChips() {
    const slVal = parsePositive(els.slInput);
    const tpVal = parsePositive(els.tpInput);
    els.slQuickChips.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.textContent) === slVal ? "true" : "false");
    });
    els.tpQuickChips.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.textContent) === tpVal ? "true" : "false");
    });
  }

  function calculate() {
    const snap = computeSnapshot();
    const spec = snap.spec || getSpec();
    updateSpecBanner(spec);
    syncActiveQuickChips();

    const entryRaw = parsePositive(els.entryPriceInput);
    const entryValid = entryRaw !== null && Number.isFinite(entryRaw) && entryRaw > 0;
    els.entryPriceInput.setAttribute("aria-invalid", entryValid ? "false" : "true");
    els.entryInputGroup.setAttribute("data-invalid", entryValid ? "false" : "true");

    if (state.side === "long") {
      els.directionBadge.textContent = "LONG";
      els.directionBadge.className = "calc-badge-tp px-2.5 py-1 text-label-sm";
    } else {
      els.directionBadge.textContent = "SHORT";
      els.directionBadge.className = "calc-badge-sl px-2.5 py-1 text-label-sm";
    }

    if (!snap.valid) {
      showWarning(snap.message);
      setEmptyOutputs();
      return;
    }

    showWarning(snap.warnings.join(" "));

    const dec = spec.decimals;
    const tpStr = Number.isFinite(snap.tpPrice) ? formatFixed(snap.tpPrice, dec) : "—";
    const slStr = Number.isFinite(snap.slPrice) ? formatFixed(snap.slPrice, dec) : "—";
    const entryStr = formatFixed(snap.entry, dec);

    els.tpPriceOutput.textContent = tpStr;
    els.slPriceOutput.textContent = slStr;

    els.tpMetaOutput.textContent = Number.isFinite(snap.tpPips)
      ? `${formatSigned(snap.tpPips, 1, " pips")} · ${formatSigned(snap.tpTicks, 0, " ticks")} · ${formatSigned(snap.tpPct, 2, "%")}`
      : "No Take Profit entered";

    els.slMetaOutput.textContent = Number.isFinite(snap.slPips)
      ? `${formatSigned(-snap.slPips, 1, " pips")} · ${formatSigned(-snap.slTicks, 0, " ticks")} · ${formatSigned(-snap.slPct, 2, "%")}`
      : "No Stop Loss entered";

    if (Number.isFinite(snap.rr)) {
      els.rrOutput.textContent = `1 : ${formatNumber(snap.rr, 2)}`;
      if (snap.rr >= 2) {
        els.rrQualityBadge.textContent = "Favorable";
        els.rrQualityBadge.className = "calc-badge-tp px-2 py-0.5 text-label-sm";
      } else if (snap.rr >= 1) {
        els.rrQualityBadge.textContent = "Balanced";
        els.rrQualityBadge.className = "calc-badge-neutral px-2 py-0.5 text-label-sm";
      } else {
        els.rrQualityBadge.textContent = "Low R:R";
        els.rrQualityBadge.className = "calc-badge-warn px-2 py-0.5 text-label-sm";
      }
      const total = snap.slPoints + snap.tpPoints;
      const riskRatio = total > 0 ? snap.slPoints / total : 0.5;
      els.riskShareBar.style.opacity = "1";
      els.rewardShareBar.style.opacity = "1";
      els.riskShareBar.style.transform = `scaleX(${riskRatio.toFixed(4)})`;
    } else {
      els.rrOutput.textContent = "—";
      els.rrQualityBadge.textContent = "Pending";
      els.rrQualityBadge.className = "calc-badge-neutral px-2 py-0.5 text-label-sm";
      const hasRisk = Number.isFinite(snap.slPoints) && snap.slPoints > 0;
      const hasReward = Number.isFinite(snap.tpPoints) && snap.tpPoints > 0;
      els.riskShareBar.style.opacity = hasRisk ? "1" : "0";
      els.riskShareBar.style.transform = hasRisk ? "scaleX(1)" : "scaleX(0)";
      els.rewardShareBar.style.opacity = hasReward ? "1" : "0";
    }

    renderSvgBlueprint(snap, tpStr, slStr, entryStr);

    els.ladderSlPrice.textContent = slStr;
    els.ladderEntryPrice.textContent = entryStr;
    els.ladderTpPrice.textContent = tpStr;

    els.rowTpPrice.textContent = tpStr;
    els.rowTpPips.textContent = Number.isFinite(snap.tpPips) ? formatSigned(snap.tpPips, 1) : "—";
    els.rowTpTicks.textContent = Number.isFinite(snap.tpTicks) ? formatSigned(snap.tpTicks, 0) : "—";
    els.rowTpPct.textContent = Number.isFinite(snap.tpPct) ? formatSigned(snap.tpPct, 2, "%") : "—";
    els.rowTpPnl.textContent = Number.isFinite(snap.tpPnl) ? formatMoney(snap.tpPnl) : "—";

    els.rowEntryPrice.textContent = entryStr;

    els.rowSlPrice.textContent = slStr;
    els.rowSlPips.textContent = Number.isFinite(snap.slPips) ? formatSigned(-snap.slPips, 1) : "—";
    els.rowSlTicks.textContent = Number.isFinite(snap.slTicks) ? formatSigned(-snap.slTicks, 0) : "—";
    els.rowSlPct.textContent = Number.isFinite(snap.slPct) ? formatSigned(-snap.slPct, 2, "%") : "—";
    els.rowSlPnl.textContent = Number.isFinite(snap.slPnl) ? formatMoney(snap.slPnl) : "—";

    if (Number.isFinite(snap.slPoints) && Number.isFinite(snap.tpPoints)) {
      const totalPoints = Math.abs(snap.tpPoints) + Math.abs(snap.slPoints);
      const totalPips = Math.abs(snap.tpPips) + Math.abs(snap.slPips);
      const totalTicks = Math.abs(snap.tpTicks) + Math.abs(snap.slTicks);
      const totalPct = Math.abs(snap.tpPct) + Math.abs(snap.slPct);
      els.rowRangePoints.textContent = formatFixed(totalPoints, dec);
      els.rowRangePips.textContent = formatNumber(totalPips, 1);
      els.rowRangeTicks.textContent = formatNumber(totalTicks, 0);
      els.rowRangePct.textContent = `${formatNumber(totalPct, 2)}%`;
      els.rowRangeRr.textContent = Number.isFinite(snap.rr) ? `1:${formatNumber(snap.rr, 2)}` : "—";
    } else {
      els.rowRangePoints.textContent = "—";
      els.rowRangePips.textContent = "—";
      els.rowRangeTicks.textContent = "—";
      els.rowRangePct.textContent = "—";
      els.rowRangeRr.textContent = "—";
    }
  }

  function convertInputsForMode(nextMode) {
    const snap = computeSnapshot();
    const spec = getSpec();
    state.mode = nextMode;
    updateModeLabels();

    if (!snap.valid) {
      calculate();
      return;
    }

    const formatInputVal = (val, decimals) => {
      if (!Number.isFinite(val) || val < 0) {
        return "";
      }
      return String(roundTo(val, decimals));
    };

    if (nextMode === "pips") {
      els.slInput.value = formatInputVal(snap.slPips, 2);
      els.tpInput.value = formatInputVal(snap.tpPips, 2);
    } else if (nextMode === "ticks") {
      els.slInput.value = formatInputVal(snap.slTicks, 1);
      els.tpInput.value = formatInputVal(snap.tpTicks, 1);
    } else if (nextMode === "points") {
      els.slInput.value = formatInputVal(snap.slPoints, spec.decimals);
      els.tpInput.value = formatInputVal(snap.tpPoints, spec.decimals);
    } else {
      els.slInput.value = Number.isFinite(snap.slPrice) ? formatFixed(snap.slPrice, spec.decimals) : "";
      els.tpInput.value = Number.isFinite(snap.tpPrice) ? formatFixed(snap.tpPrice, spec.decimals) : "";
    }

    calculate();
  }

  function applyPreset(presetKey, resetValues = true) {
    const preset = PRESETS[presetKey];
    if (!preset) {
      return;
    }
    state.preset = presetKey;
    els.presetButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.preset === presetKey ? "true" : "false");
    });

    if (presetKey !== "custom" && resetValues) {
      els.pipSizeInput.value = String(preset.pipSize);
      els.tickSizeInput.value = String(preset.tickSize);
      els.decimalsInput.value = String(preset.decimals);
      els.entryPriceInput.value = preset.defaultEntry.toFixed(preset.decimals);
      els.pipValueInput.value = String(preset.pipValuePerLot);

      if (state.mode === "pips") {
        els.slInput.value = String(preset.defaultSlPips);
        els.tpInput.value = String(preset.defaultTpPips);
      } else if (state.mode === "ticks") {
        const ratio = preset.pipSize / preset.tickSize;
        els.slInput.value = String(roundTo(preset.defaultSlPips * ratio, 1));
        els.tpInput.value = String(roundTo(preset.defaultTpPips * ratio, 1));
      } else if (state.mode === "points") {
        els.slInput.value = String(roundTo(preset.defaultSlPips * preset.pipSize, preset.decimals));
        els.tpInput.value = String(roundTo(preset.defaultTpPips * preset.pipSize, preset.decimals));
      } else {
        const isLong = state.side === "long";
        const slPts = preset.defaultSlPips * preset.pipSize;
        const tpPts = preset.defaultTpPips * preset.pipSize;
        const slP = isLong ? preset.defaultEntry - slPts : preset.defaultEntry + slPts;
        const tpP = isLong ? preset.defaultEntry + tpPts : preset.defaultEntry - tpPts;
        els.slInput.value = slP.toFixed(preset.decimals);
        els.tpInput.value = tpP.toFixed(preset.decimals);
      }
    }

    renderQuickChips();
    calculate();
  }

  function setSide(nextSide) {
    const prevSide = state.side;
    state.side = nextSide;
    els.sideLongBtn.setAttribute("aria-pressed", nextSide === "long" ? "true" : "false");
    els.sideShortBtn.setAttribute("aria-pressed", nextSide === "short" ? "true" : "false");

    if (state.mode === "price" && prevSide !== nextSide) {
      const entry = parsePositive(els.entryPriceInput);
      const slPrice = parsePositive(els.slInput);
      const tpPrice = parsePositive(els.tpInput);
      const dec = clampDecimals(els.decimalsInput.value);
      if (Number.isFinite(entry) && entry > 0) {
        if (Number.isFinite(slPrice)) {
          const dist = Math.abs(entry - slPrice);
          els.slInput.value = (nextSide === "long" ? entry - dist : entry + dist).toFixed(dec);
        }
        if (Number.isFinite(tpPrice)) {
          const dist = Math.abs(tpPrice - entry);
          els.tpInput.value = (nextSide === "long" ? entry + dist : entry - dist).toFixed(dec);
        }
      }
    }

    calculate();
  }

  function applyRrMultiplier(multiplier) {
    const snap = computeSnapshot();
    const spec = getSpec();
    if (!Number.isFinite(snap.slPoints) || snap.slPoints <= 0) {
      showWarning("Enter a valid Stop Loss first to calculate Take Profit by R:R.");
      return;
    }

    const targetTpPoints = snap.slPoints * multiplier;
    if (state.mode === "pips") {
      els.tpInput.value = String(roundTo(targetTpPoints / spec.pipSize, 2));
    } else if (state.mode === "ticks") {
      els.tpInput.value = String(roundTo(targetTpPoints / spec.tickSize, 1));
    } else if (state.mode === "points") {
      els.tpInput.value = String(roundTo(targetTpPoints, spec.decimals));
    } else if (Number.isFinite(snap.entry)) {
      const nextTp = state.side === "long" ? snap.entry + targetTpPoints : snap.entry - targetTpPoints;
      els.tpInput.value = formatFixed(nextTp, spec.decimals);
    }

    calculate();
  }

  function copyText(buttonEl, text) {
    if (!text || text === "—") {
      return;
    }
    const labelEl = buttonEl.querySelector("span") || buttonEl;
    const original = labelEl.textContent;
    const confirmCopy = () => {
      labelEl.textContent = "Copied";
      buttonEl.disabled = true;
      window.setTimeout(() => {
        labelEl.textContent = original;
        buttonEl.disabled = false;
      }, 1200);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(confirmCopy).catch(() => {
        fallbackCopy(text);
        confirmCopy();
      });
    } else {
      fallbackCopy(text);
      confirmCopy();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    els.root.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    els.themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    els.themeLabel.textContent = isDark ? "Dark" : "Light";
    els.themeIcon.innerHTML = isDark
      ? '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>'
      : '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>';
  }

  els.presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.dataset.preset, true));
  });

  [els.pipSizeInput, els.tickSizeInput, els.decimalsInput].forEach((input) => {
    input.addEventListener("input", () => {
      state.preset = "custom";
      els.presetButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.preset === "custom" ? "true" : "false");
      });
      if (state.mode === "points") {
        renderQuickChips();
      }
      calculate();
    });
  });

  els.sideLongBtn.addEventListener("click", () => setSide("long"));
  els.sideShortBtn.addEventListener("click", () => setSide("short"));

  els.nudgeDownBtn.addEventListener("click", () => {
    const spec = getSpec();
    const entry = parsePositive(els.entryPriceInput);
    if (Number.isFinite(entry) && Number.isFinite(spec.pipSize)) {
      const next = Math.max(0, entry - spec.pipSize);
      els.entryPriceInput.value = formatFixed(next, Math.max(spec.decimals, getStepPrecision(spec.pipSize)));
      calculate();
    }
  });

  els.nudgeUpBtn.addEventListener("click", () => {
    const spec = getSpec();
    const entry = parsePositive(els.entryPriceInput);
    if (Number.isFinite(entry) && Number.isFinite(spec.pipSize)) {
      const next = entry + spec.pipSize;
      els.entryPriceInput.value = formatFixed(next, Math.max(spec.decimals, getStepPrecision(spec.pipSize)));
      calculate();
    }
  });

  els.modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.mode !== state.mode) {
        convertInputsForMode(tab.dataset.mode);
      }
    });
  });

  [els.entryPriceInput, els.slInput, els.tpInput, els.lotSizeInput, els.pipValueInput].forEach((input) => {
    input.addEventListener("input", calculate);
  });

  els.rrPresetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyRrMultiplier(Number(btn.dataset.rr));
    });
  });

  els.copyTpBtn.addEventListener("click", () => {
    copyText(els.copyTpBtn, els.tpPriceOutput.textContent);
  });

  els.copySlBtn.addEventListener("click", () => {
    copyText(els.copySlBtn, els.slPriceOutput.textContent);
  });

  els.copySummaryBtn.addEventListener("click", () => {
    const snap = computeSnapshot();
    if (!snap.valid) {
      return;
    }
    const dec = snap.spec.decimals;
    const sideLabel = state.side === "long" ? "LONG" : "SHORT";
    const entryStr = formatFixed(snap.entry, dec);
    const slStr = Number.isFinite(snap.slPrice) ? `${formatFixed(snap.slPrice, dec)} (${formatSigned(-snap.slPips, 1, " pips")})` : "—";
    const tpStr = Number.isFinite(snap.tpPrice) ? `${formatFixed(snap.tpPrice, dec)} (${formatSigned(snap.tpPips, 1, " pips")})` : "—";
    const rrStr = Number.isFinite(snap.rr) ? `1:${formatNumber(snap.rr, 2)}` : "—";
    const summary = `${sideLabel} @ ${entryStr} | SL: ${slStr} | TP: ${tpStr} | R:R ${rrStr}`;
    copyText(els.copySummaryBtn, summary);
  });

  els.resetBtn.addEventListener("click", () => {
    state.side = "long";
    state.mode = "pips";
    els.lotSizeInput.value = "0.10";
    els.sideLongBtn.setAttribute("aria-pressed", "true");
    els.sideShortBtn.setAttribute("aria-pressed", "false");
    updateModeLabels();
    applyPreset("forex", true);
  });

  els.themeToggleBtn.addEventListener("click", toggleTheme);

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) {
      return;
    }
    if (e.key === "l" || e.key === "L") {
      setSide("long");
    } else if (e.key === "s" || e.key === "S") {
      setSide("short");
    }
  });

  function getZonedParts(date, timeZone) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });
    const out = {};
    fmt.formatToParts(date).forEach((p) => {
      if (p.type !== "literal") {
        out[p.type] = p.value;
      }
    });
    return {
      year: Number(out.year),
      month: Number(out.month),
      day: Number(out.day),
      weekday: out.weekday,
      hour: Number(out.hour),
      minute: Number(out.minute),
      second: Number(out.second)
    };
  }

  function nyWallClockToEpochMs(year, month, day, hour, minute) {
    const targetUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
    let guess = targetUtc;
    for (let i = 0; i < 2; i += 1) {
      const p = getZonedParts(new Date(guess), "America/New_York");
      const actualUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, 0);
      guess += targetUtc - actualUtc;
    }
    return guess;
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) {
      return `${h}h ${String(m).padStart(2, "0")}m`;
    }
    return `${m}m ${String(s).padStart(2, "0")}s`;
  }

  function formatHm(epochMs, timeZone) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(new Date(epochMs));
  }

  function formatHms(date, timeZone) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(date);
  }

  function getActiveKillzoneTz() {
    if (state.kzTz === "local") {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    }
    return state.kzTz;
  }

  function getTzShortLabel(timeZone) {
    if (timeZone === "America/New_York") {
      return "ET";
    }
    if (timeZone === "Asia/Kolkata") {
      return "IST";
    }
    if (timeZone === "Europe/London") {
      return "LDN";
    }
    if (timeZone === "UTC") {
      return "UTC";
    }
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        timeZoneName: "short"
      }).formatToParts(new Date());
      const tzPart = parts.find((p) => p.type === "timeZoneName");
      return tzPart ? tzPart.value : "Local";
    } catch (e) {
      return "Local";
    }
  }

  function isWeekendAtNyEpoch(epochMs) {
    const p = getZonedParts(new Date(epochMs), "America/New_York");
    const mins = p.hour * 60 + p.minute;
    if (p.weekday === "Sat") {
      return true;
    }
    if (p.weekday === "Fri" && mins >= 17 * 60) {
      return true;
    }
    if (p.weekday === "Sun" && mins < 17 * 60) {
      return true;
    }
    return false;
  }

  function formatNyPad(hour, minute) {
    const h = hour === 24 ? 0 : hour;
    return `${String(h).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  }

  function initKillzonesDom() {
    els.kzGrid.innerHTML = "";
    KILLZONES.forEach((kz) => {
      const card = document.createElement("article");
      card.className = "calc-kz-card";
      card.dataset.kzId = kz.id;
      card.dataset.status = "idle";
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2 min-w-0">
          <span class="text-label-lg text-fg-primary truncate">${kz.name}</span>
          <span data-kz-badge class="calc-badge-neutral px-2 py-0.5 text-label-sm shrink-0">IDLE</span>
        </div>
        <div class="flex flex-col gap-0.5 min-w-0">
          <div data-kz-window class="text-title-sm font-mono tabular text-fg-primary truncate"></div>
          <div data-kz-ny class="text-body-sm font-mono tabular text-fg-secondary truncate"></div>
        </div>
        <div class="flex flex-col gap-1.5 mt-auto">
          <div data-kz-countdown class="text-body-sm tabular text-fg-secondary truncate"></div>
          <div class="calc-kz-progress" aria-hidden="true">
            <div data-kz-fill class="calc-kz-progress__fill" style="transform: scaleX(0); opacity: 0"></div>
          </div>
        </div>
      `;
      els.kzGrid.appendChild(card);
    });
  }

  function updateKillzones() {
    const now = new Date();
    const nowMs = now.getTime();
    const nyNow = getZonedParts(now, "America/New_York");
    const displayTz = getActiveKillzoneTz();
    const displayLabel = getTzShortLabel(displayTz);
    const fxClosed = isWeekendAtNyEpoch(nowMs);

    els.kzClockDisplay.textContent = `NY ${formatHms(now, "America/New_York")} ET · ${displayLabel} ${formatHms(now, displayTz)}`;

    const evaluated = KILLZONES.map((kz) => {
      let activeWindow = null;
      let nextWindow = null;
      let displayWindow = null;

      for (let d = -1; d <= 3; d += 1) {
        const startMs = nyWallClockToEpochMs(nyNow.year, nyNow.month, nyNow.day + d, kz.startHour, kz.startMin);
        const endMs = nyWallClockToEpochMs(nyNow.year, nyNow.month, nyNow.day + d, kz.endHour, kz.endMin);
        if (d === 0) {
          displayWindow = { startMs, endMs };
        }
        if (isWeekendAtNyEpoch(startMs)) {
          continue;
        }
        if (nowMs >= startMs && nowMs < endMs) {
          activeWindow = { startMs, endMs };
          break;
        }
        if (startMs > nowMs && !nextWindow) {
          nextWindow = { startMs, endMs };
        }
      }

      return { kz, activeWindow, nextWindow, displayWindow };
    });

    const activeItems = evaluated.filter((item) => item.activeWindow !== null);
    let earliestNextId = null;
    if (activeItems.length === 0) {
      let minStart = Infinity;
      evaluated.forEach((item) => {
        if (item.nextWindow && item.nextWindow.startMs < minStart) {
          minStart = item.nextWindow.startMs;
          earliestNextId = item.kz.id;
        }
      });
    }

    if (fxClosed) {
      els.kzStatusBadge.textContent = "Weekend · FX Closed";
      els.kzStatusBadge.className = "calc-badge-warn px-2 py-0.5 text-label-sm";
    } else if (activeItems.length > 0) {
      els.kzStatusBadge.textContent = `${activeItems.map((a) => a.kz.name).join(" + ")} Live`;
      els.kzStatusBadge.className = "calc-badge-tp px-2 py-0.5 text-label-sm";
    } else {
      const nextItem = evaluated.find((e) => e.kz.id === earliestNextId);
      els.kzStatusBadge.textContent = nextItem ? `Next: ${nextItem.kz.name}` : "Off-Session";
      els.kzStatusBadge.className = "calc-badge-neutral px-2 py-0.5 text-label-sm";
    }

    evaluated.forEach(({ kz, activeWindow, nextWindow, displayWindow }) => {
      const card = els.kzGrid.querySelector(`[data-kz-id="${kz.id}"]`);
      if (!card) {
        return;
      }
      const badgeEl = card.querySelector("[data-kz-badge]");
      const windowEl = card.querySelector("[data-kz-window]");
      const nyEl = card.querySelector("[data-kz-ny]");
      const countdownEl = card.querySelector("[data-kz-countdown]");
      const fillEl = card.querySelector("[data-kz-fill]");

      const refWin = activeWindow || nextWindow || displayWindow;
      const startDisp = formatHm(refWin.startMs, displayTz);
      const endDisp = formatHm(refWin.endMs, displayTz);
      windowEl.textContent = `${startDisp} – ${endDisp} ${displayLabel}`;

      const nyStartStr = formatNyPad(kz.startHour, kz.startMin);
      const nyEndStr = formatNyPad(kz.endHour, kz.endMin);
      nyEl.textContent = displayTz === "America/New_York" ? "New York Session" : `${nyStartStr} – ${nyEndStr} ET`;

      if (activeWindow) {
        const remaining = activeWindow.endMs - nowMs;
        const total = activeWindow.endMs - activeWindow.startMs;
        const progress = total > 0 ? Math.min(1, Math.max(0, (nowMs - activeWindow.startMs) / total)) : 0;
        card.dataset.status = "live";
        badgeEl.textContent = "LIVE";
        badgeEl.className = "calc-badge-tp px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = `Ends in ${formatDuration(remaining)}`;
        countdownEl.className = "text-body-sm tabular text-fg-success truncate";
        fillEl.style.opacity = "1";
        fillEl.style.transform = `scaleX(${progress.toFixed(4)})`;
      } else if (kz.id === earliestNextId) {
        const waitMs = nextWindow.startMs - nowMs;
        card.dataset.status = "next";
        badgeEl.textContent = "NEXT";
        badgeEl.className = "calc-badge-accent px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = `Starts in ${formatDuration(waitMs)}`;
        countdownEl.className = "text-body-sm tabular text-fg-accent truncate";
        fillEl.style.opacity = "0";
        fillEl.style.transform = "scaleX(0)";
      } else if (nextWindow) {
        const waitMs = nextWindow.startMs - nowMs;
        card.dataset.status = "idle";
        badgeEl.textContent = fxClosed ? "WKND" : "IDLE";
        badgeEl.className = "calc-badge-neutral px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = `In ${formatDuration(waitMs)}`;
        countdownEl.className = "text-body-sm tabular text-fg-secondary truncate";
        fillEl.style.opacity = "0";
        fillEl.style.transform = "scaleX(0)";
      } else {
        card.dataset.status = "idle";
        badgeEl.textContent = "IDLE";
        badgeEl.className = "calc-badge-neutral px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = "Scheduled";
        countdownEl.className = "text-body-sm tabular text-fg-secondary truncate";
        fillEl.style.opacity = "0";
        fillEl.style.transform = "scaleX(0)";
      }
    });
  }

  els.kzTzButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.kzTz = btn.dataset.kzTz;
      els.kzTzButtons.forEach((b) => {
        b.setAttribute("aria-pressed", b.dataset.kzTz === state.kzTz ? "true" : "false");
      });
      updateKillzones();
    });
  });

  initKillzonesDom();
  updateKillzones();
  window.setInterval(updateKillzones, 1000);

  updateModeLabels();
  applyPreset("forex", true);
})();
