# TP & SL Calculator

A dark-mode **Take Profit (TP) & Stop Loss (SL) Calculator** built for traders to compute exact target prices, risk-to-reward ratios, and position profit/loss in real time as you type.

**Live App:** https://adityajkate.github.io/trading-pips-calculator/

## Overview

Enter an Entry Price, choose **Long (Buy)** or **Short (Sell)**, and define your stop and target distances using whichever unit fits your workflow. Every output updates automatically on input—no manual calculate button required.

## Features

- **Live Market Killzones Bar & 24-Hour Timeline**
  - Displays all five institutional trading killzones (**Asian** `20:00–00:00 ET`, **London Open** `02:00–05:00 ET`, **New York AM** `07:00–10:00 ET`, **London Close** `10:00–12:00 ET`, and **New York PM** `13:30–16:00 ET`) anchored to New York Eastern Time, paired with a synchronized **24-hour Killzones timeline bar** and live `Now` needle.
  - Automatically switches between **Winter (EST, UTC-5)** and **Summer (EDT, UTC-4)** via `Auto DST`, with quick toggles to preview **Winter (EST)** or **Summer (EDT)** explicitly.
  - Shows live `LIVE` / `NEXT` / `IDLE` session status, real-time countdowns, elapsed progress bar, preset timezones (`Local`, `NY ET`, `UTC`, `London`, `IST`), and a **Manual UTC** offset input (supports formats like `+5:30`, `-5`, `+3.5`).
- **Long & Short Position Modes**
  - **Long (Buy)**: computes TP above entry and SL below entry.
  - **Short (Sell)**: computes TP below entry and SL above entry.
  - Supports keyboard shortcuts when not focused inside a field: `L` (Long), `S` (Short), `1`–`4` (input modes), `C` (Copy Ticket), and `R` (Reset).
- **Four Target Input Modes** (automatically converts values when switching tabs):
  - **Pips**: enter SL and TP distances in pips (for example, `20` pips SL and `100` pips TP).
  - **Ticks**: enter SL and TP distances in ticks / pipettes.
  - **Points**: enter raw price offsets directly.
  - **Exact Price**: enter manual SL and TP price levels to reverse-calculate pips, ticks, percentage move, and Risk:Reward ratio, with inline validation if targets are placed on the wrong side of entry.
- **Market Presets & Custom Calibration**
  - One-click presets for **Forex 4-Dec**, **JPY Pairs**, **Gold XAU**, **Indices**, **Crypto**, and **Custom**.
  - Live-editable **Pip Size**, **Tick Size**, and **Price Decimals** so any instrument can be calibrated accurately.
- **Entry Price Micro-Steppers & Quick Presets**
  - Adjust Entry Price by `-1p` / `+1p` (`1` pip increments).
  - Single-click SL/TP quick-pick chips and **R:R multipliers** (`1:1`, `1:1.5`, `1:2`, `1:3`, `1:5`) to derive TP from your current SL.
- **Execution Ruler & Level Breakdown**
  - Interactive SVG **Execution Ruler** visualizing proportional Risk vs. Reward zones, intermediate Y-axis scale ticks, pointer hover crosshair price inspection, and right-axis price tags that invert automatically between Long and Short setups.
  - **Position Sizing & Est. P&L**: enter **Position Size (Lots)** and **Value per Pip (1.0 Lot, $)** to see projected dollar risk and reward.
  - **One-Click Copy**: copy individual TP or SL prices, or copy a formatted summary ticket (`LONG @ 1.08500 | SL: ... | TP: ... | R:R 1:5.00`).
- **Local Trading Journal**
  - Log setups directly from the calculator (`Save Trade`, `Log Trade`, or press `J`) with pair/symbol, active killzone session, outcome (`Open`, `Win`, `Loss`, `BE`), custom realized P&L override, and trade notes.
  - Persists automatically in browser `localStorage` (`tp_sl_trading_journal_v1`) with storage health status, cross-tab synchronization, and stays intact when resetting calculator inputs.
  - Tracks live performance KPIs (**Logged Trades**, **Win Rate**, **Net Realized P&L & Profit Factor**, **Planned Avg R:R**), inline outcome switching, one-click **Load** back into the calculator, outcome filters & text search, plus **CSV export** and **JSON Backup / Restore**.
- **Dark & Light Theme Support**
  - Defaults to a precision dark slate palette with `IBM Plex Sans` / `IBM Plex Mono` (`tabular-nums`) and includes a header toggle for light mode.
