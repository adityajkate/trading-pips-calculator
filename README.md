# TP & SL Calculator

A dark-mode **Take Profit (TP) & Stop Loss (SL) Calculator** built for traders to compute exact target prices, risk-to-reward ratios, and position profit/loss in real time as you type.

**Live App:** https://adityajkate.github.io/trading-pips-calculator/

## Overview

Enter an Entry Price, choose **Long (Buy)** or **Short (Sell)**, and define your stop and target distances using whichever unit fits your workflow. Every output updates automatically on input—no manual calculate button required.

## Features

- **Live Market Killzones Bar**
  - Displays all five institutional trading killzones (**Asian** `20:00–00:00 ET`, **London Open** `02:00–05:00 ET`, **New York AM** `07:00–10:00 ET`, **London Close** `10:00–12:00 ET`, and **New York PM** `13:30–16:00 ET`) anchored to DST-aware New York Eastern Time.
  - Shows live `LIVE` / `NEXT` / `IDLE` session status, real-time countdowns, elapsed progress bar, and instant timezone switching (`Local`, `NY ET`, `UTC`, `London`, `IST`).
- **Long & Short Position Modes**
  - **Long (Buy)**: computes TP above entry and SL below entry.
  - **Short (Sell)**: computes TP below entry and SL above entry.
  - Supports quick keyboard toggling (`L` for Long, `S` for Short) when not focused inside an input field.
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
- **Execution Blueprint & Level Breakdown**
  - Dynamic SVG **Execution Blueprint** visualizing proportional Risk vs. Reward zones, entry level, and right-axis price tags that invert automatically between Long and Short setups.
  - **Position Sizing & Est. P&L**: enter **Position Size (Lots)** and **Value per Pip (1.0 Lot, $)** to see projected dollar risk and reward.
  - **One-Click Copy**: copy individual TP or SL prices, or copy a formatted summary ticket (`LONG @ 1.08500 | SL: ... | TP: ... | R:R 1:5.00`).
- **Dark & Light Theme Support**
  - Defaults to a high-contrast dark obsidian palette with tabular numeric alignment (`tabular-nums`) and includes a header toggle for light mode.
