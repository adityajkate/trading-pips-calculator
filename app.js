(() => {
  const STORAGE_KEY = "tp_sl_calc_state_v1";
  const JOURNAL_STORAGE_KEY = "tp_sl_trading_journal_v1";

  const PRESET_SYMBOLS = {
    forex: "EURUSD",
    jpy: "USDJPY",
    gold: "XAUUSD",
    indices: "US100",
    crypto: "BTCUSD",
    custom: "CUSTOM"
  };

  const PRESETS = {
    forex: {
      label: "Forex Major",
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
    { id: "asian", name: "Asian", short: "ASIAN", tiny: "AS", startHour: 20, startMin: 0, endHour: 24, endMin: 0 },
    { id: "london-open", name: "London Open", short: "LDN OPEN", tiny: "LO", startHour: 2, startMin: 0, endHour: 5, endMin: 0 },
    { id: "ny-am", name: "New York AM", short: "NY AM", tiny: "NA", startHour: 7, startMin: 0, endHour: 10, endMin: 0 },
    { id: "london-close", name: "London Close", short: "CLOSE", tiny: "LC", startHour: 10, startMin: 0, endHour: 12, endMin: 0 },
    { id: "ny-pm", name: "New York PM", short: "NY PM", tiny: "NP", startHour: 13, startMin: 30, endHour: 16, endMin: 0 }
  ];

  const WORLD_CLOCKS = [
    { id: "asia", label: "ASIA", city: "Tokyo", timeZone: "Asia/Tokyo", abbrFallback: "JST", openStart: 9, openEnd: 18 },
    { id: "london", label: "LONDON", city: "London", timeZone: "Europe/London", abbrFallback: "GMT", openStart: 8, openEnd: 17 },
    { id: "newyork", label: "NEW YORK", city: "New York", timeZone: "America/New_York", abbrFallback: "ET", openStart: 8, openEnd: 17 }
  ];

  const state = {
    preset: "forex",
    side: "long",
    mode: "pips",
    sizingMode: "risk",
    theme: "dark",
    kzTz: "local",
    kzSeason: "auto",
    manualUtcMinutes: 0,
    lastSnap: null,
    rulerBounds: { topY: 26, bottomY: 198, topPrice: 1.095, bottomPrice: 1.083 },
    activeKzName: "Off-Session",
    kzExpanded: false,
    journalOpen: false,
    lastTimelineKey: "",
    preResetSnapshot: null,
    journalEntries: [],
    journalFilter: "all",
    journalSearch: "",
    journalSymbolEdited: false,
    journalStorageOk: true,
    journalLastSavedAt: null,
    journalClearConfirming: false
  };

  const els = {
    root: document.documentElement,
    worldClocksStrip: document.getElementById("worldClocksStrip"),
    kzStatusBadge: document.getElementById("kzStatusBadge"),
    kzSeasonBadge: document.getElementById("kzSeasonBadge"),
    kzClockDisplay: document.getElementById("kzClockDisplay"),
    kzSeasonSelect: document.getElementById("kzSeasonSelect"),
    kzTzSelect: document.getElementById("kzTzSelect"),
    kzManualUtcWrap: document.getElementById("kzManualUtcWrap"),
    kzManualUtcInput: document.getElementById("kzManualUtcInput"),
    kzTimelineTrack: document.getElementById("kzTimelineTrack"),
    kzNowNeedle: document.getElementById("kzNowNeedle"),
    kzGrid: document.getElementById("kzGrid"),
    kzExpandBtn: document.getElementById("kzExpandBtn"),
    kzExpandChevron: document.getElementById("kzExpandChevron"),
    kzDrawer: document.getElementById("kzDrawer"),
    activeSpecSummary: document.getElementById("activeSpecSummary"),
    calibrationDetails: document.getElementById("calibrationDetails"),
    calibrationPreview: document.getElementById("calibrationPreview"),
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
    spreadInputGroup: document.getElementById("spreadInputGroup"),
    spreadInput: document.getElementById("spreadInput"),
    spreadStatusBadge: document.getElementById("spreadStatusBadge"),
    spreadDownBtn: document.getElementById("spreadDownBtn"),
    spreadUpBtn: document.getElementById("spreadUpBtn"),
    spreadQuickButtons: Array.from(document.querySelectorAll("[data-spread]")),
    spreadStageBtn: document.getElementById("spreadStageBtn"),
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
    sizingModeTabs: Array.from(document.querySelectorAll("[data-sizing]")),
    riskSizingFields: document.getElementById("riskSizingFields"),
    accountBalanceInput: document.getElementById("accountBalanceInput"),
    riskPercentInput: document.getElementById("riskPercentInput"),
    manualLotsWrap: document.getElementById("manualLotsWrap"),
    manualImpliedRisk: document.getElementById("manualImpliedRisk"),
    riskSizingReadout: document.getElementById("riskSizingReadout"),
    calculatedLotsOutput: document.getElementById("calculatedLotsOutput"),
    lotSizeInput: document.getElementById("lotSizeInput"),
    pipValueInput: document.getElementById("pipValueInput"),
    srStatusAnnouncer: document.getElementById("srStatusAnnouncer"),
    resetUndoBar: document.getElementById("resetUndoBar"),
    undoResetBtn: document.getElementById("undoResetBtn"),
    dismissResetBtn: document.getElementById("dismissResetBtn"),
    mobileSlPrice: document.getElementById("mobileSlPrice"),
    mobileTpPrice: document.getElementById("mobileTpPrice"),
    mobileLotsVal: document.getElementById("mobileLotsVal"),
    mobileCopyBtn: document.getElementById("mobileCopyBtn"),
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
    stageLotsOutput: document.getElementById("stageLotsOutput"),
    stageRiskOutput: document.getElementById("stageRiskOutput"),
    breakdownDetails: document.getElementById("breakdownDetails"),
    breakdownPreview: document.getElementById("breakdownPreview"),
    rulerHoverReadout: document.getElementById("rulerHoverReadout"),
    tradeBlueprintSvg: document.getElementById("tradeBlueprintSvg"),
    svgTickHigh: document.getElementById("svgTickHigh"),
    svgTickMid: document.getElementById("svgTickMid"),
    svgTickLow: document.getElementById("svgTickLow"),
    svgTpRect: document.getElementById("svgTpRect"),
    svgSlRect: document.getElementById("svgSlRect"),
    svgTpBracket: document.getElementById("svgTpBracket"),
    svgSlBracket: document.getElementById("svgSlBracket"),
    svgTpLine: document.getElementById("svgTpLine"),
    svgEntryLine: document.getElementById("svgEntryLine"),
    svgSlLine: document.getElementById("svgSlLine"),
    svgHoverLine: document.getElementById("svgHoverLine"),
    svgEntryDot: document.getElementById("svgEntryDot"),
    svgTpCaption: document.getElementById("svgTpCaption"),
    svgEntryCaption: document.getElementById("svgEntryCaption"),
    svgSlCaption: document.getElementById("svgSlCaption"),
    svgTpTag: document.getElementById("svgTpTag"),
    svgEntryTag: document.getElementById("svgEntryTag"),
    svgSlTag: document.getElementById("svgSlTag"),
    svgTpAxisText: document.getElementById("svgTpAxisText"),
    svgEntryAxisText: document.getElementById("svgEntryAxisText"),
    svgSlAxisText: document.getElementById("svgSlAxisText"),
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
    rowRangeRr: document.getElementById("rowRangeRr"),
    stageLogTradeBtn: document.getElementById("stageLogTradeBtn"),
    journalToggleBtn: document.getElementById("journalToggleBtn"),
    journalToggleLabel: document.getElementById("journalToggleLabel"),
    journalToggleChevron: document.getElementById("journalToggleChevron"),
    journalDrawerBody: document.getElementById("journalDrawerBody"),
    journalKpisWrap: document.getElementById("journalKpisWrap"),
    journalControlsWrap: document.getElementById("journalControlsWrap"),
    journalTableWrap: document.getElementById("journalTableWrap"),
    journalStorageBadge: document.getElementById("journalStorageBadge"),
    journalLastSaved: document.getElementById("journalLastSaved"),
    journalExportCsvBtn: document.getElementById("journalExportCsvBtn"),
    journalExportJsonBtn: document.getElementById("journalExportJsonBtn"),
    journalImportJsonBtn: document.getElementById("journalImportJsonBtn"),
    journalImportFile: document.getElementById("journalImportFile"),
    journalClearBtn: document.getElementById("journalClearBtn"),
    journalCancelClearBtn: document.getElementById("journalCancelClearBtn"),
    journalStatCount: document.getElementById("journalStatCount"),
    journalStatOpen: document.getElementById("journalStatOpen"),
    journalStatWinRate: document.getElementById("journalStatWinRate"),
    journalStatRecord: document.getElementById("journalStatRecord"),
    journalStatNetPnl: document.getElementById("journalStatNetPnl"),
    journalStatFactor: document.getElementById("journalStatFactor"),
    journalStatAvgRr: document.getElementById("journalStatAvgRr"),
    journalStatExpectancy: document.getElementById("journalStatExpectancy"),
    journalForm: document.getElementById("journalForm"),
    journalSymbolInput: document.getElementById("journalSymbolInput"),
    journalSessionSelect: document.getElementById("journalSessionSelect"),
    journalOutcomeSelect: document.getElementById("journalOutcomeSelect"),
    journalCustomPnlInput: document.getElementById("journalCustomPnlInput"),
    journalNoteInput: document.getElementById("journalNoteInput"),
    journalDraftPreview: document.getElementById("journalDraftPreview"),
    journalSaveFeedback: document.getElementById("journalSaveFeedback"),
    logTradeBtn: document.getElementById("logTradeBtn"),
    journalFilterButtons: Array.from(document.querySelectorAll("[data-journal-filter]")),
    journalSearchInput: document.getElementById("journalSearchInput"),
    journalTableBody: document.getElementById("journalTableBody")
  };

  function saveState() {
    try {
      const payload = {
        preset: state.preset,
        side: state.side,
        mode: state.mode,
        sizingMode: state.sizingMode,
        theme: state.theme,
        kzTz: state.kzTz,
        kzSeason: state.kzSeason,
        manualUtcRaw: els.kzManualUtcInput.value,
        pipSize: els.pipSizeInput.value,
        tickSize: els.tickSizeInput.value,
        decimals: els.decimalsInput.value,
        entry: els.entryPriceInput.value,
        spread: els.spreadInput.value,
        sl: els.slInput.value,
        tp: els.tpInput.value,
        balance: els.accountBalanceInput.value,
        riskPercent: els.riskPercentInput.value,
        lots: els.lotSizeInput.value,
        pipValue: els.pipValueInput.value
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
    }
  }

  function applyTheme(themeName) {
    state.theme = themeName === "light" ? "light" : "dark";
    els.root.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    els.themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    els.themeLabel.textContent = isDark ? "Dark" : "Light";
    els.themeIcon.innerHTML = isDark
      ? '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>'
      : '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>';
  }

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

  function floorTo(num, decimals) {
    if (!Number.isFinite(num)) {
      return NaN;
    }
    const factor = Math.pow(10, clampDecimals(decimals));
    return Math.floor((num + 1e-9) * factor) / factor;
  }

  function formatFixed(num, decimals) {
    if (!Number.isFinite(num)) {
      return "--";
    }
    return roundTo(num, decimals).toFixed(clampDecimals(decimals));
  }

  function formatNumber(num, decimals) {
    if (!Number.isFinite(num)) {
      return "--";
    }
    const d = clampDecimals(decimals);
    return roundTo(num, d).toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    });
  }

  function formatSigned(num, decimals, suffix = "") {
    if (!Number.isFinite(num)) {
      return "--";
    }
    const sign = num > 0 ? "+" : num < 0 ? "-" : "";
    return `${sign}${formatNumber(Math.abs(num), decimals)}${suffix}`;
  }

  function formatMoney(num) {
    if (!Number.isFinite(num)) {
      return "--";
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
    const spreadRaw = els.spreadInput ? parsePositive(els.spreadInput) : 0;
    const balance = parsePositive(els.accountBalanceInput);
    const riskPct = parsePositive(els.riskPercentInput);
    const lots = parsePositive(els.lotSizeInput);
    const pipValue = parsePositive(els.pipValueInput);
    return {
      pipSize: Number.isFinite(pipSize) && pipSize > 0 ? pipSize : NaN,
      tickSize: Number.isFinite(tickSize) && tickSize > 0 ? tickSize : NaN,
      decimals,
      spreadRaw: spreadRaw === null ? 0 : spreadRaw,
      balance: Number.isFinite(balance) && balance >= 0 ? balance : 0,
      riskPct: Number.isFinite(riskPct) && riskPct >= 0 ? riskPct : 0,
      lots: Number.isFinite(lots) && lots >= 0 ? lots : 0,
      pipValue: Number.isFinite(pipValue) && pipValue >= 0 ? pipValue : 0
    };
  }

  function formatPlainRr(rr) {
    if (!Number.isFinite(rr) || rr <= 0) {
      return "--";
    }
    const rounded = roundTo(rr, 2);
    const str = Number.isInteger(rounded) ? String(rounded) : String(parseFloat(rounded.toFixed(2)));
    return `1:${str}`;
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
      points: { unit: "DIST", slLabel: "Stop Loss (Dist.)", tpLabel: "Take Profit (Dist.)" },
      price: { unit: "PRICE", slLabel: "Stop Loss Price", tpLabel: "Take Profit Price" }
    };
    const cfg = modeConfig[state.mode];
    els.slUnitTag.textContent = cfg.unit;
    els.tpUnitTag.textContent = cfg.unit;
    els.slInputLabel.querySelector("span").textContent = cfg.slLabel;
    els.tpInputLabel.querySelector("span").textContent = cfg.tpLabel;

    els.modeTabs.forEach((tab) => {
      tab.setAttribute("aria-pressed", tab.dataset.mode === state.mode ? "true" : "false");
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

    if (!Number.isFinite(spec.spreadRaw) || spec.spreadRaw < 0) {
      return { valid: false, message: "Spread must be zero or a positive number of pips." };
    }

    const spreadPips = spec.spreadRaw;
    const spreadPoints = spreadPips * spec.pipSize;
    const isLong = state.side === "long";
    let baseSlPoints = NaN;
    let baseTpPoints = NaN;

    if (state.mode === "pips") {
      baseSlPoints = slRaw !== null ? slRaw * spec.pipSize : NaN;
      baseTpPoints = tpRaw !== null ? tpRaw * spec.pipSize : NaN;
    } else if (state.mode === "ticks") {
      baseSlPoints = slRaw !== null ? slRaw * spec.tickSize : NaN;
      baseTpPoints = tpRaw !== null ? tpRaw * spec.tickSize : NaN;
    } else if (state.mode === "points") {
      baseSlPoints = slRaw !== null ? slRaw : NaN;
      baseTpPoints = tpRaw !== null ? tpRaw : NaN;
    } else {
      const rawSlPrice = slRaw !== null ? slRaw : NaN;
      const rawTpPrice = tpRaw !== null ? tpRaw : NaN;
      if (Number.isFinite(rawSlPrice)) {
        baseSlPoints = isLong ? entry - rawSlPrice : rawSlPrice - entry;
      }
      if (Number.isFinite(rawTpPrice)) {
        baseTpPoints = isLong ? rawTpPrice - entry : entry - rawTpPrice;
      }
    }

    let slPoints = Number.isFinite(baseSlPoints) ? baseSlPoints + spreadPoints : NaN;
    let tpPoints = Number.isFinite(baseTpPoints) ? baseTpPoints + spreadPoints : NaN;
    let slPrice = Number.isFinite(slPoints) ? (isLong ? entry - slPoints : entry + slPoints) : NaN;
    let tpPrice = Number.isFinite(tpPoints) ? (isLong ? entry + tpPoints : entry - tpPoints) : NaN;

    const warnings = [];
    const slSubZero = Number.isFinite(slPrice) && slPrice <= 0;
    const tpSubZero = Number.isFinite(tpPrice) && tpPrice <= 0;
    const slWrongSide = state.mode === "price" && Number.isFinite(baseSlPoints) && baseSlPoints <= 0;
    const tpWrongSide = state.mode === "price" && Number.isFinite(baseTpPoints) && baseTpPoints <= 0;

    if (slSubZero) {
      warnings.push("Stop Loss price is at or below zero.");
    }
    if (tpSubZero) {
      warnings.push("Take Profit price is at or below zero.");
    }
    if (slWrongSide) {
      warnings.push(isLong ? "For Long, Stop Loss price must be below Entry Price." : "For Short, Stop Loss price must be above Entry Price.");
    }
    if (tpWrongSide) {
      warnings.push(isLong ? "For Long, Take Profit price must be above Entry Price." : "For Short, Take Profit price must be below Entry Price.");
    }

    const slLegInvalid = slSubZero || slWrongSide || (slRaw !== null && (!Number.isFinite(slRaw) || slRaw < 0));
    const tpLegInvalid = tpSubZero || tpWrongSide || (tpRaw !== null && (!Number.isFinite(tpRaw) || tpRaw < 0));

    if (slLegInvalid) {
      slPrice = NaN;
      slPoints = NaN;
      baseSlPoints = NaN;
    }
    if (tpLegInvalid) {
      tpPrice = NaN;
      tpPoints = NaN;
      baseTpPoints = NaN;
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

    let effectiveLots = spec.lots;
    let riskAmount = 0;
    if (state.sizingMode === "risk") {
      riskAmount = spec.balance * (spec.riskPct / 100);
      if (Number.isFinite(slPips) && Math.abs(slPips) > 0 && spec.pipValue > 0 && riskAmount > 0) {
        effectiveLots = floorTo(riskAmount / (Math.abs(slPips) * spec.pipValue), 2);
      } else {
        effectiveLots = 0;
      }
      spec.lots = effectiveLots;
      if (Number.isFinite(slPips) && effectiveLots > 0 && spec.pipValue > 0) {
        riskAmount = roundTo(Math.abs(slPips) * effectiveLots * spec.pipValue, 2);
      }
    } else if (Number.isFinite(slPips) && spec.pipValue > 0 && effectiveLots > 0) {
      riskAmount = roundTo(Math.abs(slPips) * effectiveLots * spec.pipValue, 2);
    }

    const hasSizing = effectiveLots > 0 && spec.pipValue > 0;
    const slPnl = hasSizing && Number.isFinite(slPips) ? -(Math.abs(slPips) * effectiveLots * spec.pipValue) : NaN;
    const tpPnl = hasSizing && Number.isFinite(tpPips) ? Math.abs(tpPips) * effectiveLots * spec.pipValue : NaN;

    return {
      valid: true,
      warnings,
      slLegInvalid,
      tpLegInvalid,
      spec,
      spreadPips,
      spreadPoints,
      riskAmount,
      entry,
      slPrice,
      tpPrice,
      slPoints,
      tpPoints,
      baseSlPoints,
      baseTpPoints,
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
    const minZone = 34;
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

    const tpBStart = Math.min(tpY, entryY);
    const tpBEnd = Math.max(tpY, entryY);
    const slBStart = Math.min(slY, entryY);
    const slBEnd = Math.max(slY, entryY);
    els.svgTpBracket.setAttribute("d", `M 42 ${tpBStart + 2} H 32 V ${tpBEnd - 2} H 42`);
    els.svgSlBracket.setAttribute("d", `M 42 ${slBStart + 2} H 32 V ${slBEnd - 2} H 42`);

    const tpLabelY = isLong ? tpY + 19 : tpY - 10;
    const slLabelY = isLong ? slY - 10 : slY + 19;
    const entryLabelY = isLong ? entryY - 8 : entryY + 16;
    els.svgTpCaption.setAttribute("y", String(tpLabelY));
    els.svgSlCaption.setAttribute("y", String(slLabelY));
    els.svgEntryCaption.setAttribute("y", String(entryLabelY));
    els.svgEntryCaption.textContent = isLong ? "ENTRY · LONG" : "ENTRY · SHORT";

    const tpPnlText = snap && Number.isFinite(snap.tpPnl) ? ` · ${formatMoney(snap.tpPnl)}` : "";
    const slPnlText = snap && Number.isFinite(snap.slPnl) ? ` · ${formatMoney(snap.slPnl)}` : "";
    els.svgTpCaption.textContent = snap && Number.isFinite(snap.tpPips)
      ? `TP ${formatSigned(snap.tpPips, 1, " pips")}${tpPnlText}`
      : "TP";
    els.svgSlCaption.textContent = snap && Number.isFinite(snap.slPips)
      ? `SL ${formatSigned(-snap.slPips, 1, " pips")}${slPnlText}`
      : "SL";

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

    if (snap && Number.isFinite(snap.tpPrice) && Number.isFinite(snap.slPrice)) {
      const dec = snap.spec.decimals;
      const topPrice = isLong ? snap.tpPrice : snap.slPrice;
      const bottomPrice = isLong ? snap.slPrice : snap.tpPrice;
      state.rulerBounds = { topY, bottomY, topPrice, bottomPrice };
      const tickSpecs = [
        { el: els.svgTickHigh, gridY: 69, frac: 0.25 },
        { el: els.svgTickMid, gridY: 112, frac: 0.5 },
        { el: els.svgTickLow, gridY: 155, frac: 0.75 }
      ];
      const tagBoxes = [tpTagY, entryTagY, slTagY];
      tickSpecs.forEach(({ el, gridY, frac }) => {
        const overlapsTag = tagBoxes.some((tagY) => gridY >= tagY - 10 && gridY <= tagY + 34);
        if (overlapsTag) {
          el.textContent = "";
        } else {
          const tickPrice = topPrice - (topPrice - bottomPrice) * frac;
          el.textContent = formatFixed(tickPrice, dec);
        }
      });
    } else {
      state.rulerBounds = null;
      els.svgTickHigh.textContent = "--";
      els.svgTickMid.textContent = "--";
      els.svgTickLow.textContent = "--";
    }

    els.svgTpTag.setAttribute("transform", `translate(444, ${tpTagY})`);
    els.svgEntryTag.setAttribute("transform", `translate(444, ${entryTagY})`);
    els.svgSlTag.setAttribute("transform", `translate(444, ${slTagY})`);

    els.svgTpAxisText.textContent = tpStr;
    els.svgEntryAxisText.textContent = entryStr;
    els.svgSlAxisText.textContent = slStr;
  }

  function setEmptyOutputs() {
    state.lastSnap = null;
    els.tpPriceOutput.textContent = "--";
    els.slPriceOutput.textContent = "--";
    els.tpMetaOutput.textContent = "Enter price and target";
    els.slMetaOutput.textContent = "Enter price and stop";
    els.rrOutput.textContent = "--";
    els.stageLotsOutput.textContent = "--";
    els.stageRiskOutput.textContent = "Enter setup";
    els.breakdownPreview.textContent = "--";
    els.calculatedLotsOutput.textContent = "--";
    if (els.mobileSlPrice) {
      els.mobileSlPrice.textContent = "--";
      els.mobileTpPrice.textContent = "--";
      els.mobileLotsVal.textContent = "--";
    }
    if (els.manualImpliedRisk) {
      els.manualImpliedRisk.textContent = "--";
    }
    els.rowTpPrice.textContent = "--";
    els.rowTpPips.textContent = "--";
    els.rowTpTicks.textContent = "--";
    els.rowTpPct.textContent = "--";
    els.rowTpPnl.textContent = "--";
    els.rowEntryPrice.textContent = "--";
    els.rowSlPrice.textContent = "--";
    els.rowSlPips.textContent = "--";
    els.rowSlTicks.textContent = "--";
    els.rowSlPct.textContent = "--";
    els.rowSlPnl.textContent = "--";
    els.rowRangePoints.textContent = "--";
    els.rowRangePips.textContent = "--";
    els.rowRangeTicks.textContent = "--";
    els.rowRangePct.textContent = "--";
    els.rowRangeRr.textContent = "--";
    renderSvgBlueprint(null, "--", "--", "--");
    updateJournalDraftPreview();
  }

  function updateSpecBanner(spec) {
    const presetLabel = PRESETS[state.preset] ? PRESETS[state.preset].label : "Custom";
    const pipText = Number.isFinite(spec.pipSize) ? spec.pipSize : "--";
    const tickText = Number.isFinite(spec.tickSize) ? spec.tickSize : "--";
    els.activeSpecSummary.textContent = `${presetLabel} · 1 pip = ${pipText} · 1 tick = ${tickText}`;
    els.calibrationPreview.textContent = `${pipText} / ${tickText} · ${spec.decimals}d`;
  }

  function syncActiveQuickChips() {
    const slVal = parsePositive(els.slInput);
    const tpVal = parsePositive(els.tpInput);
    const spreadVal = parsePositive(els.spreadInput);
    const spreadNum = Number.isFinite(spreadVal) && spreadVal >= 0 ? spreadVal : 0;
    els.slQuickChips.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.textContent) === slVal ? "true" : "false");
    });
    els.tpQuickChips.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.textContent) === tpVal ? "true" : "false");
    });
    if (els.spreadQuickButtons) {
      els.spreadQuickButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", Math.abs(Number(btn.dataset.spread) - spreadNum) < 0.0001 ? "true" : "false");
      });
    }
    const isActiveSpread = spreadNum > 0;
    const spreadBadgeClass = isActiveSpread
      ? "calc-badge-accent px-2 py-0.5 text-label-sm font-mono tabular whitespace-nowrap"
      : "calc-badge-neutral px-2 py-0.5 text-label-sm font-mono tabular whitespace-nowrap";
    if (els.spreadStatusBadge) {
      els.spreadStatusBadge.textContent = isActiveSpread ? `+${formatNumber(spreadNum, 1)}p Active` : "0p Off";
      els.spreadStatusBadge.className = spreadBadgeClass;
    }
    if (els.spreadStageBtn) {
      els.spreadStageBtn.textContent = isActiveSpread ? `Spread: +${formatNumber(spreadNum, 1)}p` : "Spread: 0p";
      els.spreadStageBtn.className = `${spreadBadgeClass} cursor-pointer`;
    }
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
    if (els.spreadInput) {
      const spreadValid = Number.isFinite(spec.spreadRaw) && spec.spreadRaw >= 0;
      els.spreadInput.setAttribute("aria-invalid", spreadValid ? "false" : "true");
      if (els.spreadInputGroup) {
        els.spreadInputGroup.setAttribute("data-invalid", spreadValid ? "false" : "true");
      }
    }
    els.pipSizeInput.setAttribute("aria-invalid", Number.isFinite(spec.pipSize) && spec.pipSize > 0 ? "false" : "true");
    els.tickSizeInput.setAttribute("aria-invalid", Number.isFinite(spec.tickSize) && spec.tickSize > 0 ? "false" : "true");
    els.accountBalanceInput.setAttribute("aria-invalid", Number.isFinite(spec.balance) && spec.balance >= 0 ? "false" : "true");
    els.riskPercentInput.setAttribute("aria-invalid", Number.isFinite(spec.riskPct) && spec.riskPct >= 0 && spec.riskPct <= 100 ? "false" : "true");
    els.pipValueInput.setAttribute("aria-invalid", Number.isFinite(spec.pipValue) && spec.pipValue >= 0 ? "false" : "true");
    els.slInput.setAttribute("aria-invalid", snap.valid && snap.slLegInvalid ? "true" : "false");
    els.tpInput.setAttribute("aria-invalid", snap.valid && snap.tpLegInvalid ? "true" : "false");

    if (state.side === "long") {
      els.directionBadge.textContent = "LONG";
      els.directionBadge.className = "calc-badge-tp px-2.5 py-1 text-label-sm uppercase";
    } else {
      els.directionBadge.textContent = "SHORT";
      els.directionBadge.className = "calc-badge-sl px-2.5 py-1 text-label-sm uppercase";
    }

    saveState();

    if (!snap.valid) {
      showWarning(snap.message);
      setEmptyOutputs();
      return;
    }

    state.lastSnap = snap;
    showWarning(snap.warnings.join(" "));

    const dec = spec.decimals;
    const tpStr = Number.isFinite(snap.tpPrice) ? formatFixed(snap.tpPrice, dec) : "--";
    const slStr = Number.isFinite(snap.slPrice) ? formatFixed(snap.slPrice, dec) : "--";
    const entryStr = formatFixed(snap.entry, dec);

    els.slPriceOutput.textContent = slStr;
    els.tpPriceOutput.textContent = tpStr;

    const slPnlMeta = Number.isFinite(snap.slPnl) ? ` · ${formatMoney(snap.slPnl)}` : "";
    const tpPnlMeta = Number.isFinite(snap.tpPnl) ? ` · ${formatMoney(snap.tpPnl)}` : "";
    const spreadNote = snap.spreadPips > 0 ? ` · +${formatNumber(snap.spreadPips, 1)}p spread` : "";

    els.slMetaOutput.textContent = Number.isFinite(snap.slPips)
      ? `${formatSigned(-snap.slPips, 1, " pips")} · ${formatSigned(-snap.slTicks, 0, " ticks")} · ${formatSigned(-snap.slPct, 2, "%")}${slPnlMeta}${spreadNote}`
      : (snap.slLegInvalid ? "Invalid Stop Loss level" : "No Stop Loss entered");

    els.tpMetaOutput.textContent = Number.isFinite(snap.tpPips)
      ? `${formatSigned(snap.tpPips, 1, " pips")} · ${formatSigned(snap.tpTicks, 0, " ticks")} · ${formatSigned(snap.tpPct, 2, "%")}${tpPnlMeta}${spreadNote}`
      : (snap.tpLegInvalid ? "Invalid Take Profit level" : "No Take Profit entered");

    const rrPlain = formatPlainRr(snap.rr);
    els.rrOutput.textContent = rrPlain;

    els.rrPresetButtons.forEach((btn) => {
      const targetRr = Number(btn.dataset.rr);
      const isMatch = Number.isFinite(snap.rr) && Math.abs(snap.rr - targetRr) < 0.01;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    const lotsText = `${formatNumber(spec.lots, 2)} lots`;
    els.stageLotsOutput.textContent = spec.lots > 0 ? lotsText : "--";
    const pctVal = spec.balance > 0 && snap.riskAmount > 0 ? (snap.riskAmount / spec.balance) * 100 : 0;
    els.stageRiskOutput.textContent = spec.lots > 0
      ? `Risk $${formatNumber(snap.riskAmount, 2)}${spec.balance > 0 ? ` (${formatNumber(pctVal, 2)}%)` : ""}`
      : (state.sizingMode === "risk" ? "Enter SL & $/pip" : "Enter lots");

    if (els.mobileSlPrice) {
      els.mobileSlPrice.textContent = slStr;
      els.mobileTpPrice.textContent = tpStr;
      els.mobileLotsVal.textContent = `${formatNumber(spec.lots, 2)}L`;
    }

    if (state.sizingMode === "risk") {
      els.lotSizeInput.value = formatFixed(spec.lots, 2);
      els.calculatedLotsOutput.textContent = spec.lots > 0
        ? `${lotsText} · Risk $${formatNumber(snap.riskAmount, 2)}`
        : "Enter SL & $/pip";
    } else {
      const riskVal = Number.isFinite(snap.slPnl) ? Math.abs(snap.slPnl) : 0;
      const pctOfBal = spec.balance > 0 ? (riskVal / spec.balance) * 100 : 0;
      els.manualImpliedRisk.textContent = `$${formatNumber(riskVal, 2)} (${formatNumber(pctOfBal, 2)}%)`;
      els.calculatedLotsOutput.textContent = `${lotsText} · Risk $${formatNumber(riskVal, 2)}`;
    }

    const slSumPnl = Number.isFinite(snap.slPnl) ? formatMoney(snap.slPnl) : "--";
    const tpSumPnl = Number.isFinite(snap.tpPnl) ? formatMoney(snap.tpPnl) : "--";
    els.breakdownPreview.textContent = `${lotsText} · ${rrPlain} · ${slSumPnl} / ${tpSumPnl}`;

    renderSvgBlueprint(snap, tpStr, slStr, entryStr);

    els.rowTpPrice.textContent = tpStr;
    els.rowTpPips.textContent = Number.isFinite(snap.tpPips) ? formatSigned(snap.tpPips, 1) : "--";
    els.rowTpTicks.textContent = Number.isFinite(snap.tpTicks) ? formatSigned(snap.tpTicks, 0) : "--";
    els.rowTpPct.textContent = Number.isFinite(snap.tpPct) ? formatSigned(snap.tpPct, 2, "%") : "--";
    els.rowTpPnl.textContent = Number.isFinite(snap.tpPnl) ? formatMoney(snap.tpPnl) : "--";

    els.rowEntryPrice.textContent = entryStr;

    els.rowSlPrice.textContent = slStr;
    els.rowSlPips.textContent = Number.isFinite(snap.slPips) ? formatSigned(-snap.slPips, 1) : "--";
    els.rowSlTicks.textContent = Number.isFinite(snap.slTicks) ? formatSigned(-snap.slTicks, 0) : "--";
    els.rowSlPct.textContent = Number.isFinite(snap.slPct) ? formatSigned(-snap.slPct, 2, "%") : "--";
    els.rowSlPnl.textContent = Number.isFinite(snap.slPnl) ? formatMoney(snap.slPnl) : "--";

    if (Number.isFinite(snap.slPoints) && Number.isFinite(snap.tpPoints)) {
      const totalPoints = Math.abs(snap.tpPoints) + Math.abs(snap.slPoints);
      const totalPips = Math.abs(snap.tpPips) + Math.abs(snap.slPips);
      const totalTicks = Math.abs(snap.tpTicks) + Math.abs(snap.slTicks);
      const totalPct = Math.abs(snap.tpPct) + Math.abs(snap.slPct);
      els.rowRangePoints.textContent = formatFixed(totalPoints, dec);
      els.rowRangePips.textContent = formatNumber(totalPips, 1);
      els.rowRangeTicks.textContent = formatNumber(totalTicks, 0);
      els.rowRangePct.textContent = `${formatNumber(totalPct, 2)}%`;
      els.rowRangeRr.textContent = Number.isFinite(snap.rr) ? formatPlainRr(snap.rr) : "--";
    } else {
      els.rowRangePoints.textContent = "--";
      els.rowRangePips.textContent = "--";
      els.rowRangeTicks.textContent = "--";
      els.rowRangePct.textContent = "--";
      els.rowRangeRr.textContent = "--";
    }

    updateJournalDraftPreview();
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
      els.slInput.value = formatInputVal(snap.baseSlPoints / spec.pipSize, 2);
      els.tpInput.value = formatInputVal(snap.baseTpPoints / spec.pipSize, 2);
    } else if (nextMode === "ticks") {
      els.slInput.value = formatInputVal(snap.baseSlPoints / spec.tickSize, 1);
      els.tpInput.value = formatInputVal(snap.baseTpPoints / spec.tickSize, 1);
    } else if (nextMode === "points") {
      els.slInput.value = formatInputVal(snap.baseSlPoints, spec.decimals);
      els.tpInput.value = formatInputVal(snap.baseTpPoints, spec.decimals);
    } else {
      const rawSl = Number.isFinite(snap.baseSlPoints) ? (state.side === "long" ? snap.entry - snap.baseSlPoints : snap.entry + snap.baseSlPoints) : NaN;
      const rawTp = Number.isFinite(snap.baseTpPoints) ? (state.side === "long" ? snap.entry + snap.baseTpPoints : snap.entry - snap.baseTpPoints) : NaN;
      els.slInput.value = Number.isFinite(rawSl) ? formatFixed(rawSl, spec.decimals) : "";
      els.tpInput.value = Number.isFinite(rawTp) ? formatFixed(rawTp, spec.decimals) : "";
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

    if (presetKey === "custom") {
      els.calibrationDetails.open = true;
    }

    if (presetKey !== "custom" && resetValues) {
      if (!state.journalSymbolEdited && els.journalSymbolInput && PRESET_SYMBOLS[presetKey]) {
        els.journalSymbolInput.value = PRESET_SYMBOLS[presetKey];
      }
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

    const targetTpPoints = Math.max(0, snap.slPoints * multiplier - snap.spreadPoints);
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

  function announceStatus(message) {
    if (!els.srStatusAnnouncer) {
      return;
    }
    els.srStatusAnnouncer.textContent = "";
    window.setTimeout(() => {
      els.srStatusAnnouncer.textContent = message;
    }, 20);
  }

  function copyText(buttonEl, text) {
    if (!text || text === "--" || buttonEl.dataset.copying === "1") {
      return;
    }
    const labelEl = buttonEl.querySelector("span") || buttonEl;
    const svgEl = buttonEl.querySelector("svg");
    const originalText = labelEl.textContent;
    const originalSvg = svgEl ? svgEl.innerHTML : "";
    const confirmCopy = () => {
      buttonEl.dataset.copying = "1";
      labelEl.textContent = "Copied";
      if (svgEl) {
        svgEl.innerHTML = '<path d="M20 6 9 17l-5-5"></path>';
      }
      announceStatus(`Copied ${text}`);
      window.setTimeout(() => {
        labelEl.textContent = originalText;
        if (svgEl) {
          svgEl.innerHTML = originalSvg;
        }
        delete buttonEl.dataset.copying;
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

  function copySummaryTicket(buttonEl = els.copySummaryBtn) {
    const snap = computeSnapshot();
    if (!snap.valid) {
      return;
    }
    const dec = snap.spec.decimals;
    const sideLabel = state.side === "long" ? "LONG" : "SHORT";
    const entryStr = formatFixed(snap.entry, dec);
    const slStr = Number.isFinite(snap.slPrice) ? `${formatFixed(snap.slPrice, dec)} (${formatSigned(-snap.slPips, 1, " pips")})` : "--";
    const tpStr = Number.isFinite(snap.tpPrice) ? `${formatFixed(snap.tpPrice, dec)} (${formatSigned(snap.tpPips, 1, " pips")})` : "--";
    const rrStr = formatPlainRr(snap.rr);
    const spreadPart = snap.spreadPips > 0 ? ` | Spread: ${formatNumber(snap.spreadPips, 1)}p` : "";
    const summary = `${sideLabel} @ ${entryStr} | SL: ${slStr} | TP: ${tpStr}${spreadPart} | ${formatNumber(snap.spec.lots, 2)} lots | R:R ${rrStr}`;
    copyText(buttonEl || els.copySummaryBtn, summary);
  }

  function syncSizingUi() {
    const isRisk = state.sizingMode === "risk";
    els.sizingModeTabs.forEach((tab) => {
      tab.setAttribute("aria-pressed", tab.dataset.sizing === state.sizingMode ? "true" : "false");
    });
    if (isRisk) {
      els.riskSizingFields.classList.remove("hidden");
      els.riskSizingFields.classList.add("grid");
      els.manualLotsWrap.classList.add("hidden");
      els.manualLotsWrap.classList.remove("grid");
    } else {
      els.riskSizingFields.classList.add("hidden");
      els.riskSizingFields.classList.remove("grid");
      els.manualLotsWrap.classList.remove("hidden");
      els.manualLotsWrap.classList.add("grid");
    }
  }

  function resetAll() {
    state.preResetSnapshot = {
      preset: state.preset,
      side: state.side,
      mode: state.mode,
      sizingMode: state.sizingMode,
      kzTz: state.kzTz,
      kzSeason: state.kzSeason,
      manualUtcRaw: els.kzManualUtcInput.value,
      pipSize: els.pipSizeInput.value,
      tickSize: els.tickSizeInput.value,
      decimals: els.decimalsInput.value,
      entry: els.entryPriceInput.value,
      spread: els.spreadInput.value,
      sl: els.slInput.value,
      tp: els.tpInput.value,
      balance: els.accountBalanceInput.value,
      riskPercent: els.riskPercentInput.value,
      lots: els.lotSizeInput.value,
      pipValue: els.pipValueInput.value
    };
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
    }
    state.side = "long";
    state.mode = "pips";
    state.sizingMode = "risk";
    state.kzTz = "local";
    state.kzSeason = "auto";
    state.manualUtcMinutes = 0;
    els.kzSeasonSelect.value = "auto";
    els.kzTzSelect.value = "local";
    els.kzManualUtcInput.value = "+0:00";
    els.kzManualUtcWrap.classList.add("hidden");
    els.kzManualUtcWrap.classList.remove("flex");
    els.calibrationDetails.open = false;
    els.spreadInput.value = "0";
    els.accountBalanceInput.value = "10000";
    els.riskPercentInput.value = "1";
    els.lotSizeInput.value = "0.50";
    els.sideLongBtn.setAttribute("aria-pressed", "true");
    els.sideShortBtn.setAttribute("aria-pressed", "false");
    syncSizingUi();
    updateModeLabels();
    applyPreset("forex", true);
    updateKillzones();
    if (els.resetUndoBar) {
      els.resetUndoBar.classList.remove("hidden");
      els.resetUndoBar.classList.add("flex");
    }
    announceStatus("Calculator reset to defaults.");
  }

  function undoReset() {
    const prev = state.preResetSnapshot;
    if (!prev) {
      return;
    }
    state.preResetSnapshot = null;
    state.preset = PRESETS[prev.preset] ? prev.preset : "forex";
    state.side = prev.side === "short" ? "short" : "long";
    state.mode = ["pips", "ticks", "points", "price"].includes(prev.mode) ? prev.mode : "pips";
    state.sizingMode = prev.sizingMode === "manual" ? "manual" : "risk";
    state.kzTz = prev.kzTz || "local";
    state.kzSeason = prev.kzSeason || "auto";
    els.kzSeasonSelect.value = state.kzSeason;
    els.kzTzSelect.value = state.kzTz;
    els.kzManualUtcInput.value = prev.manualUtcRaw || "+0:00";
    const parsed = parseManualUtcOffset(els.kzManualUtcInput.value);
    if (parsed !== null) {
      state.manualUtcMinutes = parsed;
    }
    syncTzVisibility();
    els.presetButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.preset === state.preset ? "true" : "false");
    });
    els.sideLongBtn.setAttribute("aria-pressed", state.side === "long" ? "true" : "false");
    els.sideShortBtn.setAttribute("aria-pressed", state.side === "short" ? "true" : "false");
    els.pipSizeInput.value = prev.pipSize;
    els.tickSizeInput.value = prev.tickSize;
    els.decimalsInput.value = prev.decimals;
    els.entryPriceInput.value = prev.entry;
    if (prev.spread !== undefined) {
      els.spreadInput.value = prev.spread;
    }
    els.slInput.value = prev.sl;
    els.tpInput.value = prev.tp;
    els.accountBalanceInput.value = prev.balance;
    els.riskPercentInput.value = prev.riskPercent;
    els.lotSizeInput.value = prev.lots;
    els.pipValueInput.value = prev.pipValue;
    syncSizingUi();
    updateModeLabels();
    calculate();
    updateKillzones();
    if (els.resetUndoBar) {
      els.resetUndoBar.classList.add("hidden");
      els.resetUndoBar.classList.remove("flex");
    }
    announceStatus("Previous setup restored.");
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    saveState();
  }

  els.tradeBlueprintSvg.addEventListener("pointermove", (e) => {
    const bounds = state.rulerBounds;
    const snap = state.lastSnap;
    if (!bounds || !snap) {
      return;
    }
    const rect = els.tradeBlueprintSvg.getBoundingClientRect();
    if (!rect.height) {
      return;
    }
    const relY = ((e.clientY - rect.top) / rect.height) * 228;
    const clampedY = Math.max(bounds.topY, Math.min(bounds.bottomY, relY));
    const ratio = (clampedY - bounds.topY) / (bounds.bottomY - bounds.topY);
    const price = bounds.topPrice - ratio * (bounds.topPrice - bounds.bottomPrice);
    const isLong = state.side === "long";
    const pipDiff = ((isLong ? price - snap.entry : snap.entry - price)) / snap.spec.pipSize;
    els.svgHoverLine.setAttribute("y1", clampedY.toFixed(1));
    els.svgHoverLine.setAttribute("y2", clampedY.toFixed(1));
    els.svgHoverLine.style.opacity = "0.9";
    els.rulerHoverReadout.textContent = `Price ${formatFixed(price, snap.spec.decimals)} (${formatSigned(pipDiff, 1, " pips")})`;
  });

  els.tradeBlueprintSvg.addEventListener("pointerleave", () => {
    els.svgHoverLine.style.opacity = "0";
    els.rulerHoverReadout.textContent = "";
  });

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

  els.sizingModeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const next = tab.dataset.sizing === "manual" ? "manual" : "risk";
      if (next !== state.sizingMode) {
        state.sizingMode = next;
        syncSizingUi();
        calculate();
      }
    });
  });

  [els.entryPriceInput, els.spreadInput, els.slInput, els.tpInput, els.accountBalanceInput, els.riskPercentInput, els.lotSizeInput, els.pipValueInput].forEach((input) => {
    input.addEventListener("input", calculate);
  });

  function nudgeSpread(delta) {
    if (!els.spreadInput) return;
    const current = parsePositive(els.spreadInput);
    const base = Number.isFinite(current) && current >= 0 ? current : 0;
    const next = Math.max(0, roundTo(base + delta, 2));
    els.spreadInput.value = String(next);
    calculate();
  }

  if (els.spreadDownBtn) {
    els.spreadDownBtn.addEventListener("click", () => nudgeSpread(-0.5));
  }
  if (els.spreadUpBtn) {
    els.spreadUpBtn.addEventListener("click", () => nudgeSpread(0.5));
  }
  if (els.spreadQuickButtons) {
    els.spreadQuickButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!els.spreadInput) return;
        els.spreadInput.value = btn.dataset.spread;
        calculate();
      });
    });
  }
  if (els.spreadStageBtn) {
    els.spreadStageBtn.addEventListener("click", () => {
      if (!els.spreadInput) return;
      els.spreadInput.scrollIntoView({ behavior: "smooth", block: "center" });
      els.spreadInput.focus();
      els.spreadInput.select();
    });
  }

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

  els.copySummaryBtn.addEventListener("click", () => copySummaryTicket(els.copySummaryBtn));
  if (els.mobileCopyBtn) {
    els.mobileCopyBtn.addEventListener("click", () => copySummaryTicket(els.mobileCopyBtn));
  }
  els.resetBtn.addEventListener("click", resetAll);
  if (els.undoResetBtn) {
    els.undoResetBtn.addEventListener("click", undoReset);
  }
  if (els.dismissResetBtn) {
    els.dismissResetBtn.addEventListener("click", () => {
      els.resetUndoBar.classList.add("hidden");
      els.resetUndoBar.classList.remove("flex");
    });
  }
  els.themeToggleBtn.addEventListener("click", toggleTheme);

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) {
      return;
    }
    if (e.key === "l" || e.key === "L") {
      setSide("long");
    } else if (e.key === "s" || e.key === "S") {
      setSide("short");
    } else if (e.key === "1") {
      convertInputsForMode("pips");
    } else if (e.key === "2") {
      convertInputsForMode("ticks");
    } else if (e.key === "3") {
      convertInputsForMode("points");
    } else if (e.key === "4") {
      convertInputsForMode("price");
    } else if (e.key === "c" || e.key === "C") {
      copySummaryTicket(els.copySummaryBtn);
    } else if (e.shiftKey && e.key === "R") {
      resetAll();
    } else if (e.key === "j" || e.key === "J") {
      logTradeFromCalculator(null);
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

  function getActiveNyOffsetHours(date) {
    if (state.kzSeason === "winter") {
      return -5;
    }
    if (state.kzSeason === "summer") {
      return -4;
    }
    const p = getZonedParts(date, "America/New_York");
    const nyAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, 0);
    const utcRef = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes(), 0);
    return Math.round((nyAsUtc - utcRef) / 3600000);
  }

  function getNyPartsForSeason(date) {
    if (state.kzSeason === "auto") {
      return getZonedParts(date, "America/New_York");
    }
    const offsetHours = state.kzSeason === "winter" ? -5 : -4;
    const shifted = new Date(date.getTime() + offsetHours * 3600000);
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return {
      year: shifted.getUTCFullYear(),
      month: shifted.getUTCMonth() + 1,
      day: shifted.getUTCDate(),
      weekday: weekdays[shifted.getUTCDay()],
      hour: shifted.getUTCHours(),
      minute: shifted.getUTCMinutes(),
      second: shifted.getUTCSeconds()
    };
  }

  function nyWallClockToEpochMs(year, month, day, hour, minute) {
    if (state.kzSeason === "winter") {
      return Date.UTC(year, month - 1, day, hour, minute, 0) + 5 * 3600000;
    }
    if (state.kzSeason === "summer") {
      return Date.UTC(year, month - 1, day, hour, minute, 0) + 4 * 3600000;
    }
    const targetUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
    let guess = targetUtc;
    for (let i = 0; i < 2; i += 1) {
      const p = getZonedParts(new Date(guess), "America/New_York");
      const actualUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, 0);
      guess += targetUtc - actualUtc;
    }
    return guess;
  }

  function parseManualUtcOffset(raw) {
    const cleaned = String(raw || "").trim().replace(/^utc\s*/i, "");
    if (!cleaned) {
      return null;
    }
    const colonMatch = cleaned.match(/^([+-]?)(\d{1,2}):(\d{2})$/);
    if (colonMatch) {
      const sign = colonMatch[1] === "-" ? -1 : 1;
      const hrs = Number(colonMatch[2]);
      const mins = Number(colonMatch[3]);
      if (mins >= 60) {
        return null;
      }
      const total = sign * (hrs * 60 + mins);
      return total >= -720 && total <= 840 ? total : null;
    }
    const decMatch = cleaned.match(/^([+-]?\d+(?:\.\d+)?)$/);
    if (decMatch) {
      const hours = Number(decMatch[1]);
      if (!Number.isFinite(hours)) {
        return null;
      }
      const total = Math.round(hours * 60);
      return total >= -720 && total <= 840 ? total : null;
    }
    return null;
  }

  function formatUtcOffsetLabel(offsetMinutes) {
    const sign = offsetMinutes >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return `UTC${sign}${h}${m > 0 ? `:${String(m).padStart(2, "0")}` : ""}`;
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

  function getMinutesInDisplayTz(epochMs, timeZone) {
    if (timeZone === "manual-utc") {
      const d = new Date(epochMs + state.manualUtcMinutes * 60000);
      return d.getUTCHours() * 60 + d.getUTCMinutes();
    }
    const p = getZonedParts(new Date(epochMs), timeZone);
    return p.hour * 60 + p.minute;
  }

  function formatHm(epochMs, timeZone) {
    if (state.kzTz === "manual-utc" && timeZone === "manual-utc") {
      const d = new Date(epochMs + state.manualUtcMinutes * 60000);
      return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
    }
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(new Date(epochMs));
  }

  function formatHms(date, timeZone) {
    if (timeZone === "manual-utc") {
      const d = new Date(date.getTime() + state.manualUtcMinutes * 60000);
      return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}:${String(d.getUTCSeconds()).padStart(2, "0")}`;
    }
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(date);
  }

  function formatNyHms(date) {
    const p = getNyPartsForSeason(date);
    return `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}:${String(p.second).padStart(2, "0")}`;
  }

  function getActiveKillzoneTz() {
    if (state.kzTz === "manual-utc") {
      return "manual-utc";
    }
    if (state.kzTz === "local") {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    }
    return state.kzTz;
  }

  function getTzShortLabel(timeZone) {
    if (timeZone === "manual-utc") {
      return formatUtcOffsetLabel(state.manualUtcMinutes);
    }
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
    const p = getNyPartsForSeason(new Date(epochMs));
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

  function formatCompactDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const totalMin = Math.floor(totalSec / 60);
    const hrs = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    if (hrs > 0) {
      return `${hrs}h ${mins}m`;
    }
    if (mins > 0) {
      return `${mins}m`;
    }
    return `${totalSec}s`;
  }

  function formatWeekendOpen(ms, timeZone) {
    const date = new Date(ms);
    if (timeZone === "manual-utc") {
      const shifted = new Date(ms + state.manualUtcMinutes * 60000);
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const wday = days[shifted.getUTCDay()];
      const hh = String(shifted.getUTCHours()).padStart(2, "0");
      const mm = String(shifted.getUTCMinutes()).padStart(2, "0");
      return `Opens ${wday} ${hh}:${mm}`;
    }
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date);
    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const hh = map.hour === "24" ? "00" : map.hour;
    return `Opens ${map.weekday} ${hh}:${map.minute}`;
  }

  function renderTimelineSpans(evaluated, nowMs, displayTz) {
    const nowMins = getMinutesInDisplayTz(nowMs, displayTz);
    els.kzNowNeedle.style.left = `${((nowMins / 1440) * 100).toFixed(2)}%`;

    const statusKey = evaluated.map((e) => `${e.kz.id}:${e.status}`).join("|");
    const renderKey = `${Math.floor(nowMs / 60000)}|${displayTz}|${state.kzSeason}|${statusKey}`;
    if (renderKey === state.lastTimelineKey) {
      return;
    }
    state.lastTimelineKey = renderKey;

    els.kzTimelineTrack.querySelectorAll(".calc-timeline-span").forEach((n) => n.remove());
    evaluated.forEach(({ kz, activeWindow, nextWindow, displayWindow, status }) => {
      const refWin = activeWindow || nextWindow || displayWindow;
      const startMin = getMinutesInDisplayTz(refWin.startMs, displayTz);
      const durationMin = Math.round((refWin.endMs - refWin.startMs) / 60000);
      const endMin = startMin + durationMin;

      const addSegment = (sMin, eMin) => {
        const pctWidth = ((eMin - sMin) / 1440) * 100;
        const spanEl = document.createElement("div");
        spanEl.className = "calc-timeline-span";
        spanEl.dataset.status = status;
        spanEl.title = `${kz.name}: ${formatHm(refWin.startMs, displayTz)} - ${formatHm(refWin.endMs, displayTz)}`;
        spanEl.style.left = `${((sMin / 1440) * 100).toFixed(2)}%`;
        spanEl.style.width = `${pctWidth.toFixed(2)}%`;
        if (pctWidth >= 5.5) {
          const desktopLabel = document.createElement("span");
          desktopLabel.className = "hidden sm:inline";
          desktopLabel.textContent = kz.short;
          const mobileLabel = document.createElement("span");
          mobileLabel.className = "sm:hidden";
          mobileLabel.textContent = kz.tiny;
          spanEl.appendChild(desktopLabel);
          spanEl.appendChild(mobileLabel);
        }
        els.kzTimelineTrack.insertBefore(spanEl, els.kzNowNeedle);
      };

      if (endMin <= 1440) {
        addSegment(startMin, endMin);
      } else {
        addSegment(startMin, 1440);
        addSegment(0, endMin - 1440);
      }
    });
  }

  function getClockTzAbbr(date, clockCfg) {
    if (clockCfg.timeZone === "Asia/Tokyo") {
      return "JST";
    }
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: clockCfg.timeZone,
        timeZoneName: "short"
      }).formatToParts(date);
      const tzPart = parts.find((p) => p.type === "timeZoneName");
      return tzPart ? tzPart.value : clockCfg.abbrFallback;
    } catch (e) {
      return clockCfg.abbrFallback;
    }
  }

  function initWorldClocksDom() {
    if (!els.worldClocksStrip) {
      return;
    }
    const ticks = [];
    for (let i = 0; i < 60; i += 1) {
      const angle = i * 6;
      const isHour = i % 5 === 0;
      const isCardinal = i % 15 === 0;
      const cls = isCardinal ? "calc-clock-tick--cardinal" : (isHour ? "calc-clock-tick--major" : "calc-clock-tick--minor");
      const y2 = isCardinal ? 16.5 : (isHour ? 14.5 : 11.8);
      ticks.push(`<line x1="50" y1="8.5" x2="50" y2="${y2}" class="calc-clock-tick ${cls}" transform="rotate(${angle} 50 50)"></line>`);
    }
    const numerals = [
      `<text x="50" y="23.5" class="calc-clock-numeral">12</text>`,
      `<text x="76.5" y="50" class="calc-clock-numeral">3</text>`,
      `<text x="50" y="76.5" class="calc-clock-numeral">6</text>`,
      `<text x="23.5" y="50" class="calc-clock-numeral">9</text>`
    ].join("");

    els.worldClocksStrip.innerHTML = "";
    WORLD_CLOCKS.forEach((cfg) => {
      const item = document.createElement("div");
      item.className = "calc-clock-item";
      item.dataset.clockId = cfg.id;
      item.innerHTML = `
        <svg class="calc-analog-clock" viewBox="0 0 100 100" role="img" aria-label="${cfg.label} analog clock">
          <circle data-clock-dial cx="50" cy="50" r="46" class="calc-clock-dial"></circle>
          <circle cx="50" cy="50" r="41.5" class="calc-clock-ring"></circle>
          ${ticks.join("")}
          ${numerals}
          <line data-hand-hour x1="50" y1="55" x2="50" y2="29" class="calc-clock-hand calc-clock-hand--hour"></line>
          <line data-hand-minute x1="50" y1="56" x2="50" y2="18.5" class="calc-clock-hand calc-clock-hand--minute"></line>
          <line data-hand-second x1="50" y1="62" x2="50" y2="14" class="calc-clock-hand calc-clock-hand--second"></line>
          <circle cx="50" cy="50" r="3.4" class="calc-clock-pinion-outer"></circle>
          <circle cx="50" cy="50" r="1.4" class="calc-clock-pinion-inner"></circle>
        </svg>
        <div class="calc-clock-meta">
          <span class="inline-flex items-center gap-1.5">
            <span data-clock-dot data-open="false" class="calc-clock-dot" aria-hidden="true"></span>
            <span class="text-label-sm text-fg-primary whitespace-nowrap">${cfg.label}</span>
          </span>
          <span data-clock-period class="text-body-sm text-fg-secondary whitespace-nowrap">${cfg.abbrFallback}</span>
        </div>
      `;
      els.worldClocksStrip.appendChild(item);
    });
  }

  function updateWorldClocks(nowDate) {
    if (!els.worldClocksStrip) {
      return;
    }
    const now = nowDate || new Date();
    WORLD_CLOCKS.forEach((cfg) => {
      const card = els.worldClocksStrip.querySelector(`[data-clock-id="${cfg.id}"]`);
      if (!card) {
        return;
      }
      const p = getZonedParts(now, cfg.timeZone);
      const hourDeg = ((p.hour % 12) + p.minute / 60 + p.second / 3600) * 30;
      const minuteDeg = (p.minute + p.second / 60) * 6;
      const secondDeg = p.second * 6;
      const period = p.hour >= 12 ? "PM" : "AM";
      const tzAbbr = getClockTzAbbr(now, cfg);
      const isWeekday = p.weekday !== "Sat" && p.weekday !== "Sun";
      const isDeskOpen = isWeekday && p.hour >= cfg.openStart && p.hour < cfg.openEnd;

      const hourHand = card.querySelector("[data-hand-hour]");
      const minuteHand = card.querySelector("[data-hand-minute]");
      const secondHand = card.querySelector("[data-hand-second]");
      const dial = card.querySelector("[data-clock-dial]");
      const dot = card.querySelector("[data-clock-dot]");
      const periodEl = card.querySelector("[data-clock-period]");
      const svg = card.querySelector("svg");

      if (hourHand) hourHand.setAttribute("transform", `rotate(${hourDeg.toFixed(2)} 50 50)`);
      if (minuteHand) minuteHand.setAttribute("transform", `rotate(${minuteDeg.toFixed(2)} 50 50)`);
      if (secondHand) secondHand.setAttribute("transform", `rotate(${secondDeg.toFixed(2)} 50 50)`);
      if (dial) dial.classList.toggle("calc-clock-dial--active", isDeskOpen);
      if (dot) dot.setAttribute("data-open", isDeskOpen ? "true" : "false");
      if (periodEl) periodEl.textContent = `${period} · ${tzAbbr}`;
      if (svg) {
        const h12 = p.hour % 12 || 12;
        const mm = String(p.minute).padStart(2, "0");
        const ss = String(p.second).padStart(2, "0");
        svg.setAttribute("aria-label", `${cfg.label} (${cfg.city}) analog clock: ${h12}:${mm}:${ss} ${period} ${tzAbbr}`);
      }
    });
  }

  function initKillzonesDom() {
    els.kzGrid.innerHTML = "";
    KILLZONES.forEach((kz) => {
      const card = document.createElement("article");
      card.className = "calc-kz-cell";
      card.dataset.kzId = kz.id;
      card.dataset.status = "idle";
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2 min-w-0">
          <span class="text-label-lg text-fg-primary truncate">${kz.name}</span>
          <span data-kz-badge class="hidden calc-badge-neutral px-2 py-0.5 text-label-sm shrink-0"></span>
        </div>
        <div class="flex flex-col gap-0.5 min-w-0">
          <div data-kz-window class="text-title-sm font-mono tabular text-fg-primary truncate"></div>
          <div data-kz-ny class="text-body-sm font-mono tabular text-fg-secondary truncate"></div>
        </div>
        <div class="flex flex-col gap-1.5 mt-auto">
          <div data-kz-countdown class="text-body-sm tabular text-fg-secondary truncate"></div>
          <div data-kz-progress class="hidden calc-kz-progress" aria-hidden="true">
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
    const nyNow = getNyPartsForSeason(now);
    const nyOffsetHours = getActiveNyOffsetHours(now);
    const isWinter = nyOffsetHours === -5;
    const nyAbbr = isWinter ? "EST" : "EDT";
    const displayTz = getActiveKillzoneTz();
    const displayLabel = getTzShortLabel(displayTz);
    const fxClosed = isWeekendAtNyEpoch(nowMs);

    els.kzSeasonBadge.textContent = isWinter ? "Winter · EST (UTC-5)" : "Summer · EDT (UTC-4)";
    els.kzClockDisplay.textContent = `NY ${formatNyHms(now)} ${nyAbbr} · ${displayLabel} ${formatHms(now, displayTz)}`;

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

      return { kz, activeWindow, nextWindow, displayWindow, status: "idle" };
    });

    const activeItems = evaluated.filter((item) => item.activeWindow !== null);
    state.activeKzName = activeItems.length > 0 ? activeItems[0].kz.name : "Off-Session";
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

    const ONE_DAY_MS = 24 * 3600 * 1000;
    if (fxClosed) {
      const nextItem = evaluated.find((e) => e.kz.id === earliestNextId);
      const openText = nextItem && nextItem.nextWindow ? `FX Closed · ${formatWeekendOpen(nextItem.nextWindow.startMs, displayTz)}` : "Weekend · FX Closed";
      els.kzStatusBadge.textContent = openText;
      els.kzStatusBadge.className = "calc-badge-warn px-2 py-0.5 text-label-sm tabular whitespace-nowrap";
    } else if (activeItems.length > 0) {
      els.kzStatusBadge.textContent = `${activeItems.map((a) => a.kz.name).join(" + ")} Active`;
      els.kzStatusBadge.className = "calc-badge-tp px-2 py-0.5 text-label-sm whitespace-nowrap";
    } else {
      const nextItem = evaluated.find((e) => e.kz.id === earliestNextId);
      if (nextItem && nextItem.nextWindow) {
        const waitMs = nextItem.nextWindow.startMs - nowMs;
        els.kzStatusBadge.textContent = waitMs > ONE_DAY_MS
          ? `Next: ${nextItem.kz.name} · ${formatWeekendOpen(nextItem.nextWindow.startMs, displayTz)}`
          : `Next: ${nextItem.kz.name} in ${formatCompactDuration(waitMs)}`;
      } else {
        els.kzStatusBadge.textContent = "Off-Session";
      }
      els.kzStatusBadge.className = "calc-badge-neutral px-2 py-0.5 text-label-sm tabular whitespace-nowrap";
    }

    evaluated.forEach((item) => {
      const { kz, activeWindow, nextWindow, displayWindow } = item;
      const card = els.kzGrid.querySelector(`[data-kz-id="${kz.id}"]`);
      if (!card) {
        return;
      }
      const badgeEl = card.querySelector("[data-kz-badge]");
      const windowEl = card.querySelector("[data-kz-window]");
      const nyEl = card.querySelector("[data-kz-ny]");
      const countdownEl = card.querySelector("[data-kz-countdown]");
      const progressWrapEl = card.querySelector("[data-kz-progress]");
      const fillEl = card.querySelector("[data-kz-fill]");

      const refWin = activeWindow || nextWindow || displayWindow;
      const startDisp = formatHm(refWin.startMs, displayTz);
      const endDisp = formatHm(refWin.endMs, displayTz);
      windowEl.textContent = `${startDisp} – ${endDisp} ${displayLabel}`;

      const nyStartStr = formatNyPad(kz.startHour, kz.startMin);
      const nyEndStr = formatNyPad(kz.endHour, kz.endMin);
      nyEl.textContent = displayTz === "America/New_York" ? `${nyAbbr} (UTC${nyOffsetHours})` : `${nyStartStr} – ${nyEndStr} ${nyAbbr}`;

      if (activeWindow) {
        const remaining = activeWindow.endMs - nowMs;
        const total = activeWindow.endMs - activeWindow.startMs;
        const progress = total > 0 ? Math.min(1, Math.max(0, (nowMs - activeWindow.startMs) / total)) : 0;
        item.status = "live";
        card.dataset.status = "live";
        badgeEl.textContent = "ACTIVE";
        badgeEl.className = "calc-badge-tp px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = `Ends in ${formatDuration(remaining)}`;
        countdownEl.className = "text-body-sm tabular text-fg-success truncate";
        progressWrapEl.classList.remove("hidden");
        fillEl.style.opacity = "1";
        fillEl.style.transform = `scaleX(${progress.toFixed(4)})`;
      } else if (kz.id === earliestNextId) {
        const waitMs = nextWindow.startMs - nowMs;
        item.status = "next";
        card.dataset.status = "next";
        badgeEl.textContent = "NEXT";
        badgeEl.className = "calc-badge-accent px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = (fxClosed || waitMs > ONE_DAY_MS)
          ? formatWeekendOpen(nextWindow.startMs, displayTz)
          : `In ${formatCompactDuration(waitMs)}`;
        countdownEl.className = "text-body-sm tabular text-fg-accent truncate";
        progressWrapEl.classList.add("hidden");
        fillEl.style.opacity = "0";
        fillEl.style.transform = "scaleX(0)";
      } else if (nextWindow) {
        const waitMs = nextWindow.startMs - nowMs;
        item.status = "idle";
        card.dataset.status = "idle";
        badgeEl.className = "hidden calc-badge-neutral px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = (fxClosed || waitMs > ONE_DAY_MS)
          ? formatWeekendOpen(nextWindow.startMs, displayTz)
          : `In ${formatCompactDuration(waitMs)}`;
        countdownEl.className = "text-body-sm tabular text-fg-secondary truncate";
        progressWrapEl.classList.add("hidden");
        fillEl.style.opacity = "0";
        fillEl.style.transform = "scaleX(0)";
      } else {
        item.status = "idle";
        card.dataset.status = "idle";
        badgeEl.className = "hidden calc-badge-neutral px-2 py-0.5 text-label-sm shrink-0";
        countdownEl.textContent = "Scheduled";
        countdownEl.className = "text-body-sm tabular text-fg-secondary truncate";
        progressWrapEl.classList.add("hidden");
        fillEl.style.opacity = "0";
        fillEl.style.transform = "scaleX(0)";
      }
    });

    renderTimelineSpans(evaluated, nowMs, displayTz);
  }

  function syncTzVisibility() {
    if (state.kzTz === "manual-utc") {
      els.kzManualUtcWrap.classList.remove("hidden");
      els.kzManualUtcWrap.classList.add("flex");
    } else {
      els.kzManualUtcWrap.classList.add("hidden");
      els.kzManualUtcWrap.classList.remove("flex");
    }
  }

  els.kzSeasonSelect.addEventListener("change", () => {
    state.kzSeason = els.kzSeasonSelect.value;
    updateKillzones();
    saveState();
  });

  els.kzTzSelect.addEventListener("change", () => {
    state.kzTz = els.kzTzSelect.value;
    syncTzVisibility();
    updateKillzones();
    saveState();
  });

  els.kzManualUtcInput.addEventListener("input", () => {
    const parsed = parseManualUtcOffset(els.kzManualUtcInput.value);
    const group = els.kzManualUtcInput.closest(".calc-input-group");
    if (parsed === null) {
      if (group) {
        group.setAttribute("data-invalid", "true");
      }
      els.kzManualUtcInput.setAttribute("aria-invalid", "true");
      return;
    }
    if (group) {
      group.setAttribute("data-invalid", "false");
    }
    els.kzManualUtcInput.setAttribute("aria-invalid", "false");
    state.manualUtcMinutes = parsed;
    updateKillzones();
    saveState();
  });

  function restoreState() {
    let loaded = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        loaded = JSON.parse(raw);
      }
    } catch (e) {
      loaded = null;
    }

    initWorldClocksDom();
    updateWorldClocks(new Date());
    initKillzonesDom();

    if (els.breakdownDetails && window.matchMedia("(min-width: 1024px)").matches) {
      els.breakdownDetails.open = true;
    }

    if (!loaded || typeof loaded !== "object") {
      syncSizingUi();
      updateModeLabels();
      applyPreset("forex", true);
      updateKillzones();
      return;
    }

    if (loaded.theme) {
      applyTheme(loaded.theme);
    }
    if (loaded.sizingMode === "manual" || loaded.sizingMode === "risk") {
      state.sizingMode = loaded.sizingMode;
    }
    if (loaded.kzSeason && ["auto", "winter", "summer"].includes(loaded.kzSeason)) {
      state.kzSeason = loaded.kzSeason;
      els.kzSeasonSelect.value = loaded.kzSeason;
    }
    if (loaded.kzTz && ["local", "America/New_York", "UTC", "Europe/London", "Asia/Kolkata", "manual-utc"].includes(loaded.kzTz)) {
      state.kzTz = loaded.kzTz;
      els.kzTzSelect.value = loaded.kzTz;
    }
    if (typeof loaded.manualUtcRaw === "string") {
      els.kzManualUtcInput.value = loaded.manualUtcRaw;
      const parsed = parseManualUtcOffset(loaded.manualUtcRaw);
      if (parsed !== null) {
        state.manualUtcMinutes = parsed;
      }
    }
    syncTzVisibility();

    if (loaded.side === "short" || loaded.side === "long") {
      state.side = loaded.side;
      els.sideLongBtn.setAttribute("aria-pressed", state.side === "long" ? "true" : "false");
      els.sideShortBtn.setAttribute("aria-pressed", state.side === "short" ? "true" : "false");
    }
    if (loaded.mode && ["pips", "ticks", "points", "price"].includes(loaded.mode)) {
      state.mode = loaded.mode;
    }
    if (loaded.preset && PRESETS[loaded.preset]) {
      state.preset = loaded.preset;
      els.presetButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.preset === state.preset ? "true" : "false");
      });
      if (state.preset === "custom") {
        els.calibrationDetails.open = true;
      }
    }

    if (loaded.pipSize !== undefined) els.pipSizeInput.value = String(loaded.pipSize);
    if (loaded.tickSize !== undefined) els.tickSizeInput.value = String(loaded.tickSize);
    if (loaded.decimals !== undefined) els.decimalsInput.value = String(loaded.decimals);
    if (loaded.entry !== undefined) els.entryPriceInput.value = String(loaded.entry);
    if (loaded.spread !== undefined) els.spreadInput.value = String(loaded.spread);
    if (loaded.sl !== undefined) els.slInput.value = String(loaded.sl);
    if (loaded.tp !== undefined) els.tpInput.value = String(loaded.tp);
    if (loaded.balance !== undefined) els.accountBalanceInput.value = String(loaded.balance);
    if (loaded.riskPercent !== undefined) els.riskPercentInput.value = String(loaded.riskPercent);
    if (loaded.lots !== undefined) els.lotSizeInput.value = String(loaded.lots);
    if (loaded.pipValue !== undefined) els.pipValueInput.value = String(loaded.pipValue);

    syncSizingUi();
    updateModeLabels();
    calculate();
    updateKillzones();
  }

  let journalFeedbackTimer = null;
  let journalClearTimer = null;

  function generateJournalId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `trd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function sanitizeJournalEntry(raw) {
    if (!raw || typeof raw !== "object") {
      return null;
    }
    const entryNum = Number(raw.entry);
    if (!Number.isFinite(entryNum) || entryNum <= 0) {
      return null;
    }
    const side = raw.side === "short" ? "short" : "long";
    const outcome = ["open", "win", "loss", "be"].includes(raw.outcome) ? raw.outcome : "open";
    const decimals = clampDecimals(raw.decimals !== undefined ? raw.decimals : 5);
    const pipSize = Number(raw.pipSize) > 0 ? Number(raw.pipSize) : 0.0001;
    const tickSize = Number(raw.tickSize) > 0 ? Number(raw.tickSize) : pipSize / 10;
    const lots = Number.isFinite(Number(raw.lots)) && Number(raw.lots) >= 0 ? Number(raw.lots) : 0;
    const pipValue = Number.isFinite(Number(raw.pipValue)) && Number(raw.pipValue) >= 0 ? Number(raw.pipValue) : 0;
    const slPrice = Number.isFinite(Number(raw.slPrice)) ? Number(raw.slPrice) : null;
    const tpPrice = Number.isFinite(Number(raw.tpPrice)) ? Number(raw.tpPrice) : null;
    const slPips = Number.isFinite(Number(raw.slPips)) ? Number(raw.slPips) : null;
    const tpPips = Number.isFinite(Number(raw.tpPips)) ? Number(raw.tpPips) : null;
    const rr = Number.isFinite(Number(raw.rr)) ? Number(raw.rr) : null;
    const plannedTpPnl = Number.isFinite(Number(raw.plannedTpPnl)) ? Number(raw.plannedTpPnl) : null;
    const plannedSlPnl = Number.isFinite(Number(raw.plannedSlPnl)) ? Number(raw.plannedSlPnl) : null;
    let realizedPnl = 0;
    if (Number.isFinite(Number(raw.realizedPnl))) {
      realizedPnl = Number(raw.realizedPnl);
    } else if (outcome === "win" && plannedTpPnl !== null) {
      realizedPnl = plannedTpPnl;
    } else if (outcome === "loss" && plannedSlPnl !== null) {
      realizedPnl = plannedSlPnl;
    }

    const createdAt = Number.isFinite(Number(raw.createdAt)) && Number(raw.createdAt) > 0
      ? Number(raw.createdAt)
      : Date.now();
    const symbolRaw = String(raw.symbol || "EURUSD").trim().toUpperCase().slice(0, 18);

    return {
      id: typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : generateJournalId(),
      createdAt,
      symbol: symbolRaw || "EURUSD",
      preset: PRESETS[raw.preset] ? raw.preset : "custom",
      side,
      session: String(raw.session || "Off-Session").trim().slice(0, 32) || "Off-Session",
      outcome,
      entry: entryNum,
      slPrice,
      tpPrice,
      slPips,
      tpPips,
      lots,
      pipSize,
      tickSize,
      decimals,
      pipValue,
      rr,
      plannedTpPnl,
      plannedSlPnl,
      realizedPnl,
      note: String(raw.note || "").trim().slice(0, 160)
    };
  }

  function readJournalStorage() {
    try {
      const testKey = "__tp_sl_storage_probe__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      state.journalStorageOk = true;
    } catch (e) {
      state.journalStorageOk = false;
      return state.journalEntries.slice();
    }

    try {
      const raw = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.entries) ? parsed.entries : []);
      const cleaned = [];
      const seen = new Set();
      list.forEach((item) => {
        const clean = sanitizeJournalEntry(item);
        if (clean && !seen.has(clean.id)) {
          seen.add(clean.id);
          cleaned.push(clean);
        }
      });
      cleaned.sort((a, b) => b.createdAt - a.createdAt);
      return cleaned;
    } catch (e) {
      return [];
    }
  }

  function writeJournalStorage(entries) {
    try {
      const serialized = JSON.stringify(entries);
      window.localStorage.setItem(JOURNAL_STORAGE_KEY, serialized);
      const verify = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
      if (verify !== serialized) {
        state.journalStorageOk = false;
        return false;
      }
      state.journalStorageOk = true;
      state.journalLastSavedAt = Date.now();
      return true;
    } catch (e) {
      state.journalStorageOk = false;
      return false;
    }
  }

  function updateJournalStorageBadge() {
    const count = state.journalEntries.length;
    if (state.journalStorageOk) {
      els.journalStorageBadge.textContent = String(count);
      els.journalStorageBadge.className = "calc-badge-neutral px-2 py-0.5 text-label-sm tabular whitespace-nowrap";
      els.journalLastSaved.textContent = "Saved in this browser only. Back up to keep a copy.";
    } else {
      els.journalStorageBadge.textContent = `Memory only · ${count}`;
      els.journalStorageBadge.className = "calc-badge-warn px-2 py-0.5 text-label-sm tabular whitespace-nowrap";
      els.journalLastSaved.textContent = "Browser storage blocked. Export JSON to keep a copy.";
    }
  }

  function showJournalFeedback(text, isWarning = false) {
    els.journalSaveFeedback.textContent = text;
    els.journalSaveFeedback.className = isWarning
      ? "text-label-sm text-fg-warning"
      : "text-label-sm text-fg-success";
    els.journalSaveFeedback.classList.remove("hidden");
    if (journalFeedbackTimer) {
      window.clearTimeout(journalFeedbackTimer);
    }
    journalFeedbackTimer = window.setTimeout(() => {
      els.journalSaveFeedback.classList.add("hidden");
    }, 2200);
  }

  function updateJournalDraftPreview() {
    if (!els.journalDraftPreview) {
      return;
    }
    const snap = state.lastSnap;
    const symbol = (els.journalSymbolInput ? els.journalSymbolInput.value : "").trim().toUpperCase() || PRESET_SYMBOLS[state.preset] || "EURUSD";
    if (!snap || !snap.valid) {
      els.journalDraftPreview.textContent = "Enter valid Entry, SL, and TP values to log a setup.";
      return;
    }
    const dec = snap.spec.decimals;
    const sideLabel = state.side === "long" ? "LONG" : "SHORT";
    const slText = Number.isFinite(snap.slPrice) ? formatFixed(snap.slPrice, dec) : "--";
    const tpText = Number.isFinite(snap.tpPrice) ? formatFixed(snap.tpPrice, dec) : "--";
    const rrText = Number.isFinite(snap.rr) ? formatPlainRr(snap.rr) : "--";
    const lotsText = Number.isFinite(snap.spec.lots) ? formatNumber(snap.spec.lots, 2) : "0.00";
    els.journalDraftPreview.textContent = `${sideLabel} ${symbol} · SL ${slText} · Entry ${formatFixed(snap.entry, dec)} · TP ${tpText} · ${lotsText} lots · ${rrText}`;
  }

  function formatJournalDate(ts) {
    const d = new Date(ts);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const mon = months[d.getMonth()];
    const day = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${mon} ${day}, ${hh}:${mm}`;
  }

  function renderJournalStats() {
    const all = state.journalEntries;
    const openCount = all.filter((e) => e.outcome === "open").length;
    const closed = all.filter((e) => e.outcome !== "open");
    const wins = closed.filter((e) => e.outcome === "win");
    const losses = closed.filter((e) => e.outcome === "loss");
    const bes = closed.filter((e) => e.outcome === "be");

    els.journalStatCount.textContent = String(all.length);
    els.journalStatOpen.textContent = `${openCount} open · ${closed.length} closed`;

    const decided = wins.length + losses.length;
    if (decided > 0) {
      const winRate = (wins.length / decided) * 100;
      els.journalStatWinRate.textContent = `${formatNumber(winRate, 1)}%`;
    } else {
      els.journalStatWinRate.textContent = "--";
    }
    els.journalStatRecord.textContent = `${wins.length}W / ${losses.length}L / ${bes.length}BE`;

    let netPnl = 0;
    let grossProfit = 0;
    let grossLoss = 0;
    closed.forEach((e) => {
      const val = Number.isFinite(e.realizedPnl) ? e.realizedPnl : 0;
      netPnl += val;
      if (val > 0) {
        grossProfit += val;
      } else if (val < 0) {
        grossLoss += Math.abs(val);
      }
    });

    els.journalStatNetPnl.textContent = formatMoney(netPnl);
    if (netPnl > 0) {
      els.journalStatNetPnl.className = "text-headline-sm font-mono tabular text-fg-success";
    } else if (netPnl < 0) {
      els.journalStatNetPnl.className = "text-headline-sm font-mono tabular text-fg-danger";
    } else {
      els.journalStatNetPnl.className = "text-headline-sm font-mono tabular text-fg-primary";
    }

    const pfText = grossLoss > 0 ? formatNumber(grossProfit / grossLoss, 2) : (grossProfit > 0 ? "Inf" : "--");
    els.journalStatFactor.textContent = `PF ${pfText} · Gross +$${formatNumber(grossProfit, 2)}`;

    const rrItems = all.filter((e) => Number.isFinite(e.rr) && e.rr > 0);
    if (rrItems.length > 0) {
      const avgRr = rrItems.reduce((acc, item) => acc + item.rr, 0) / rrItems.length;
      els.journalStatAvgRr.textContent = formatPlainRr(avgRr);
    } else {
      els.journalStatAvgRr.textContent = "--";
    }
    els.journalStatExpectancy.textContent = closed.length > 0
      ? `Avg closed ${formatMoney(netPnl / closed.length)}`
      : "Avg closed --";
  }

  function renderJournalTable() {
    const query = state.journalSearch.trim().toLowerCase();
    const filtered = state.journalEntries.filter((entry) => {
      if (state.journalFilter !== "all" && entry.outcome !== state.journalFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = `${entry.symbol} ${entry.side} ${entry.session} ${entry.note}`.toLowerCase();
      return haystack.includes(query);
    });

    const hasEntries = state.journalEntries.length > 0;
    if (hasEntries) {
      els.journalKpisWrap.classList.remove("hidden");
      els.journalControlsWrap.classList.remove("hidden");
      els.journalControlsWrap.classList.add("flex");
      els.journalTableWrap.classList.remove("hidden");
      els.journalExportCsvBtn.classList.remove("hidden");
      els.journalExportJsonBtn.classList.remove("hidden");
      els.journalClearBtn.classList.remove("hidden");
    } else {
      els.journalKpisWrap.classList.add("hidden");
      els.journalControlsWrap.classList.add("hidden");
      els.journalControlsWrap.classList.remove("flex");
      els.journalTableWrap.classList.add("hidden");
      els.journalExportCsvBtn.classList.add("hidden");
      els.journalExportJsonBtn.classList.add("hidden");
      els.journalClearBtn.classList.add("hidden");
      els.journalCancelClearBtn.classList.add("hidden");
      state.journalClearConfirming = false;
    }

    els.journalTableBody.innerHTML = "";
    if (!hasEntries) {
      return;
    }

    if (filtered.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 7;
      cell.className = "calc-journal-empty";
      cell.textContent = "No trades match the current filter or search query.";
      row.appendChild(cell);
      els.journalTableBody.appendChild(row);
      return;
    }

    filtered.forEach((entry) => {
      const tr = document.createElement("tr");
      tr.dataset.entryId = entry.id;

      const tdDate = document.createElement("td");
      const dateDiv = document.createElement("div");
      dateDiv.className = "font-mono text-body-sm text-fg-primary";
      dateDiv.textContent = formatJournalDate(entry.createdAt);
      const sessDiv = document.createElement("div");
      sessDiv.className = "text-body-sm text-fg-secondary";
      sessDiv.textContent = entry.session;
      tdDate.appendChild(dateDiv);
      tdDate.appendChild(sessDiv);

      const tdPair = document.createElement("td");
      const pairWrap = document.createElement("div");
      pairWrap.className = "flex items-center justify-end gap-1.5";
      const symSpan = document.createElement("span");
      symSpan.className = "font-mono text-label-lg text-fg-primary";
      symSpan.textContent = entry.symbol;
      const sideBadge = document.createElement("span");
      sideBadge.className = entry.side === "long"
        ? "calc-badge-tp px-2 py-0.5 text-label-sm uppercase"
        : "calc-badge-sl px-2 py-0.5 text-label-sm uppercase";
      sideBadge.textContent = entry.side === "long" ? "LONG" : "SHORT";
      pairWrap.appendChild(symSpan);
      pairWrap.appendChild(sideBadge);
      tdPair.appendChild(pairWrap);

      const tdLevels = document.createElement("td");
      const lvlTop = document.createElement("div");
      lvlTop.className = "font-mono text-body-sm text-fg-primary";
      lvlTop.textContent = formatFixed(entry.entry, entry.decimals);
      const lvlSub = document.createElement("div");
      lvlSub.className = "font-mono text-body-sm text-fg-secondary";
      const slPart = entry.slPrice !== null ? `SL ${formatFixed(entry.slPrice, entry.decimals)}` : "SL --";
      const tpPart = entry.tpPrice !== null ? `TP ${formatFixed(entry.tpPrice, entry.decimals)}` : "TP --";
      lvlSub.textContent = `${slPart} · ${tpPart}`;
      tdLevels.appendChild(lvlTop);
      tdLevels.appendChild(lvlSub);

      const tdSize = document.createElement("td");
      const sizeDiv = document.createElement("div");
      sizeDiv.className = "font-mono text-body-sm text-fg-primary";
      sizeDiv.textContent = `${formatNumber(entry.lots, 2)} lots`;
      const rrDiv = document.createElement("div");
      rrDiv.className = "font-mono text-body-sm text-fg-secondary";
      rrDiv.textContent = entry.rr !== null ? `R:R 1:${formatNumber(entry.rr, 2)}` : "R:R --";
      tdSize.appendChild(sizeDiv);
      tdSize.appendChild(rrDiv);

      const tdOutcome = document.createElement("td");
      const selectWrap = document.createElement("div");
      selectWrap.className = "calc-select-wrap";
      const outSelect = document.createElement("select");
      outSelect.className = "calc-journal-outcome-select";
      outSelect.dataset.outcome = entry.outcome;
      outSelect.setAttribute("aria-label", `Outcome for ${entry.symbol}`);
      [
        { value: "open", label: "Open" },
        { value: "win", label: "Win" },
        { value: "loss", label: "Loss" },
        { value: "be", label: "BE" }
      ].forEach((optSpec) => {
        const opt = document.createElement("option");
        opt.value = optSpec.value;
        opt.textContent = optSpec.label;
        opt.selected = entry.outcome === optSpec.value;
        outSelect.appendChild(opt);
      });
      outSelect.addEventListener("change", () => {
        updateJournalEntryOutcome(entry.id, outSelect.value);
      });
      const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      chevron.setAttribute("class", "calc-select-chevron");
      chevron.setAttribute("width", "12");
      chevron.setAttribute("height", "12");
      chevron.setAttribute("viewBox", "0 0 24 24");
      chevron.setAttribute("fill", "none");
      chevron.setAttribute("stroke", "currentColor");
      chevron.setAttribute("stroke-width", "1.5");
      chevron.setAttribute("aria-hidden", "true");
      const chevPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      chevPath.setAttribute("d", "m6 9 6 6 6-6");
      chevron.appendChild(chevPath);
      selectWrap.appendChild(outSelect);
      selectWrap.appendChild(chevron);
      tdOutcome.appendChild(selectWrap);

      const tdPnl = document.createElement("td");
      if (entry.outcome === "open") {
        tdPnl.className = "font-mono text-fg-secondary";
        tdPnl.textContent = entry.plannedTpPnl !== null ? `Target ${formatMoney(entry.plannedTpPnl)}` : "Open";
      } else {
        const pnl = Number.isFinite(entry.realizedPnl) ? entry.realizedPnl : 0;
        tdPnl.className = pnl > 0
          ? "font-mono text-fg-success"
          : (pnl < 0 ? "font-mono text-fg-danger" : "font-mono text-fg-secondary");
        tdPnl.textContent = formatMoney(pnl);
      }

      const tdActions = document.createElement("td");
      const actWrap = document.createElement("div");
      actWrap.className = "flex flex-col items-end gap-1.5";
      if (entry.note) {
        const noteEl = document.createElement("div");
        noteEl.className = "calc-journal-note-cell text-right";
        noteEl.textContent = entry.note;
        actWrap.appendChild(noteEl);
      }
      const btnRow = document.createElement("div");
      btnRow.className = "flex items-center justify-end gap-1.5";

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "calc-btn calc-btn-sm";
      loadBtn.textContent = "Load";
      loadBtn.addEventListener("click", () => loadJournalEntryIntoCalc(entry));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "calc-btn calc-btn-sm calc-btn-danger";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        if (delBtn.dataset.confirm !== "1") {
          delBtn.dataset.confirm = "1";
          delBtn.textContent = "Confirm?";
          window.setTimeout(() => {
            if (delBtn.isConnected) {
              delete delBtn.dataset.confirm;
              delBtn.textContent = "Delete";
            }
          }, 3500);
          return;
        }
        deleteJournalEntry(entry.id);
      });

      btnRow.appendChild(loadBtn);
      btnRow.appendChild(delBtn);
      actWrap.appendChild(btnRow);
      tdActions.appendChild(actWrap);

      tr.appendChild(tdDate);
      tr.appendChild(tdPair);
      tr.appendChild(tdLevels);
      tr.appendChild(tdSize);
      tr.appendChild(tdOutcome);
      tr.appendChild(tdPnl);
      tr.appendChild(tdActions);
      els.journalTableBody.appendChild(tr);
    });
  }

  function renderJournal() {
    updateJournalStorageBadge();
    renderJournalStats();
    renderJournalTable();
  }

  function setJournalDrawerOpen(isOpen) {
    state.journalOpen = Boolean(isOpen);
    els.journalToggleBtn.setAttribute("aria-expanded", state.journalOpen ? "true" : "false");
    els.journalToggleLabel.textContent = state.journalOpen ? "Close Journal" : "Open Journal";
    els.journalToggleChevron.classList.toggle("is-open", state.journalOpen);
    if (state.journalOpen) {
      els.journalDrawerBody.classList.remove("hidden");
      els.journalDrawerBody.classList.add("flex");
    } else {
      els.journalDrawerBody.classList.add("hidden");
      els.journalDrawerBody.classList.remove("flex");
    }
  }

  function persistAndRenderJournal() {
    const ok = writeJournalStorage(state.journalEntries);
    renderJournal();
    return ok;
  }

  function logTradeFromCalculator(triggerBtn) {
    const snap = computeSnapshot();
    if (!snap.valid || !Number.isFinite(snap.entry) || snap.entry <= 0) {
      showJournalFeedback("Enter valid Entry, SL, and TP first.", true);
      return;
    }

    const symbolInput = (els.journalSymbolInput.value || "").trim().toUpperCase().slice(0, 18);
    const symbol = symbolInput || PRESET_SYMBOLS[state.preset] || "EURUSD";
    const sessionChoice = els.journalSessionSelect.value;
    const resolvedSession = sessionChoice === "auto" ? state.activeKzName : sessionChoice;
    const outcome = els.journalOutcomeSelect.value;
    const customPnlRaw = els.journalCustomPnlInput.value.trim();
    const customPnl = customPnlRaw === "" ? null : Number(customPnlRaw);
    const note = els.journalNoteInput.value.trim().slice(0, 160);

    let realizedPnl = 0;
    if (customPnl !== null && Number.isFinite(customPnl)) {
      realizedPnl = customPnl;
    } else if (outcome === "win" && Number.isFinite(snap.tpPnl)) {
      realizedPnl = snap.tpPnl;
    } else if (outcome === "loss" && Number.isFinite(snap.slPnl)) {
      realizedPnl = snap.slPnl;
    }

    const record = sanitizeJournalEntry({
      id: generateJournalId(),
      createdAt: Date.now(),
      symbol,
      preset: state.preset,
      side: state.side,
      session: resolvedSession,
      outcome,
      entry: snap.entry,
      slPrice: Number.isFinite(snap.slPrice) ? snap.slPrice : null,
      tpPrice: Number.isFinite(snap.tpPrice) ? snap.tpPrice : null,
      slPips: Number.isFinite(snap.slPips) ? snap.slPips : null,
      tpPips: Number.isFinite(snap.tpPips) ? snap.tpPips : null,
      lots: snap.spec.lots,
      pipSize: snap.spec.pipSize,
      tickSize: snap.spec.tickSize,
      decimals: snap.spec.decimals,
      pipValue: snap.spec.pipValue,
      rr: Number.isFinite(snap.rr) ? snap.rr : null,
      plannedTpPnl: Number.isFinite(snap.tpPnl) ? snap.tpPnl : null,
      plannedSlPnl: Number.isFinite(snap.slPnl) ? snap.slPnl : null,
      realizedPnl,
      note
    });

    if (!record) {
      showJournalFeedback("Unable to save setup.", true);
      return;
    }

    state.journalEntries.unshift(record);
    setJournalDrawerOpen(true);
    const saved = persistAndRenderJournal();

    els.journalCustomPnlInput.value = "";
    els.journalNoteInput.value = "";
    showJournalFeedback(saved ? "Saved locally" : "Saved in memory only", !saved);

    if (triggerBtn) {
      const labelEl = triggerBtn.querySelector("span") || triggerBtn;
      const orig = labelEl.textContent;
      labelEl.textContent = "Logged";
      triggerBtn.disabled = true;
      window.setTimeout(() => {
        labelEl.textContent = orig;
        triggerBtn.disabled = false;
      }, 1100);
    }
  }

  function updateJournalEntryOutcome(entryId, nextOutcome) {
    const idx = state.journalEntries.findIndex((e) => e.id === entryId);
    if (idx === -1) {
      return;
    }
    const target = state.journalEntries[idx];
    target.outcome = ["open", "win", "loss", "be"].includes(nextOutcome) ? nextOutcome : "open";
    if (target.outcome === "win") {
      target.realizedPnl = target.plannedTpPnl !== null ? target.plannedTpPnl : 0;
    } else if (target.outcome === "loss") {
      target.realizedPnl = target.plannedSlPnl !== null ? target.plannedSlPnl : 0;
    } else {
      target.realizedPnl = 0;
    }
    persistAndRenderJournal();
  }

  function deleteJournalEntry(entryId) {
    state.journalEntries = state.journalEntries.filter((e) => e.id !== entryId);
    persistAndRenderJournal();
  }

  function loadJournalEntryIntoCalc(entry) {
    state.preset = PRESETS[entry.preset] ? entry.preset : "custom";
    els.presetButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.preset === state.preset ? "true" : "false");
    });
    if (state.preset === "custom") {
      els.calibrationDetails.open = true;
    }
    state.side = entry.side === "short" ? "short" : "long";
    els.sideLongBtn.setAttribute("aria-pressed", state.side === "long" ? "true" : "false");
    els.sideShortBtn.setAttribute("aria-pressed", state.side === "short" ? "true" : "false");

    state.mode = "price";
    state.sizingMode = "manual";
    updateModeLabels();
    syncSizingUi();

    els.pipSizeInput.value = String(entry.pipSize);
    els.tickSizeInput.value = String(entry.tickSize);
    els.decimalsInput.value = String(entry.decimals);
    els.entryPriceInput.value = formatFixed(entry.entry, entry.decimals);
    els.spreadInput.value = "0";
    els.slInput.value = entry.slPrice !== null ? formatFixed(entry.slPrice, entry.decimals) : "";
    els.tpInput.value = entry.tpPrice !== null ? formatFixed(entry.tpPrice, entry.decimals) : "";
    els.lotSizeInput.value = String(entry.lots);
    els.pipValueInput.value = String(entry.pipValue);
    els.journalSymbolInput.value = entry.symbol;
    state.journalSymbolEdited = true;

    calculate();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJournalCsv() {
    if (state.journalEntries.length === 0) {
      showJournalFeedback("No trades to export.", true);
      return;
    }
    const headers = [
      "DateISO",
      "Symbol",
      "Side",
      "Session",
      "Outcome",
      "Entry",
      "StopLoss",
      "TakeProfit",
      "SLPips",
      "TPPips",
      "Lots",
      "RR",
      "RealizedPnL",
      "Note"
    ];
    const escapeCsvText = (val) => {
      const s = val === null || val === undefined ? "" : String(val);
      const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const escapeCsvNum = (val) => {
      const s = val === null || val === undefined ? "" : String(val);
      return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = state.journalEntries.map((e) => [
      escapeCsvText(new Date(e.createdAt).toISOString()),
      escapeCsvText(e.symbol),
      escapeCsvText(e.side.toUpperCase()),
      escapeCsvText(e.session),
      escapeCsvText(e.outcome.toUpperCase()),
      escapeCsvNum(e.entry),
      escapeCsvNum(e.slPrice !== null ? e.slPrice : ""),
      escapeCsvNum(e.tpPrice !== null ? e.tpPrice : ""),
      escapeCsvNum(e.slPips !== null ? e.slPips : ""),
      escapeCsvNum(e.tpPips !== null ? e.tpPips : ""),
      escapeCsvNum(e.lots),
      escapeCsvNum(e.rr !== null ? roundTo(e.rr, 2) : ""),
      escapeCsvNum(roundTo(e.realizedPnl, 2)),
      escapeCsvText(e.note)
    ].join(","));
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`trading-journal-${stamp}.csv`, [headers.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showJournalFeedback("CSV exported");
  }

  function exportJournalJson() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      entries: state.journalEntries
    };
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`trading-journal-backup-${stamp}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
    showJournalFeedback("JSON backup downloaded");
  }

  function handleJournalImport(file) {
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.entries) ? parsed.entries : null);
        if (!list) {
          showJournalFeedback("Invalid JSON backup file.", true);
          return;
        }
        const existingMap = new Map(state.journalEntries.map((e) => [e.id, e]));
        let added = 0;
        list.forEach((rawItem) => {
          const clean = sanitizeJournalEntry(rawItem);
          if (clean && !existingMap.has(clean.id)) {
            existingMap.set(clean.id, clean);
            added += 1;
          }
        });
        state.journalEntries = Array.from(existingMap.values()).sort((a, b) => b.createdAt - a.createdAt);
        persistAndRenderJournal();
        showJournalFeedback(`Restored ${added} trade${added === 1 ? "" : "s"}`);
      } catch (e) {
        showJournalFeedback("Could not parse JSON file.", true);
      }
    };
    reader.readAsText(file);
  }

  function initJournal() {
    if (!state.journalSymbolEdited && els.journalSymbolInput && PRESET_SYMBOLS[state.preset]) {
      els.journalSymbolInput.value = PRESET_SYMBOLS[state.preset];
    }
    if (els.kzExpandBtn && els.kzDrawer) {
      els.kzExpandBtn.addEventListener("click", () => {
        state.kzExpanded = !state.kzExpanded;
        els.kzExpandBtn.setAttribute("aria-expanded", state.kzExpanded ? "true" : "false");
        els.kzExpandChevron.classList.toggle("is-open", state.kzExpanded);
        els.kzDrawer.classList.toggle("hidden", !state.kzExpanded);
      });
    }

    els.journalToggleBtn.addEventListener("click", () => {
      setJournalDrawerOpen(!state.journalOpen);
    });

    state.journalEntries = readJournalStorage();
    setJournalDrawerOpen(false);
    renderJournal();
    updateJournalDraftPreview();

    els.journalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      logTradeFromCalculator(null);
    });

    if (els.stageLogTradeBtn) {
      els.stageLogTradeBtn.addEventListener("click", () => {
        logTradeFromCalculator(els.stageLogTradeBtn);
      });
    }

    els.journalSymbolInput.addEventListener("input", () => {
      state.journalSymbolEdited = els.journalSymbolInput.value.trim() !== "";
      updateJournalDraftPreview();
    });

    els.journalFilterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.journalFilter = btn.dataset.journalFilter || "all";
        els.journalFilterButtons.forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderJournalTable();
      });
    });

    els.journalSearchInput.addEventListener("input", () => {
      state.journalSearch = els.journalSearchInput.value;
      renderJournalTable();
    });

    els.journalExportCsvBtn.addEventListener("click", exportJournalCsv);
    els.journalExportJsonBtn.addEventListener("click", exportJournalJson);
    els.journalImportJsonBtn.addEventListener("click", () => {
      els.journalImportFile.value = "";
      els.journalImportFile.click();
    });
    els.journalImportFile.addEventListener("change", () => {
      if (els.journalImportFile.files && els.journalImportFile.files[0]) {
        handleJournalImport(els.journalImportFile.files[0]);
      }
    });

    const resetClearConfirm = () => {
      state.journalClearConfirming = false;
      els.journalClearBtn.textContent = "Clear All";
      els.journalCancelClearBtn.classList.add("hidden");
      if (journalClearTimer) {
        window.clearTimeout(journalClearTimer);
        journalClearTimer = null;
      }
    };

    els.journalClearBtn.addEventListener("click", () => {
      if (!state.journalClearConfirming) {
        state.journalClearConfirming = true;
        els.journalClearBtn.textContent = "Confirm Clear";
        els.journalCancelClearBtn.classList.remove("hidden");
        journalClearTimer = window.setTimeout(resetClearConfirm, 5000);
        return;
      }
      state.journalEntries = [];
      resetClearConfirm();
      persistAndRenderJournal();
      showJournalFeedback("Journal cleared");
    });

    els.journalCancelClearBtn.addEventListener("click", resetClearConfirm);

    window.addEventListener("storage", (e) => {
      if (e.key === JOURNAL_STORAGE_KEY) {
        state.journalEntries = readJournalStorage();
        renderJournal();
      }
    });
  }

  restoreState();
  initJournal();
  let lastClockSec = Math.floor(Date.now() / 1000);
  window.setInterval(() => {
    const now = new Date();
    const secNow = Math.floor(now.getTime() / 1000);
    if (secNow !== lastClockSec) {
      lastClockSec = secNow;
      updateWorldClocks(now);
      updateKillzones();
    }
  }, 250);
})();
