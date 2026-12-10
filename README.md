# TP & SL Calculator

A dark-mode **Take Profit (TP) & Stop Loss (SL) Calculator** built for traders to compute exact target prices, risk-to-reward ratios, and position profit/loss in real time as you type.

**Live App:** https://adityajkate.github.io/trading-pips-calculator/

## Overview

Enter an Entry Price, choose **Long (Buy)** or **Short (Sell)**, and define your stop and target distances using whichever unit fits your workflow. Every output updates automatically on input—no manual calculate button required.

## Features

- **Live Analogue Market Clocks & Sessions Bar**
  - Three live top-bar analogue SVG clocks for **ASIA** (`Asia/Tokyo`, JST), **LONDON** (`Europe/London`, GMT/BST), and **NEW YORK** (`America/New_York`, EST/EDT) with hour/minute/second hands, `AM`/`PM` indicator, and weekday market-hours status dot.
  - Slim collapsible top bar showing a synchronized **24-hour Killzones timeline bar** with live `Now` needle and upcoming countdown (or clear weekend open day/time such as `Opens Sun 20:00`), expandable to inspect all five NY-anchored killzones (**Asian** `20:00–00:00 ET`, **London Open** `02:00–05:00 ET`, **New York AM** `07:00–10:00 ET`, **London Close** `10:00–12:00 ET`, and **New York PM** `13:30–16:00 ET`).
  - Automatically switches between **Winter (EST, UTC-5)** and **Summer (EDT, UTC-4)** via `Auto DST`, with quick toggles to preview **Winter (EST)** or **Summer (EDT)** explicitly.
  - Supports preset timezones (`Local`, `NY ET`, `UTC`, `London`, `IST`) and a **Manual UTC** offset input (such as `+5:30`, `-5`, `+3.5`).
- **Long & Short Position Modes**
  - **Long (Buy)**: computes TP above entry and SL below entry.
  - **Short (Sell)**: computes TP below entry and SL above entry.
  - Supports desktop keyboard shortcuts when not focused inside a field: `L` (Long), `S` (Short), `1`–`4` (input modes), `C` (Copy Ticket), `Shift+R` (Reset with one-click Undo), and `J` (Log Trade).
- **Four Target Input Modes** (automatically converts values when switching tabs):
  - **Pips**: enter SL and TP distances in pips (for example, `20` pips SL and `100` pips TP).
  - **Ticks**: enter SL and TP distances in ticks / pipettes.
  - **Price Distance**: enter raw price offsets directly.
  - **Exact Price**: enter manual SL and TP price levels to reverse-calculate pips, ticks, percentage move, and Risk:Reward ratio, with inline validation if targets are placed on the wrong side of entry.
- **Market Presets & Custom Calibration**
  - One-click presets for **Forex Major**, **JPY Pairs**, **Gold XAU**, **Indices**, **Crypto**, and **Custom**.
  - Live-editable **Pip Size**, **Tick Size**, and **Price Decimals** so any instrument can be calibrated accurately.
- **Entry Price Micro-Steppers & Spread Buffer**
  - Adjust Entry Price by `-1p` / `+1p` (`1` pip increments).
  - Add an optional **Spread Buffer (Pips)** padded beyond SL and TP distances (`Long SL = SL - Spread`, `Short SL = SL + Spread`, plus buffered TP target), factored automatically into Stop Loss, Take Profit, P&L, R:R, and Risk-Based Lot Sizing.
  - Single-click SL/TP quick-pick chips and **R:R multipliers** (`1:1`, `1:1.5`, `1:2`, `1:3`, `1:5`) to derive TP from your current SL.
- **Risk-Based Position Sizing, Execution Ruler & Collapsible Breakdown**
  - **Risk %** mode computes exact **Lot Size** (`0.01`-lot precision) from **Balance ($)**, **Risk (%)**, **Stop Loss pips**, and **$/Pip (1 Lot)** (for example, `$10,000` at `1%` risk with a `20`-pip stop at `$10`/pip = `0.50` lots), with a toggle to switch to **Manual Lots** anytime.
  - Results and breakdown follow consistent **SL -> Entry -> TP** order, including a sticky mobile summary bar with SL, TP, Lots, and one-tap Copy on phones.
  - Interactive SVG **Execution Ruler** visualizing proportional Risk vs. Reward zones, intermediate Y-axis scale ticks, pointer hover/tap crosshair price inspection, and right-axis price tags that invert automatically between Long and Short setups.
  - **Level Breakdown & One-Click Copy**: breakdown table open by default on desktop and collapsible on mobile, with one-click copy for SL, TP, or the full summary ticket.
- **Local Trading Journal**
  - Collapsible drawer at the bottom (`Open Journal`); hides empty KPI cards, filters, and table headers until a trade is saved, displaying `"Saved in this browser only. Back up to keep a copy."`.
  - Log setups directly from the calculator (`Save Trade`, `Log Trade`, or `J`) with pair/symbol, active killzone session, outcome (`Open`, `Win`, `Loss`, `BE`), custom realized P&L override, and trade notes.
  - Persists automatically in browser `localStorage` (`tp_sl_trading_journal_v1`) across reloads and tabs without being erased by calculator `Reset`.
  - Tracks live performance KPIs (**Trades**, **Win Rate**, **Net P&L & Profit Factor**, **Avg R:R**), inline outcome switching, one-click **Load** back into the calculator, two-step Delete / Clear confirmation, outcome filters & search, plus **CSV export** and **JSON Backup / Restore**.
- **Dark & Light Theme Support**
  - Defaults to a precision dark slate palette with `IBM Plex Sans` / `IBM Plex Mono` (`tabular-nums`) and includes a header toggle for light mode.
