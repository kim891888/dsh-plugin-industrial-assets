/*! dsh-plugin-industrial-assets client v1.0.0 — generated from src/. Do not edit directly. */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-industrial-assets',
  factory(require) {
    'use strict';

    const React = require('react');
    const {
      useState, useEffect, useMemo, useRef, useCallback, useSyncExternalStore,
    } = React;
    const h = React.createElement;

    const NS = 'dsh-plugin-industrial-assets';
    const STORAGE_KEY = 'dsh.industrial-assets.v1';
    const UI_KEY = 'dsh.industrial-assets.ui.v1';
    const DATA_VERSION = 1;
    const DAY = 24 * 60 * 60 * 1000;
    const CSS_TEXT = ".ab-panel-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  color: currentColor;\n}\n\n.ab-panel-icon[data-active=\"true\"] {\n  color: var(--dsw-alias-brand-primary);\n}\n\n.ab-brand-glyph {\n  display: block;\n  flex: none;\n}\n\n.ab-root,\n.ab-root *,\n.ab-root *::before,\n.ab-root *::after {\n  box-sizing: border-box;\n}\n\n.ab-root {\n  --ab-canvas: var(--dsw-alias-bg-base);\n  --ab-surface: var(--dsw-alias-bg-layer-1);\n  --ab-surface-2: var(--dsw-alias-bg-layer-2);\n  --ab-border: var(--dsw-alias-border-l1);\n  --ab-border-strong: var(--dsw-alias-border-l2);\n  --ab-text: var(--dsw-alias-label-primary);\n  --ab-muted: var(--dsw-alias-label-secondary);\n  --ab-faint: color-mix(in srgb, var(--dsw-alias-label-secondary) 82%, var(--dsw-alias-label-primary));\n  --ab-accent: var(--dsw-alias-brand-primary);\n  --ab-success: var(--dsw-alias-state-success-primary);\n  --ab-warn: var(--dsw-alias-state-warn-primary);\n  --ab-danger: var(--dsw-alias-state-error-primary);\n  --ab-idle: var(--dsw-alias-state-idle-primary);\n  --ab-on-accent: var(--dsw-alias-bg-base);\n  --ab-accent-soft: color-mix(in srgb, var(--ab-accent) 11%, transparent);\n  --ab-success-soft: color-mix(in srgb, var(--ab-success) 12%, transparent);\n  --ab-warn-soft: color-mix(in srgb, var(--ab-warn) 13%, transparent);\n  --ab-danger-soft: color-mix(in srgb, var(--ab-danger) 11%, transparent);\n  --ab-muted-soft: color-mix(in srgb, var(--ab-muted) 13%, transparent);\n  --ab-hover: color-mix(in srgb, var(--ab-text) 5%, transparent);\n  --ab-card-shadow: 0 1px 2px color-mix(in srgb, var(--ab-text) 5%, transparent);\n  --ab-shadow-lg: 0 22px 64px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);\n  --ab-shadow-drawer: -18px 0 50px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent), -2px 0 8px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  --ab-font: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif;\n  --ab-mono: \"SF Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n\n  position: relative;\n  display: flex;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--ab-canvas);\n  color: var(--ab-text);\n  font-family: var(--ab-font);\n  font-size: 13px;\n  line-height: 1.5;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n}\n\n.ab-root button,\n.ab-root input,\n.ab-root select,\n.ab-root textarea {\n  font-family: inherit;\n}\n\n.ab-root button {\n  -webkit-appearance: none;\n  appearance: none;\n}\n\n.ab-root button:focus-visible,\n.ab-root a:focus-visible {\n  outline: 2px solid var(--ab-accent);\n  outline-offset: 2px;\n}\n\n.ab-icon {\n  display: block;\n  flex: none;\n}\n\n.ab-visually-hidden {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  padding: 0 !important;\n  margin: -1px !important;\n  overflow: hidden !important;\n  clip: rect(0 0 0 0) !important;\n  white-space: nowrap !important;\n  border: 0 !important;\n}\n\n.ab-text-accent { color: var(--ab-accent) !important; }\n.ab-text-success { color: var(--ab-success) !important; }\n.ab-text-warn { color: var(--ab-warn) !important; }\n.ab-text-danger { color: var(--ab-danger) !important; }\n.ab-text-neutral { color: var(--ab-muted) !important; }\n\n.ab-tone-accent { color: var(--ab-accent); background: var(--ab-accent-soft); }\n.ab-tone-success { color: var(--ab-success); background: var(--ab-success-soft); }\n.ab-tone-warn { color: var(--ab-warn); background: var(--ab-warn-soft); }\n.ab-tone-danger { color: var(--ab-danger); background: var(--ab-danger-soft); }\n.ab-tone-neutral { color: var(--ab-muted); background: var(--ab-muted-soft); }\n\n.ab-mono {\n  font-family: var(--ab-mono);\n  font-size: 11px;\n  letter-spacing: -0.01em;\n}\n.ab-small { font-size: 11px; }\n\n/* Left navigation inside the plugin */\n.ab-nav {\n  display: flex;\n  flex-direction: column;\n  flex: none;\n  width: 208px;\n  min-height: 0;\n  padding: 22px 12px 14px;\n  overflow-y: auto;\n  background: var(--ab-surface);\n  border-right: 1px solid var(--ab-border);\n}\n\n.ab-brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 0 6px 16px;\n}\n\n.ab-brand-mark {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: var(--ab-accent-soft);\n  color: var(--ab-accent);\n}\n\n.ab-brand-copy {\n  min-width: 0;\n}\n\n.ab-brand-name {\n  font-size: 13px;\n  font-weight: 650;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n  color: var(--ab-text);\n  white-space: nowrap;\n}\n\n.ab-brand-sub {\n  margin-top: 2px;\n  font-size: 10.5px;\n  line-height: 1.3;\n  color: var(--ab-faint);\n  white-space: nowrap;\n}\n\n.ab-nav-groups {\n  min-width: 0;\n}\n\n.ab-nav-group {\n  margin-top: 12px;\n}\n\n.ab-nav-group-label {\n  padding: 0 10px 5px;\n  font-size: 10px;\n  line-height: 1.4;\n  letter-spacing: 0.06em;\n  color: var(--ab-faint);\n}\n\n.ab-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  width: 100%;\n  height: 36px;\n  margin: 1px 0;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--ab-muted);\n  font-size: 12.5px;\n  font-weight: 500;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;\n}\n\n.ab-nav-item:hover {\n  background: var(--ab-hover);\n  color: var(--ab-text);\n}\n\n.ab-nav-item.is-active {\n  background: var(--ab-accent-soft);\n  border-color: color-mix(in srgb, var(--ab-accent) 18%, transparent);\n  color: var(--ab-accent);\n  font-weight: 600;\n}\n\n.ab-nav-label {\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n  line-height: 1.25;\n  white-space: normal;\n}\n\n.ab-nav-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: var(--ab-muted-soft);\n  color: var(--ab-muted);\n  font-size: 10px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-nav-item.is-active .ab-nav-badge:not(.ab-nav-badge-danger) {\n  background: color-mix(in srgb, var(--ab-accent) 16%, transparent);\n  color: var(--ab-accent);\n}\n\n.ab-nav-badge-danger {\n  background: var(--ab-danger-soft);\n  color: var(--ab-danger);\n}\n\n.ab-nav-foot {\n  margin-top: auto;\n  padding: 18px 4px 0;\n}\n\n.ab-nav-health {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  padding: 10px 11px;\n  border: 1px solid var(--ab-border);\n  border-radius: 10px;\n  background: var(--ab-canvas);\n}\n\n.ab-nav-health-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  color: var(--ab-muted);\n  font-size: 10.5px;\n}\n\n.ab-nav-health-head strong {\n  font-size: 16px;\n  font-weight: 650;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-nav-health-note {\n  font-size: 10.5px;\n  line-height: 1.4;\n}\n\n.ab-nav-local {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 4px 0;\n  color: var(--ab-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n/* Main column */\n.ab-main {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  background: var(--ab-canvas);\n  container-type: inline-size;\n  container-name: workbench;\n}\n\n.ab-topbar {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex: none;\n  gap: 14px;\n  padding: 20px 26px 16px;\n}\n\n.ab-topbar-copy {\n  min-width: 0;\n}\n\n.ab-topbar-title {\n  margin: 0;\n  color: var(--ab-text);\n  font-size: 20px;\n  font-weight: 650;\n  line-height: 28px;\n  letter-spacing: -0.02em;\n}\n\n.ab-topbar-subtitle {\n  margin: 3px 0 0;\n  color: var(--ab-muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.ab-topbar-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding-top: 2px;\n}\n\n.ab-save-state {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-right: 5px;\n  color: var(--ab-faint);\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.ab-save-state .ab-icon {\n  color: var(--ab-success);\n}\n\n.ab-save-state.is-error,\n.ab-save-state.is-error .ab-icon {\n  color: var(--ab-danger);\n}\n\n.ab-scroll {\n  flex: 1;\n  min-height: 0;\n  padding: 4px 26px 36px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  scrollbar-gutter: stable;\n}\n\n.ab-content {\n  width: 100%;\n  max-width: 1380px;\n  min-width: 0;\n  margin: 0 auto;\n}\n\n/* KPI cards */\n.ab-kpis {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.ab-kpi {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 7px;\n  padding: 14px 15px 13px;\n  border: 1px solid var(--ab-border);\n  border-radius: 12px;\n  background: var(--ab-surface);\n  box-shadow: var(--ab-card-shadow);\n}\n\n.ab-kpi-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.ab-kpi-label {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--ab-muted);\n  font-size: 12px;\n  font-weight: 500;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.ab-kpi-icon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n}\n\n.ab-kpi-value {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 25px;\n  font-weight: 650;\n  line-height: 1.05;\n  letter-spacing: -0.035em;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-kpi-hint {\n  min-height: 1.4em;\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  line-height: 1.4;\n}\n\n.ab-kpi-compact {\n  gap: 4px;\n  padding: 11px 13px;\n}\n\n.ab-kpi-compact .ab-kpi-value {\n  font-size: 21px;\n}\n\n/* Hero / predictive signal */\n.ab-hero {\n  --ab-hero-color: var(--ab-accent);\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  min-height: 122px;\n  margin-top: 14px;\n  padding: 18px 20px;\n  overflow: hidden;\n  border: 1px solid color-mix(in srgb, var(--ab-hero-color) 26%, var(--ab-border));\n  border-radius: 14px;\n  background:\n    radial-gradient(120% 180% at 94% -10%, color-mix(in srgb, var(--ab-hero-color) 24%, transparent) 0%, transparent 52%),\n    linear-gradient(120deg, color-mix(in srgb, var(--ab-hero-color) 9%, var(--ab-surface)) 0%, var(--ab-surface) 60%);\n}\n\n.ab-hero[data-risk=\"high\"] { --ab-hero-color: var(--ab-danger); }\n.ab-hero[data-risk=\"medium\"] { --ab-hero-color: var(--ab-warn); }\n.ab-hero[data-risk=\"low\"] { --ab-hero-color: var(--ab-success); }\n\n.ab-hero::after {\n  content: \"\";\n  position: absolute;\n  right: 74px;\n  top: -78px;\n  width: 220px;\n  height: 220px;\n  border-radius: 50%;\n  border: 1px solid color-mix(in srgb, var(--ab-hero-color) 20%, transparent);\n  box-shadow:\n    0 0 0 26px color-mix(in srgb, var(--ab-hero-color) 5%, transparent),\n    0 0 0 54px color-mix(in srgb, var(--ab-hero-color) 3%, transparent);\n  pointer-events: none;\n}\n\n.ab-hero-copy {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  min-width: 0;\n}\n\n.ab-hero-eyebrow {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin-bottom: 7px;\n  color: var(--ab-muted);\n  font-size: 11px;\n  line-height: 1.4;\n}\n\n.ab-hero-signal {\n  display: inline-block;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n  box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 14%, transparent);\n}\n\n.ab-hero-title {\n  max-width: 640px;\n  margin: 0;\n  color: var(--ab-text);\n  font-size: 16.5px;\n  font-weight: 600;\n  line-height: 1.5;\n  letter-spacing: -0.01em;\n  text-wrap: balance;\n  overflow-wrap: anywhere;\n}\n\n.ab-hero-text {\n  max-width: 640px;\n  margin: 4px 0 0;\n  color: var(--ab-muted);\n  font-size: 12px;\n  line-height: 1.55;\n}\n\n.ab-hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 11px;\n}\n\n.ab-hero-score {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  padding: 0 6px;\n}\n\n.ab-hero-score-label {\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.ab-ring {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n}\n\n.ab-ring svg {\n  display: block;\n}\n\n.ab-ring-bg {\n  stroke: color-mix(in srgb, var(--ab-text) 9%, transparent);\n}\n\n.ab-ring-fg {\n  stroke: currentColor;\n  transition: stroke-dashoffset 0.5s ease;\n}\n\n.ab-ring-value {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--ab-text);\n  font-weight: 650;\n  letter-spacing: -0.04em;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-health-bar {\n  height: 5px;\n  flex: 1;\n  min-width: 30px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ab-muted-soft);\n}\n\n.ab-health-fill {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: currentColor;\n}\n\n.ab-dot {\n  display: inline-block;\n  flex: none;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Cards, lists and charts */\n.ab-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1.55fr) minmax(255px, 1fr);\n  align-items: start;\n  gap: 14px;\n  margin-top: 14px;\n}\n\n.ab-stack {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 14px;\n}\n\n.ab-card {\n  min-width: 0;\n  overflow: hidden;\n  border: 1px solid var(--ab-border);\n  border-radius: 12px;\n  background: var(--ab-surface);\n  box-shadow: var(--ab-card-shadow);\n}\n\n.ab-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 14px 16px 4px;\n}\n\n.ab-card-titles {\n  min-width: 0;\n}\n\n.ab-card-title {\n  margin: 0;\n  color: var(--ab-text);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n  letter-spacing: -0.005em;\n}\n\n.ab-card-subtitle {\n  margin: 3px 0 0;\n  color: var(--ab-faint);\n  font-size: 11.5px;\n  line-height: 1.45;\n}\n\n.ab-card-action {\n  display: flex;\n  align-items: center;\n  flex: none;\n  gap: 4px;\n}\n\n.ab-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 5px 8px 8px;\n}\n\n.ab-risk-row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 86px auto;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 8px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n}\n\n.ab-risk-row:hover {\n  background: var(--ab-hover);\n}\n\n.ab-risk-main {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  gap: 8px;\n}\n\n.ab-risk-text {\n  min-width: 0;\n}\n\n.ab-risk-name {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.ab-risk-sub {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.ab-health-cell {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  gap: 7px;\n}\n\n.ab-health-num {\n  min-width: 22px;\n  color: var(--ab-muted);\n  font-size: 11px;\n  font-weight: 600;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-risk-side {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 3px;\n}\n\n.ab-risk-rul {\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.ab-plan-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 5px 8px 8px;\n}\n\n.ab-plan-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px;\n  border-radius: 8px;\n}\n\n.ab-plan-row:hover {\n  background: var(--ab-hover);\n}\n\n.ab-datebox {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 42px;\n  border: 1px solid var(--ab-border);\n  border-radius: 8px;\n  background: var(--ab-surface-2);\n  line-height: 1;\n}\n\n.ab-datebox strong {\n  color: var(--ab-text);\n  font-size: 15px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-datebox span {\n  margin-top: 2px;\n  color: var(--ab-faint);\n  font-size: 9px;\n}\n\n.ab-datebox.is-overdue {\n  border-color: color-mix(in srgb, var(--ab-danger) 24%, var(--ab-border));\n  background: var(--ab-danger-soft);\n}\n\n.ab-datebox.is-overdue strong {\n  color: var(--ab-danger);\n}\n\n.ab-plan-copy {\n  flex: 1;\n  min-width: 0;\n}\n\n.ab-plan-name {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 12px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.ab-plan-meta {\n  margin-top: 3px;\n  color: var(--ab-faint);\n  font-size: 11px;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n.ab-plan-done {\n  display: inline-flex;\n  align-items: center;\n  flex: none;\n  gap: 4px;\n  padding: 0 3px;\n  color: var(--ab-success);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.ab-mini-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n  padding: 10px 12px 12px;\n}\n\n.ab-mini {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 9px 10px 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 10px;\n  background: var(--ab-canvas);\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n\n.ab-mini:hover {\n  border-color: var(--ab-border-strong);\n  background: var(--ab-surface-2);\n}\n\n.ab-mini-top {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.ab-mini-count {\n  color: var(--ab-text);\n  font-size: 19px;\n  font-weight: 600;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-mini-label {\n  color: var(--ab-muted);\n  font-size: 10.5px;\n  line-height: 1.3;\n}\n\n.ab-stock-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 4px 8px 8px;\n}\n\n.ab-stock-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 8px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.ab-stock-row:hover {\n  background: var(--ab-hover);\n}\n\n.ab-stock-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.ab-stock-name {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 12px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.ab-stock-sub {\n  margin-top: 1px;\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n\n.ab-stock-bar {\n  height: 4px;\n  margin-top: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ab-muted-soft);\n}\n\n.ab-stock-bar > span {\n  display: block;\n  height: 100%;\n  min-width: 0;\n  border-radius: inherit;\n  background: currentColor;\n}\n\n.ab-stock-level {\n  display: flex;\n  align-items: baseline;\n  flex: none;\n  gap: 2px;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.ab-stock-level strong {\n  font-size: 16px;\n  font-weight: 600;\n  line-height: 1;\n}\n\n.ab-stock-level span {\n  color: var(--ab-faint);\n  font-size: 10.5px;\n}\n\n.ab-activity {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 6px 14px 12px;\n  list-style: none;\n}\n\n.ab-activity-item {\n  position: relative;\n  display: flex;\n  gap: 9px;\n  padding: 6px 0;\n}\n\n.ab-activity-dot {\n  flex: none;\n  width: 6px;\n  height: 6px;\n  margin-top: 6px;\n  border-radius: 50%;\n  background: var(--ab-accent);\n  box-shadow: 0 0 0 3px var(--ab-accent-soft);\n}\n\n.ab-activity-copy {\n  flex: 1;\n  min-width: 0;\n}\n\n.ab-activity-text {\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n\n.ab-activity-time {\n  margin-top: 1px;\n  color: var(--ab-faint);\n  font-size: 10.5px;\n}\n\n.ab-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 32px 20px;\n  text-align: center;\n}\n\n.ab-empty-icon {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--ab-surface-2);\n  color: var(--ab-faint);\n}\n\n.ab-empty-title {\n  max-width: 320px;\n  color: var(--ab-muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.ab-hero-score .ab-ring-value {\n  font-size: 20px;\n}\n\n.ab-spark {\n  display: block;\n  width: 100%;\n  overflow: visible;\n  color: var(--ab-accent);\n}\n.ab-spark-line {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.8;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.ab-spark-area {\n  fill: currentColor;\n  opacity: 0.08;\n}\n.ab-spark-dot {\n  fill: currentColor;\n  stroke: var(--ab-surface);\n  stroke-width: 1.5;\n}\n.ab-spark-warn {\n  stroke: var(--ab-warn);\n  stroke-width: 1;\n  stroke-dasharray: 3 4;\n  opacity: 0.75;\n}\n.ab-spark-alarm {\n  stroke: var(--ab-danger);\n  stroke-width: 1;\n  stroke-dasharray: 3 4;\n  opacity: 0.65;\n}\n.ab-spark-empty {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  border-radius: 6px;\n  background: var(--ab-hover);\n  color: var(--ab-faint);\n  font-size: 11px;\n}\n\n/* Buttons */\n.ab-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;\n}\n.ab-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.ab-btn-primary {\n  background: var(--ab-accent);\n  border-color: var(--ab-accent);\n  color: var(--ab-on-accent);\n}\n.ab-btn-primary:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--ab-accent) 86%, var(--ab-text));\n  border-color: color-mix(in srgb, var(--ab-accent) 86%, var(--ab-text));\n}\n.ab-btn-secondary {\n  background: var(--ab-surface);\n  border-color: var(--ab-border-strong);\n  color: var(--ab-text);\n}\n.ab-btn-secondary:hover:not(:disabled) {\n  background: var(--ab-hover);\n}\n.ab-btn-ghost {\n  background: transparent;\n  border-color: transparent;\n  color: var(--ab-muted);\n}\n.ab-btn-ghost:hover:not(:disabled) {\n  background: var(--ab-hover);\n  color: var(--ab-text);\n}\n.ab-btn-subtle {\n  background: var(--ab-accent-soft);\n  border-color: transparent;\n  color: var(--ab-accent);\n}\n.ab-btn-subtle:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--ab-accent) 17%, transparent);\n}\n.ab-btn-danger {\n  background: var(--ab-danger);\n  border-color: var(--ab-danger);\n  color: var(--ab-on-accent);\n}\n.ab-btn-danger:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--ab-danger) 86%, var(--ab-text));\n  border-color: color-mix(in srgb, var(--ab-danger) 86%, var(--ab-text));\n}\n.ab-btn-sm {\n  height: 28px;\n  padding: 0 8px;\n  gap: 5px;\n  border-radius: 7px;\n  font-size: 11px;\n}\n.ab-btn-label {\n  display: inline-block;\n}\n.ab-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--ab-muted);\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.ab-icon-btn:hover {\n  background: var(--ab-hover);\n  color: var(--ab-text);\n}\n\n.ab-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 10.5px;\n  font-weight: 550;\n  line-height: 18px;\n  white-space: nowrap;\n}\n\n/* Inputs and toolbar */\n.ab-search {\n  position: relative;\n  display: flex;\n  align-items: center;\n  flex: 1 1 210px;\n  max-width: 360px;\n  min-width: 170px;\n}\n.ab-search > .ab-icon {\n  position: absolute;\n  left: 11px;\n  color: var(--ab-faint);\n  pointer-events: none;\n}\n.ab-search input {\n  width: 100%;\n  height: 34px;\n  padding: 0 30px 0 33px;\n  border: 1px solid var(--ab-border-strong);\n  border-radius: 8px;\n  outline: none;\n  background: var(--ab-surface);\n  color: var(--ab-text);\n  font-size: 12px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.ab-search input::placeholder {\n  color: var(--ab-faint);\n}\n.ab-search input:focus {\n  border-color: var(--ab-accent);\n  box-shadow: 0 0 0 3px var(--ab-accent-soft);\n}\n.ab-search-clear {\n  position: absolute;\n  right: 5px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--ab-faint);\n  cursor: pointer;\n}\n.ab-search-clear:hover {\n  background: var(--ab-hover);\n  color: var(--ab-text);\n}\n.ab-input,\n.ab-select,\n.ab-textarea {\n  width: 100%;\n  border: 1px solid var(--ab-border-strong);\n  border-radius: 8px;\n  outline: none;\n  background: var(--ab-surface);\n  color: var(--ab-text);\n  font-size: 12.5px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.ab-input,\n.ab-select {\n  height: 36px;\n  padding: 0 10px;\n}\n.ab-select {\n  padding-right: 7px;\n}\n.ab-textarea {\n  min-height: 84px;\n  padding: 9px 10px;\n  line-height: 1.55;\n  resize: vertical;\n}\n.ab-input::placeholder,\n.ab-textarea::placeholder {\n  color: var(--ab-faint);\n  opacity: 0.9;\n}\n.ab-input:focus,\n.ab-select:focus,\n.ab-textarea:focus {\n  border-color: var(--ab-accent);\n  box-shadow: 0 0 0 3px var(--ab-accent-soft);\n}\n.ab-filter-select {\n  flex: none;\n  width: auto;\n  min-width: 118px;\n  max-width: 190px;\n  height: 34px;\n  font-size: 11.5px;\n  color: var(--ab-muted);\n}\n.ab-toolbar {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 14px;\n}\n.ab-toolbar-end {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-left: auto;\n}\n.ab-filter-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 10px;\n}\n.ab-seg {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  max-width: 100%;\n  padding: 3px;\n  overflow-x: auto;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-surface-2);\n}\n.ab-seg button {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 27px;\n  padding: 0 10px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.ab-seg button:hover {\n  color: var(--ab-text);\n}\n.ab-seg button.is-active {\n  background: var(--ab-surface);\n  color: var(--ab-text);\n  font-weight: 600;\n  box-shadow: 0 1px 3px color-mix(in srgb, var(--ab-text) 12%, transparent);\n}\n.ab-seg-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 17px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: var(--ab-muted-soft);\n  color: var(--ab-muted);\n  font-size: 10px;\n  font-weight: 600;\n}\n.ab-seg button.is-active .ab-seg-count {\n  background: var(--ab-accent-soft);\n  color: var(--ab-accent);\n}\n\n/* Tables */\n.ab-table-card {\n  min-width: 0;\n  margin-top: 12px;\n  overflow: hidden;\n  border: 1px solid var(--ab-border);\n  border-radius: 12px;\n  background: var(--ab-surface);\n  box-shadow: var(--ab-card-shadow);\n}\n.ab-table-wrap {\n  width: 100%;\n  overflow-x: auto;\n}\n.ab-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n}\n.ab-table-assets { min-width: 680px; }\n.ab-table-inbound { min-width: 700px; }\n.ab-table-parts { min-width: 680px; }\n.ab-table-repairs { min-width: 700px; }\n.ab-compact-only { display: none; }\n.ab-table th {\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--ab-border);\n  background: var(--ab-surface);\n  color: var(--ab-muted);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  text-align: left;\n  white-space: nowrap;\n}\n.ab-table td {\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--ab-border);\n  color: var(--ab-muted);\n  vertical-align: middle;\n}\n.ab-table tbody tr:last-child td {\n  border-bottom: 0;\n}\n.ab-table tbody tr:hover td {\n  background: var(--ab-hover);\n}\n.ab-table th.ab-th-action,\n.ab-table td.ab-td-action {\n  text-align: right;\n  white-space: nowrap;\n}\n.ab-table td.ab-td-action .ab-btn {\n  vertical-align: middle;\n}\n.ab-row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 4px;\n  white-space: nowrap;\n}\n.ab-cell-link {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--ab-text);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.4;\n  text-align: left;\n  cursor: pointer;\n}\n.ab-cell-link:hover {\n  color: var(--ab-accent);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.ab-cell-title {\n  color: var(--ab-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.4;\n}\n.ab-cell-sub {\n  margin-top: 2px;\n  color: var(--ab-faint);\n  font-size: 11px;\n  line-height: 1.4;\n}\n.ab-cell-title.ab-mono {\n  white-space: nowrap;\n}\n.ab-table-foot {\n  padding: 9px 14px;\n  border-top: 1px solid var(--ab-border);\n  background: var(--ab-surface);\n  color: var(--ab-faint);\n  font-size: 11px;\n}\n.ab-stock-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 115px;\n}\n.ab-stock-cell-num {\n  display: flex;\n  align-items: baseline;\n  gap: 2px;\n}\n.ab-stock-cell-num strong {\n  font-size: 13px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.ab-stock-cell-num span {\n  color: var(--ab-faint);\n  font-size: 10.5px;\n}\n.ab-muted-note {\n  padding: 5px 0;\n  color: var(--ab-faint);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n/* Predictive-maintenance page */\n.ab-callout {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 11px 13px;\n  border: 1px solid color-mix(in srgb, var(--ab-accent) 16%, transparent);\n  border-radius: 11px;\n  background: var(--ab-accent-soft);\n}\n.ab-callout-icon {\n  flex: none;\n  margin-top: 1px;\n  color: var(--ab-accent);\n}\n.ab-callout-text {\n  flex: 1;\n  margin: 0;\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n.ab-callout-badge {\n  flex: none;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--ab-accent) 10%, transparent);\n  color: var(--ab-accent);\n  font-size: 10px;\n  white-space: nowrap;\n}\n.ab-pred-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  margin-top: 12px;\n}\n.ab-pred-card {\n  --ab-risk-color: var(--ab-accent);\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 11px;\n  padding: 14px 15px 12px 17px;\n  overflow: hidden;\n  border: 1px solid var(--ab-border);\n  border-radius: 12px;\n  background: var(--ab-surface);\n  box-shadow: var(--ab-card-shadow);\n}\n.ab-pred-card::before {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 3px;\n  background: var(--ab-risk-color);\n}\n.ab-pred-card[data-risk=\"high\"] { --ab-risk-color: var(--ab-danger); }\n.ab-pred-card[data-risk=\"medium\"] { --ab-risk-color: var(--ab-warn); }\n.ab-pred-card[data-risk=\"low\"] { --ab-risk-color: var(--ab-success); }\n.ab-pred-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ab-pred-title-wrap {\n  min-width: 0;\n}\n.ab-pred-name {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.ab-pred-sub {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--ab-faint);\n  font-size: 11px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.ab-pred-body {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.ab-pred-facts {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.ab-pred-health {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.ab-pred-health-label {\n  color: var(--ab-muted);\n  font-size: 10.5px;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n.ab-fact {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n.ab-fact-label {\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  line-height: 1.3;\n}\n.ab-fact-value {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 11.5px;\n  font-weight: 550;\n  line-height: 1.35;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.ab-pred-trend {\n  padding: 8px 10px 6px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-pred-trend-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 4px;\n  color: var(--ab-faint);\n  font-size: 10.5px;\n}\n.ab-pred-trend-current {\n  color: var(--ab-text);\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.ab-pred-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ab-pred-latest {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--ab-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n/* Drawers and modals */\n.ab-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 50;\n  display: flex;\n  background: color-mix(in srgb, var(--ab-canvas) 35%, transparent);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n  overscroll-behavior: contain;\n}\n.ab-modal-layer {\n  z-index: 70;\n  align-items: center;\n  justify-content: center;\n  padding: 22px;\n}\n.ab-drawer-layer {\n  z-index: 60;\n  justify-content: flex-end;\n}\n.ab-modal {\n  display: flex;\n  flex-direction: column;\n  max-width: 100%;\n  max-height: 100%;\n  overflow: hidden;\n  border: 1px solid var(--ab-border-strong);\n  border-radius: 14px;\n  background: var(--ab-surface);\n  box-shadow: var(--ab-shadow-lg);\n}\n.ab-modal-form {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n  overflow: hidden;\n}\n.ab-modal-head {\n  display: flex;\n  align-items: flex-start;\n  flex: none;\n  gap: 10px;\n  padding: 18px 20px 0;\n}\n.ab-modal-titles {\n  flex: 1;\n  min-width: 0;\n}\n.ab-modal-title {\n  margin: 0;\n  color: var(--ab-text);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n  letter-spacing: -0.005em;\n}\n.ab-modal-subtitle {\n  margin: 4px 0 0;\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n.ab-modal-close {\n  margin: -4px -6px 0 auto;\n}\n.ab-modal-body {\n  flex: 1;\n  min-height: 0;\n  padding: 14px 20px 8px;\n  overflow-y: auto;\n}\n.ab-modal-foot {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex: none;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 12px 20px 18px;\n}\n.ab-drawer {\n  display: flex;\n  flex-direction: column;\n  width: min(500px, calc(100% - 24px));\n  height: 100%;\n  border-left: 1px solid var(--ab-border-strong);\n  background: var(--ab-surface);\n  box-shadow: var(--ab-shadow-drawer);\n}\n.ab-drawer-head {\n  display: flex;\n  align-items: flex-start;\n  flex: none;\n  gap: 10px;\n  padding: 20px 20px 14px;\n  border-bottom: 1px solid var(--ab-border);\n}\n.ab-drawer-icon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  background: var(--ab-accent-soft);\n  color: var(--ab-accent);\n}\n.ab-drawer-titles {\n  flex: 1;\n  min-width: 0;\n}\n.ab-drawer-title {\n  margin: 0;\n  color: var(--ab-text);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.45;\n  letter-spacing: -0.005em;\n  overflow-wrap: anywhere;\n}\n.ab-drawer-subtitle {\n  margin-top: 3px;\n  color: var(--ab-faint);\n  font-size: 11px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.ab-drawer-body {\n  flex: 1;\n  min-height: 0;\n  padding: 16px 20px 24px;\n  overflow-y: auto;\n}\n.ab-drawer-foot {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex: none;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 12px 20px 16px;\n  border-top: 1px solid var(--ab-border);\n  background: var(--ab-surface);\n}\n.ab-confirm-message {\n  margin: 0;\n  color: var(--ab-muted);\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n.ab-drawer-summary {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 14px;\n  padding: 12px;\n  border: 1px solid var(--ab-border);\n  border-radius: 11px;\n  background: var(--ab-canvas);\n}\n.ab-drawer-summary-copy {\n  flex: 1;\n  min-width: 130px;\n}\n.ab-inline-badges {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.ab-drawer-failure {\n  margin-top: 6px;\n  color: var(--ab-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n.ab-drawer-rul {\n  margin-top: 2px;\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  line-height: 1.45;\n}\n.ab-drawer-sub {\n  margin-top: 2px;\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  line-height: 1.45;\n}\n.ab-drawer-status-select {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 118px;\n}\n.ab-drawer-status-select label {\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n.ab-drawer-status-select .ab-select {\n  height: 30px;\n  padding: 0 7px;\n  font-size: 11px;\n}\n.ab-section-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 16px 0 8px;\n  color: var(--ab-text);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.ab-section-hint {\n  margin: -4px 0 8px;\n  color: var(--ab-faint);\n  font-size: 10.5px;\n  line-height: 1.5;\n}\n.ab-info-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px 14px;\n  margin: 0;\n}\n.ab-info-item {\n  min-width: 0;\n}\n.ab-info-item dt {\n  margin-bottom: 2px;\n  color: var(--ab-faint);\n  font-size: 10px;\n  line-height: 1.4;\n}\n.ab-info-item dd {\n  margin: 0;\n  color: var(--ab-text);\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n.ab-inline-value {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n}\n.ab-sensor-mini-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.ab-sensor-mini {\n  min-width: 0;\n  padding: 9px 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-sensor-mini-label {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  overflow: hidden;\n  color: var(--ab-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.ab-sensor-mini-value {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  margin-top: 3px;\n}\n.ab-sensor-mini-value strong {\n  color: var(--ab-text);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n}\n.ab-sensor-mini-value span {\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n.ab-sensor-mini-threshold {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--ab-faint);\n  font-size: 9.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.ab-wo-mini-list {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.ab-wo-mini {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.ab-wo-mini:hover {\n  border-color: var(--ab-border-strong);\n  background: var(--ab-surface-2);\n}\n.ab-wo-mini-main {\n  min-width: 0;\n}\n.ab-wo-mini-title {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 11.5px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.ab-wo-mini-sub {\n  margin-top: 2px;\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n\n.ab-drawer-description {\n  margin: 10px 0 13px;\n  padding: 9px 11px;\n  border-left: 2px solid var(--ab-border-strong);\n  color: var(--ab-muted);\n  font-size: 12px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.ab-cost-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n}\n.ab-cost-grid-two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin-top: 8px;\n}\n.ab-cost-item {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  padding: 9px 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-cost-item span {\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n.ab-cost-item strong {\n  overflow: hidden;\n  color: var(--ab-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n.ab-cost-item.is-total {\n  border-color: color-mix(in srgb, var(--ab-accent) 25%, var(--ab-border));\n  background: var(--ab-accent-soft);\n}\n.ab-note-box {\n  padding: 10px 11px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.ab-used-parts {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.ab-used-part {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 8px 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-used-part-main {\n  min-width: 0;\n}\n.ab-used-part-name {\n  color: var(--ab-text);\n  font-size: 11.5px;\n  font-weight: 550;\n}\n.ab-used-part-side {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 1px;\n  font-variant-numeric: tabular-nums;\n}\n.ab-used-part-side strong {\n  color: var(--ab-text);\n  font-size: 12px;\n}\n.ab-used-part-side span {\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n.ab-part-picker {\n  margin-top: 9px;\n  padding: 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 10px;\n  background: var(--ab-surface-2);\n}\n.ab-part-picker-row {\n  display: flex;\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.ab-part-picker-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.ab-part-picker-field label {\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n.ab-part-picker-field .ab-select,\n.ab-part-picker-field .ab-input {\n  height: 32px;\n  font-size: 11px;\n}\n.ab-grow {\n  flex: 1;\n  min-width: 160px;\n}\n.ab-qty {\n  flex: none;\n  width: 72px;\n}\n.ab-inline-error {\n  margin-top: 6px;\n  color: var(--ab-danger);\n  font-size: 11px;\n  line-height: 1.45;\n}\n.ab-timeline {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0 0 4px;\n  list-style: none;\n}\n.ab-timeline-item {\n  position: relative;\n  display: flex;\n  gap: 10px;\n  padding-bottom: 14px;\n}\n.ab-timeline-item:last-child {\n  padding-bottom: 4px;\n}\n.ab-timeline-item::before {\n  content: \"\";\n  position: absolute;\n  left: 3.5px;\n  top: 11px;\n  bottom: 0;\n  width: 1px;\n  background: var(--ab-border);\n}\n.ab-timeline-item:last-child::before {\n  display: none;\n}\n.ab-timeline-dot {\n  position: relative;\n  z-index: 1;\n  flex: none;\n  width: 8px;\n  height: 8px;\n  margin-top: 5px;\n  border-radius: 50%;\n  background: var(--ab-accent);\n  box-shadow: 0 0 0 3px var(--ab-accent-soft);\n}\n.ab-timeline-copy {\n  flex: 1;\n  min-width: 0;\n}\n.ab-timeline-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n.ab-timeline-label {\n  min-width: 0;\n  color: var(--ab-text);\n  font-size: 11.5px;\n  font-weight: 550;\n}\n.ab-timeline-time {\n  flex: none;\n  color: var(--ab-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.ab-timeline-actor {\n  margin-top: 2px;\n  color: var(--ab-faint);\n  font-size: 10px;\n}\n.ab-timeline-note {\n  margin-top: 5px;\n  padding: 7px 9px;\n  border-radius: 7px;\n  background: var(--ab-surface-2);\n  color: var(--ab-muted);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.ab-alert-box {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 13px;\n  padding: 10px 11px;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  font-size: 11.5px;\n  line-height: 1.6;\n}\n.ab-alert-box .ab-icon {\n  flex: none;\n  margin-top: 1px;\n}\n.ab-alert-danger {\n  border-color: color-mix(in srgb, var(--ab-danger) 20%, transparent);\n  background: var(--ab-danger-soft);\n  color: var(--ab-danger);\n}\n.ab-alert-warn {\n  border-color: color-mix(in srgb, var(--ab-warn) 20%, transparent);\n  background: var(--ab-warn-soft);\n  color: var(--ab-warn);\n}\n.ab-alert-success {\n  border-color: color-mix(in srgb, var(--ab-success) 20%, transparent);\n  background: var(--ab-success-soft);\n  color: var(--ab-success);\n}\n.ab-pred-diagnosis {\n  overflow: hidden;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-pred-diagnosis-row {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 9px 11px;\n  font-size: 11.5px;\n}\n.ab-pred-diagnosis-row + .ab-pred-diagnosis-row {\n  border-top: 1px solid var(--ab-border);\n}\n.ab-pred-diagnosis-row span {\n  flex: none;\n  color: var(--ab-faint);\n}\n.ab-pred-diagnosis-row strong {\n  color: var(--ab-text);\n  font-weight: 550;\n  text-align: right;\n  overflow-wrap: anywhere;\n}\n.ab-advice-box {\n  padding: 10px 12px;\n  border: 1px solid var(--ab-border);\n  border-left: 3px solid var(--ab-accent);\n  border-radius: 0 9px 9px 0;\n  background: var(--ab-canvas);\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  line-height: 1.7;\n}\n.ab-contrib-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.ab-contrib {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.ab-contrib-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n.ab-contrib-name {\n  color: var(--ab-text);\n  font-size: 11.5px;\n  font-weight: 550;\n}\n.ab-contrib-value {\n  font-size: 11.5px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.ab-contrib-bar {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ab-muted-soft);\n}\n.ab-contrib-bar span {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: currentColor;\n}\n.ab-contrib-meta {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  color: var(--ab-faint);\n  font-size: 10px;\n  line-height: 1.4;\n}\n.ab-contrib-meta span:last-child {\n  flex: none;\n  white-space: nowrap;\n}\n.ab-sensor-chart-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.ab-sensor-chart {\n  min-width: 0;\n  padding: 9px 10px 7px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-sensor-chart-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 6px;\n  color: var(--ab-muted);\n  font-size: 10.5px;\n}\n.ab-sensor-chart-head strong {\n  font-size: 11.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.ab-sensor-chart-foot {\n  display: flex;\n  justify-content: space-between;\n  gap: 6px;\n  margin-top: 4px;\n  color: var(--ab-faint);\n  font-size: 9px;\n  white-space: nowrap;\n}\n\n/* Toasts */\n.ab-toast {\n  position: absolute;\n  left: 22px;\n  bottom: 22px;\n  z-index: 90;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  max-width: min(420px, calc(100% - 44px));\n  padding: 10px 14px;\n  border: 1px solid var(--ab-border-strong);\n  border-radius: 10px;\n  background: var(--ab-surface);\n  color: var(--ab-text);\n  font-size: 12px;\n  line-height: 1.5;\n  box-shadow: var(--ab-shadow-lg);\n  pointer-events: none;\n  animation: ab-toast-in 0.18s ease-out;\n}\n.ab-toast-icon {\n  flex: none;\n  margin-top: 1px;\n}\n.ab-toast-success .ab-toast-icon { color: var(--ab-success); }\n.ab-toast-danger .ab-toast-icon { color: var(--ab-danger); }\n.ab-toast-text {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n@keyframes ab-toast-in {\n  from { opacity: 0; transform: translateY(6px); }\n  to { opacity: 1; transform: none; }\n}\n\n/* Forms */\n.ab-form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0 14px;\n}\n.ab-form-grid-single {\n  grid-template-columns: 1fr;\n}\n.ab-span-2 {\n  grid-column: 1 / -1;\n}\n.ab-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n  margin-bottom: 12px;\n}\n.ab-field-label {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  color: var(--ab-muted);\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 1.4;\n}\n.ab-required {\n  margin-left: 1px;\n  color: var(--ab-danger);\n  font-weight: 600;\n}\n.ab-field-hint {\n  color: var(--ab-faint);\n  font-size: 10px;\n  line-height: 1.45;\n}\n.ab-form-error {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  margin-bottom: 12px;\n  padding: 9px 11px;\n  border-radius: 8px;\n  background: var(--ab-danger-soft);\n  color: var(--ab-danger);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.ab-form-error .ab-icon {\n  flex: none;\n  margin-top: 1px;\n}\n.ab-form-hint {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  margin: 2px 0 12px;\n  padding: 9px 10px;\n  border-radius: 8px;\n  background: var(--ab-accent-soft);\n  color: var(--ab-muted);\n  font-size: 11px;\n  line-height: 1.55;\n}\n.ab-form-hint .ab-icon {\n  flex: none;\n  margin-top: 1px;\n  color: var(--ab-accent);\n}\n.ab-form-hint-tight {\n  margin: 0;\n  padding: 0;\n  background: transparent;\n}\n.ab-input-unit {\n  display: flex;\n  align-items: center;\n}\n.ab-input-unit .ab-input {\n  border-radius: 8px 0 0 8px;\n}\n.ab-input-unit > span {\n  display: flex;\n  align-items: center;\n  flex: none;\n  height: 36px;\n  padding: 0 10px;\n  border: 1px solid var(--ab-border-strong);\n  border-left: 0;\n  border-radius: 0 8px 8px 0;\n  background: var(--ab-surface-2);\n  color: var(--ab-muted);\n  font-size: 11.5px;\n  white-space: nowrap;\n}\n\n.ab-stock-modal-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 10px;\n}\n.ab-stock-modal-name {\n  margin-bottom: 2px;\n  color: var(--ab-text);\n  font-size: 13px;\n  font-weight: 600;\n}\n.ab-stock-preview {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.ab-stock-preview > div {\n  padding: 9px 10px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n  color: var(--ab-muted);\n  font-size: 10.5px;\n  line-height: 1.45;\n}\n.ab-stock-preview .is-after {\n  border-color: color-mix(in srgb, var(--ab-accent) 25%, var(--ab-border));\n  background: var(--ab-accent-soft);\n  color: var(--ab-accent);\n  font-weight: 600;\n}\n.ab-stock-type {\n  display: flex;\n  margin-bottom: 12px;\n}\n.ab-complete-summary {\n  margin-bottom: 12px;\n  padding: 9px 11px;\n  border: 1px solid var(--ab-border);\n  border-radius: 9px;\n  background: var(--ab-canvas);\n}\n.ab-complete-summary-main {\n  color: var(--ab-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.45;\n}\n.ab-reading-asset-summary {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 0 0 10px;\n  font-size: 11px;\n  line-height: 1.5;\n}\n.ab-reading-asset-text {\n  min-width: 0;\n  color: var(--ab-muted);\n  overflow-wrap: anywhere;\n}\n.ab-reading-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n\n/* Scrollbars */\n.ab-scroll::-webkit-scrollbar,\n.ab-drawer-body::-webkit-scrollbar,\n.ab-modal-body::-webkit-scrollbar,\n.ab-nav::-webkit-scrollbar,\n.ab-table-wrap::-webkit-scrollbar,\n.ab-seg::-webkit-scrollbar {\n  width: 10px;\n  height: 10px;\n}\n.ab-scroll::-webkit-scrollbar-thumb,\n.ab-drawer-body::-webkit-scrollbar-thumb,\n.ab-modal-body::-webkit-scrollbar-thumb,\n.ab-nav::-webkit-scrollbar-thumb,\n.ab-table-wrap::-webkit-scrollbar-thumb,\n.ab-seg::-webkit-scrollbar-thumb {\n  border: 3px solid transparent;\n  border-radius: 999px;\n  background: var(--ab-muted-soft);\n  background-clip: content-box;\n}\n\n/* Density and responsive behavior inside the main panel */\n@container workbench (max-width: 760px) {\n  .ab-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n@container workbench (max-width: 820px) {\n  .ab-col-compact-hide {\n    display: none !important;\n  }\n  .ab-compact-only {\n    display: block !important;\n  }\n  .ab-root:not(:lang(zh)) .ab-save-text {\n    display: none;\n  }\n}\n@container workbench (max-width: 720px) {\n  .ab-kpis {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .ab-topbar {\n    flex-wrap: wrap;\n  }\n  .ab-hero-score {\n    display: none;\n  }\n  .ab-pred-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n@container workbench (max-width: 560px) {\n  .ab-topbar {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .ab-scroll {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .ab-kpis {\n    gap: 9px;\n  }\n  .ab-grid,\n  .ab-pred-grid {\n    gap: 10px;\n  }\n  .ab-save-text {\n    display: none;\n  }\n  .ab-card-head {\n    padding-left: 13px;\n    padding-right: 13px;\n  }\n  .ab-risk-row {\n    grid-template-columns: minmax(0, 1fr) 74px auto;\n    gap: 8px;\n    padding-left: 6px;\n    padding-right: 6px;\n  }\n  .ab-toolbar-end {\n    width: 100%;\n    margin-left: 0;\n    justify-content: flex-end;\n  }\n  .ab-callout-badge {\n    display: none;\n  }\n  .ab-search {\n    max-width: none;\n  }\n}\n\n/* The host column becomes narrower than the plugin's two-column shell at this\n   viewport width, so use a compact horizontal tab rail instead. */\n@media (max-width: 1100px) {\n  .ab-root {\n    flex-direction: column;\n  }\n  .ab-nav {\n    flex-direction: row;\n    align-items: center;\n    width: 100%;\n    height: auto;\n    padding: 10px 14px;\n    overflow-x: auto;\n    overflow-y: hidden;\n    border-right: 0;\n    border-bottom: 1px solid var(--ab-border);\n  }\n  .ab-brand {\n    flex: none;\n    gap: 8px;\n    padding: 0 8px 0 0;\n  }\n  .ab-brand-mark {\n    width: 28px;\n    height: 28px;\n    border-radius: 8px;\n  }\n  .ab-brand-mark .ab-brand-glyph {\n    width: 22px;\n    height: 22px;\n  }\n  .ab-brand-sub {\n    display: none;\n  }\n  .ab-brand-name {\n    font-size: 12.5px;\n  }\n  .ab-nav-groups {\n    display: flex;\n    align-items: center;\n    flex: none;\n    gap: 3px;\n  }\n  .ab-nav-group {\n    display: flex;\n    align-items: center;\n    gap: 2px;\n    margin: 0;\n  }\n  .ab-nav-group-label {\n    display: none;\n  }\n  .ab-nav-item {\n    width: auto;\n    height: 32px;\n    gap: 6px;\n    margin: 0;\n    padding: 0 9px;\n    font-size: 11.5px;\n  }\n  .ab-nav-label {\n    flex: none;\n    white-space: nowrap;\n  }\n  .ab-nav-foot {\n    display: none;\n  }\n  .ab-main {\n    width: 100%;\n    min-height: 0;\n  }\n  .ab-topbar {\n    padding: 16px 20px 12px;\n  }\n  .ab-scroll {\n    padding: 4px 20px 28px;\n  }\n}\n@media (max-width: 760px) {\n  .ab-brand-name {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .ab-modal-layer {\n    padding: 10px;\n  }\n  .ab-modal-head {\n    padding: 15px 15px 0;\n  }\n  .ab-modal-body {\n    padding: 12px 15px 6px;\n  }\n  .ab-modal-foot {\n    padding: 10px 15px 15px;\n  }\n  .ab-form-grid {\n    grid-template-columns: 1fr;\n  }\n  .ab-span-2 {\n    grid-column: auto;\n  }\n  .ab-info-grid {\n    grid-template-columns: 1fr;\n  }\n  .ab-stock-preview,\n  .ab-cost-grid {\n    grid-template-columns: 1fr;\n  }\n  .ab-drawer {\n    width: calc(100% - 12px);\n  }\n  .ab-drawer-head {\n    padding: 16px 15px 12px;\n  }\n  .ab-drawer-body {\n    padding: 14px 15px 20px;\n  }\n  .ab-drawer-foot {\n    padding: 11px 15px 14px;\n  }\n  .ab-toast {\n    left: 12px;\n    bottom: 12px;\n    max-width: calc(100% - 24px);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ab-root *,\n  .ab-root *::before,\n  .ab-root *::after {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n";
    const DICTS = {"zh":{"nav.title":"新精英设备资产管理","nav.subtitle":"设备全生命周期管理","nav.group.operate":"运营","nav.group.assets":"资产","nav.group.service":"维保","nav.overview":"运营总览","nav.assets":"设备台账","nav.inbound":"设备入库","nav.parts":"备品备件","nav.repairs":"维修工单","nav.predictive":"预测性维护","nav.health":"综合设备健康","nav.riskHigh":"{n} 项高风险","nav.riskNormal":"运行状态平稳","nav.local":"本地保存 · 仅此设备","app.brand":"新精英设备资产管理","app.brandSub":"设备全生命周期管理","app.saved":"已自动保存","app.saveFailed":"本地保存失败","app.import":"导入","app.export":"导出","app.reset":"重置","app.resetTitle":"重置为演示数据？","app.resetBody":"设备、入库单、备件、工单和监测数据都会恢复为初始演示状态。此操作不可撤销，建议先导出备份。","app.resetConfirm":"确认重置","app.resetDone":"已重置为初始演示数据","app.importSuccess":"数据已导入，全部评估已重新计算","app.importFailed":"导入失败：请选择由「{brand}」导出的 JSON 数据文件","app.importConfirmTitle":"用导入文件替换当前数据？","app.importConfirmBody":"文件「{file}」包含 {assets} 台设备、{workOrders} 张工单和 {parts} 种备件。确认后将替换当前全部本地数据（当前 {current} 台设备），此操作不可撤销，建议先导出备份。","app.importConfirm":"确认导入","app.exported":"数据已导出为 JSON 文件","app.exportFailed":"导出失败","page.overview.title":"运营总览","page.overview.subtitle":"设备健康、维修进度与库存风险的统一视图","page.assets.title":"设备台账","page.assets.subtitle":"查看每台设备的位置、责任人与实时健康状态","page.inbound.title":"设备入库","page.inbound.subtitle":"从到货登记、开箱验收，到自动生成设备资产卡片","page.parts.title":"备品备件","page.parts.subtitle":"掌握库存水位、资金占用与补货优先级","page.repairs.title":"维修工单","page.repairs.subtitle":"统一调度维修任务、备件领用与完工记录","page.predictive.title":"预测性维护","page.predictive.subtitle":"用阈值偏离与退化趋势，提前识别设备劣化风险","common.close":"关闭","common.cancel":"取消","common.confirm":"确认","common.save":"保存","common.details":"详情","common.viewAll":"查看全部","common.search":"搜索","common.clearSearch":"清除搜索","common.all":"全部","common.allCategories":"全部类别","common.allStatuses":"全部状态","common.system":"系统","common.maintenance":"维修人员","common.unassigned":"待指派","common.noMatch":"没有匹配的记录","common.clearFilters":"清除筛选","common.optional":"选填","table.count":"共 {n} 条记录","table.filtered":"筛选后 {shown} / {total} 条","form.pleaseSelect":"请选择","form.required":"请填写所有必填项","form.invalidAmount":"金额必须是大于或等于 0 的数字","form.invalidNumber":"请输入有效的非负数字","form.invalidInteger":"数量必须是大于 0 的整数","form.invalidDate":"请选择有效日期","assetStatus.running":"运行中","assetStatus.standby":"备用","assetStatus.maintenance":"维修中","assetStatus.fault":"故障停机","assetStatus.inbound":"待入库","inboundStatus.pending":"待验收","inboundStatus.inspecting":"验收中","inboundStatus.stored":"已入库","inboundStatus.returned":"已退回","woStatus.open":"待接单","woStatus.in_progress":"维修中","woStatus.waiting_parts":"等待备件","woStatus.completed":"已完成","stockStatus.ok":"库存充足","stockStatus.low":"库存偏低","stockStatus.out":"库存告罄","risk.high":"高风险","risk.medium":"需要关注","risk.low":"健康","criticality.A":"A 关键","criticality.B":"B 重要","criticality.C":"C 一般","category.cnc-machining":"CNC 加工中心","category.injection":"注塑成型","category.robotics":"工业机器人","category.power":"动力设备","category.cutting":"切割设备","category.welding":"焊接设备","category.logistics":"物流设备","category.cnc-lathe":"数控车床","category.warehousing":"仓储设备","category.general":"通用","woType.corrective":"故障维修","woType.preventive":"预防保养","woType.predictive":"预测性检修","woType.inspection":"巡检","woPriority.P1":"P1 紧急","woPriority.P2":"P2 高","woPriority.P3":"P3 普通","sensor.temperature":"温度","sensor.vibration":"振动","sensor.current":"电流","sensor.oil":"油液污染度","dash.kpi.assets":"设备总数","dash.kpi.assetsHint":"运行 {run} 台 · 备用 {standby} 台","dash.kpi.availability":"设备可用率","dash.kpi.availabilityHint":"维修 {maint} 台 · 故障 {fault} 台","dash.kpi.orders":"待处理工单","dash.kpi.ordersHint":"紧急 {p1} 项 · 等待备件 {waiting} 项","dash.kpi.stock":"库存预警","dash.kpi.stockHint":"缺货 {out} 项 · 建议尽快补货","dash.hero.eyebrow":"预测性维护提示","dash.hero.highText":"「{name}」健康分 {health}，{signal}已超告警阈值，请立即安排检修。","dash.hero.mediumText":"「{name}」出现早期退化迹象，健康分 {health}，建议尽快安排点检。","dash.hero.lowTitle":"设备运行整体平稳","dash.hero.lowText":"暂无高风险设备，请继续按计划巡检并保持监测数据更新。","dash.hero.health":"当前健康分","dash.hero.view":"查看诊断","dash.risk.title":"设备健康与预测","dash.risk.subtitle":"按风险与健康分排序","dash.risk.all":"全部设备","dash.risk.empty":"暂无设备数据","dash.orders.title":"维修工单","dash.orders.all":"全部工单","dash.stock.title":"备件库存预警","dash.stock.level":"{stock} / 安全 {safety}","dash.stock.empty":"备件库存健康，无预警项","dash.stock.reorder":"去补货","dash.plans.title":"近期预防性保养","dash.plans.subtitle":"到期的计划可直接转为维修工单","dash.plans.arrange":"安排","dash.plans.arranged":"已安排","dash.plans.empty":"暂无保养计划","dash.plans.everyDays":"每 {n} 天","dash.activity.title":"最近动态","dash.activity.empty":"暂无动态","pred.kpi.monitored":"监测设备","pred.kpi.monitoredHint":"四类指标 · 持续评估","pred.kpi.high":"高风险设备","pred.kpi.highHint":"优先安排停机检修","pred.kpi.medium":"需要关注","pred.kpi.mediumHint":"已出现早期异常征兆","pred.kpi.points":"监测点位","pred.kpi.pointsHint":"温度 / 振动 / 电流 / 油液","pred.note":"健康分由各监测指标相对预警与告警阈值的偏离度加权计算；预计剩余天数由近期退化斜率线性外推。结果用于辅助排程，不替代现场点检。","pred.search":"搜索设备名称、编号或失效模式","pred.collect":"采集新数据","pred.empty":"没有符合条件的监测设备","pred.view":"诊断详情","pred.failureMode":"预测失效模式","pred.rulShort":"预计剩余","pred.confidence":"评估可信度","pred.signal":"主要征兆","pred.days":"{n} 天","pred.reached":"已超限","pred.stable":">180 天","pred.noSignal":"暂无异常征兆","pred.noSensors":"尚未接入监测数据","pred.noTrend":"暂无趋势数据","pred.collectTitle":"采集监测数据","pred.collectSubtitle":"选择设备并录入最新读数，提交后立即重算健康评分与预计剩余天数。","pred.collectAsset":"设备","pred.collectSubmit":"提交并重新评估","pred.collectHint":"读数会追加到趋势末尾；异常读数越高，健康分越低。","pred.collected":"监测数据已更新，健康评估已重新计算","pred.simulate":"填入告警示例","pred.simulateHint":"将四项读数设为略高于告警阈值，用于验证预警流程。","pred.invalidReading":"请为每个监测点填写有效的非负读数","pred.contributions":"指标偏离与贡献","pred.contributionsHint":"贡献 = 超出预警阈值的偏离比例 × 指标权重","pred.contributionValue":"贡献 -{n} 分","pred.advice":"建议措施","pred.sensorTrends":"监测趋势","pred.latestSample":"最近采集 {time}","pred.sensorCurrent":"当前 {value} {unit}","pred.threshold":"预警 {warn} · 告警 {alarm} {unit}","pred.alertHigh":"指标已处于高风险区，请优先安排检修并复核现场工况。","pred.alertMedium":"退化趋势已经出现，建议在 72 小时内安排一次点检。","pred.alertLow":"各项指标处于可控范围，按计划保养即可。","pred.woTitle":"{mode} · {suffix}","pred.woSuffixPredictive":"预测性检修","pred.woSuffixPreventive":"预防性保养","pred.createHigh":"生成预测性维修工单","pred.createMedium":"生成预测性维修工单","pred.createLow":"生成预防性保养工单","pred.viewActiveWO":"查看进行中工单","pred.reco.high":"建议立即安排停机检查，重点排查{mode}，并在更换相关部件后复测{signal}趋势。","pred.reco.medium":"建议在 72 小时内安排点检，重点复核{mode}，并将{signal}的监测频率提高至每日一次。","pred.reco.low":"现阶段无需干预，按计划保养并保持每 7 天一次的{signal}趋势监测。","pred.ruleBadge":"规则诊断 · 本地计算","pred.detailTitle":"设备诊断","pred.health":"健康分","assets.kpi.total":"设备总数","assets.kpi.totalHint":"覆盖 {n} 个设备类别","assets.kpi.value":"资产原值","assets.kpi.valueHint":"按设备采购价汇总","assets.kpi.risk":"高风险设备","assets.kpi.riskHint":"需优先安排检修","assets.kpi.health":"平均健康分","assets.kpi.healthHint":"基于当前监测读数","assets.search":"搜索设备名称、编号、型号、位置或责任人","assets.register":"登记入库","assets.empty":"还没有设备，请从设备入库开始","assets.emptyFilter":"没有匹配当前条件的设备","assets.col.asset":"设备","assets.col.category":"类别","assets.col.location":"位置","assets.col.criticality":"关键度","assets.col.owner":"责任人","assets.col.health":"健康分","assets.col.status":"状态","assets.col.action":"操作","assets.action.detail":"查看详情","assets.drawerTitle":"设备详情","assets.section.identity":"资产信息","assets.section.sensors":"实时监测","assets.section.workorders":"维修记录","assets.field.model":"型号","assets.field.serial":"序列号","assets.field.manufacturer":"制造商","assets.field.commissioned":"投产日期","assets.field.purchased":"采购日期","assets.field.warranty":"保修截止","assets.field.supplier":"供应商","assets.field.po":"采购单号","assets.field.price":"采购原值","assets.field.lastRepair":"最近维修","assets.statusChange":"设备状态","assets.statusChanged":"设备状态已更新为「{status}」","assets.createWO":"创建维修工单","assets.noWorkOrders":"暂无维修记录","assets.noSensors":"尚未接入监测数据，可在预测性维护中采集读数。","assets.warrantyExpired":"已过保","assets.warrantyActive":"保修中","assets.moreWorkOrders":"另有 {n} 条记录","inbound.kpi.pending":"待验收","inbound.kpi.pendingHint":"等待到货或开始验收","inbound.kpi.inspecting":"验收中","inbound.kpi.inspectingHint":"正在清点、联调与建档","inbound.kpi.stored":"已入库","inbound.kpi.storedHint":"验收通过并生成台账","inbound.kpi.value":"入库原值","inbound.kpi.valueHint":"累计验收入账设备金额","inbound.search":"搜索入库单号、设备、供应商或采购单号","inbound.register":"登记入库","inbound.autoHint":"验收通过后会自动生成设备台账记录，并按设备类别初始化监测点。","inbound.empty":"还没有入库单，点击「登记入库」开始","inbound.emptyFilter":"没有匹配当前条件的入库单","inbound.col.id":"入库单","inbound.col.device":"设备信息","inbound.col.supplier":"供应商","inbound.col.amount":"采购金额","inbound.col.expected":"预计到货","inbound.col.status":"状态","inbound.col.actions":"操作","inbound.start":"开始验收","inbound.accept":"验收入库","inbound.return":"验收退回","inbound.viewAsset":"查看资产","inbound.confirmReturnTitle":"退回该批设备？","inbound.confirmReturnBody":"入库单 {id} 将标记为已退回，不会生成设备台账记录。","inbound.confirmAcceptTitle":"确认验收入库？","inbound.confirmAcceptBody":"{name}（{id}）验收通过后，将生成设备资产，并按设备类别初始化温度、振动、电流、油液四个监测点。","inbound.returnedToast":"入库单已退回","inbound.startedToast":"已开始验收，可在验收完成后入库","inbound.acceptedToast":"验收入库完成，已生成设备 {id}","inbound.createdToast":"入库单 {id} 已登记","inbound.storedOn":"入库于 {date}","inbound.formTitle":"登记设备入库","inbound.formSubtitle":"填写采购到货信息，生成一张待验收入库单。","inbound.formSubmit":"生成入库单","form.name":"设备名称","form.namePlaceholder":"例如：精密数控磨床","form.category":"设备类别","form.categoryPlaceholder":"请选择设备类别","form.model":"型号","form.modelPlaceholder":"例如：MGK-28","form.manufacturer":"制造商","form.manufacturerPlaceholder":"例如：宇环数控","form.serial":"出厂序列号","form.serialPlaceholder":"选填，留空则入库时自动生成","form.qty":"数量","form.supplier":"供应商","form.supplierPlaceholder":"例如：宇环数控机床","form.po":"采购单号","form.poPlaceholder":"例如：PO-2026-1202","form.unitPrice":"采购单价（元）","form.expectedDate":"预计到货日期","form.warehouse":"存放位置","form.warehousePlaceholder":"例如：待验收区 · 1 号位","form.note":"到货备注","form.notePlaceholder":"包装、随附资料、验收注意事项等","parts.kpi.skus":"备件品类","parts.kpi.skusHint":"覆盖 {n} 类设备","parts.kpi.value":"库存总值","parts.kpi.valueHint":"按当前库存 × 单价","parts.kpi.low":"库存预警","parts.kpi.lowHint":"库存已不高于安全线","parts.kpi.out":"已缺货","parts.kpi.outHint":"需立即采购补货","parts.search":"搜索备件名称、编码、规格、库位或供应商","parts.add":"新增备件","parts.filter.all":"全部备件","parts.filter.low":"库存预警 {n}","parts.empty":"还没有备件，点击「新增备件」建立库存","parts.emptyFilter":"没有匹配当前条件的备件","parts.col.part":"备件","parts.col.applicable":"适用设备","parts.col.stock":"库存 / 安全库存","parts.col.price":"单价","parts.col.location":"库位","parts.col.status":"状态","parts.col.actions":"操作","parts.safetyShort":"安全 {n}","parts.action.stock":"出入库","parts.stockShort":"库存","parts.addedToast":"已新增备件：{name}","parts.addTitle":"新增备件","parts.addSubtitle":"建立备件档案与期初库存，安全库存用于触发补货提醒。","parts.addSubmit":"保存备件","parts.days":"{n} 天","form.partName":"备件名称","form.partNamePlaceholder":"例如：主轴轴承","form.spec":"规格型号","form.specPlaceholder":"例如：7014CD/P4A","form.applicable":"适用设备类别","form.unit":"计量单位","form.unitPlaceholder":"例如：件 / 套 / 桶","form.stock":"期初库存","form.safetyStock":"安全库存","form.maxStock":"最高库存","form.unitPricePart":"单价（元）","form.location":"库位","form.locationPlaceholder":"例如：A-01-03","form.leadTime":"采购周期（天）","stock.modalTitle":"备件出入库","stock.modalSubtitle":"更新库存并写入操作记录。","stock.current":"当前库存 {n} {unit}","stock.safety":"安全库存 {n} {unit}","stock.type.receive":"采购入库","stock.type.issue":"领用出库","stock.qty":"数量","stock.note":"备注","stock.notePlaceholder":"例如：采购到货 / 抢修领用","stock.after":"操作后库存 {n} {unit}","stock.submitReceive":"确认入库","stock.submitIssue":"确认出库","stock.insufficient":"库存不足，无法完成本次出库","stock.invalidQty":"请输入大于 0 的整数数量","stock.doneReceive":"已入库：{name} ×{qty}","stock.doneIssue":"已出库：{name} ×{qty}","repairs.kpi.active":"进行中工单","repairs.kpi.activeHint":"含维修中与等待备件","repairs.kpi.urgent":"紧急工单","repairs.kpi.urgentHint":"P1 优先级且未完成","repairs.kpi.monthDone":"近 30 天完成","repairs.kpi.monthDoneHint":"已关闭的维修工单","repairs.kpi.cost":"累计维修费用","repairs.kpi.costHint":"备件领用成本 + 外部费用","repairs.search":"搜索工单号、标题、设备或负责人","repairs.create":"新建工单","repairs.empty":"还没有维修工单，点击「新建工单」开始","repairs.emptyFilter":"没有匹配当前条件的工单","repairs.filter.all":"全部","repairs.col.wo":"工单","repairs.col.asset":"设备","repairs.col.type":"类型","repairs.col.priority":"优先级","repairs.col.assignee":"负责人","repairs.col.due":"计划完成","repairs.col.status":"状态","repairs.col.actions":"操作","repairs.detail":"工单详情","repairs.description":"故障 / 任务描述","repairs.timeline":"处理记录","repairs.parts":"已领用备件","repairs.partsEmpty":"暂未领用备件","repairs.addPart":"领用备件","repairs.partSelect":"选择备件","repairs.partQty":"数量","repairs.addPartAction":"领用并扣库存","repairs.partConfirmTitle":"确认领用并扣减库存？","repairs.partConfirmBody":"将从库存领用 {part} ×{qty}（{before} → {after} {unit}），并计入工单费用。","repairs.partConfirm":"确认领用","repairs.partAddedToast":"已领用备件：{name} ×{qty}","repairs.partOut":"库存不足，请先补货或减少领用数量","repairs.noPartsOption":"暂无可领用备件","repairs.cost":"费用合计","repairs.labor":"维修工时","repairs.hoursValue":"{n} 小时","repairs.costParts":"备件成本","repairs.costLabor":"外部费用","repairs.totalCost":"合计","repairs.execute.start":"开始维修","repairs.execute.waiting":"等待备件","repairs.execute.resume":"恢复维修","repairs.execute.complete":"完成维修","repairs.startToast":"工单已开始维修","repairs.waitingToast":"工单已标记为等待备件","repairs.resumeToast":"工单已恢复维修","repairs.completedToast":"工单已完成，设备已恢复运行","repairs.createdToast":"维修工单 {id} 已创建","repairs.createTitle":"新建维修工单","repairs.createSubtitle":"登记维修或保养任务，创建后可从详情中指派备件并推进状态。","repairs.createSubmit":"创建工单","repairs.completeTitle":"完成维修工单","repairs.completeSubtitle":"记录本次维修的工时、费用与处理结果，完成后设备状态恢复为运行中。","repairs.completeSubmit":"确认完工","repairs.completeNote":"维修纪要","repairs.completeNotePlaceholder":"填写故障原因、处理措施与复机测试结果","repairs.completeHours":"维修工时（小时）","repairs.completeCost":"外部维修费用（元）","repairs.completeError":"请填写有效的工时、费用与维修纪要","repairs.form.title":"工单标题","repairs.form.titlePlaceholder":"例如：主轴异响排查","repairs.form.asset":"设备","repairs.form.assetPlaceholder":"请选择设备","repairs.form.type":"工单类型","repairs.form.priority":"优先级","repairs.form.assignee":"负责人","repairs.form.assigneePlaceholder":"选填，例如：王磊","repairs.form.due":"计划完成日期","repairs.form.description":"故障 / 任务描述","repairs.form.descriptionPlaceholder":"描述现象、检查范围或保养要求","repairs.overdue":"已逾期 {n} 天","repairs.dueToday":"今天到期","repairs.dueIn":"{n} 天后到期","repairs.fromPlan":"来源保养计划 {id}","repairs.field.created":"创建时间","repairs.field.completed":"完成时间","repairs.field.plan":"来源保养计划","repairs.createdBy":"创建人","repairs.event.created":"工单已创建","repairs.event.started":"开始维修","repairs.event.waiting_parts":"标记为等待备件","repairs.event.resumed":"恢复维修","repairs.event.completed":"维修完成","repairs.event.part_added":"领用备件：{part} ×{qty}","plan.overdue":"已逾期 {n} 天","plan.today":"今天到期","plan.tomorrow":"明天到期","plan.inDays":"{n} 天后","plan.arrangeTitle":"按计划生成预防性工单","plan.notFound":"计划已不存在","activity.inboundCreated":"登记入库单 {id}","activity.inboundStarted":"开始验收入库单 {id}","activity.inboundStored":"设备入库：{name}（{id}）","activity.inboundReturned":"验收退回入库单 {id}","activity.woCreated":"新建工单 {id}：{title}","activity.woStarted":"开始维修工单 {id}","activity.woWaiting":"工单 {id} 正在等待备件","activity.woResumed":"工单 {id} 恢复维修","activity.woCompleted":"完成维修工单 {id}","activity.woPartAdded":"工单 {id} 领用 {part} ×{qty}","activity.partReceived":"备件入库：{name} ×{qty}","activity.partIssued":"备件出库：{name} ×{qty}","activity.partCreated":"新增备件：{name}","activity.readingCollected":"更新 {asset} 的监测数据","activity.assetStatus":"设备 {asset} 状态更新为「{status}」","time.justNow":"刚刚","time.minutesAgo":"{n} 分钟前","time.hoursAgo":"{n} 小时前","time.yesterday":"昨天","time.daysAgo":"{n} 天前"},"en":{"nav.title":"New Elite Assets","nav.subtitle":"Full lifecycle management","nav.group.operate":"Operations","nav.group.assets":"Assets","nav.group.service":"Maintenance","nav.overview":"Overview","nav.assets":"Asset ledger","nav.inbound":"Inbound receiving","nav.parts":"Spare parts","nav.repairs":"Work orders","nav.predictive":"Predictive maintenance","nav.health":"Fleet health","nav.riskHigh":"{n} high risk","nav.riskNormal":"Operating steadily","nav.local":"Stored locally · this device only","app.brand":"New Elite Assets","app.brandSub":"Full lifecycle management","app.saved":"Saved automatically","app.saveFailed":"Local save failed","app.import":"Import","app.export":"Export","app.reset":"Reset","app.resetTitle":"Reset to demo data?","app.resetBody":"Assets, inbound orders, spare parts, work orders, and sensor readings will all return to the initial demo state. This cannot be undone; export a backup first.","app.resetConfirm":"Reset data","app.resetDone":"Demo data restored","app.importSuccess":"Data imported and all assessments recalculated","app.importFailed":"Import failed: choose a JSON file exported from {brand}","app.importConfirmTitle":"Replace current data with imported file?","app.importConfirmBody":"“{file}” contains {assets} assets, {workOrders} work orders, and {parts} spare part types. Confirming replaces all current local data ({current} assets now); this cannot be undone, so export a backup first.","app.importConfirm":"Replace data","app.exported":"Data exported as a JSON file","app.exportFailed":"Export failed","page.overview.title":"Overview","page.overview.subtitle":"One view of equipment health, repair progress, and stock risk","page.assets.title":"Asset ledger","page.assets.subtitle":"Find each asset's location, owner, and live health at a glance","page.inbound.title":"Inbound receiving","page.inbound.subtitle":"From arrival registration and acceptance to an automatic asset record","page.parts.title":"Spare parts","page.parts.subtitle":"Track stock levels, tied-up value, and replenishment priorities","page.repairs.title":"Work orders","page.repairs.subtitle":"Coordinate repair tasks, parts consumption, and completion records","page.predictive.title":"Predictive maintenance","page.predictive.subtitle":"Spot degradation early with threshold deviations and trend extrapolation","common.close":"Close","common.cancel":"Cancel","common.confirm":"Confirm","common.save":"Save","common.details":"Details","common.viewAll":"View all","common.search":"Search","common.clearSearch":"Clear search","common.all":"All","common.allCategories":"All categories","common.allStatuses":"All statuses","common.system":"System","common.maintenance":"Maintenance","common.unassigned":"Unassigned","common.noMatch":"No matching records","common.clearFilters":"Clear filters","common.optional":"Optional","table.count":"{n} records","table.filtered":"Showing {shown} of {total} records","form.pleaseSelect":"Select…","form.required":"Complete all required fields","form.invalidAmount":"Amount must be a number greater than or equal to 0","form.invalidNumber":"Enter a valid non-negative number","form.invalidInteger":"Quantity must be a whole number greater than 0","form.invalidDate":"Choose a valid date","assetStatus.running":"Running","assetStatus.standby":"Standby","assetStatus.maintenance":"Under maintenance","assetStatus.fault":"Fault stop","assetStatus.inbound":"Awaiting inbound","inboundStatus.pending":"Pending acceptance","inboundStatus.inspecting":"Inspecting","inboundStatus.stored":"Stored","inboundStatus.returned":"Returned","woStatus.open":"Open","woStatus.in_progress":"In progress","woStatus.waiting_parts":"Waiting for parts","woStatus.completed":"Completed","stockStatus.ok":"Healthy stock","stockStatus.low":"Low stock","stockStatus.out":"Out of stock","risk.high":"High risk","risk.medium":"Watch","risk.low":"Healthy","criticality.A":"A Critical","criticality.B":"B Important","criticality.C":"C Standard","category.cnc-machining":"CNC machining center","category.injection":"Injection molding","category.robotics":"Industrial robot","category.power":"Power equipment","category.cutting":"Cutting equipment","category.welding":"Welding equipment","category.logistics":"Logistics equipment","category.cnc-lathe":"CNC lathe","category.warehousing":"Warehouse equipment","category.general":"General","woType.corrective":"Corrective repair","woType.preventive":"Preventive service","woType.predictive":"Predictive repair","woType.inspection":"Inspection","woPriority.P1":"P1 Urgent","woPriority.P2":"P2 High","woPriority.P3":"P3 Normal","sensor.temperature":"Temperature","sensor.vibration":"Vibration","sensor.current":"Current","sensor.oil":"Oil contamination","dash.kpi.assets":"Total assets","dash.kpi.assetsHint":"{run} running · {standby} standby","dash.kpi.availability":"Asset availability","dash.kpi.availabilityHint":"{maint} in maintenance · {fault} faulted","dash.kpi.orders":"Open work orders","dash.kpi.ordersHint":"{p1} urgent · {waiting} waiting for parts","dash.kpi.stock":"Stock alerts","dash.kpi.stockHint":"{out} out of stock · reorder soon","dash.hero.eyebrow":"Predictive maintenance signal","dash.hero.highText":"{name} health is {health}; {signal} is above its alarm limit. Schedule a repair now.","dash.hero.mediumText":"{name} shows early signs of degradation with a health score of {health}. Arrange an inspection soon.","dash.hero.lowTitle":"The fleet is running steadily","dash.hero.lowText":"No high-risk equipment right now. Keep to the inspection plan and sensor updates.","dash.hero.health":"Current health score","dash.hero.view":"View diagnosis","dash.risk.title":"Asset health and predictions","dash.risk.subtitle":"Sorted by risk and health score","dash.risk.all":"All assets","dash.risk.empty":"No asset data","dash.orders.title":"Repair work orders","dash.orders.all":"All work orders","dash.stock.title":"Spare-parts alerts","dash.stock.level":"{stock} / safety {safety}","dash.stock.empty":"Spare-parts stock is healthy","dash.stock.reorder":"Reorder","dash.plans.title":"Upcoming preventive service","dash.plans.subtitle":"Due plans can become work orders in one click","dash.plans.arrange":"Plan","dash.plans.arranged":"Planned","dash.plans.empty":"No service plans","dash.plans.everyDays":"Every {n} days","dash.activity.title":"Recent activity","dash.activity.empty":"No activity yet","pred.kpi.monitored":"Monitored assets","pred.kpi.monitoredHint":"Four signal types · assessed continuously","pred.kpi.high":"High-risk assets","pred.kpi.highHint":"Schedule a shutdown inspection first","pred.kpi.medium":"Need attention","pred.kpi.mediumHint":"Early abnormal signs detected","pred.kpi.points":"Sensor points","pred.kpi.pointsHint":"Temperature / vibration / current / oil","pred.note":"Health scores weight how far each reading deviates from its warning and alarm limits. Remaining days extrapolate the recent degradation slope. These results help schedule work; they do not replace on-site inspection.","pred.search":"Search asset name, ID, or failure mode","pred.collect":"Collect new data","pred.empty":"No monitored assets match the current filters","pred.view":"Diagnostic details","pred.failureMode":"Predicted failure mode","pred.rulShort":"Estimated remaining","pred.confidence":"Assessment confidence","pred.signal":"Primary signal","pred.days":"{n} days","pred.reached":"Limit reached","pred.stable":">180 days","pred.noSignal":"No abnormal signal","pred.noSensors":"No sensor data connected yet","pred.noTrend":"No trend data","pred.collectTitle":"Collect sensor readings","pred.collectSubtitle":"Choose an asset and enter its latest readings. Submitting recalculates health and remaining days immediately.","pred.collectAsset":"Asset","pred.collectSubmit":"Submit and reassess","pred.collectHint":"Readings append to the end of the trend. Higher abnormal readings lower the health score.","pred.collected":"Sensor data updated; health assessment recalculated","pred.simulate":"Fill alarm example","pred.simulateHint":"Sets each reading just above its alarm limit to demonstrate the alert flow.","pred.invalidReading":"Enter a valid non-negative reading for every sensor point","pred.contributions":"Deviation and contribution","pred.contributionsHint":"Contribution = deviation above the warning limit × signal weight","pred.contributionValue":"Contribution −{n} pts","pred.advice":"Recommended action","pred.sensorTrends":"Sensor trends","pred.latestSample":"Latest sample {time}","pred.sensorCurrent":"Now {value} {unit}","pred.threshold":"Warn {warn} · Alarm {alarm} {unit}","pred.alertHigh":"The signal is in the high-risk zone. Prioritize a repair and verify onsite conditions.","pred.alertMedium":"A degradation trend has appeared. Schedule an inspection within 72 hours.","pred.alertLow":"All signals are within a controllable range. Continue planned service.","pred.woTitle":"{mode} · {suffix}","pred.woSuffixPredictive":"predictive repair","pred.woSuffixPreventive":"preventive service","pred.createHigh":"Create predictive repair order","pred.createMedium":"Create predictive repair order","pred.createLow":"Create preventive service order","pred.viewActiveWO":"View active work order","pred.reco.high":"Schedule a shutdown inspection immediately, focus on {mode}, and retest the {signal} trend after replacing the affected parts.","pred.reco.medium":"Arrange an inspection within 72 hours, verify {mode}, and raise {signal} monitoring to once per day.","pred.reco.low":"No intervention is needed now. Continue planned service and keep {signal} under weekly monitoring.","pred.ruleBadge":"Rule-based diagnosis · local computation","pred.detailTitle":"Asset diagnosis","pred.health":"Health","assets.kpi.total":"Total assets","assets.kpi.totalHint":"Across {n} equipment categories","assets.kpi.value":"Original asset value","assets.kpi.valueHint":"Sum of purchase prices","assets.kpi.risk":"High-risk assets","assets.kpi.riskHint":"Prioritize for repair","assets.kpi.health":"Average health","assets.kpi.healthHint":"Based on current sensor readings","assets.search":"Search asset name, ID, model, location, or owner","assets.register":"Register inbound","assets.empty":"No assets yet. Start with inbound receiving.","assets.emptyFilter":"No assets match the current filters","assets.col.asset":"Asset","assets.col.category":"Category","assets.col.location":"Location","assets.col.criticality":"Criticality","assets.col.owner":"Owner","assets.col.health":"Health","assets.col.status":"Status","assets.col.action":"Action","assets.action.detail":"View details","assets.drawerTitle":"Asset details","assets.section.identity":"Asset information","assets.section.sensors":"Live monitoring","assets.section.workorders":"Repair history","assets.field.model":"Model","assets.field.serial":"Serial number","assets.field.manufacturer":"Manufacturer","assets.field.commissioned":"Commissioned","assets.field.purchased":"Purchased","assets.field.warranty":"Warranty ends","assets.field.supplier":"Supplier","assets.field.po":"Purchase order","assets.field.price":"Purchase value","assets.field.lastRepair":"Last repair","assets.statusChange":"Asset status","assets.statusChanged":"Asset status changed to “{status}”","assets.createWO":"Create repair work order","assets.noWorkOrders":"No repair history","assets.noSensors":"No sensor data yet. Collect readings in Predictive maintenance.","assets.warrantyExpired":"Expired","assets.warrantyActive":"In warranty","assets.moreWorkOrders":"{n} more records","inbound.kpi.pending":"Pending acceptance","inbound.kpi.pendingHint":"Awaiting arrival or inspection","inbound.kpi.inspecting":"Inspecting","inbound.kpi.inspectingHint":"Counting, commissioning, and registration","inbound.kpi.stored":"Stored","inbound.kpi.storedHint":"Accepted and added to the ledger","inbound.kpi.value":"Inbound value","inbound.kpi.valueHint":"Total value of accepted equipment","inbound.search":"Search inbound ID, asset, supplier, or purchase order","inbound.register":"Register inbound","inbound.autoHint":"Acceptance automatically creates an asset record and initializes sensor points for its category.","inbound.empty":"No inbound orders yet. Click Register inbound to start.","inbound.emptyFilter":"No inbound orders match the current filters","inbound.col.id":"Inbound order","inbound.col.device":"Equipment","inbound.col.supplier":"Supplier","inbound.col.amount":"Purchase amount","inbound.col.expected":"Expected arrival","inbound.col.status":"Status","inbound.col.actions":"Actions","inbound.start":"Start inspection","inbound.accept":"Accept into stock","inbound.return":"Reject","inbound.viewAsset":"View asset","inbound.confirmReturnTitle":"Return this shipment?","inbound.confirmReturnBody":"Inbound order {id} will be marked as returned and no asset record will be created.","inbound.confirmAcceptTitle":"Accept into stock?","inbound.confirmAcceptBody":"Accepting {name} ({id}) creates its asset record and initializes four sensor points: temperature, vibration, current, and oil.","inbound.returnedToast":"Inbound order returned","inbound.startedToast":"Inspection started. Accept the equipment when verification is complete.","inbound.acceptedToast":"Accepted into stock; asset {id} created","inbound.createdToast":"Inbound order {id} registered","inbound.storedOn":"Stored {date}","inbound.formTitle":"Register inbound equipment","inbound.formSubtitle":"Enter purchase and arrival details to create an order awaiting acceptance.","inbound.formSubmit":"Create inbound order","form.name":"Equipment name","form.namePlaceholder":"e.g. Precision CNC grinder","form.category":"Equipment category","form.categoryPlaceholder":"Select a category","form.model":"Model","form.modelPlaceholder":"e.g. MGK-28","form.manufacturer":"Manufacturer","form.manufacturerPlaceholder":"e.g. Yuhuan CNC","form.serial":"Factory serial number","form.serialPlaceholder":"Optional; generated automatically on acceptance if blank","form.qty":"Quantity","form.supplier":"Supplier","form.supplierPlaceholder":"e.g. Yuhuan CNC Machine Tool","form.po":"Purchase order","form.poPlaceholder":"e.g. PO-2026-1202","form.unitPrice":"Unit purchase price (CNY)","form.expectedDate":"Expected arrival date","form.warehouse":"Storage location","form.warehousePlaceholder":"e.g. Receiving area · Bay 1","form.note":"Arrival notes","form.notePlaceholder":"Packaging, accompanying documents, inspection notes, etc.","parts.kpi.skus":"Part SKUs","parts.kpi.skusHint":"Covering {n} equipment categories","parts.kpi.value":"Inventory value","parts.kpi.valueHint":"Current stock × unit price","parts.kpi.low":"Stock alerts","parts.kpi.lowHint":"Stock at or below safety level","parts.kpi.out":"Out of stock","parts.kpi.outHint":"Reorder immediately","parts.search":"Search part name, code, specification, bin, or supplier","parts.add":"Add spare part","parts.filter.all":"All parts","parts.filter.low":"Stock alerts {n}","parts.empty":"No spare parts yet. Click Add spare part to create stock.","parts.emptyFilter":"No spare parts match the current filters","parts.col.part":"Part","parts.col.applicable":"Used on","parts.col.stock":"Stock / safety","parts.col.price":"Unit price","parts.col.location":"Bin","parts.col.status":"Status","parts.col.actions":"Actions","parts.safetyShort":"Safety {n}","parts.action.stock":"Adjust stock","parts.stockShort":"Stock","parts.addedToast":"Spare part added: {name}","parts.addTitle":"Add spare part","parts.addSubtitle":"Create the part record and opening stock. Safety stock drives replenishment alerts.","parts.addSubmit":"Save spare part","parts.days":"{n} days","form.partName":"Part name","form.partNamePlaceholder":"e.g. Spindle bearing","form.spec":"Specification","form.specPlaceholder":"e.g. 7014CD/P4A","form.applicable":"Applicable equipment category","form.unit":"Unit of measure","form.unitPlaceholder":"e.g. pc / set / drum","form.stock":"Opening stock","form.safetyStock":"Safety stock","form.maxStock":"Maximum stock","form.unitPricePart":"Unit price (CNY)","form.location":"Bin location","form.locationPlaceholder":"e.g. A-01-03","form.leadTime":"Lead time (days)","stock.modalTitle":"Adjust spare-parts stock","stock.modalSubtitle":"Update stock and write an activity record.","stock.current":"Current stock {n} {unit}","stock.safety":"Safety stock {n} {unit}","stock.type.receive":"Receive stock","stock.type.issue":"Issue stock","stock.qty":"Quantity","stock.note":"Note","stock.notePlaceholder":"e.g. Purchase receipt / urgent repair pick","stock.after":"Stock after: {n} {unit}","stock.submitReceive":"Confirm receipt","stock.submitIssue":"Confirm issue","stock.insufficient":"Not enough stock for this issue","stock.invalidQty":"Enter a whole quantity greater than 0","stock.doneReceive":"Received: {name} ×{qty}","stock.doneIssue":"Issued: {name} ×{qty}","repairs.kpi.active":"Active work orders","repairs.kpi.activeHint":"In progress or waiting for parts","repairs.kpi.urgent":"Urgent orders","repairs.kpi.urgentHint":"Open P1 priority","repairs.kpi.monthDone":"Completed in 30 days","repairs.kpi.monthDoneHint":"Closed repair work orders","repairs.kpi.cost":"Repair spend","repairs.kpi.costHint":"Parts issued + external costs","repairs.search":"Search work-order ID, title, asset, or assignee","repairs.create":"New work order","repairs.empty":"No repair work orders yet. Click New work order to start.","repairs.emptyFilter":"No work orders match the current filters","repairs.filter.all":"All","repairs.col.wo":"Work order","repairs.col.asset":"Asset","repairs.col.type":"Type","repairs.col.priority":"Priority","repairs.col.assignee":"Assignee","repairs.col.due":"Due","repairs.col.status":"Status","repairs.col.actions":"Actions","repairs.detail":"Work-order details","repairs.description":"Fault / task description","repairs.timeline":"Activity log","repairs.parts":"Parts issued","repairs.partsEmpty":"No parts issued yet","repairs.addPart":"Issue a part","repairs.partSelect":"Select part","repairs.partQty":"Quantity","repairs.addPartAction":"Issue & deduct","repairs.partConfirmTitle":"Issue part and deduct stock?","repairs.partConfirmBody":"This issues {part} ×{qty} from stock ({before} → {after} {unit}) and adds its cost to the work order.","repairs.partConfirm":"Issue part","repairs.partAddedToast":"Part issued: {name} ×{qty}","repairs.partOut":"Not enough stock. Restock first or reduce the quantity.","repairs.noPartsOption":"No parts available","repairs.cost":"Cost summary","repairs.labor":"Repair hours","repairs.hoursValue":"{n} h","repairs.costParts":"Parts cost","repairs.costLabor":"External cost","repairs.totalCost":"Total","repairs.execute.start":"Start repair","repairs.execute.waiting":"Waiting for parts","repairs.execute.resume":"Resume repair","repairs.execute.complete":"Complete repair","repairs.startToast":"Work order moved to in progress","repairs.waitingToast":"Work order marked waiting for parts","repairs.resumeToast":"Work order resumed","repairs.completedToast":"Work order completed; asset returned to service","repairs.createdToast":"Work order {id} created","repairs.createTitle":"New repair work order","repairs.createSubtitle":"Log a repair or service task. Add parts and advance its status from the details panel.","repairs.createSubmit":"Create work order","repairs.completeTitle":"Complete repair work order","repairs.completeSubtitle":"Record hours, cost, and the resolution. Completing the order returns the asset to running.","repairs.completeSubmit":"Confirm completion","repairs.completeNote":"Repair notes","repairs.completeNotePlaceholder":"Describe the cause, action taken, and restart test result","repairs.completeHours":"Repair hours","repairs.completeCost":"External repair cost (CNY)","repairs.completeError":"Enter valid hours and cost, plus repair notes","repairs.form.title":"Work-order title","repairs.form.titlePlaceholder":"e.g. Investigate spindle noise","repairs.form.asset":"Asset","repairs.form.assetPlaceholder":"Select an asset","repairs.form.type":"Work-order type","repairs.form.priority":"Priority","repairs.form.assignee":"Assignee","repairs.form.assigneePlaceholder":"Optional, e.g. Wang Lei","repairs.form.due":"Due date","repairs.form.description":"Fault / task description","repairs.form.descriptionPlaceholder":"Describe the symptoms, inspection scope, or service required","repairs.overdue":"{n} days overdue","repairs.dueToday":"Due today","repairs.dueIn":"Due in {n} days","repairs.fromPlan":"From service plan {id}","repairs.field.created":"Created","repairs.field.completed":"Completed","repairs.field.plan":"Service plan","repairs.createdBy":"Created by","repairs.event.created":"Work order created","repairs.event.started":"Repair started","repairs.event.waiting_parts":"Marked waiting for parts","repairs.event.resumed":"Repair resumed","repairs.event.completed":"Repair completed","repairs.event.part_added":"Part issued: {part} ×{qty}","plan.overdue":"{n} days overdue","plan.today":"Due today","plan.tomorrow":"Due tomorrow","plan.inDays":"In {n} days","plan.arrangeTitle":"Create a preventive work order from this plan","plan.notFound":"Service plan no longer exists","activity.inboundCreated":"Registered inbound order {id}","activity.inboundStarted":"Started inspection of inbound order {id}","activity.inboundStored":"Stored equipment: {name} ({id})","activity.inboundReturned":"Returned inbound order {id}","activity.woCreated":"New work order {id}: {title}","activity.woStarted":"Started repair work order {id}","activity.woWaiting":"Work order {id} is waiting for parts","activity.woResumed":"Work order {id} resumed","activity.woCompleted":"Completed work order {id}","activity.woPartAdded":"Work order {id} issued {part} ×{qty}","activity.partReceived":"Received spare part: {name} ×{qty}","activity.partIssued":"Issued spare part: {name} ×{qty}","activity.partCreated":"Added spare part: {name}","activity.readingCollected":"Updated sensor readings for {asset}","activity.assetStatus":"Changed {asset} status to “{status}”","time.justNow":"Just now","time.minutesAgo":"{n} min ago","time.hoursAgo":"{n} h ago","time.yesterday":"Yesterday","time.daysAgo":"{n} days ago"}};

    const CATEGORY_CODES = [
      'cnc-machining', 'injection', 'robotics', 'power', 'cutting',
      'welding', 'logistics', 'cnc-lathe', 'warehousing',
    ];
    const ASSET_STATUSES = ['running', 'standby', 'maintenance', 'fault', 'inbound'];
    const INBOUND_STATUSES = ['pending', 'inspecting', 'stored', 'returned'];
    const WO_STATUSES = ['open', 'in_progress', 'waiting_parts', 'completed'];
    const WO_TYPES = ['corrective', 'preventive', 'predictive', 'inspection'];
    const WO_PRIORITIES = ['P1', 'P2', 'P3'];
    const SENSOR_TYPES = ['temperature', 'vibration', 'current', 'oil'];
    const SENSOR_WEIGHTS = { temperature: 24, vibration: 30, current: 16, oil: 20 };
    const RIPPLE_PATTERN = [0.2, -0.35, 0.45, -0.15, 0.3, -0.4, 0.25, -0.2, 0.35, 0];
    const FAILURE_MODES = {
      'cnc-machining': '主轴轴承磨损',
      injection: '液压系统泄漏',
      robotics: '减速机润滑劣化',
      power: '轴承过热',
      cutting: '光学镜片污染',
      welding: '输出光纤端面污染',
      logistics: '驱动电机磨损',
      'cnc-lathe': '导轨润滑不足',
      warehousing: '行走机构磨损',
    };
    const SENSOR_CATALOG = {
      'cnc-machining': {
        temperature: { warn: 70, alarm: 85, unit: '°C', baseline: 58 },
        vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.2 },
        current: { warn: 28, alarm: 35, unit: 'A', baseline: 19 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.6 },
      },
      injection: {
        temperature: { warn: 70, alarm: 85, unit: '°C', baseline: 58 },
        vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.3 },
        current: { warn: 42, alarm: 54, unit: 'A', baseline: 32 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.9 },
      },
      robotics: {
        temperature: { warn: 70, alarm: 82, unit: '°C', baseline: 58 },
        vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.2 },
        current: { warn: 24, alarm: 30, unit: 'A', baseline: 17.5 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.6 },
      },
      power: {
        temperature: { warn: 78, alarm: 90, unit: '°C', baseline: 64 },
        vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.4 },
        current: { warn: 100, alarm: 125, unit: 'A', baseline: 80 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.6 },
      },
      cutting: {
        temperature: { warn: 42, alarm: 52, unit: '°C', baseline: 33 },
        vibration: { warn: 3.2, alarm: 4.8, unit: 'mm/s', baseline: 1.8 },
        current: { warn: 18, alarm: 24, unit: 'A', baseline: 13 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3 },
      },
      welding: {
        temperature: { warn: 45, alarm: 55, unit: '°C', baseline: 36 },
        vibration: { warn: 3.2, alarm: 4.8, unit: 'mm/s', baseline: 1.8 },
        current: { warn: 20, alarm: 26, unit: 'A', baseline: 14 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3 },
      },
      logistics: {
        temperature: { warn: 65, alarm: 78, unit: '°C', baseline: 54 },
        vibration: { warn: 3.8, alarm: 5.5, unit: 'mm/s', baseline: 2.4 },
        current: { warn: 60, alarm: 74, unit: 'A', baseline: 50 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.7 },
      },
      'cnc-lathe': {
        temperature: { warn: 65, alarm: 78, unit: '°C', baseline: 52 },
        vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2 },
        current: { warn: 22, alarm: 28, unit: 'A', baseline: 16 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 4.2 },
      },
      warehousing: {
        temperature: { warn: 65, alarm: 78, unit: '°C', baseline: 54 },
        vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.2 },
        current: { warn: 22, alarm: 28, unit: 'A', baseline: 16.5 },
        oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 4.2 },
      },
    };

    let localSequence = 0;
    function uid(prefix) {
      localSequence += 1;
      return `${prefix}-${Date.now().toString(36)}-${localSequence.toString(36)}`;
    }
    function pad(value, length) {
      return String(value).padStart(length, '0');
    }
    function startOfDay(ts) {
      const d = new Date(ts);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    }
    function addDays(ts, days) {
      const d = new Date(ts);
      d.setDate(d.getDate() + days);
      return d.getTime();
    }
    function dateKey(ts) {
      const d = new Date(ts);
      return `${d.getFullYear()}-${pad(d.getMonth() + 1, 2)}-${pad(d.getDate(), 2)}`;
    }
    function compactDate(ts) {
      return dateKey(ts).replace(/-/g, '');
    }
    function parseDateInput(value) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
      if (!match) return null;
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const d = new Date(year, month - 1, day, 12, 0, 0, 0);
      if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
      return d.getTime();
    }
    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }
    function round(value, digits = 1) {
      const factor = 10 ** digits;
      return Math.round(value * factor) / factor;
    }
    function asFiniteNumber(value) {
      if (value === '' || value === null || value === undefined) return null;
      const n = Number(value);
      return Number.isFinite(n) ? n : null;
    }
    function localeTagFor(active) {
      return active === 'zh' ? 'zh-CN' : active === 'en' ? 'en-US' : active || 'en-US';
    }
    function formatDate(ts, localeTag) {
      if (!Number.isFinite(ts)) return '—';
      return new Intl.DateTimeFormat(localeTag, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(ts);
    }
    function formatDateTime(ts, localeTag) {
      if (!Number.isFinite(ts)) return '—';
      return new Intl.DateTimeFormat(localeTag, {
        month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
      }).format(ts);
    }
    function formatMonthShort(ts, localeTag) {
      return new Intl.DateTimeFormat(localeTag, { month: 'short' }).format(ts);
    }
    function formatMoney(value, localeTag, compact = false) {
      const n = Number.isFinite(value) ? value : 0;
      try {
        return new Intl.NumberFormat(localeTag, {
          style: 'currency', currency: 'CNY', notation: compact ? 'compact' : 'standard',
          maximumFractionDigits: compact ? 1 : 0, minimumFractionDigits: 0,
        }).format(n);
      } catch (error) {
        return `¥${Math.round(n).toLocaleString('en-US')}`;
      }
    }
    function initials(text) {
      const t = String(text || '').trim();
      return t.slice(0, 2) || '—';
    }
    function nextNumber(list, regex) {
      let max = 0;
      for (const item of list || []) {
        const match = regex.exec(String(item.id || ''));
        if (match) max = Math.max(max, Number(match[1]));
      }
      return max + 1;
    }
    function nextAssetId(assets) {
      return `EQ-${pad(nextNumber(assets, /^EQ-(\d+)$/), 4)}`;
    }
    function nextPartId(parts) {
      return `SP-${pad(nextNumber(parts, /^SP-(\d+)$/), 3)}`;
    }
    function nextDatedId(prefix, list, now, width = 3) {
      const token = compactDate(now);
      const regex = new RegExp(`^${prefix}-${token}-(\\d+)$`);
      let max = 0;
      for (const item of list || []) {
        const match = regex.exec(String(item.id || ''));
        if (match) max = Math.max(max, Number(match[1]));
      }
      return `${prefix}-${token}-${pad(max + 1, width)}`;
    }

    function makeSensors(assetId, category, now, overrides = {}, options = {}) {
      const catalog = SENSOR_CATALOG[category] || SENSOR_CATALOG['cnc-machining'];
      const count = options.count || 10;
      const intervalDays = options.intervalDays || 7;
      return SENSOR_TYPES.map((type) => {
        const base = catalog[type];
        const custom = overrides[type] || {};
        const current = custom.current ?? base.baseline;
        const slope = custom.slope ?? 0;
        const ripple = custom.ripple ?? 0;
        const digits = type === 'vibration' ? 2 : 1;
        const trend = Array.from({ length: count }, (_, index) => {
          const ageSteps = count - 1 - index;
          const wave = index === count - 1 ? 0 : ripple * (RIPPLE_PATTERN[index % RIPPLE_PATTERN.length] || 0);
          return {
            at: addDays(now, -ageSteps * intervalDays),
            value: round(Math.max(0, current - slope * ageSteps + wave), digits),
          };
        });
        return {
          id: `${assetId}-${type}`,
          assetId,
          type,
          unit: custom.unit || base.unit,
          warn: custom.warn ?? base.warn,
          alarm: custom.alarm ?? base.alarm,
          trend,
        };
      });
    }

    function latestReading(sensor) {
      const last = sensor && sensor.trend && sensor.trend.length ? sensor.trend[sensor.trend.length - 1] : null;
      return last ? Number(last.value) : null;
    }

    function median(values) {
      if (!values.length) return 0;
      const sorted = [...values].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    }

    function degradationSlope(trend) {
      if (!trend || trend.length < 2) return 0;
      const points = trend.slice(-8);
      const slopes = [];
      for (let i = 1; i < points.length; i += 1) {
        const dtDays = (points[i].at - points[i - 1].at) / DAY;
        if (dtDays >= 0.5) slopes.push((points[i].value - points[i - 1].value) / dtDays);
      }
      return slopes.length ? median(slopes) : 0;
    }

    function analyzeAsset(asset, sensors, now) {
      const list = Array.isArray(sensors) ? sensors : [];
      const contributions = [];
      let penalty = 0;
      let anyAlarm = false;
      let anyWarning = false;
      for (const sensor of list) {
        const value = latestReading(sensor);
        if (value === null) continue;
        const span = sensor.alarm - sensor.warn;
        const rawRatio = span > 0 ? (value - sensor.warn) / span : (value >= sensor.alarm ? 1.3 : 0);
        const severity = clamp(rawRatio, 0, 1.3);
        const weight = SENSOR_WEIGHTS[sensor.type] || 10;
        const cost = Math.max(0, severity) * weight;
        penalty += cost;
        if (value >= sensor.alarm) anyAlarm = true;
        if (value >= sensor.warn) anyWarning = true;
        contributions.push({
          type: sensor.type,
          value,
          warn: sensor.warn,
          alarm: sensor.alarm,
          unit: sensor.unit,
          ratio: rawRatio,
          severity,
          weight,
          cost,
          sensor,
        });
      }
      contributions.sort((a, b) => b.cost - a.cost || b.ratio - a.ratio || SENSOR_TYPES.indexOf(a.type) - SENSOR_TYPES.indexOf(b.type));
      const health = Math.round(clamp(100 - penalty, 12, 100));
      let rulDays = null;
      for (const sensor of list) {
        const value = latestReading(sensor);
        if (value === null) continue;
        if (value >= sensor.alarm) {
          rulDays = 0;
          break;
        }
        const slope = degradationSlope(sensor.trend);
        if (slope > 0.0005) {
          const days = (sensor.alarm - value) / slope;
          if (days >= 0) rulDays = rulDays === null ? days : Math.min(rulDays, days);
        }
      }
      if (rulDays === null) {
        rulDays = list.length === 0 ? 240 : health >= 90 ? 220 : health >= 80 ? 150 : health >= 65 ? 75 : 40;
      }
      rulDays = Math.round(clamp(rulDays, 0, 365));
      let risk = 'low';
      if (asset.status === 'fault' || anyAlarm || health < 55 || rulDays <= 14) risk = 'high';
      else if (health < 80 || rulDays <= 35 || anyWarning) risk = 'medium';
      const primary = contributions.find((item) => item.cost > 0)
        || [...contributions].sort((a, b) => (b.value / (b.alarm || 1)) - (a.value / (a.alarm || 1)))[0]
        || null;
      const longestTrend = list.reduce((max, sensor) => Math.max(max, sensor.trend ? sensor.trend.length : 0), 0);
      const confidence = list.length === 0
        ? 0
        : Math.round(clamp(55 + list.length * 5 + Math.min(longestTrend, 16) * 2 + (anyWarning ? 3 : 0), 60, 97));
      return {
        assetId: asset.id,
        health,
        risk,
        rulDays,
        confidence,
        contributions,
        primary,
        signalType: primary ? primary.type : null,
        failureMode: asset.failureMode || FAILURE_MODES[asset.category] || '设备劣化',
        latestAt: list.reduce((max, sensor) => {
          const last = sensor.trend && sensor.trend.length ? sensor.trend[sensor.trend.length - 1] : null;
          return last ? Math.max(max, last.at) : max;
        }, 0),
      };
    }

    function computeAnalytics(state, now = Date.now()) {
      const sensorsByAsset = new Map();
      for (const sensor of state.sensors || []) {
        if (!sensorsByAsset.has(sensor.assetId)) sensorsByAsset.set(sensor.assetId, []);
        sensorsByAsset.get(sensor.assetId).push(sensor);
      }
      const analysisByAsset = new Map();
      const analyses = (state.assets || []).map((asset) => {
        const result = analyzeAsset(asset, sensorsByAsset.get(asset.id) || [], now);
        analysisByAsset.set(asset.id, result);
        return result;
      });
      const riskCounts = { high: 0, medium: 0, low: 0 };
      for (const item of analyses) riskCounts[item.risk] += 1;
      const sortedAnalyses = [...analyses].sort((a, b) => {
        const order = { high: 0, medium: 1, low: 2 };
        return order[a.risk] - order[b.risk] || a.health - b.health || a.assetId.localeCompare(b.assetId);
      });
      const avgHealth = analyses.length
        ? Math.round(analyses.reduce((sum, item) => sum + item.health, 0) / analyses.length)
        : 0;
      const assetCounts = {};
      for (const status of ASSET_STATUSES) assetCounts[status] = 0;
      for (const asset of state.assets || []) assetCounts[asset.status] = (assetCounts[asset.status] || 0) + 1;
      const availability = state.assets.length
        ? Math.round(((assetCounts.running + assetCounts.standby) / state.assets.length) * 100)
        : 0;
      const assetValue = state.assets.reduce((sum, asset) => sum + (Number(asset.purchasePrice) || 0), 0);
      const activeWorkOrders = state.workOrders.filter((wo) => wo.status !== 'completed');
      const woCounts = {};
      for (const status of WO_STATUSES) woCounts[status] = 0;
      for (const wo of state.workOrders) woCounts[wo.status] = (woCounts[wo.status] || 0) + 1;
      const p1Active = activeWorkOrders.filter((wo) => wo.priority === 'P1').length;
      const lowStockParts = state.parts
        .filter((part) => part.stock <= part.safetyStock)
        .sort((a, b) => (a.stock / Math.max(1, a.safetyStock)) - (b.stock / Math.max(1, b.safetyStock)) || a.id.localeCompare(b.id));
      const outOfStock = state.parts.filter((part) => part.stock <= 0).length;
      const partsValue = state.parts.reduce((sum, part) => sum + part.stock * part.unitPrice, 0);
      const partsByCategory = new Set(state.parts.flatMap((part) => part.applicableCategories || []).filter((c) => c !== 'general'));
      const monthAgo = now - 30 * DAY;
      const completedMonth = state.workOrders.filter((wo) => wo.status === 'completed' && wo.completedAt >= monthAgo).length;
      const repairCost = state.workOrders.reduce((sum, wo) => sum + workOrderCost(wo, state.parts), 0);
      return {
        sensorsByAsset,
        analysisByAsset,
        analyses,
        sortedAnalyses,
        riskCounts,
        avgHealth,
        assetCounts,
        availability,
        assetValue,
        activeWorkOrders,
        woCounts,
        p1Active,
        lowStockParts,
        outOfStock,
        partsValue,
        partsByCategory,
        completedMonth,
        repairCost,
        sensorPoints: state.sensors.length,
      };
    }

    function workOrderCost(wo, parts) {
      let partsCost = 0;
      for (const used of wo.parts || []) {
        const part = parts.find((item) => item.id === used.partId);
        if (part) partsCost += part.unitPrice * used.qty;
      }
      return partsCost + (Number(wo.laborCost) || 0);
    }

    function stockStatus(part) {
      if (part.stock <= 0) return 'out';
      if (part.stock <= part.safetyStock) return 'low';
      return 'ok';
    }

    function assetTone(status) {
      return { running: 'success', standby: 'accent', maintenance: 'warn', fault: 'danger', inbound: 'neutral' }[status] || 'neutral';
    }
    function inboundTone(status) {
      return { pending: 'neutral', inspecting: 'warn', stored: 'success', returned: 'danger' }[status] || 'neutral';
    }
    function woTone(status) {
      return { open: 'accent', in_progress: 'warn', waiting_parts: 'danger', completed: 'success' }[status] || 'neutral';
    }
    function stockTone(status) {
      return { ok: 'success', low: 'warn', out: 'danger' }[status] || 'neutral';
    }
    function riskTone(risk) {
      return { high: 'danger', medium: 'warn', low: 'success' }[risk] || 'neutral';
    }
    function priorityTone(priority) {
      return { P1: 'danger', P2: 'warn', P3: 'neutral' }[priority] || 'neutral';
    }
    function criticalityTone(level) {
      return { A: 'danger', B: 'warn', C: 'neutral' }[level] || 'neutral';
    }
    function rulText(analysis, t) {
      if (analysis.rulDays <= 0) return t('pred.reached');
      if (analysis.rulDays > 180) return t('pred.stable');
      return t('pred.days', { n: analysis.rulDays });
    }
    function dueLabel(ts, now, t, prefix = 'plan') {
      const days = Math.round((startOfDay(ts) - startOfDay(now)) / DAY);
      if (days < 0) return t(`${prefix}.overdue`, { n: -days });
      if (prefix === 'plan') {
        if (days === 0) return t('plan.today');
        if (days === 1) return t('plan.tomorrow');
        return t('plan.inDays', { n: days });
      }
      if (days === 0) return t('repairs.dueToday');
      return t('repairs.dueIn', { n: days });
    }
    function relativeTime(ts, now, t, localeTag) {
      const diff = Math.max(0, now - ts);
      if (diff < 60 * 1000) return t('time.justNow');
      if (diff < 60 * 60 * 1000) return t('time.minutesAgo', { n: Math.floor(diff / 60000) });
      if (diff < DAY) return t('time.hoursAgo', { n: Math.floor(diff / 3600000) });
      if (diff < 2 * DAY) return t('time.yesterday');
      if (diff < 7 * DAY) return t('time.daysAgo', { n: Math.floor(diff / DAY) });
      return formatDateTime(ts, localeTag);
    }

    function seedState(now = Date.now()) {
      const assets = [
        {
          id: 'EQ-0101', name: '五轴加工中心 #1', category: 'cnc-machining', model: 'DMU 50 eVo',
          manufacturer: 'DMG MORI', serialNumber: 'DMU50-2022-0417', location: '一号车间 · A 线',
          criticality: 'A', status: 'running', owner: '李强', supplier: '德马吉森精机（上海）',
          poNumber: 'PO-2024-0318', purchasePrice: 1280000, purchaseAgo: 620, commissionAgo: 590,
          warrantyDays: 730, failureMode: '主轴轴承磨损', lastRepairAgo: 86,
        },
        {
          id: 'EQ-0102', name: '注塑机 #1', category: 'injection', model: 'MA 1600III',
          manufacturer: '海天塑机', serialNumber: 'HT1600-2211-086', location: '二号车间 · B 线',
          criticality: 'A', status: 'running', owner: '赵敏', supplier: '海天塑机集团',
          poNumber: 'PO-2023-1104', purchasePrice: 630000, purchaseAgo: 800, commissionAgo: 770,
          warrantyDays: 730, failureMode: '液压系统泄漏', lastRepairAgo: 122,
        },
        {
          id: 'EQ-0103', name: '六轴焊接机器人', category: 'robotics', model: 'M-20iD/25',
          manufacturer: 'FANUC', serialNumber: 'FANUC-20ID-9931', location: '焊装车间 · 3 号工位',
          criticality: 'A', status: 'maintenance', owner: '孙浩', supplier: '发那科机器人',
          poNumber: 'PO-2024-0821', purchasePrice: 480000, purchaseAgo: 530, commissionAgo: 500,
          warrantyDays: 730, failureMode: '减速机润滑劣化', lastRepairAgo: 65,
        },
        {
          id: 'EQ-0104', name: '螺杆式空压机', category: 'power', model: 'GA 90 VSD+',
          manufacturer: '阿特拉斯·科普柯', serialNumber: 'GA90-2020-114', location: '动力站 · 空压机房',
          criticality: 'B', status: 'running', owner: '周凯', supplier: '阿特拉斯·科普柯',
          poNumber: 'PO-2022-0719', purchasePrice: 320000, purchaseAgo: 920, commissionAgo: 890,
          warrantyDays: 730, failureMode: '主机轴承过热', lastRepairAgo: 155,
        },
        {
          id: 'EQ-0105', name: '光纤激光切割机', category: 'cutting', model: 'OPTIPLEX 3015',
          manufacturer: 'Mazak', serialNumber: 'OP3015-0619-230', location: '一号车间 · 激光切割区',
          criticality: 'B', status: 'standby', owner: '陈晨', supplier: '马扎克（中国）',
          poNumber: 'PO-2024-1006', purchasePrice: 1950000, purchaseAgo: 430, commissionAgo: 400,
          warrantyDays: 730, failureMode: '聚焦镜片污染', lastRepairAgo: 18,
        },
        {
          id: 'EQ-0106', name: '电动平衡重叉车', category: 'logistics', model: 'CPD30-XAJ',
          manufacturer: '杭叉集团', serialNumber: 'HC-CPD30-2301', location: '成品库 · 1 号通道',
          criticality: 'C', status: 'running', owner: '刘洋', supplier: '杭叉集团',
          poNumber: 'PO-2025-0212', purchasePrice: 85000, purchaseAgo: 710, commissionAgo: 680,
          warrantyDays: 730, failureMode: '驱动电机碳刷磨损', lastRepairAgo: 96,
        },
        {
          id: 'EQ-0107', name: '数控车床', category: 'cnc-lathe', model: 'CK6150',
          manufacturer: '沈阳机床', serialNumber: 'SY-CK6150-2019-092', location: '二号车间 · 车削区',
          criticality: 'B', status: 'standby', owner: '王磊', supplier: '沈阳机床',
          poNumber: 'PO-2022-0308', purchasePrice: 185000, purchaseAgo: 1220, commissionAgo: 1190,
          warrantyDays: 730, failureMode: '导轨润滑不足', lastRepairAgo: 7,
        },
        {
          id: 'EQ-0108', name: '堆垛机 #1', category: 'warehousing', model: 'SRM-12',
          manufacturer: '今天国际', serialNumber: 'SRM12-2023-007', location: '成品库 · 堆垛机巷道',
          criticality: 'A', status: 'running', owner: '刘洋', supplier: '今天国际物流',
          poNumber: 'PO-2025-1120', purchasePrice: 560000, purchaseAgo: 340, commissionAgo: 310,
          warrantyDays: 730, failureMode: '行走轮磨损', lastRepairAgo: 42,
        },
        {
          id: 'EQ-0109', name: '工业冷水机组', category: 'power', model: 'HRS-120',
          manufacturer: '开利', serialNumber: 'CAR-HRS120-2405', location: '动力站 · 制冷机房',
          criticality: 'B', status: 'fault', owner: '周凯', supplier: '开利空调',
          poNumber: 'PO-2023-0726', purchasePrice: 260000, purchaseAgo: 1120, commissionAgo: 1090,
          warrantyDays: 730, failureMode: '冷凝器结垢过热', lastRepairAgo: 190,
        },
        {
          id: 'EQ-0110', name: '激光焊接机', category: 'welding', model: 'HW-3000',
          manufacturer: '大族激光', serialNumber: 'HANS-HW3000-2412', location: '二号车间 · 激光焊接工位',
          criticality: 'B', status: 'standby', owner: '李强', supplier: '大族激光',
          poNumber: 'PO-2026-1108', purchasePrice: 520000, purchaseAgo: 100, commissionAgo: 3,
          warrantyDays: 730, failureMode: '输出光纤端面污染', lastRepairAgo: null,
        },
      ].map(({ purchaseAgo, commissionAgo, warrantyDays, lastRepairAgo, ...rest }) => {
        const purchaseDate = addDays(now, -purchaseAgo);
        const commissionDate = addDays(now, -commissionAgo);
        return {
          ...rest,
          purchaseDate,
          commissionDate,
          inboundAt: commissionDate,
          warrantyUntil: addDays(commissionDate, warrantyDays),
          lastRepairAt: lastRepairAgo === null || lastRepairAgo === undefined ? null : addDays(now, -lastRepairAgo),
          createdAt: purchaseDate,
        };
      });

      const sensorOverrides = {
        'EQ-0101': {
          temperature: { current: 76.5, slope: 0.8, ripple: 0.25 },
          vibration: { current: 5.42, slope: 0.18, ripple: 0.04 },
          current: { current: 29.6, slope: 0.35, ripple: 0.25 },
          oil: { current: 5.4, slope: 0.05, ripple: 0.1 },
        },
        'EQ-0102': {
          temperature: { current: 75, slope: 0.35, ripple: 0.2 },
          vibration: { current: 3.1, slope: 0.08, ripple: 0.03 },
          current: { current: 38.5, slope: 0.15, ripple: 0.2 },
          oil: { current: 8.6, slope: 0.15, ripple: 0.05 },
        },
        'EQ-0103': {
          temperature: { current: 73, slope: 0.2, ripple: 0.2 },
          vibration: { current: 4.8, slope: 0.35, ripple: 0.04 },
          current: { current: 22.3, slope: 0.08, ripple: 0.1 },
          oil: { current: 6.4, slope: 0.06, ripple: 0.05 },
        },
        'EQ-0104': {
          temperature: { current: 88.8, slope: 0.35, ripple: 0.25 },
          vibration: { current: 2.8, slope: 0.03, ripple: 0.03 },
          current: { warn: 135, alarm: 155, current: 131, slope: 0.4, ripple: 0.3 },
          oil: { current: 3.6, slope: 0.03, ripple: 0.05 },
        },
        'EQ-0105': {
          temperature: { current: 38.6, slope: 0.08, ripple: 0.15 },
          vibration: { current: 2.1, slope: 0.02, ripple: 0.02 },
          current: { current: 14.2, slope: 0.03, ripple: 0.1 },
          oil: { current: 3.1, slope: 0.02, ripple: 0.04 },
        },
        'EQ-0106': {
          temperature: { current: 61.2, slope: 0.12, ripple: 0.15 },
          vibration: { current: 2.8, slope: 0.04, ripple: 0.03 },
          current: { current: 68.5, slope: 0.2, ripple: 0.2 },
          oil: { current: 4.1, slope: 0.03, ripple: 0.05 },
        },
        'EQ-0107': {
          temperature: { current: 58.2, slope: 0.05, ripple: 0.12 },
          vibration: { current: 2.5, slope: 0.02, ripple: 0.02 },
          current: { current: 19.1, slope: 0.04, ripple: 0.1 },
          oil: { current: 5.2, slope: 0.04, ripple: 0.05 },
        },
        'EQ-0108': {
          temperature: { current: 62.4, slope: 0.12, ripple: 0.15 },
          vibration: { current: 4.55, slope: 0.2, ripple: 0.03 },
          current: { current: 20.2, slope: 0.05, ripple: 0.1 },
          oil: { current: 5.1, slope: 0.05, ripple: 0.04 },
        },
        'EQ-0109': {
          temperature: { warn: 85, alarm: 95, current: 96, slope: 0.45, ripple: 0.2 },
          vibration: { warn: 3.8, alarm: 5, current: 4.1, slope: 0.1, ripple: 0.03 },
          current: { warn: 48, alarm: 58, current: 54, slope: 0.4, ripple: 0.2 },
          oil: { current: 4.2, slope: 0.06, ripple: 0.05 },
        },
        'EQ-0110': {
          temperature: { current: 41.2, slope: 0.06, ripple: 0.12 },
          vibration: { current: 2.0, slope: 0.02, ripple: 0.02 },
          current: { current: 15.8, slope: 0.04, ripple: 0.08 },
          oil: { current: 3.0, slope: 0.02, ripple: 0.04 },
        },
      };
      const sensors = assets.flatMap((asset) => makeSensors(asset.id, asset.category, now, sensorOverrides[asset.id] || {}));

      const inspectingId = `RK-${compactDate(addDays(now, -2))}-001`;
      const pendingId = `RK-${compactDate(now)}-001`;
      const storedId = `RK-${compactDate(addDays(now, -5))}-001`;
      const inbound = [
        {
          id: pendingId, name: '精密数控磨床', category: 'cnc-machining', model: 'MGK-28',
          manufacturer: '宇环数控', serialNumber: '', qty: 1, unitPrice: 286000,
          supplier: '宇环数控机床', poNumber: 'PO-2026-1202', expectedAt: addDays(now, 2),
          status: 'pending', warehouse: '待验收区 · 1 号位', inspector: '', note: '采购订单已提货，预计两日后到厂，请提前准备验收工装与水平仪。',
          createdAt: addDays(now, 0) - 3 * 60 * 60 * 1000, storedAt: null, returnedAt: null, assetId: null,
        },
        {
          id: inspectingId, name: '协作机器人码垛单元', category: 'robotics', model: 'UR10e + 码垛夹具',
          manufacturer: '优傲机器人', serialNumber: 'UR10E-2026-1182', qty: 1, unitPrice: 238000,
          supplier: '优傲机器人', poNumber: 'PO-2026-1126', expectedAt: addDays(now, -1),
          status: 'inspecting', warehouse: '待验收区 · 2 号位', inspector: '李强', note: '已开箱清点，等待验证负载、节拍与安全联锁。',
          createdAt: addDays(now, -2), storedAt: null, returnedAt: null, assetId: null,
        },
        {
          id: storedId, name: '激光焊接机', category: 'welding', model: 'HW-3000',
          manufacturer: '大族激光', serialNumber: 'HANS-HW3000-2412', qty: 1, unitPrice: 520000,
          supplier: '大族激光', poNumber: 'PO-2026-1108', expectedAt: addDays(now, -4),
          status: 'stored', warehouse: '二号车间 · 激光焊接工位', inspector: '李强', note: '到货外观完好，随附合格证与出厂检测报告。',
          createdAt: addDays(now, -5), storedAt: addDays(now, -3), returnedAt: null, assetId: 'EQ-0110',
        },
      ];

      const parts = [
        {
          id: 'SP-001', name: '主轴轴承', spec: '7014CD/P4A', applicableCategories: ['cnc-machining'],
          stock: 4, safetyStock: 2, maxStock: 8, unit: '套', unitPrice: 1850, location: 'A-01-03',
          supplier: '舍弗勒贸易', leadTimeDays: 7,
        },
        {
          id: 'SP-002', name: '主轴拉刀爪', spec: 'BT40-45°', applicableCategories: ['cnc-machining'],
          stock: 1, safetyStock: 2, maxStock: 4, unit: '件', unitPrice: 620, location: 'A-01-04',
          supplier: '德马吉森精机', leadTimeDays: 15,
        },
        {
          id: 'SP-003', name: '液压油滤芯', spec: 'HP-135', applicableCategories: ['injection', 'power'],
          stock: 12, safetyStock: 6, maxStock: 20, unit: '件', unitPrice: 210, location: 'B-02-01',
          supplier: '海天塑机集团', leadTimeDays: 5,
        },
        {
          id: 'SP-004', name: '抗磨液压油', spec: '46# · 18L', applicableCategories: ['injection', 'power'],
          stock: 18, safetyStock: 10, maxStock: 30, unit: '桶', unitPrice: 680, location: 'B-02-02',
          supplier: '长城润滑油', leadTimeDays: 3,
        },
        {
          id: 'SP-005', name: '机器人减速机润滑脂', spec: 'W-2360 · 1kg', applicableCategories: ['robotics'],
          stock: 2, safetyStock: 3, maxStock: 6, unit: '罐', unitPrice: 420, location: 'C-01-02',
          supplier: '发那科机器人', leadTimeDays: 10,
        },
        {
          id: 'SP-006', name: '空压机空气滤芯', spec: '1613-8721', applicableCategories: ['power'],
          stock: 3, safetyStock: 2, maxStock: 6, unit: '只', unitPrice: 560, location: 'C-02-01',
          supplier: '阿特拉斯·科普柯', leadTimeDays: 6,
        },
        {
          id: 'SP-007', name: '冷凝器端盖密封垫', spec: 'HRS-120-G', applicableCategories: ['power'],
          stock: 0, safetyStock: 2, maxStock: 4, unit: '件', unitPrice: 150, location: 'C-02-03',
          supplier: '开利空调', leadTimeDays: 12,
        },
        {
          id: 'SP-008', name: '激光聚焦镜片', spec: 'D30 · f=150', applicableCategories: ['cutting'],
          stock: 2, safetyStock: 1, maxStock: 4, unit: '片', unitPrice: 2350, location: 'D-01-01',
          supplier: '马扎克（中国）', leadTimeDays: 20,
        },
        {
          id: 'SP-009', name: '叉车驱动电机碳刷', spec: 'DC-48V', applicableCategories: ['logistics'],
          stock: 8, safetyStock: 4, maxStock: 12, unit: '套', unitPrice: 180, location: 'E-01-02',
          supplier: '杭叉集团', leadTimeDays: 5,
        },
        {
          id: 'SP-010', name: '堆垛机行走轮', spec: 'SRM-12-W', applicableCategories: ['warehousing'],
          stock: 1, safetyStock: 2, maxStock: 4, unit: '件', unitPrice: 1680, location: 'E-02-01',
          supplier: '今天国际物流', leadTimeDays: 18,
        },
        {
          id: 'SP-011', name: '导轨润滑油', spec: 'L-G32 · 18L', applicableCategories: ['cnc-lathe', 'cnc-machining'],
          stock: 20, safetyStock: 8, maxStock: 24, unit: '桶', unitPrice: 360, location: 'B-03-01',
          supplier: '壳牌工业润滑油', leadTimeDays: 4,
        },
        {
          id: 'SP-012', name: '交流接触器', spec: 'LC1D40 · 40A', applicableCategories: ['general'],
          stock: 6, safetyStock: 3, maxStock: 10, unit: '个', unitPrice: 320, location: 'A-03-01',
          supplier: '施耐德电气', leadTimeDays: 5,
        },
      ];

      const timeline = (items) => items.map((item, index) => ({
        id: `tl-seed-${uid('x')}-${index}`,
        ...item,
      }));
      const workOrders = [
        {
          id: `WO-${compactDate(addDays(now, -1))}-001`, title: '注塑机液压油渗漏检查', assetId: 'EQ-0102',
          type: 'inspection', priority: 'P2', status: 'open', assignee: '赵敏',
          createdAt: addDays(now, -1), dueAt: addDays(now, 2),
          description: '巡检发现液压站底部有轻微油迹，需检查管路接头与油缸密封，并确认油位是否持续下降。',
          parts: [], laborHours: null, laborCost: 0, completionNote: '', completedAt: null, planId: null,
          timeline: timeline([{ at: addDays(now, -1), code: 'created', actor: 'system', data: {} }]),
        },
        {
          id: `WO-${compactDate(addDays(now, -2))}-001`, title: '焊接机器人 J3 轴异响排查', assetId: 'EQ-0103',
          type: 'corrective', priority: 'P2', status: 'in_progress', assignee: '孙浩',
          createdAt: addDays(now, -2), dueAt: addDays(now, 1),
          description: 'J3 轴回零过程中出现周期性异响并伴随轻微抖动，需检查减速机润滑与轴承间隙。',
          parts: [], laborHours: null, laborCost: 0, completionNote: '', completedAt: null, planId: null,
          timeline: timeline([
            { at: addDays(now, -2), code: 'created', actor: 'system', data: {} },
            { at: addDays(now, -1), code: 'started', actor: '孙浩', data: {} },
          ]),
        },
        {
          id: `WO-${compactDate(addDays(now, -3))}-001`, title: '冷水机组高温停机抢修', assetId: 'EQ-0109',
          type: 'corrective', priority: 'P1', status: 'waiting_parts', assignee: '周凯',
          createdAt: addDays(now, -3), dueAt: addDays(now, 0),
          description: '排气温度升至 96°C 触发高温停机，初判冷凝器端盖密封老化，需更换密封垫并清洗换热管。',
          parts: [], laborHours: null, laborCost: 0, completionNote: '', completedAt: null, planId: null,
          timeline: timeline([
            { at: addDays(now, -3), code: 'created', actor: 'system', data: {} },
            { at: now - 2.5 * DAY, code: 'started', actor: '周凯', data: {} },
            { at: addDays(now, -2), code: 'waiting_parts', actor: '周凯', data: { note: '冷凝器端盖密封垫缺货，已通知采购加急。' } },
          ]),
        },
        {
          id: `WO-${compactDate(addDays(now, -9))}-001`, title: '数控车床导轨润滑保养', assetId: 'EQ-0107',
          type: 'preventive', priority: 'P3', status: 'completed', assignee: '王磊',
          createdAt: addDays(now, -9), dueAt: addDays(now, -7), completedAt: addDays(now, -7),
          description: '按保养计划清洁导轨、检查油路并补充导轨润滑油。',
          parts: [{ partId: 'SP-011', qty: 1 }], laborHours: 1.5, laborCost: 0,
          completionNote: '清洁导轨并补充 32# 导轨油，回零与试切正常。', planId: null,
          timeline: timeline([
            { at: addDays(now, -9), code: 'created', actor: 'system', data: {} },
            { at: addDays(now, -8), code: 'started', actor: '王磊', data: {} },
            { at: addDays(now, -8), code: 'part_added', actor: '王磊', data: { part: '导轨润滑油', qty: 1 } },
            { at: addDays(now, -7), code: 'completed', actor: '王磊', data: {} },
          ]),
        },
        {
          id: `WO-${compactDate(now)}-001`, title: '堆垛机行走异响检查', assetId: 'EQ-0108',
          type: 'inspection', priority: 'P3', status: 'open', assignee: '刘洋',
          createdAt: now - 3 * 60 * 60 * 1000, dueAt: addDays(now, 3),
          description: '堆垛机水平行走时出现间歇性金属摩擦声，需检查行走轮磨损和链条张紧度。',
          parts: [], laborHours: null, laborCost: 0, completionNote: '', completedAt: null, planId: null,
          timeline: timeline([{ at: now - 3 * 60 * 60 * 1000, code: 'created', actor: 'system', data: {} }]),
        },
        {
          id: `WO-${compactDate(addDays(now, -20))}-001`, title: '激光切割机光路校准', assetId: 'EQ-0105',
          type: 'preventive', priority: 'P3', status: 'completed', assignee: '陈晨',
          createdAt: addDays(now, -20), dueAt: addDays(now, -18), completedAt: addDays(now, -18),
          description: '按周期清洁保护镜并校准光路，确认切割样件断面质量。',
          parts: [], laborHours: 2, laborCost: 0, completionNote: '完成镜片清洁与光路校准，切割样件断面合格。',
          planId: null,
          timeline: timeline([
            { at: addDays(now, -20), code: 'created', actor: 'system', data: {} },
            { at: addDays(now, -19), code: 'started', actor: '陈晨', data: {} },
            { at: addDays(now, -18), code: 'completed', actor: '陈晨', data: {} },
          ]),
        },
      ];

      const plans = [
        { id: 'PM-001', assetId: 'EQ-0101', task: '主轴润滑与轴承点检', cycleDays: 30, dueAt: addDays(now, 3), owner: '王磊' },
        { id: 'PM-002', assetId: 'EQ-0102', task: '液压油与滤芯检查', cycleDays: 60, dueAt: addDays(now, 8), owner: '赵敏' },
        { id: 'PM-003', assetId: 'EQ-0103', task: 'J3 轴减速机润滑', cycleDays: 30, dueAt: addDays(now, -2), owner: '孙浩' },
        { id: 'PM-004', assetId: 'EQ-0104', task: '空气滤芯清洁与油位检查', cycleDays: 30, dueAt: addDays(now, 5), owner: '周凯' },
        { id: 'PM-005', assetId: 'EQ-0105', task: '聚焦镜片清洁与光路校准', cycleDays: 45, dueAt: addDays(now, 14), owner: '陈晨' },
        { id: 'PM-006', assetId: 'EQ-0108', task: '行走轮与链条点检', cycleDays: 30, dueAt: addDays(now, 10), owner: '刘洋' },
      ];

      const activity = [
        { id: uid('act'), at: now - 45 * 60 * 1000, code: 'activity.readingCollected', data: { asset: '五轴加工中心 #1' } },
        { id: uid('act'), at: now - 3 * 60 * 60 * 1000, code: 'activity.woCreated', data: { id: workOrders[4].id, title: workOrders[4].title } },
        { id: uid('act'), at: addDays(now, -1), code: 'activity.woCreated', data: { id: workOrders[0].id, title: workOrders[0].title } },
        { id: uid('act'), at: addDays(now, -2), code: 'activity.woWaiting', data: { id: workOrders[2].id } },
        { id: uid('act'), at: addDays(now, -2), code: 'activity.inboundStarted', data: { id: inspectingId } },
        { id: uid('act'), at: addDays(now, -3), code: 'activity.inboundStored', data: { name: '激光焊接机', id: storedId } },
        { id: uid('act'), at: addDays(now, -7), code: 'activity.woCompleted', data: { id: workOrders[3].id } },
      ];

      return {
        version: DATA_VERSION,
        updatedAt: now,
        assets,
        sensors,
        inbound,
        parts,
        workOrders,
        plans,
        activity,
      };
    }

    function withActivity(state, code, data, at = Date.now(), actor) {
      const entry = { id: uid('act'), at, code, data, ...(actor ? { actor } : {}) };
      return { ...state, updatedAt: at, activity: [entry, ...(state.activity || [])].slice(0, 100) };
    }
    function appendTimeline(workOrder, event, at = Date.now()) {
      return { ...workOrder, timeline: [...(workOrder.timeline || []), { id: uid('tl'), at, ...event }] };
    }
    function normalizeInboundInput(input) {
      return {
        name: String(input.name || '').trim(),
        category: CATEGORY_CODES.includes(input.category) ? input.category : 'cnc-machining',
        model: String(input.model || '').trim(),
        manufacturer: String(input.manufacturer || '').trim(),
        serialNumber: String(input.serialNumber || '').trim(),
        qty: Math.max(1, Math.round(Number(input.qty) || 1)),
        unitPrice: Math.max(0, Number(input.unitPrice) || 0),
        supplier: String(input.supplier || '').trim(),
        poNumber: String(input.poNumber || '').trim(),
        expectedAt: Number.isFinite(input.expectedAt) ? input.expectedAt : Date.now(),
        warehouse: String(input.warehouse || '').trim(),
        note: String(input.note || '').trim(),
      };
    }
    function registerInbound(state, input, now = Date.now()) {
      const record = {
        id: nextDatedId('RK', state.inbound, now),
        ...normalizeInboundInput(input),
        status: 'pending', inspector: '', createdAt: now, storedAt: null, returnedAt: null, assetId: null,
      };
      let next = { ...state, updatedAt: now, inbound: [record, ...state.inbound] };
      next = withActivity(next, 'activity.inboundCreated', { id: record.id }, now);
      return { ok: true, state: next, inbound: record };
    }
    function startInbound(state, id, now = Date.now()) {
      const record = state.inbound.find((item) => item.id === id);
      if (!record || record.status !== 'pending') return { ok: false, error: 'invalid_state' };
      let next = {
        ...state, updatedAt: now,
        inbound: state.inbound.map((item) => item.id === id ? { ...item, status: 'inspecting' } : item),
      };
      next = withActivity(next, 'activity.inboundStarted', { id }, now);
      return { ok: true, state: next };
    }
    function acceptInbound(state, id, now = Date.now()) {
      const record = state.inbound.find((item) => item.id === id);
      if (!record || record.status !== 'inspecting') return { ok: false, error: 'invalid_state' };
      const assetId = nextAssetId(state.assets);
      const asset = {
        id: assetId, name: record.name, category: record.category, model: record.model,
        manufacturer: record.manufacturer,
        serialNumber: record.serialNumber || `SN-${compactDate(now)}-${assetId.slice(-4)}`,
        location: record.warehouse, criticality: 'B', status: 'standby', owner: '',
        supplier: record.supplier, poNumber: record.poNumber,
        purchasePrice: record.unitPrice * record.qty, purchaseDate: record.createdAt,
        commissionDate: now, inboundAt: now, warrantyUntil: addDays(now, 730), lastRepairAt: null,
        failureMode: FAILURE_MODES[record.category] || '设备劣化', createdAt: record.createdAt,
      };
      const newSensors = makeSensors(assetId, record.category, now);
      let next = {
        ...state, updatedAt: now,
        assets: [...state.assets, asset],
        sensors: [...state.sensors, ...newSensors],
        inbound: state.inbound.map((item) => item.id === id
          ? { ...item, status: 'stored', storedAt: now, assetId }
          : item),
      };
      next = withActivity(next, 'activity.inboundStored', { name: record.name, id: record.id }, now);
      return { ok: true, state: next, assetId };
    }
    function returnInbound(state, id, now = Date.now()) {
      const record = state.inbound.find((item) => item.id === id);
      if (!record || record.status !== 'inspecting') return { ok: false, error: 'invalid_state' };
      let next = {
        ...state, updatedAt: now,
        inbound: state.inbound.map((item) => item.id === id ? { ...item, status: 'returned', returnedAt: now } : item),
      };
      next = withActivity(next, 'activity.inboundReturned', { id }, now);
      return { ok: true, state: next };
    }
    function createPart(state, input, now = Date.now()) {
      const part = {
        id: nextPartId(state.parts),
        name: String(input.name || '').trim(),
        spec: String(input.spec || '').trim(),
        applicableCategories: [CATEGORY_CODES.includes(input.applicableCategory) ? input.applicableCategory : 'general'],
        stock: Math.max(0, Math.round(Number(input.stock) || 0)),
        safetyStock: Math.max(0, Math.round(Number(input.safetyStock) || 0)),
        maxStock: Math.max(0, Math.round(Number(input.maxStock) || 0)),
        unit: String(input.unit || '件').trim() || '件',
        unitPrice: Math.max(0, Number(input.unitPrice) || 0),
        location: String(input.location || '').trim(),
        supplier: String(input.supplier || '').trim(),
        leadTimeDays: Math.max(0, Math.round(Number(input.leadTimeDays) || 0)),
      };
      let next = { ...state, updatedAt: now, parts: [...state.parts, part] };
      next = withActivity(next, 'activity.partCreated', { name: part.name }, now);
      return { ok: true, state: next, part };
    }
    function adjustStock(state, partId, type, qty, note, now = Date.now()) {
      const part = state.parts.find((item) => item.id === partId);
      const amount = Number(qty);
      if (!part || (type !== 'receive' && type !== 'issue') || !Number.isInteger(amount) || amount <= 0) {
        return { ok: false, error: 'invalid' };
      }
      if (type === 'issue' && amount > part.stock) return { ok: false, error: 'insufficient' };
      const nextStock = type === 'receive' ? part.stock + amount : part.stock - amount;
      let next = {
        ...state, updatedAt: now,
        parts: state.parts.map((item) => item.id === partId ? { ...item, stock: nextStock } : item),
      };
      next = withActivity(next,
        type === 'receive' ? 'activity.partReceived' : 'activity.partIssued',
        { name: part.name, qty: amount, ...(note ? { note: String(note).trim() } : {}) }, now);
      return { ok: true, state: next, part: { ...part, stock: nextStock } };
    }
    function createWorkOrder(state, input, now = Date.now()) {
      const assetId = String(input.assetId || '');
      const asset = state.assets.find((item) => item.id === assetId);
      if (!asset) return { ok: false, error: 'asset_missing' };
      const workOrder = {
        id: nextDatedId('WO', state.workOrders, now),
        title: String(input.title || '').trim(),
        assetId,
        type: WO_TYPES.includes(input.type) ? input.type : 'corrective',
        priority: WO_PRIORITIES.includes(input.priority) ? input.priority : 'P3',
        status: 'open',
        assignee: String(input.assignee || '').trim(),
        createdAt: now,
        dueAt: Number.isFinite(input.dueAt) ? input.dueAt : addDays(now, 3),
        description: String(input.description || '').trim(),
        parts: [], laborHours: null, laborCost: 0, completionNote: '', completedAt: null,
        planId: input.planId || null,
        timeline: [{ id: uid('tl'), at: now, code: 'created', actor: 'system', data: {} }],
      };
      let next = { ...state, updatedAt: now, workOrders: [workOrder, ...state.workOrders] };
      next = withActivity(next, 'activity.woCreated', { id: workOrder.id, title: workOrder.title }, now);
      return { ok: true, state: next, workOrder };
    }
    function transitionWorkOrder(state, id, action, payload = {}, now = Date.now()) {
      const wo = state.workOrders.find((item) => item.id === id);
      if (!wo) return { ok: false, error: 'missing' };
      const allowed = {
        start: ['open'],
        wait: ['in_progress'],
        resume: ['waiting_parts'],
        complete: ['in_progress'],
      };
      if (!allowed[action] || !allowed[action].includes(wo.status)) return { ok: false, error: 'invalid_state' };
      let updated = { ...wo };
      let assets = state.assets;
      let plans = state.plans;
      let activityCode = null;
      let activityData = { id: wo.id };
      const actor = wo.assignee || '';
      const setAssetStatus = (status) => {
        assets = assets.map((asset) => asset.id === wo.assetId ? { ...asset, status, ...(status === 'running' ? { lastRepairAt: now } : {}) } : asset);
      };
      if (action === 'start') {
        updated.status = 'in_progress';
        updated = appendTimeline(updated, { code: 'started', actor, data: {} }, now);
        const asset = assets.find((item) => item.id === wo.assetId);
        if (asset && ['running', 'standby'].includes(asset.status)) setAssetStatus('maintenance');
        activityCode = 'activity.woStarted';
      } else if (action === 'wait') {
        updated.status = 'waiting_parts';
        updated = appendTimeline(updated, { code: 'waiting_parts', actor, data: payload.note ? { note: payload.note } : {} }, now);
        activityCode = 'activity.woWaiting';
      } else if (action === 'resume') {
        updated.status = 'in_progress';
        updated = appendTimeline(updated, { code: 'resumed', actor, data: {} }, now);
        const asset = assets.find((item) => item.id === wo.assetId);
        if (asset && ['running', 'standby'].includes(asset.status)) setAssetStatus('maintenance');
        activityCode = 'activity.woResumed';
      } else if (action === 'complete') {
        updated.status = 'completed';
        updated.completedAt = now;
        updated.laborHours = Math.max(0, Number(payload.laborHours) || 0);
        updated.laborCost = Math.max(0, Number(payload.laborCost) || 0);
        updated.completionNote = String(payload.note || '').trim();
        updated = appendTimeline(updated, { code: 'completed', actor, data: { note: updated.completionNote } }, now);
        setAssetStatus('running');
        if (wo.planId) {
          plans = plans.map((plan) => {
            if (plan.id !== wo.planId) return plan;
            let nextDue = addDays(plan.dueAt, plan.cycleDays);
            let guard = 0;
            while (nextDue <= now && guard < 100) {
              nextDue = addDays(nextDue, plan.cycleDays);
              guard += 1;
            }
            return { ...plan, dueAt: nextDue };
          });
        }
        activityCode = 'activity.woCompleted';
      }
      let next = {
        ...state, updatedAt: now, assets, plans,
        workOrders: state.workOrders.map((item) => item.id === id ? updated : item),
      };
      if (activityCode) next = withActivity(next, activityCode, activityData, now);
      return { ok: true, state: next, workOrder: updated };
    }
    function addPartToWorkOrder(state, workOrderId, partId, qty, now = Date.now()) {
      const wo = state.workOrders.find((item) => item.id === workOrderId);
      const part = state.parts.find((item) => item.id === partId);
      const amount = Number(qty);
      if (!wo || !part || !Number.isInteger(amount) || amount <= 0 || wo.status === 'completed') {
        return { ok: false, error: 'invalid' };
      }
      if (amount > part.stock) return { ok: false, error: 'insufficient' };
      const existing = (wo.parts || []).find((item) => item.partId === partId);
      const usedParts = existing
        ? wo.parts.map((item) => item.partId === partId ? { ...item, qty: item.qty + amount } : item)
        : [...(wo.parts || []), { partId, qty: amount }];
      let updated = appendTimeline({ ...wo, parts: usedParts }, {
        code: 'part_added', actor: wo.assignee || '', data: { part: part.name, qty: amount },
      }, now);
      let next = {
        ...state, updatedAt: now,
        parts: state.parts.map((item) => item.id === partId ? { ...item, stock: item.stock - amount } : item),
        workOrders: state.workOrders.map((item) => item.id === workOrderId ? updated : item),
      };
      next = withActivity(next, 'activity.woPartAdded', { id: workOrderId, part: part.name, qty: amount }, now);
      return { ok: true, state: next, workOrder: updated, part: { ...part, stock: part.stock - amount } };
    }
    function collectReadings(state, assetId, readings, now = Date.now()) {
      const asset = state.assets.find((item) => item.id === assetId);
      if (!asset) return { ok: false, error: 'missing' };
      const assetSensors = state.sensors.filter((sensor) => sensor.assetId === assetId);
      if (!assetSensors.length) return { ok: false, error: 'no_sensors' };
      const values = {};
      for (const sensor of assetSensors) {
        const n = asFiniteNumber(readings[sensor.type]);
        if (n === null || n < 0) return { ok: false, error: 'invalid' };
        values[sensor.type] = n;
      }
      let changed = false;
      const sensors = state.sensors.map((sensor) => {
        if (sensor.assetId !== assetId || !(sensor.type in values)) return sensor;
        changed = true;
        const nextTrend = [...(sensor.trend || []), { at: now, value: values[sensor.type] }];
        return { ...sensor, trend: nextTrend.slice(-18) };
      });
      if (!changed) return { ok: false, error: 'no_sensors' };
      let next = { ...state, updatedAt: now, sensors };
      next = withActivity(next, 'activity.readingCollected', { asset: asset.name }, now);
      return { ok: true, state: next };
    }
    function changeAssetStatus(state, assetId, status, now = Date.now()) {
      const asset = state.assets.find((item) => item.id === assetId);
      if (!asset || !ASSET_STATUSES.includes(status) || status === 'inbound') return { ok: false, error: 'invalid' };
      let next = {
        ...state, updatedAt: now,
        assets: state.assets.map((item) => item.id === assetId ? { ...item, status } : item),
      };
      next = withActivity(next, 'activity.assetStatus', { asset: asset.name, status }, now);
      return { ok: true, state: next };
    }

    function normalizeState(raw) {
      if (!raw || typeof raw !== 'object' || raw.version !== DATA_VERSION) throw new Error('Unsupported data version');
      for (const key of ['assets', 'sensors', 'inbound', 'parts', 'workOrders', 'plans', 'activity']) {
        if (!Array.isArray(raw[key])) throw new Error(`Missing array: ${key}`);
      }
      for (const key of ['assets', 'sensors', 'inbound', 'parts', 'workOrders']) {
        if (!raw[key].every((item) => item && typeof item === 'object' && typeof item.id === 'string')) {
          throw new Error(`Invalid records: ${key}`);
        }
      }
      return {
        version: DATA_VERSION,
        updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now(),
        assets: raw.assets,
        sensors: raw.sensors,
        inbound: raw.inbound,
        parts: raw.parts,
        workOrders: raw.workOrders,
        plans: raw.plans,
        activity: raw.activity,
      };
    }
    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return seedState();
        return normalizeState(JSON.parse(raw));
      } catch (error) {
        return seedState();
      }
    }
    function exportableState(state) {
      return { ...state, exportedAt: new Date().toISOString() };
    }

    const ICONS = {
      dashboard: [
        ['rect', { x: 3.5, y: 3.5, width: 7, height: 7, rx: 1.5 }],
        ['rect', { x: 13.5, y: 3.5, width: 7, height: 7, rx: 1.5 }],
        ['rect', { x: 3.5, y: 13.5, width: 7, height: 7, rx: 1.5 }],
        ['rect', { x: 13.5, y: 13.5, width: 7, height: 7, rx: 1.5 }],
      ],
      assets: [
        ['path', { d: 'M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z' }],
        ['path', { d: 'M4 7.5 12 12l8-4.5M12 12v9' }],
      ],
      inbound: [
        ['path', { d: 'M4 13v5.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V13' }],
        ['path', { d: 'M12 3v11m0 0 4-4m-4 4-4-4' }],
      ],
      parts: [
        ['path', { d: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z' }],
        ['path', { d: 'M8.2 8.9 12 11l3.8-2.1M12 11v5.2' }],
        ['circle', { cx: 12, cy: 11, r: 1.5 }],
      ],
      wrench: [
        ['path', { d: 'M14.5 6.2a4.5 4.5 0 0 0-5.8 5.8L3.8 16.9a2.1 2.1 0 0 0 3 3l4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.7 2.7-2.3-.6-.6-2.3 2.6-2.8Z' }],
      ],
      pulse: [
        ['path', { d: 'M3 12h4l2.2-6 4.1 13 2.4-7H21' }],
      ],
      activity: [
        ['path', { d: 'M3 12h4l2.2-6 4.1 13 2.4-7H21' }],
      ],
      download: [
        ['path', { d: 'M12 3v12m0 0 4-4m-4 4-4-4M4 18v2h16v-2' }],
      ],
      upload: [
        ['path', { d: 'M12 15V3m0 0 4 4m-4-4L8 7M4 18v2h16v-2' }],
      ],
      rotate: [
        ['path', { d: 'M20 11a8 8 0 1 0-2.3 6.3' }],
        ['path', { d: 'M20 4v7h-7' }],
      ],
      search: [
        ['circle', { cx: 10.5, cy: 10.5, r: 6.5 }],
        ['path', { d: 'm15.5 15.5 5 5' }],
      ],
      plus: [
        ['path', { d: 'M12 5v14M5 12h14' }],
      ],
      x: [
        ['path', { d: 'm6 6 12 12M18 6 6 18' }],
      ],
      arrowRight: [
        ['path', { d: 'M4 12h15m0 0-5-5m5 5-5 5' }],
      ],
      chevronDown: [
        ['path', { d: 'm6 9 6 6 6-6' }],
      ],
      alert: [
        ['path', { d: 'M10.3 4.4 2.8 17.2A1.8 1.8 0 0 0 4.4 20h15.2a1.8 1.8 0 0 0 1.6-2.8L13.7 4.4a2 2 0 0 0-3.4 0Z' }],
        ['path', { d: 'M12 9v4.5M12 17h.01' }],
      ],
      check: [
        ['path', { d: 'm5 12.5 4.3 4.3L19 7' }],
      ],
      checkCircle: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['path', { d: 'm8 12.2 2.8 2.8L16.2 9' }],
      ],
      calendar: [
        ['rect', { x: 3.5, y: 5, width: 17, height: 16, rx: 2.2 }],
        ['path', { d: 'M7.5 3v4M16.5 3v4M3.5 10h17' }],
      ],
      clock: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['path', { d: 'M12 7v5l3 2' }],
      ],
      cpu: [
        ['rect', { x: 6, y: 6, width: 12, height: 12, rx: 2 }],
        ['path', { d: 'M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5' }],
        ['rect', { x: 9.5, y: 9.5, width: 5, height: 5, rx: 0.8 }],
      ],
      shield: [
        ['path', { d: 'M12 3 4.5 6v5.5c0 4.6 3 7.8 7.5 9.5 4.5-1.7 7.5-4.9 7.5-9.5V6L12 3Z' }],
        ['path', { d: 'm8.7 12.2 2.2 2.2 4.5-4.7' }],
      ],
      arrowUpRight: [
        ['path', { d: 'M7 17 17 7m0 0H8m9 0v9' }],
      ],
      package: [
        ['path', { d: 'M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z' }],
        ['path', { d: 'M4 7.5 12 12l8-4.5M12 12v9' }],
      ],
      file: [
        ['path', { d: 'M6 3h8l4 4v14H6V3Z' }],
        ['path', { d: 'M14 3v5h4M9 13h6M9 17h4' }],
      ],
      spark: [
        ['path', { d: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z' }],
        ['path', { d: 'M19 15.5v4M17 17.5h4' }],
      ],
      circle: [
        ['circle', { cx: 12, cy: 12, r: 8 }],
      ],
    };

    function Icon({ name, size = 18, strokeWidth = 1.7, className = '' }) {
      const shapes = ICONS[name] || ICONS.circle;
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24',
        fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round',
        strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
        className: `ab-icon ${className}`.trim(),
      }, shapes.map((shape, index) => h(shape[0], { key: index, ...shape[1] })));
    }

    function BrandGlyph({ size = 32 }) {
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 36 36',
        fill: 'none', 'aria-hidden': 'true', focusable: 'false', className: 'ab-brand-glyph',
      },
      h('path', {
        d: 'M17.6 3.6a1.8 1.8 0 0 1 1.8 0l10.4 6a1.8 1.8 0 0 1 .9 1.56v11.7a1.8 1.8 0 0 1-.9 1.56l-10.4 6a1.8 1.8 0 0 1-1.8 0l-10.4-6a1.8 1.8 0 0 1-.9-1.56v-11.7a1.8 1.8 0 0 1 .9-1.56l10.4-6Z',
        fill: 'currentColor',
      }),
      h('circle', { cx: 18.5, cy: 15.3, r: 4.2, stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 2.2 }),
      h('path', {
        d: 'M18.6 15.4h3.1l1.6-2.3 2 4.6 1.7-2.3h4.4',
        stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    function Button({
      children, icon, iconAfter, variant = 'secondary', size = 'md', onClick, disabled = false,
      title, ariaLabel, type = 'button', className = '', form, dataAutofocus = false,
    }) {
      return h('button', {
        type, onClick, disabled, title: title || undefined,
        'aria-label': ariaLabel || undefined, className: `ab-btn ab-btn-${variant} ab-btn-${size} ${className}`.trim(),
        form: form || undefined, 'data-autofocus': dataAutofocus ? '' : undefined,
      },
      icon ? h(Icon, { name: icon, size: size === 'sm' ? 14 : 16 }) : null,
      children !== undefined && children !== null ? h('span', { className: 'ab-btn-label' }, children) : null,
      iconAfter ? h(Icon, { name: iconAfter, size: size === 'sm' ? 14 : 16 }) : null);
    }

    function Badge({ tone = 'neutral', children, icon }) {
      return h('span', { className: `ab-pill ab-tone-${tone}` },
        icon ? h(Icon, { name: icon, size: 12, strokeWidth: 2 }) : null,
        h('span', null, children));
    }

    function Kpi({ label, value, hint, icon, tone = 'accent', compact = false, title }) {
      return h('div', { className: `ab-kpi ${compact ? 'ab-kpi-compact' : ''}`.trim() },
        h('div', { className: 'ab-kpi-top' },
          h('span', { className: 'ab-kpi-label' }, label),
          icon ? h('span', { className: `ab-kpi-icon ab-tone-${tone}` }, h(Icon, { name: icon, size: compact ? 15 : 17 })) : null),
        h('div', { className: 'ab-kpi-value', title: title || undefined }, value),
        hint ? h('div', { className: 'ab-kpi-hint' }, hint) : null);
    }

    function SearchInput({ value, onChange, placeholder, ariaLabel }) {
      return h('div', { className: 'ab-search' },
        h(Icon, { name: 'search', size: 16 }),
        h('input', {
          type: 'text', value, onChange: (event) => onChange(event.target.value), placeholder,
          'aria-label': ariaLabel || placeholder, spellCheck: false, autoComplete: 'off',
        }),
        value ? h('button', {
          type: 'button', className: 'ab-search-clear', 'aria-label': ariaLabel || placeholder,
          onClick: () => onChange(''),
        }, h(Icon, { name: 'x', size: 13, strokeWidth: 2 })) : null);
    }

    function Segmented({ value, options, onChange, ariaLabel }) {
      return h('div', { className: 'ab-seg', role: 'group', 'aria-label': ariaLabel },
        options.map((option) => h('button', {
          key: option.value, type: 'button',
          className: value === option.value ? 'is-active' : '',
          'aria-pressed': value === option.value,
          onClick: () => onChange(option.value),
        },
        option.label,
        option.count !== undefined ? h('span', { className: 'ab-seg-count' }, option.count) : null)));
    }

    function Field({ label, htmlFor, required = false, hint, children, className = '' }) {
      return h('div', { className: `ab-field ${className}`.trim() },
        h('label', { htmlFor, className: 'ab-field-label' },
          label,
          required ? h('span', { className: 'ab-required', 'aria-hidden': 'true' }, '*') : null),
        children,
        hint ? h('div', { className: 'ab-field-hint' }, hint) : null);
    }

    function FormError({ children }) {
      if (!children) return null;
      return h('div', { className: 'ab-form-error', role: 'alert' },
        h(Icon, { name: 'alert', size: 15 }), h('span', null, children));
    }

    function useOverlay(ref, onClose) {
      const closeRef = useRef(onClose);
      closeRef.current = onClose;
      useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const previous = document.activeElement;
        const getFocusable = () => Array.from(node.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )).filter((el) => el.offsetParent !== null || el === document.activeElement);
        const preferred = node.querySelector('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])')
          || node.querySelector('[data-autofocus]:not([disabled])')
          || getFocusable()[0]
          || node;
        const timer = setTimeout(() => {
          try { preferred.focus({ preventScroll: true }); } catch (error) { /* noop */ }
        }, 0);
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeRef.current();
            return;
          }
          if (event.key !== 'Tab') return;
          const focusable = getFocusable();
          if (!focusable.length) {
            event.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && (document.activeElement === first || !node.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (document.activeElement === last || !node.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
          clearTimeout(timer);
          document.removeEventListener('keydown', onKeyDown, true);
          if (previous && previous.isConnected && typeof previous.focus === 'function') {
            try { previous.focus({ preventScroll: true }); } catch (error) { /* noop */ }
          }
        };
      }, [ref]);
    }

    function Modal({
      title, subtitle, onClose, onSubmit, children, footer, width = '560px', className = '', closeLabel = 'Close',
    }) {
      const layerRef = useRef(null);
      useOverlay(layerRef, onClose);
      const head = h('div', { className: 'ab-modal-head' },
        h('div', { className: 'ab-modal-titles' },
          h('h2', { className: 'ab-modal-title' }, title),
          subtitle ? h('p', { className: 'ab-modal-subtitle' }, subtitle) : null),
        h('button', {
          type: 'button', className: 'ab-icon-btn ab-modal-close', 'aria-label': closeLabel, title: closeLabel,
          onClick: onClose,
        }, h(Icon, { name: 'x', size: 17 })));
      const body = h('div', { className: 'ab-modal-body' }, children);
      const foot = footer ? h('div', { className: 'ab-modal-foot' }, footer) : null;
      return h('div', {
        className: 'ab-overlay ab-modal-layer', ref: layerRef,
        onMouseDown: (event) => { if (event.target === event.currentTarget) onClose(); },
      }, h('section', {
        className: `ab-modal ${className}`.trim(), role: 'dialog', 'aria-modal': 'true', 'aria-label': title,
        style: { width }, tabIndex: -1,
      }, head,
      onSubmit
        ? h('form', {
          className: 'ab-modal-form', noValidate: true,
          onSubmit: (event) => { event.preventDefault(); onSubmit(); },
        }, body, foot)
        : h(React.Fragment, null, body, foot)));
    }

    function Drawer({ title, subtitle, onClose, children, footer, icon, closeLabel = 'Close' }) {
      const layerRef = useRef(null);
      useOverlay(layerRef, onClose);
      return h('div', {
        className: 'ab-overlay ab-drawer-layer', ref: layerRef,
        onMouseDown: (event) => { if (event.target === event.currentTarget) onClose(); },
      }, h('aside', {
        className: 'ab-drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabIndex: -1,
      },
      h('div', { className: 'ab-drawer-head' },
        icon ? h('div', { className: 'ab-drawer-icon' }, h(Icon, { name: icon, size: 20 })) : null,
        h('div', { className: 'ab-drawer-titles' },
          h('h2', { className: 'ab-drawer-title' }, title),
          subtitle ? h('div', { className: 'ab-drawer-subtitle' }, subtitle) : null),
        h('button', {
          type: 'button', className: 'ab-icon-btn', 'aria-label': closeLabel, title: closeLabel, onClick: onClose,
        }, h(Icon, { name: 'x', size: 17 }))),
      h('div', { className: 'ab-drawer-body' }, children),
      footer ? h('div', { className: 'ab-drawer-foot' }, footer) : null));
    }

    function Toast({ toast }) {
      if (!toast) return null;
      const tone = toast.tone || 'success';
      return h('div', { className: `ab-toast ab-toast-${tone}`, role: 'status', 'aria-live': 'polite' },
        h('span', { className: 'ab-toast-icon' }, h(Icon, { name: tone === 'danger' ? 'alert' : 'checkCircle', size: 17 })),
        h('span', { className: 'ab-toast-text' }, toast.message));
    }

    function HealthRing({ value, size = 54, stroke = 5, tone = 'accent', label }) {
      const radius = (size - stroke) / 2;
      const circumference = 2 * Math.PI * radius;
      const safeValue = clamp(Number(value) || 0, 0, 100);
      const dashOffset = circumference * (1 - safeValue / 100);
      return h('div', {
        className: `ab-ring ab-text-${tone}`, style: { width: size, height: size },
        role: 'img', 'aria-label': label || String(value),
      },
      h('svg', { width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' },
        h('circle', { className: 'ab-ring-bg', cx: size / 2, cy: size / 2, r: radius, fill: 'none', strokeWidth: stroke }),
        h('circle', {
          className: 'ab-ring-fg', cx: size / 2, cy: size / 2, r: radius, fill: 'none', strokeWidth: stroke,
          strokeDasharray: `${circumference} ${circumference}`, strokeDashoffset: dashOffset,
          strokeLinecap: 'round', transform: `rotate(-90 ${size / 2} ${size / 2})`,
        })),
      h('span', { className: 'ab-ring-value', style: { fontSize: Math.max(12, Math.round(size * 0.27)) } }, safeValue));
    }

    function Sparkline({ sensor, height = 40, tone = 'accent' }) {
      const trend = sensor && Array.isArray(sensor.trend) ? sensor.trend : [];
      if (trend.length < 2) {
        return h('div', { className: 'ab-spark-empty', style: { height } }, '—');
      }
      const values = trend.map((point) => Number(point.value));
      const low = Math.min(...values, sensor.warn, sensor.alarm);
      const high = Math.max(...values, sensor.warn, sensor.alarm);
      const span = Math.max(high - low, 0.001);
      const width = 180;
      const heightUnit = 44;
      const pad = 4;
      const xFor = (index) => pad + index * ((width - pad * 2) / Math.max(1, trend.length - 1));
      const yFor = (value) => pad + ((high - value) / span) * (heightUnit - pad * 2);
      const line = trend.map((point, index) => `${index === 0 ? 'M' : 'L'}${xFor(index).toFixed(1)} ${yFor(Number(point.value)).toFixed(1)}`).join(' ');
      const area = `${line} L ${xFor(trend.length - 1).toFixed(1)} ${heightUnit - pad} L ${xFor(0).toFixed(1)} ${heightUnit - pad} Z`;
      return h('svg', {
        className: `ab-spark ab-text-${tone}`, viewBox: `0 0 ${width} ${heightUnit}`,
        preserveAspectRatio: 'none', style: { height }, width: '100%', 'aria-hidden': 'true', focusable: 'false',
      },
      h('line', {
        x1: pad, x2: width - pad, y1: yFor(sensor.warn), y2: yFor(sensor.warn),
        className: 'ab-spark-warn', vectorEffect: 'non-scaling-stroke',
      }),
      h('line', {
        x1: pad, x2: width - pad, y1: yFor(sensor.alarm), y2: yFor(sensor.alarm),
        className: 'ab-spark-alarm', vectorEffect: 'non-scaling-stroke',
      }),
      h('path', { d: area, className: 'ab-spark-area' }),
      h('path', { d: line, className: 'ab-spark-line', vectorEffect: 'non-scaling-stroke' }),
      h('circle', {
        cx: xFor(trend.length - 1), cy: yFor(values[values.length - 1]), r: 2.5,
        className: 'ab-spark-dot', vectorEffect: 'non-scaling-stroke',
      }));
    }

    function EmptyState({ icon = 'file', title, action }) {
      return h('div', { className: 'ab-empty' },
        h('div', { className: 'ab-empty-icon' }, h(Icon, { name: icon, size: 24 })),
        h('div', { className: 'ab-empty-title' }, title),
        action || null);
    }

    function CardHeader({ title, subtitle, action }) {
      return h('div', { className: 'ab-card-head' },
        h('div', { className: 'ab-card-titles' },
          h('h3', { className: 'ab-card-title' }, title),
          subtitle ? h('p', { className: 'ab-card-subtitle' }, subtitle) : null),
        action ? h('div', { className: 'ab-card-action' }, action) : null);
    }

    function activityText(entry, t) {
      const data = entry.data || {};
      if (entry.code === 'activity.assetStatus') {
        return t(entry.code, { ...data, status: t(`assetStatus.${data.status}`) });
      }
      return t(entry.code, data);
    }

    function AssetStatusPill({ status, t }) {
      return h(Badge, { tone: assetTone(status) }, t(`assetStatus.${status}`));
    }
    function InboundStatusPill({ status, t }) {
      return h(Badge, { tone: inboundTone(status) }, t(`inboundStatus.${status}`));
    }
    function WoStatusPill({ status, t }) {
      return h(Badge, { tone: woTone(status) }, t(`woStatus.${status}`));
    }
    function StockStatusPill({ part, t }) {
      const status = stockStatus(part);
      return h(Badge, { tone: stockTone(status) }, t(`stockStatus.${status}`));
    }
    function CategoryText({ codes, t }) {
      return h(React.Fragment, null,
        (codes || []).map((code) => t(`category.${code}`)).join(localeJoin(t)));
    }
    function localeJoin(t) {
      // A middle dot reads naturally in both supported locales.
      return ' · ';
    }

    function TableFooter({ shown, total, t }) {
      return h('div', { className: 'ab-table-foot' },
        h('span', null, shown === total ? t('table.count', { n: total }) : t('table.filtered', { shown, total })));
    }

    function Dashboard({ state, analytics, t, locale, navigate, openModal }) {
      const now = Date.now();
      const top = analytics.sortedAnalyses[0] || null;
      const topAsset = top ? state.assets.find((asset) => asset.id === top.assetId) : null;
      const heroRisk = top ? top.risk : 'low';
      const heroTone = riskTone(heroRisk);
      const signal = top && top.signalType ? t(`sensor.${top.signalType}`) : '';
      const heroTitle = top && topAsset
        ? heroRisk === 'high'
          ? t('dash.hero.highText', { name: topAsset.name, health: top.health, signal })
          : heroRisk === 'medium'
            ? t('dash.hero.mediumText', { name: topAsset.name, health: top.health })
            : t('dash.hero.lowTitle')
        : t('dash.hero.lowTitle');
      const heroBody = heroRisk === 'high'
        ? t('pred.alertHigh')
        : heroRisk === 'medium' ? t('pred.alertMedium') : t('dash.hero.lowText');
      const assetById = new Map(state.assets.map((asset) => [asset.id, asset]));
      const activePlanIds = new Set(analytics.activeWorkOrders.map((wo) => wo.planId).filter(Boolean));
      const upcomingPlans = [...state.plans].sort((a, b) => a.dueAt - b.dueAt).slice(0, 4);

      const riskCard = h('section', { className: 'ab-card' },
        h(CardHeader, {
          title: t('dash.risk.title'), subtitle: t('dash.risk.subtitle'),
          action: h(Button, {
            variant: 'ghost', size: 'sm', iconAfter: 'arrowRight', onClick: () => navigate('assets'),
          }, t('dash.risk.all')),
        }),
        analytics.sortedAnalyses.length
          ? h('div', { className: 'ab-list' }, analytics.sortedAnalyses.slice(0, 4).map((analysis) => {
            const asset = assetById.get(analysis.assetId);
            if (!asset) return null;
            const tone = riskTone(analysis.risk);
            return h('button', {
              key: analysis.assetId, type: 'button', className: 'ab-risk-row',
              onClick: () => navigate('predictive', { assetId: analysis.assetId }),
            },
            h('div', { className: 'ab-risk-main' },
              h('span', { className: `ab-dot ab-text-${tone}` }),
              h('div', { className: 'ab-risk-text' },
                h('div', { className: 'ab-risk-name' }, asset.name),
                h('div', { className: 'ab-risk-sub' }, `${asset.id} · ${t(`category.${asset.category}`)}`))),
            h('div', { className: 'ab-health-cell' },
              h('div', { className: 'ab-health-bar' },
                h('span', { className: `ab-health-fill ab-text-${tone}`, style: { width: `${analysis.health}%` } })),
              h('span', { className: 'ab-health-num' }, analysis.health)),
            h('div', { className: 'ab-risk-side' },
              h(Badge, { tone }, t(`risk.${analysis.risk}`)),
              h('span', { className: 'ab-risk-rul' }, rulText(analysis, t))));
          }))
          : h(EmptyState, { icon: 'assets', title: t('dash.risk.empty') }));

      const plansCard = h('section', { className: 'ab-card' },
        h(CardHeader, { title: t('dash.plans.title'), subtitle: t('dash.plans.subtitle') }),
        upcomingPlans.length
          ? h('div', { className: 'ab-plan-list' }, upcomingPlans.map((plan) => {
            const asset = assetById.get(plan.assetId);
            if (!asset) return null;
            const overdue = plan.dueAt < startOfDay(now);
            const arranged = activePlanIds.has(plan.id);
            return h('div', { className: 'ab-plan-row', key: plan.id },
              h('div', { className: `ab-datebox ${overdue ? 'is-overdue' : ''}`.trim(), 'aria-hidden': 'true' },
                h('strong', null, new Date(plan.dueAt).getDate()),
                h('span', null, formatMonthShort(plan.dueAt, locale))),
              h('div', { className: 'ab-plan-copy' },
                h('div', { className: 'ab-plan-name' }, plan.task),
                h('div', { className: 'ab-plan-meta' },
                  `${asset.name} · ${plan.owner} · ${t('dash.plans.everyDays', { n: plan.cycleDays })} · `,
                  h('span', { className: overdue ? 'ab-text-danger' : (daysUntil(plan.dueAt, now) <= 3 ? 'ab-text-warn' : '') },
                    dueLabel(plan.dueAt, now, t, 'plan')))),
              arranged
                ? h('span', { className: 'ab-plan-done' }, h(Icon, { name: 'check', size: 14 }), t('dash.plans.arranged'))
                : h(Button, {
                  variant: 'subtle', size: 'sm', icon: 'plus',
                  title: t('plan.arrangeTitle'),
                  ariaLabel: `${t('plan.arrangeTitle')} · ${plan.task}`,
                  onClick: () => openModal({
                    type: 'workOrder',
                    defaults: {
                      assetId: plan.assetId, type: 'preventive', priority: 'P3', title: plan.task,
                      dueAt: plan.dueAt, assignee: plan.owner, description: '', planId: plan.id,
                    },
                  }),
                }, t('dash.plans.arrange')));
          }))
          : h(EmptyState, { icon: 'calendar', title: t('dash.plans.empty') }));

      const ordersCard = h('section', { className: 'ab-card' },
        h(CardHeader, {
          title: t('dash.orders.title'),
          action: h(Button, {
            variant: 'ghost', size: 'sm', iconAfter: 'arrowRight', onClick: () => navigate('repairs'),
          }, t('dash.orders.all')),
        }),
        h('div', { className: 'ab-mini-grid' }, WO_STATUSES.map((status) => h('button', {
          key: status, type: 'button', className: 'ab-mini', 'data-status': status,
          onClick: () => navigate('repairs', { status }),
        },
        h('span', { className: 'ab-mini-top' },
          h('span', { className: `ab-dot ab-text-${woTone(status)}` }),
          h('span', { className: 'ab-mini-count' }, analytics.woCounts[status] || 0)),
        h('span', { className: 'ab-mini-label' }, t(`woStatus.${status}`))))));

      const stockCard = h('section', { className: 'ab-card' },
        h(CardHeader, {
          title: t('dash.stock.title'),
          action: h(Button, {
            variant: 'ghost', size: 'sm', iconAfter: 'arrowRight',
            onClick: () => navigate('parts', { filter: 'low' }),
          }, t('dash.stock.reorder')),
        }),
        analytics.lowStockParts.length
          ? h('div', { className: 'ab-stock-list' }, analytics.lowStockParts.map((part) => {
            const tone = stockTone(stockStatus(part));
            const cap = Math.max(part.maxStock || 0, part.safetyStock || 0, 1);
            const width = clamp((part.stock / cap) * 100, 0, 100);
            return h('button', {
              key: part.id, type: 'button', className: 'ab-stock-row',
              onClick: () => openModal({ type: 'stock', partId: part.id, mode: 'receive' }),
            },
            h('div', { className: 'ab-stock-main' },
              h('div', { className: 'ab-stock-name' }, part.name),
              h('div', { className: 'ab-stock-sub' }, `${part.id} · ${part.location}`),
              h('div', { className: 'ab-stock-bar' },
                h('span', { className: `ab-text-${tone}`, style: { width: `${width}%` } }))),
            h('div', { className: 'ab-stock-level', title: t('dash.stock.level', { stock: part.stock, safety: part.safetyStock }) },
              h('strong', { className: `ab-text-${tone}` }, part.stock),
              h('span', null, ` / ${part.safetyStock}`)));
          }))
          : h(EmptyState, { icon: 'shield', title: t('dash.stock.empty') }));

      const activityCard = h('section', { className: 'ab-card' },
        h(CardHeader, { title: t('dash.activity.title') }),
        state.activity.length
          ? h('ol', { className: 'ab-activity' }, state.activity.slice(0, 5).map((entry) => h('li', { key: entry.id, className: 'ab-activity-item' },
            h('span', { className: 'ab-activity-dot' }),
            h('div', { className: 'ab-activity-copy' },
              h('div', { className: 'ab-activity-text' }, activityText(entry, t)),
              h('div', { className: 'ab-activity-time' }, relativeTime(entry.at, now, t, locale))))))
          : h(EmptyState, { icon: 'clock', title: t('dash.activity.empty') }));

      return h(React.Fragment, null,
        h('div', { className: 'ab-kpis' },
          h(Kpi, {
            label: t('dash.kpi.assets'), value: state.assets.length, icon: 'assets', tone: 'accent',
            hint: t('dash.kpi.assetsHint', { run: analytics.assetCounts.running || 0, standby: analytics.assetCounts.standby || 0 }),
          }),
          h(Kpi, {
            label: t('dash.kpi.availability'), value: `${analytics.availability}%`, icon: 'shield', tone: 'success',
            hint: t('dash.kpi.availabilityHint', { maint: analytics.assetCounts.maintenance || 0, fault: analytics.assetCounts.fault || 0 }),
          }),
          h(Kpi, {
            label: t('dash.kpi.orders'), value: analytics.activeWorkOrders.length, icon: 'wrench', tone: 'warn',
            hint: t('dash.kpi.ordersHint', { p1: analytics.p1Active, waiting: analytics.woCounts.waiting_parts || 0 }),
          }),
          h(Kpi, {
            label: t('dash.kpi.stock'), value: analytics.lowStockParts.length, icon: 'package', tone: 'danger',
            hint: t('dash.kpi.stockHint', { out: analytics.outOfStock }),
          })),
        h('section', { className: 'ab-hero', 'data-risk': heroRisk },
          h('div', { className: 'ab-hero-copy' },
            h('div', { className: 'ab-hero-eyebrow' },
              h('span', { className: `ab-hero-signal ab-text-${heroTone}` }),
              t('dash.hero.eyebrow'),
              top ? h(Badge, { tone: heroTone }, t(`risk.${top.risk}`)) : null),
            h('h2', { className: 'ab-hero-title' }, heroTitle),
            h('p', { className: 'ab-hero-text' }, heroBody),
            topAsset ? h('div', { className: 'ab-hero-actions' },
              h(Button, {
                variant: 'primary', size: 'sm', iconAfter: 'arrowRight',
                onClick: () => navigate('predictive', { assetId: topAsset.id }),
              }, t('dash.hero.view'))) : null),
          top ? h('div', { className: 'ab-hero-score' },
            h(HealthRing, {
              value: top.health, size: 78, stroke: 6, tone: heroTone,
              label: `${t('dash.hero.health')} ${top.health}`,
            }),
            h('span', { className: 'ab-hero-score-label' }, t('dash.hero.health'))) : null),
        h('div', { className: 'ab-grid' },
          h('div', { className: 'ab-stack' }, riskCard, plansCard),
          h('div', { className: 'ab-stack' }, ordersCard, stockCard, activityCard)));
    }
    function daysUntil(ts, now) {
      return Math.round((startOfDay(ts) - startOfDay(now)) / DAY);
    }

    function AssetsPage({ state, analytics, t, locale, navigate, openModal, params, onUpdateStatus }) {
      const [search, setSearch] = useState('');
      const [category, setCategory] = useState('all');
      const [status, setStatus] = useState('all');
      const [selectedId, setSelectedId] = useState(() => (
        params && params.assetId && state.assets.some((asset) => asset.id === params.assetId) ? params.assetId : null
      ));
      const assetById = new Map(state.assets.map((asset) => [asset.id, asset]));
      const categories = useMemo(() => Array.from(new Set(state.assets.map((asset) => asset.category))), [state.assets]);
      const filtered = useMemo(() => {
        const needle = search.trim().toLowerCase();
        return state.assets.filter((asset) => {
          if (category !== 'all' && asset.category !== category) return false;
          if (status !== 'all' && asset.status !== status) return false;
          if (!needle) return true;
          return [asset.name, asset.id, asset.model, asset.serialNumber, asset.location, asset.owner, asset.manufacturer]
            .some((value) => String(value || '').toLowerCase().includes(needle));
        });
      }, [state.assets, search, category, status]);
      const hasFilters = search.trim() !== '' || category !== 'all' || status !== 'all';
      const clearFilters = () => { setSearch(''); setCategory('all'); setStatus('all'); };
      const openRegister = () => openModal({ type: 'inbound' });
      const selected = selectedId ? assetById.get(selectedId) || null : null;
      const selectedAnalysis = selected ? analytics.analysisByAsset.get(selected.id) : null;
      const selectedSensors = selected ? analytics.sensorsByAsset.get(selected.id) || [] : [];
      const selectedWOs = selected
        ? state.workOrders.filter((wo) => wo.assetId === selected.id).sort((a, b) => b.createdAt - a.createdAt)
        : [];

      const drawer = selected ? h(Drawer, {
        title: selected.name, subtitle: `${selected.id} · ${t(`category.${selected.category}`)} · ${selected.location}`,
        icon: 'cpu', closeLabel: t('common.close'), onClose: () => setSelectedId(null),
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: () => setSelectedId(null) }, t('common.close')),
          h(Button, {
            variant: 'primary', icon: 'wrench',
            onClick: () => openModal({
              type: 'workOrder', defaults: { assetId: selected.id, type: 'corrective', priority: 'P2' },
            }),
          }, t('assets.createWO'))),
      },
      h('div', { className: 'ab-drawer-summary' },
        h(HealthRing, {
          value: selectedAnalysis.health, size: 64, stroke: 5, tone: riskTone(selectedAnalysis.risk),
          label: `${t('pred.health')} ${selectedAnalysis.health}`,
        }),
        h('div', { className: 'ab-drawer-summary-copy' },
          h('div', { className: 'ab-inline-badges' },
            h(Badge, { tone: riskTone(selectedAnalysis.risk) }, t(`risk.${selectedAnalysis.risk}`)),
            h(AssetStatusPill, { status: selected.status, t })),
          h('div', { className: 'ab-drawer-failure' }, selectedAnalysis.failureMode),
          h('div', { className: 'ab-drawer-rul' }, `${t('pred.rulShort')} · ${rulText(selectedAnalysis, t)}`)),
        h('div', { className: 'ab-drawer-status-select' },
          h('label', { htmlFor: 'ab-asset-status-select' }, t('assets.statusChange')),
          h('select', {
            id: 'ab-asset-status-select', className: 'ab-select', value: selected.status,
            onChange: (event) => onUpdateStatus(selected.id, event.target.value),
          }, ['running', 'standby', 'maintenance', 'fault'].map((value) => h('option', { key: value, value }, t(`assetStatus.${value}`)))))),
      h('div', { className: 'ab-section-title' }, t('assets.section.identity')),
      h('dl', { className: 'ab-info-grid' },
        infoItem(t('assets.field.model'), selected.model || '—'),
        infoItem(t('assets.field.serial'), selected.serialNumber || '—'),
        infoItem(t('assets.field.manufacturer'), selected.manufacturer || '—'),
        infoItem(t('assets.col.criticality'), h(Badge, { tone: criticalityTone(selected.criticality) }, t(`criticality.${selected.criticality}`))),
        infoItem(t('assets.col.owner'), selected.owner || t('common.unassigned')),
        infoItem(t('assets.field.supplier'), selected.supplier || '—'),
        infoItem(t('assets.field.purchased'), formatDate(selected.purchaseDate, locale)),
        infoItem(t('assets.field.commissioned'), formatDate(selected.commissionDate, locale)),
        infoItem(t('assets.field.warranty'),
          h('span', { className: 'ab-inline-value' },
            formatDate(selected.warrantyUntil, locale),
            h('span', {
              className: selected.warrantyUntil < Date.now() ? 'ab-text-danger' : 'ab-text-success',
            }, selected.warrantyUntil < Date.now() ? t('assets.warrantyExpired') : t('assets.warrantyActive')))),
        infoItem(t('assets.field.price'), formatMoney(selected.purchasePrice, locale)),
        infoItem(t('assets.field.po'), selected.poNumber || '—'),
        infoItem(t('assets.field.lastRepair'),
          selected.lastRepairAt ? formatDate(selected.lastRepairAt, locale) : '—')),
      h('div', { className: 'ab-section-title' }, t('assets.section.sensors')),
      selectedSensors.length
        ? h('div', { className: 'ab-sensor-mini-grid' }, selectedSensors.map((sensor) => {
          const value = latestReading(sensor);
          const tone = value >= sensor.alarm ? 'danger' : value >= sensor.warn ? 'warn' : 'success';
          return h('div', { key: sensor.id, className: 'ab-sensor-mini' },
            h('div', { className: 'ab-sensor-mini-label' },
              h('span', { className: `ab-dot ab-text-${tone}` }), t(`sensor.${sensor.type}`)),
            h('div', { className: 'ab-sensor-mini-value' }, h('strong', null, value), h('span', null, sensor.unit)),
            h('div', { className: 'ab-sensor-mini-threshold' },
              t('pred.threshold', { warn: sensor.warn, alarm: sensor.alarm, unit: sensor.unit })));
        }))
        : h('div', { className: 'ab-muted-note' }, t('assets.noSensors')),
      h('div', { className: 'ab-section-title' }, t('assets.section.workorders')),
      selectedWOs.length
        ? h('div', { className: 'ab-wo-mini-list' }, selectedWOs.slice(0, 4).map((wo) => h('button', {
          key: wo.id, type: 'button', className: 'ab-wo-mini',
          onClick: () => { setSelectedId(null); navigate('repairs', { workOrderId: wo.id }); },
        },
        h('div', { className: 'ab-wo-mini-main' },
          h('div', { className: 'ab-wo-mini-title' }, wo.title),
          h('div', { className: 'ab-wo-mini-sub' }, `${wo.id} · ${formatDate(wo.createdAt, locale)}`)),
        h(WoStatusPill, { status: wo.status, t }))).concat(
          selectedWOs.length > 4 ? [h('div', { key: 'more', className: 'ab-muted-note' }, t('assets.moreWorkOrders', { n: selectedWOs.length - 4 }))] : [],
        ))
        : h('div', { className: 'ab-muted-note' }, t('assets.noWorkOrders'))) : null;

      return h(React.Fragment, null,
        h('div', { className: 'ab-kpis' },
          h(Kpi, {
            label: t('assets.kpi.total'), value: state.assets.length, icon: 'assets', tone: 'accent',
            hint: t('assets.kpi.totalHint', { n: new Set(state.assets.map((asset) => asset.category)).size }),
          }),
          h(Kpi, {
            label: t('assets.kpi.value'), value: formatMoney(analytics.assetValue, locale, true), icon: 'package', tone: 'accent',
            hint: t('assets.kpi.valueHint'), title: formatMoney(analytics.assetValue, locale),
          }),
          h(Kpi, {
            label: t('assets.kpi.risk'), value: analytics.riskCounts.high, icon: 'alert', tone: 'danger',
            hint: t('assets.kpi.riskHint'),
          }),
          h(Kpi, {
            label: t('assets.kpi.health'), value: analytics.avgHealth, icon: 'pulse', tone: analytics.avgHealth >= 80 ? 'success' : 'warn',
            hint: t('assets.kpi.healthHint'),
          })),
        h('div', { className: 'ab-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('assets.search') }),
          h('select', {
            className: 'ab-select ab-filter-select', value: category, 'aria-label': t('assets.col.category'),
            onChange: (event) => setCategory(event.target.value),
          }, h('option', { value: 'all' }, t('common.allCategories')),
          categories.map((code) => h('option', { key: code, value: code }, t(`category.${code}`)))),
          h('select', {
            className: 'ab-select ab-filter-select', value: status, 'aria-label': t('assets.col.status'),
            onChange: (event) => setStatus(event.target.value),
          }, h('option', { value: 'all' }, t('common.allStatuses')),
          ASSET_STATUSES.map((value) => h('option', { key: value, value }, t(`assetStatus.${value}`)))),
          h('div', { className: 'ab-toolbar-end' },
            h(Button, { variant: 'primary', icon: 'plus', onClick: openRegister }, t('assets.register')))),
        h('section', { className: 'ab-table-card' },
          filtered.length
            ? h(React.Fragment, null,
              h('div', { className: 'ab-table-wrap' }, h('table', { className: 'ab-table ab-table-assets' },
                h('thead', null, h('tr', null,
                  h('th', null, t('assets.col.asset')),
                  h('th', null, t('assets.col.category')),
                  h('th', null, t('assets.col.location')),
                  h('th', { className: 'ab-col-compact-hide' }, t('assets.col.criticality')),
                  h('th', { className: 'ab-col-compact-hide' }, t('assets.col.owner')),
                  h('th', null, t('assets.col.health')),
                  h('th', null, t('assets.col.status')),
                  h('th', { className: 'ab-th-action' }, t('assets.col.action')))),
                h('tbody', null, filtered.map((asset) => {
                  const analysis = analytics.analysisByAsset.get(asset.id) || analyzeAsset(asset, [], Date.now());
                  const tone = riskTone(analysis.risk);
                  return h('tr', { key: asset.id },
                    h('td', null, h('button', {
                      type: 'button', className: 'ab-cell-link', onClick: () => setSelectedId(asset.id),
                    }, asset.name),
                    h('div', { className: 'ab-cell-sub' }, `${asset.id} · ${asset.model || '—'}`)),
                    h('td', null, t(`category.${asset.category}`)),
                    h('td', null, asset.location),
                    h('td', { className: 'ab-col-compact-hide' }, h(Badge, { tone: criticalityTone(asset.criticality) }, t(`criticality.${asset.criticality}`))),
                    h('td', { className: 'ab-col-compact-hide' }, asset.owner || t('common.unassigned')),
                    h('td', null, h('div', { className: 'ab-health-cell' },
                      h('div', { className: 'ab-health-bar' },
                        h('span', { className: `ab-health-fill ab-text-${tone}`, style: { width: `${analysis.health}%` } })),
                      h('span', { className: 'ab-health-num' }, analysis.health))),
                    h('td', null, h(AssetStatusPill, { status: asset.status, t })),
                    h('td', { className: 'ab-td-action' }, h(Button, {
                      variant: 'ghost', size: 'sm', onClick: () => setSelectedId(asset.id),
                    }, t('common.details'))));
                })))))
              : h(EmptyState, {
                icon: 'assets',
                title: hasFilters || state.assets.length ? t('assets.emptyFilter') : t('assets.empty'),
                action: hasFilters && state.assets.length
                  ? h(Button, { variant: 'secondary', onClick: clearFilters }, t('common.clearFilters'))
                  : h(Button, { variant: 'primary', icon: 'plus', onClick: openRegister }, t('assets.register')),
              }),
          filtered.length ? h(TableFooter, { shown: filtered.length, total: state.assets.length, t }) : null),
        drawer);
    }
    function infoItem(label, value) {
      return h('div', { className: 'ab-info-item' },
        h('dt', null, label), h('dd', null, value));
    }

    function InboundPage({ state, t, locale, navigate, openModal, onInboundAction, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(() => (params && INBOUND_STATUSES.includes(params.status) ? params.status : 'all'));
      const [returnId, setReturnId] = useState(null);
      const [acceptId, setAcceptId] = useState(null);
      const now = Date.now();
      const counts = { pending: 0, inspecting: 0, stored: 0, returned: 0 };
      for (const item of state.inbound) counts[item.status] = (counts[item.status] || 0) + 1;
      const storedValue = state.inbound.filter((item) => item.status === 'stored')
        .reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
      const filtered = useMemo(() => {
        const needle = search.trim().toLowerCase();
        return [...state.inbound].sort((a, b) => b.createdAt - a.createdAt).filter((item) => {
          if (status !== 'all' && item.status !== status) return false;
          if (!needle) return true;
          return [item.id, item.name, item.supplier, item.poNumber, item.model, item.serialNumber]
            .some((value) => String(value || '').toLowerCase().includes(needle));
        });
      }, [state.inbound, search, status]);
      const hasFilters = search.trim() !== '' || status !== 'all';
      const clearFilters = () => { setSearch(''); setStatus('all'); };
      const register = () => openModal({ type: 'inbound' });
      const returning = returnId ? state.inbound.find((item) => item.id === returnId) : null;
      const accepting = acceptId ? state.inbound.find((item) => item.id === acceptId) : null;
      return h(React.Fragment, null,
        h('div', { className: 'ab-kpis' },
          h(Kpi, {
            label: t('inbound.kpi.pending'), value: counts.pending, icon: 'inbound', tone: 'accent',
            hint: t('inbound.kpi.pendingHint'),
          }),
          h(Kpi, {
            label: t('inbound.kpi.inspecting'), value: counts.inspecting, icon: 'search', tone: 'warn',
            hint: t('inbound.kpi.inspectingHint'),
          }),
          h(Kpi, {
            label: t('inbound.kpi.stored'), value: counts.stored, icon: 'checkCircle', tone: 'success',
            hint: t('inbound.kpi.storedHint'),
          }),
          h(Kpi, {
            label: t('inbound.kpi.value'), value: formatMoney(storedValue, locale, true), icon: 'package', tone: 'accent',
            hint: t('inbound.kpi.valueHint'),
          })),
        h('div', { className: 'ab-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('inbound.search') }),
          h('select', {
            className: 'ab-select ab-filter-select', value: status, 'aria-label': t('inbound.col.status'),
            onChange: (event) => setStatus(event.target.value),
          }, h('option', { value: 'all' }, t('common.allStatuses')),
          INBOUND_STATUSES.map((value) => h('option', { key: value, value }, t(`inboundStatus.${value}`)))),
          h('div', { className: 'ab-toolbar-end' },
            h(Button, { variant: 'primary', icon: 'plus', onClick: register }, t('inbound.register')))),
        h('section', { className: 'ab-table-card' },
          filtered.length
            ? h(React.Fragment, null,
              h('div', { className: 'ab-table-wrap' }, h('table', { className: 'ab-table ab-table-inbound' },
                h('thead', null, h('tr', null,
                  h('th', null, t('inbound.col.id')),
                  h('th', null, t('inbound.col.device')),
                  h('th', { className: 'ab-col-compact-hide' }, t('inbound.col.supplier')),
                  h('th', null, t('inbound.col.amount')),
                  h('th', null, t('inbound.col.expected')),
                  h('th', null, t('inbound.col.status')),
                  h('th', { className: 'ab-th-action' }, t('inbound.col.actions')))),
                h('tbody', null, filtered.map((item) => h('tr', { key: item.id },
                  h('td', null, h('div', { className: 'ab-cell-title ab-mono' }, item.id),
                    h('div', { className: 'ab-cell-sub' }, formatDateTime(item.createdAt, locale))),
                  h('td', null, h('div', { className: 'ab-cell-title' }, item.name),
                    h('div', { className: 'ab-cell-sub' }, `${t(`category.${item.category}`)} · ${item.model || '—'}`),
                    h('div', { className: 'ab-cell-sub ab-compact-only' }, item.supplier || '—')),
                  h('td', { className: 'ab-col-compact-hide' }, h('div', null, item.supplier || '—'),
                    h('div', { className: 'ab-cell-sub' }, item.poNumber || '—')),
                  h('td', null, formatMoney(item.unitPrice * item.qty, locale)),
                  h('td', null, formatDate(item.expectedAt, locale),
                    item.status === 'stored' && item.storedAt
                      ? h('div', { className: 'ab-cell-sub' }, t('inbound.storedOn', { date: formatDate(item.storedAt, locale) }))
                      : null),
                  h('td', null, h(InboundStatusPill, { status: item.status, t })),
                  h('td', { className: 'ab-td-action' }, h('div', { className: 'ab-row-actions' },
                    item.status === 'pending'
                      ? h(Button, {
                        variant: 'subtle', size: 'sm',
                        onClick: () => onInboundAction('start', item.id),
                      }, t('inbound.start')) : null,
                    item.status === 'inspecting'
                      ? h(Button, {
                        variant: 'primary', size: 'sm',
                        onClick: () => setAcceptId(item.id),
                      }, t('inbound.accept')) : null,
                    item.status === 'inspecting'
                      ? h(Button, {
                        variant: 'ghost', size: 'sm',
                        onClick: () => setReturnId(item.id),
                      }, t('inbound.return')) : null,
                    item.status === 'stored' && item.assetId
                      ? h(Button, {
                        variant: 'ghost', size: 'sm',
                        onClick: () => navigate('assets', { assetId: item.assetId }),
                      }, t('inbound.viewAsset')) : null,
                    item.status === 'returned'
                      ? h('span', { className: 'ab-muted-note' }, '—') : null))))))))
              : h(EmptyState, {
                icon: 'inbound',
                title: hasFilters || state.inbound.length ? t('inbound.emptyFilter') : t('inbound.empty'),
                action: hasFilters && state.inbound.length
                  ? h(Button, { variant: 'secondary', onClick: clearFilters }, t('common.clearFilters'))
                  : h(Button, { variant: 'primary', icon: 'plus', onClick: register }, t('inbound.register')),
              }),
          filtered.length ? h(TableFooter, { shown: filtered.length, total: state.inbound.length, t }) : null),
        acceptId ? h(ConfirmDialog, {
          title: t('inbound.confirmAcceptTitle'),
          message: t('inbound.confirmAcceptBody', {
            name: accepting ? accepting.name : '—', id: accepting ? accepting.id : acceptId,
          }),
          confirmLabel: t('inbound.accept'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'),
          danger: false, onCancel: () => setAcceptId(null),
          onConfirm: () => { const id = acceptId; setAcceptId(null); onInboundAction('accept', id); },
        }) : null,
        returnId ? h(ConfirmDialog, {
          title: t('inbound.confirmReturnTitle'),
          message: t('inbound.confirmReturnBody', { id: returning ? returning.id : returnId }),
          confirmLabel: t('inbound.return'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'),
          danger: true, onCancel: () => setReturnId(null),
          onConfirm: () => { const id = returnId; setReturnId(null); onInboundAction('return', id); },
        }) : null);
    }

    function PartsPage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [filter, setFilter] = useState(() => (params && params.filter === 'low' ? 'low' : 'all'));
      const lowCount = analytics.lowStockParts.length;
      const filtered = useMemo(() => {
        const needle = search.trim().toLowerCase();
        const list = [...state.parts].filter((part) => {
          if (filter === 'low' && part.stock > part.safetyStock) return false;
          if (!needle) return true;
          const haystack = [part.name, part.id, part.spec, part.location, part.supplier]
            .concat((part.applicableCategories || []).map((code) => t(`category.${code}`)));
          return haystack.some((value) => String(value || '').toLowerCase().includes(needle));
        });
        if (filter === 'low') {
          list.sort((a, b) => (a.stock / Math.max(1, a.safetyStock)) - (b.stock / Math.max(1, b.safetyStock)) || a.id.localeCompare(b.id));
        } else {
          list.sort((a, b) => a.id.localeCompare(b.id));
        }
        return list;
      }, [state.parts, search, filter, t]);
      const hasFilters = search.trim() !== '' || filter === 'low';
      const clearFilters = () => { setSearch(''); setFilter('all'); };
      return h(React.Fragment, null,
        h('div', { className: 'ab-kpis' },
          h(Kpi, {
            label: t('parts.kpi.skus'), value: state.parts.length, icon: 'parts', tone: 'accent',
            hint: t('parts.kpi.skusHint', { n: analytics.partsByCategory.size }),
          }),
          h(Kpi, {
            label: t('parts.kpi.value'), value: formatMoney(analytics.partsValue, locale), icon: 'package', tone: 'accent',
            hint: t('parts.kpi.valueHint'), title: formatMoney(analytics.partsValue, locale),
          }),
          h(Kpi, {
            label: t('parts.kpi.low'), value: lowCount, icon: 'alert', tone: 'warn',
            hint: t('parts.kpi.lowHint'),
          }),
          h(Kpi, {
            label: t('parts.kpi.out'), value: analytics.outOfStock, icon: 'inbound', tone: 'danger',
            hint: t('parts.kpi.outHint'),
          })),
        h('div', { className: 'ab-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('parts.search') }),
          h(Segmented, {
            value: filter, ariaLabel: t('parts.col.status'),
            options: [
              { value: 'all', label: t('parts.filter.all'), count: state.parts.length },
              { value: 'low', label: t('parts.filter.low', { n: lowCount }), count: undefined },
            ],
            onChange: setFilter,
          }),
          h('div', { className: 'ab-toolbar-end' },
            h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'part' }) }, t('parts.add')))),
        h('section', { className: 'ab-table-card' },
          filtered.length
            ? h(React.Fragment, null,
              h('div', { className: 'ab-table-wrap' }, h('table', { className: 'ab-table ab-table-parts' },
                h('thead', null, h('tr', null,
                  h('th', null, t('parts.col.part')),
                  h('th', { className: 'ab-col-compact-hide' }, t('parts.col.applicable')),
                  h('th', null, t('parts.col.stock')),
                  h('th', null, t('parts.col.price')),
                  h('th', null, t('parts.col.location')),
                  h('th', null, t('parts.col.status')),
                  h('th', { className: 'ab-th-action' }, t('parts.col.actions')))),
                h('tbody', null, filtered.map((part) => {
                  const st = stockStatus(part);
                  const tone = stockTone(st);
                  const cap = Math.max(part.maxStock || 0, part.safetyStock || 0, 1);
                  return h('tr', { key: part.id },
                    h('td', null, h('div', { className: 'ab-cell-title' }, part.name),
                      h('div', { className: 'ab-cell-sub' }, `${part.id} · ${part.spec || '—'}`)),
                    h('td', { className: 'ab-col-compact-hide' }, (part.applicableCategories || []).map((code) => t(`category.${code}`)).join(' / ')),
                    h('td', null, h('div', { className: 'ab-stock-cell' },
                      h('div', { className: 'ab-stock-cell-num' },
                        h('strong', { className: `ab-text-${tone}` }, part.stock),
                        h('span', null, ` / ${part.safetyStock} ${part.unit}`)),
                      h('div', { className: 'ab-stock-bar' },
                        h('span', { className: `ab-text-${tone}`, style: { width: `${clamp((part.stock / cap) * 100, 0, 100)}%` } })))),
                    h('td', null, formatMoney(part.unitPrice, locale)),
                    h('td', null, h('span', { className: 'ab-mono ab-small' }, part.location)),
                    h('td', null, h(StockStatusPill, { part, t })),
                    h('td', { className: 'ab-td-action' }, h(Button, {
                      variant: 'ghost', size: 'sm', icon: 'package',
                      onClick: () => openModal({ type: 'stock', partId: part.id, mode: 'receive' }),
                    }, t('parts.action.stock'))));
                })))))
              : h(EmptyState, {
                icon: 'parts',
                title: hasFilters || state.parts.length ? t('parts.emptyFilter') : t('parts.empty'),
                action: hasFilters && state.parts.length
                  ? h(Button, { variant: 'secondary', onClick: clearFilters }, t('common.clearFilters'))
                  : h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'part' }) }, t('parts.add')),
              }),
          filtered.length ? h(TableFooter, { shown: filtered.length, total: state.parts.length, t }) : null));
    }

    function WorkOrderPartsPicker({ wo, state, t, locale, onAddPart }) {
      const available = useMemo(() => state.parts.filter((part) => part.stock > 0), [state.parts]);
      const [partId, setPartId] = useState(() => (available[0] ? available[0].id : ''));
      const [qty, setQty] = useState('1');
      const [error, setError] = useState('');
      const [pending, setPending] = useState(null);
      useEffect(() => {
        if (!available.some((part) => part.id === partId)) setPartId(available[0] ? available[0].id : '');
      }, [available, partId]);
      if (!available.length) {
        return h('div', { className: 'ab-muted-note' }, t('repairs.noPartsOption'));
      }
      const submit = () => {
        const amount = Number(qty);
        const picked = available.find((part) => part.id === partId);
        if (!partId || !picked || !Number.isInteger(amount) || amount <= 0) {
          setError(t('stock.invalidQty'));
          return;
        }
        if (amount > picked.stock) {
          setError(t('repairs.partOut'));
          return;
        }
        setPending({
          partId, qty: amount, name: picked.name, unit: picked.unit,
          before: picked.stock, after: picked.stock - amount,
        });
      };
      const confirmIssue = () => {
        if (!pending) return;
        const result = onAddPart(wo.id, pending.partId, pending.qty);
        setPending(null);
        if (!result || !result.ok) {
          setError(t('repairs.partOut'));
          return;
        }
        setQty('1');
        setError('');
      };
      return h(React.Fragment, null,
        h('form', {
          className: 'ab-part-picker', noValidate: true,
          onSubmit: (event) => { event.preventDefault(); submit(); },
        },
        h('div', { className: 'ab-part-picker-row' },
          h('div', { className: 'ab-part-picker-field ab-grow' },
            h('label', { htmlFor: 'ab-part-picker-select' }, t('repairs.partSelect')),
            h('select', {
              id: 'ab-part-picker-select', className: 'ab-select', value: partId,
              onChange: (event) => { setPartId(event.target.value); setError(''); },
            }, available.map((part) => h('option', { key: part.id, value: part.id },
              `${part.name} · ${part.id} · ${t('parts.stockShort')} ${part.stock} ${part.unit}`)))),
          h('div', { className: 'ab-part-picker-field ab-qty' },
            h('label', { htmlFor: 'ab-part-picker-qty' }, t('repairs.partQty')),
            h('input', {
              id: 'ab-part-picker-qty', className: 'ab-input', type: 'number', min: '1', step: '1',
              value: qty, onChange: (event) => { setQty(event.target.value); setError(''); },
            })),
          h(Button, { variant: 'secondary', type: 'submit', icon: 'plus' }, t('repairs.addPartAction'))),
        error ? h('div', { className: 'ab-inline-error', role: 'alert' }, error) : null),
        pending ? h(ConfirmDialog, {
          title: t('repairs.partConfirmTitle'),
          message: t('repairs.partConfirmBody', {
            part: pending.name, qty: pending.qty, before: pending.before, after: pending.after, unit: pending.unit,
          }),
          confirmLabel: t('repairs.partConfirm'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'),
          danger: false, onCancel: () => setPending(null), onConfirm: confirmIssue,
        }) : null);
    }

    function WorkOrdersPage({ state, analytics, t, locale, openModal, params, onTransition, onAddPart }) {
      const now = Date.now();
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(() => (
        params && WO_STATUSES.includes(params.status) ? params.status : 'all'
      ));
      const [selectedId, setSelectedId] = useState(() => (
        params && params.workOrderId && state.workOrders.some((wo) => wo.id === params.workOrderId)
          ? params.workOrderId : null
      ));
      const assetById = new Map(state.assets.map((asset) => [asset.id, asset]));
      const partById = new Map(state.parts.map((part) => [part.id, part]));
      const filtered = useMemo(() => {
        const needle = search.trim().toLowerCase();
        return [...state.workOrders].sort((a, b) => b.createdAt - a.createdAt).filter((wo) => {
          if (status !== 'all' && wo.status !== status) return false;
          if (!needle) return true;
          const asset = assetById.get(wo.assetId);
          return [wo.id, wo.title, wo.assignee, wo.description, asset ? asset.name : '']
            .some((value) => String(value || '').toLowerCase().includes(needle));
        });
      }, [state.workOrders, status, search]);
      const hasFilters = search.trim() !== '' || status !== 'all';
      const clearFilters = () => { setSearch(''); setStatus('all'); };
      const create = () => openModal({
        type: 'workOrder', defaults: { assetId: state.assets[0] ? state.assets[0].id : '', type: 'corrective', priority: 'P2' },
      });
      const allOptions = [
        { value: 'all', label: t('repairs.filter.all'), count: state.workOrders.length },
        ...WO_STATUSES.map((value) => ({
          value, label: t(`woStatus.${value}`), count: analytics.woCounts[value] || 0,
        })),
      ];
      const selected = selectedId ? state.workOrders.find((wo) => wo.id === selectedId) || null : null;
      const selectedAsset = selected ? assetById.get(selected.assetId) : null;

      let drawer = null;
      if (selected) {
        const partsCost = (selected.parts || []).reduce((sum, used) => {
          const part = partById.get(used.partId);
          return sum + (part ? part.unitPrice * used.qty : 0);
        }, 0);
        const totalCost = partsCost + (Number(selected.laborCost) || 0);
        const evLabel = (event) => t(`repairs.event.${event.code}`, event.data || {});
        const actorLabel = (event) => event.actor === 'system'
          ? t('common.system') : (event.actor || t('common.maintenance'));
        const footer = selected.status === 'open'
          ? [
            h(Button, { key: 'close', variant: 'secondary', onClick: () => setSelectedId(null) }, t('common.close')),
            h(Button, {
              key: 'start', variant: 'primary', icon: 'wrench',
              onClick: () => onTransition(selected.id, 'start'),
            }, t('repairs.execute.start')),
          ]
          : selected.status === 'in_progress'
            ? [
              h(Button, { key: 'close', variant: 'secondary', onClick: () => setSelectedId(null) }, t('common.close')),
              h(Button, {
                key: 'wait', variant: 'secondary', icon: 'clock',
                onClick: () => onTransition(selected.id, 'wait'),
              }, t('repairs.execute.waiting')),
              h(Button, {
                key: 'complete', variant: 'primary', icon: 'check',
                onClick: () => openModal({ type: 'completeWO', workOrderId: selected.id }),
              }, t('repairs.execute.complete')),
            ]
            : selected.status === 'waiting_parts'
              ? [
                h(Button, { key: 'close', variant: 'secondary', onClick: () => setSelectedId(null) }, t('common.close')),
                h(Button, {
                  key: 'resume', variant: 'primary', icon: 'rotate',
                  onClick: () => onTransition(selected.id, 'resume'),
                }, t('repairs.execute.resume')),
              ]
              : [h(Button, { key: 'close', variant: 'secondary', onClick: () => setSelectedId(null) }, t('common.close'))];
        drawer = h(Drawer, {
          title: selected.title, subtitle: `${selected.id}${selectedAsset ? ` · ${selectedAsset.name}` : ''}`,
          icon: 'wrench', closeLabel: t('common.close'), onClose: () => setSelectedId(null), footer,
        },
        h('div', { className: 'ab-inline-badges' },
          h(WoStatusPill, { status: selected.status, t }),
          h(Badge, { tone: priorityTone(selected.priority) }, t(`woPriority.${selected.priority}`)),
          h(Badge, { tone: 'neutral' }, t(`woType.${selected.type}`))),
        h('div', { className: 'ab-drawer-description' }, selected.description),
        h('dl', { className: 'ab-info-grid' },
          infoItem(t('repairs.form.asset'), selectedAsset ? selectedAsset.name : '—'),
          infoItem(t('repairs.form.assignee'), selected.assignee || t('common.unassigned')),
          infoItem(t('repairs.field.created'), formatDateTime(selected.createdAt, locale)),
          infoItem(t('repairs.form.due'), formatDate(selected.dueAt, locale)),
          selected.completedAt
            ? infoItem(t('repairs.field.completed'), formatDateTime(selected.completedAt, locale)) : null,
          selected.planId ? infoItem(t('repairs.field.plan'), selected.planId) : null),
        h('div', { className: 'ab-section-title' }, t('repairs.cost')),
        h('div', { className: 'ab-cost-grid' },
          h('div', { className: 'ab-cost-item' }, h('span', null, t('repairs.costParts')), h('strong', null, formatMoney(partsCost, locale))),
          h('div', { className: 'ab-cost-item' }, h('span', null, t('repairs.costLabor')), h('strong', null, formatMoney(Number(selected.laborCost) || 0, locale))),
          h('div', { className: 'ab-cost-item is-total' }, h('span', null, t('repairs.totalCost')), h('strong', null, formatMoney(totalCost, locale)))),
        selected.status === 'completed'
          ? h(React.Fragment, null,
            h('div', { className: 'ab-section-title' }, t('repairs.completeNote')),
            h('div', { className: 'ab-note-box' }, selected.completionNote || '—'),
            h('div', { className: 'ab-cost-grid ab-cost-grid-two' },
              h('div', { className: 'ab-cost-item' }, h('span', null, t('repairs.labor')), h('strong', null, t('repairs.hoursValue', { n: selected.laborHours || 0 })))))
          : null,
        h('div', { className: 'ab-section-title' }, t('repairs.parts')),
        (selected.parts || []).length
          ? h('div', { className: 'ab-used-parts' }, selected.parts.map((used) => {
            const part = partById.get(used.partId);
            return h('div', { key: used.partId, className: 'ab-used-part' },
              h('div', { className: 'ab-used-part-main' },
                h('div', { className: 'ab-used-part-name' }, part ? part.name : used.partId),
                h('div', { className: 'ab-cell-sub' }, part ? `${part.id} · ${formatMoney(part.unitPrice, locale)} / ${part.unit}` : used.partId)),
              h('div', { className: 'ab-used-part-side' },
                h('strong', null, `×${used.qty}`),
                part ? h('span', null, formatMoney(part.unitPrice * used.qty, locale)) : null));
          }))
          : h('div', { className: 'ab-muted-note' }, t('repairs.partsEmpty')),
        selected.status !== 'completed'
          ? h(WorkOrderPartsPicker, { wo: selected, state, t, locale, onAddPart })
          : null,
        h('div', { className: 'ab-section-title' }, t('repairs.timeline')),
        h('ol', { className: 'ab-timeline' }, [...(selected.timeline || [])].sort((a, b) => a.at - b.at).map((event) => h('li', {
          key: event.id, className: 'ab-timeline-item',
        },
        h('span', { className: 'ab-timeline-dot' }),
        h('div', { className: 'ab-timeline-copy' },
          h('div', { className: 'ab-timeline-head' },
            h('span', { className: 'ab-timeline-label' }, evLabel(event)),
            h('span', { className: 'ab-timeline-time' }, formatDateTime(event.at, locale))),
          h('div', { className: 'ab-timeline-actor' }, actorLabel(event)),
          event.code === 'waiting_parts' && event.data && event.data.note
            ? h('div', { className: 'ab-timeline-note' }, event.data.note) : null)))));
      }

      return h(React.Fragment, null,
        h('div', { className: 'ab-kpis' },
          h(Kpi, {
            label: t('repairs.kpi.active'),
            value: (analytics.woCounts.in_progress || 0) + (analytics.woCounts.waiting_parts || 0),
            icon: 'wrench', tone: 'accent', hint: t('repairs.kpi.activeHint'),
          }),
          h(Kpi, {
            label: t('repairs.kpi.urgent'), value: analytics.p1Active, icon: 'alert', tone: 'danger',
            hint: t('repairs.kpi.urgentHint'),
          }),
          h(Kpi, {
            label: t('repairs.kpi.monthDone'), value: analytics.completedMonth, icon: 'checkCircle', tone: 'success',
            hint: t('repairs.kpi.monthDoneHint'),
          }),
          h(Kpi, {
            label: t('repairs.kpi.cost'), value: formatMoney(analytics.repairCost, locale, true), icon: 'package', tone: 'accent',
            hint: t('repairs.kpi.costHint'),
          })),
        h('div', { className: 'ab-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('repairs.search') }),
          h('div', { className: 'ab-toolbar-end' },
            h(Button, { variant: 'primary', icon: 'plus', onClick: create }, t('repairs.create')))),
        h('div', { className: 'ab-filter-row' },
          h(Segmented, {
            value: status, ariaLabel: t('repairs.col.status'), options: allOptions, onChange: setStatus,
          })),
        h('section', { className: 'ab-table-card' },
          filtered.length
            ? h(React.Fragment, null,
              h('div', { className: 'ab-table-wrap' }, h('table', { className: 'ab-table ab-table-repairs' },
                h('thead', null, h('tr', null,
                  h('th', null, t('repairs.col.wo')),
                  h('th', null, t('repairs.col.asset')),
                  h('th', { className: 'ab-col-compact-hide' }, t('repairs.col.type')),
                  h('th', null, t('repairs.col.priority')),
                  h('th', { className: 'ab-col-compact-hide' }, t('repairs.col.assignee')),
                  h('th', null, t('repairs.col.due')),
                  h('th', null, t('repairs.col.status')),
                  h('th', { className: 'ab-th-action' }, t('repairs.col.actions')))),
                h('tbody', null, filtered.map((wo) => {
                  const asset = assetById.get(wo.assetId);
                  const active = wo.status !== 'completed';
                  const overdue = active && wo.dueAt < startOfDay(now);
                  const dueTone = overdue ? 'ab-text-danger' : (daysUntil(wo.dueAt, now) === 0 && active ? 'ab-text-warn' : '');
                  return h('tr', { key: wo.id },
                    h('td', null, h('button', {
                      type: 'button', className: 'ab-cell-link', onClick: () => setSelectedId(wo.id),
                    }, wo.title),
                    h('div', { className: 'ab-cell-sub' }, `${wo.id} · ${formatDate(wo.createdAt, locale)}`)),
                    h('td', null, asset ? asset.name : wo.assetId,
                      asset ? h('div', { className: 'ab-cell-sub' }, asset.id) : null),
                    h('td', { className: 'ab-col-compact-hide' }, t(`woType.${wo.type}`)),
                    h('td', null, h(Badge, { tone: priorityTone(wo.priority) }, t(`woPriority.${wo.priority}`))),
                    h('td', { className: 'ab-col-compact-hide' }, wo.assignee || t('common.unassigned')),
                    h('td', null, h('span', { className: dueTone }, formatDate(wo.dueAt, locale)),
                      h('div', { className: 'ab-cell-sub' }, active
                        ? dueLabel(wo.dueAt, now, t, 'repairs') : t('woStatus.completed'))),
                    h('td', null, h(WoStatusPill, { status: wo.status, t })),
                    h('td', { className: 'ab-td-action' }, h(Button, {
                      variant: 'ghost', size: 'sm', onClick: () => setSelectedId(wo.id),
                    }, t('common.details'))));
                })))))
              : h(EmptyState, {
                icon: 'wrench',
                title: hasFilters || state.workOrders.length ? t('repairs.emptyFilter') : t('repairs.empty'),
                action: hasFilters && state.workOrders.length
                  ? h(Button, { variant: 'secondary', onClick: clearFilters }, t('common.clearFilters'))
                  : h(Button, { variant: 'primary', icon: 'plus', onClick: create }, t('repairs.create')),
              }),
          filtered.length ? h(TableFooter, { shown: filtered.length, total: state.workOrders.length, t }) : null),
        drawer);
    }

    function PredictivePage({ state, analytics, t, locale, openModal, navigate, params }) {
      const now = Date.now();
      const [search, setSearch] = useState('');
      const [selectedId, setSelectedId] = useState(() => (
        params && params.assetId && state.assets.some((asset) => asset.id === params.assetId) ? params.assetId : null
      ));
      const assetById = new Map(state.assets.map((asset) => [asset.id, asset]));
      const filtered = useMemo(() => {
        const needle = search.trim().toLowerCase();
        if (!needle) return analytics.sortedAnalyses;
        return analytics.sortedAnalyses.filter((analysis) => {
          const asset = assetById.get(analysis.assetId);
          if (!asset) return false;
          return [asset.name, asset.id, asset.category, t(`category.${asset.category}`), analysis.failureMode,
            analysis.signalType ? t(`sensor.${analysis.signalType}`) : '']
            .some((value) => String(value || '').toLowerCase().includes(needle));
        });
      }, [analytics.sortedAnalyses, search, t]);
      const drawerAnalysis = selectedId ? analytics.analysisByAsset.get(selectedId) : null;
      const drawerAsset = selectedId ? assetById.get(selectedId) : null;
      let drawer = null;
      if (drawerAsset && drawerAnalysis) {
        const tone = riskTone(drawerAnalysis.risk);
        const signal = drawerAnalysis.signalType ? t(`sensor.${drawerAnalysis.signalType}`) : t('pred.noSignal');
        const mode = drawerAnalysis.failureMode;
        const recommendation = t(`pred.reco.${drawerAnalysis.risk}`, { mode, signal });
        const sensors = analytics.sensorsByAsset.get(drawerAsset.id) || [];
        const activeWO = analytics.activeWorkOrders.find((wo) => wo.assetId === drawerAsset.id && ['predictive', 'corrective', 'preventive', 'inspection'].includes(wo.type));
        const createOrder = () => openModal({
          type: 'workOrder',
          defaults: {
            assetId: drawerAsset.id,
            type: drawerAnalysis.risk === 'low' ? 'preventive' : 'predictive',
            priority: drawerAnalysis.risk === 'high' ? 'P1' : drawerAnalysis.risk === 'medium' ? 'P2' : 'P3',
            title: t('pred.woTitle', {
              mode,
              suffix: drawerAnalysis.risk === 'low' ? t('pred.woSuffixPreventive') : t('pred.woSuffixPredictive'),
            }),
            dueAt: addDays(now, drawerAnalysis.risk === 'high' ? 1 : drawerAnalysis.risk === 'medium' ? 3 : 7),
            assignee: drawerAsset.owner || '',
            description: recommendation,
            planId: null,
          },
        });
        const actionLabel = activeWO
          ? t('pred.viewActiveWO')
          : drawerAnalysis.risk === 'high'
            ? t('pred.createHigh')
            : drawerAnalysis.risk === 'medium' ? t('pred.createMedium') : t('pred.createLow');
        drawer = h(Drawer, {
          title: drawerAsset.name, subtitle: `${drawerAsset.id} · ${t(`category.${drawerAsset.category}`)} · ${drawerAsset.location}`,
          icon: 'pulse', closeLabel: t('common.close'), onClose: () => setSelectedId(null),
          footer: h(React.Fragment, null,
            h(Button, { variant: 'secondary', onClick: () => setSelectedId(null) }, t('common.close')),
            h(Button, {
              variant: 'primary', icon: activeWO ? 'wrench' : 'plus',
              onClick: activeWO ? () => navigate('repairs', { workOrderId: activeWO.id }) : createOrder,
            }, actionLabel)),
        },
        h('div', { className: 'ab-drawer-summary' },
          h(HealthRing, {
            value: drawerAnalysis.health, size: 72, stroke: 6, tone,
            label: `${t('pred.health')} ${drawerAnalysis.health}`,
          }),
          h('div', { className: 'ab-drawer-summary-copy' },
            h('div', { className: 'ab-inline-badges' },
              h(Badge, { tone }, t(`risk.${drawerAnalysis.risk}`)),
              h(AssetStatusPill, { status: drawerAsset.status, t })),
            h('div', { className: 'ab-drawer-failure' }, mode),
            h('div', { className: 'ab-drawer-rul' },
              `${t('pred.rulShort')} · ${rulText(drawerAnalysis, t)} · ${t('pred.confidence')} ${drawerAnalysis.confidence}%`),
            h('div', { className: 'ab-drawer-sub' },
              drawerAnalysis.latestAt ? t('pred.latestSample', { time: formatDateTime(drawerAnalysis.latestAt, locale) }) : t('pred.noSensors')))),
        h('div', { className: `ab-alert-box ab-alert-${tone}`, role: 'note' },
          h(Icon, { name: drawerAnalysis.risk === 'low' ? 'checkCircle' : 'alert', size: 17 }),
          h('span', null, t(`pred.alert${drawerAnalysis.risk === 'high' ? 'High' : drawerAnalysis.risk === 'medium' ? 'Medium' : 'Low'}`))),
        h('div', { className: 'ab-section-title' }, t('pred.failureMode')),
        h('div', { className: 'ab-pred-diagnosis' },
          h('div', { className: 'ab-pred-diagnosis-row' },
            h('span', null, t('pred.failureMode')),
            h('strong', null, mode)),
          h('div', { className: 'ab-pred-diagnosis-row' },
            h('span', null, t('pred.signal')),
            h('strong', null, signal))),
        h('div', { className: 'ab-section-title' }, t('pred.advice')),
        h('div', { className: 'ab-advice-box' }, recommendation),
        h('div', { className: 'ab-section-title' }, t('pred.contributions')),
        h('div', { className: 'ab-section-hint' }, t('pred.contributionsHint')),
        h('div', { className: 'ab-contrib-list' }, drawerAnalysis.contributions.map((item) => {
          const itemTone = item.value >= item.alarm ? 'danger' : item.value >= item.warn ? 'warn' : 'success';
          const width = clamp((Math.max(0, item.severity) / 1.3) * 100, 0, 100);
          return h('div', { key: item.type, className: 'ab-contrib' },
            h('div', { className: 'ab-contrib-top' },
              h('span', { className: 'ab-contrib-name' }, t(`sensor.${item.type}`)),
              h('span', { className: `ab-contrib-value ab-text-${itemTone}` }, `${item.value} ${item.unit}`)),
            h('div', { className: 'ab-contrib-bar' },
              h('span', { className: `ab-text-${itemTone}`, style: { width: `${width}%` } })),
            h('div', { className: 'ab-contrib-meta' },
              h('span', null, t('pred.threshold', { warn: item.warn, alarm: item.alarm, unit: item.unit })),
              h('span', null, t('pred.contributionValue', { n: Math.round(item.cost) }))));
        })),
        h('div', { className: 'ab-section-title' }, t('pred.sensorTrends')),
        h('div', { className: 'ab-sensor-chart-grid' }, sensors.map((sensor) => {
          const value = latestReading(sensor);
          const itemTone = value >= sensor.alarm ? 'danger' : value >= sensor.warn ? 'warn' : 'success';
          return h('div', { key: sensor.id, className: 'ab-sensor-chart' },
            h('div', { className: 'ab-sensor-chart-head' },
              h('span', null, t(`sensor.${sensor.type}`)),
              h('strong', { className: `ab-text-${itemTone}` }, `${value} ${sensor.unit}`)),
            h(Sparkline, { sensor, height: 52, tone: itemTone }),
            h('div', { className: 'ab-sensor-chart-foot' },
              h('span', null, t('pred.threshold', { warn: sensor.warn, alarm: sensor.alarm, unit: sensor.unit }))));
        })));
      }

      return h(React.Fragment, null,
        h('div', { className: 'ab-kpis' },
          h(Kpi, {
            label: t('pred.kpi.monitored'), value: state.assets.length, icon: 'cpu', tone: 'accent',
            hint: t('pred.kpi.monitoredHint'),
          }),
          h(Kpi, {
            label: t('pred.kpi.high'), value: analytics.riskCounts.high, icon: 'alert', tone: 'danger',
            hint: t('pred.kpi.highHint'),
          }),
          h(Kpi, {
            label: t('pred.kpi.medium'), value: analytics.riskCounts.medium, icon: 'pulse', tone: 'warn',
            hint: t('pred.kpi.mediumHint'),
          }),
          h(Kpi, {
            label: t('pred.kpi.points'), value: analytics.sensorPoints, icon: 'activity', tone: 'accent',
            hint: t('pred.kpi.pointsHint'),
          })),
        h('div', { className: 'ab-callout' },
          h('span', { className: 'ab-callout-icon' }, h(Icon, { name: 'shield', size: 18 })),
          h('p', { className: 'ab-callout-text' }, t('pred.note')),
          h('span', { className: 'ab-callout-badge' }, t('pred.ruleBadge'))),
        h('div', { className: 'ab-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('pred.search') }),
          h('div', { className: 'ab-toolbar-end' },
            h(Button, {
              variant: 'primary', icon: 'pulse', onClick: () => openModal({ type: 'collect' }),
            }, t('pred.collect')))),
        filtered.length
          ? h('div', { className: 'ab-pred-grid' }, filtered.map((analysis) => {
            const asset = assetById.get(analysis.assetId);
            if (!asset) return null;
            const tone = riskTone(analysis.risk);
            const sensors = analytics.sensorsByAsset.get(asset.id) || [];
            const primarySensor = analysis.primary ? analysis.primary.sensor : sensors[0];
            const signal = analysis.signalType ? t(`sensor.${analysis.signalType}`) : t('pred.noSignal');
            return h('article', { key: asset.id, className: 'ab-pred-card', 'data-risk': analysis.risk },
              h('div', { className: 'ab-pred-head' },
                h('div', { className: 'ab-pred-title-wrap' },
                  h('div', { className: 'ab-pred-name' }, asset.name),
                  h('div', { className: 'ab-pred-sub' }, `${asset.id} · ${t(`category.${asset.category}`)}`)),
                h(Badge, { tone }, t(`risk.${analysis.risk}`))),
              h('div', { className: 'ab-pred-body' },
                h('div', { className: 'ab-pred-health' },
                  h(HealthRing, {
                    value: analysis.health, size: 58, stroke: 5, tone,
                    label: `${t('pred.health')} ${analysis.health}`,
                  }),
                  h('span', { className: 'ab-pred-health-label' }, t('pred.health'))),
                h('div', { className: 'ab-pred-facts' },
                  h('div', { className: 'ab-fact' },
                    h('span', { className: 'ab-fact-label' }, t('pred.failureMode')),
                    h('span', { className: 'ab-fact-value' }, analysis.failureMode)),
                  h('div', { className: 'ab-fact' },
                    h('span', { className: 'ab-fact-label' }, t('pred.rulShort')),
                    h('span', { className: `ab-fact-value ab-text-${tone}` }, rulText(analysis, t))),
                  h('div', { className: 'ab-fact' },
                    h('span', { className: 'ab-fact-label' }, t('pred.signal')),
                    h('span', { className: 'ab-fact-value' }, signal)))),
              h('div', { className: 'ab-pred-trend' },
                h('div', { className: 'ab-pred-trend-head' },
                  h('span', null, signal),
                  h('span', { className: 'ab-pred-trend-current' }, analysis.primary
                    ? `${analysis.primary.value} ${analysis.primary.unit}` : '—')),
                primarySensor
                  ? h(Sparkline, { sensor: primarySensor, height: 38, tone })
                  : h('div', { className: 'ab-spark-empty', style: { height: 38 } }, t('pred.noTrend'))),
              h('div', { className: 'ab-pred-foot' },
                h('span', { className: 'ab-pred-latest' }, analysis.latestAt
                  ? t('pred.latestSample', { time: relativeTime(analysis.latestAt, now, t, locale) })
                  : t('pred.noSensors')),
                h(Button, {
                  variant: 'subtle', size: 'sm', iconAfter: 'arrowRight',
                  onClick: () => setSelectedId(asset.id),
                }, t('pred.view'))));
          }))
          : h('section', { className: 'ab-table-card' }, h(EmptyState, {
            icon: 'pulse', title: t('pred.empty'),
            action: search.trim() ? h(Button, { variant: 'secondary', onClick: () => setSearch('') }, t('common.clearFilters')) : null,
          })),
        drawer);
    }

    function ConfirmDialog({
      title, message, confirmLabel, cancelLabel, closeLabel, danger = false, onCancel, onConfirm,
    }) {
      return h(Modal, {
        title, onClose: onCancel, closeLabel, width: '440px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onCancel, dataAutofocus: true }, cancelLabel),
          h(Button, { variant: danger ? 'danger' : 'primary', onClick: onConfirm }, confirmLabel)),
      }, h('p', { className: 'ab-confirm-message' }, message));
    }

    function InboundFormModal({ t, onClose, onSubmit }) {
      const [form, setForm] = useState({
        name: '', category: '', model: '', manufacturer: '', serialNumber: '', qty: '1',
        unitPrice: '', supplier: '', poNumber: '', expectedAt: dateKey(addDays(Date.now(), 2)),
        warehouse: '', note: '',
      });
      const [error, setError] = useState('');
      const update = (key, value) => { setForm((prev) => ({ ...prev, [key]: value })); setError(''); };
      const submit = () => {
        const expectedAt = parseDateInput(form.expectedAt);
        const qty = Number(form.qty);
        const unitPrice = Number(form.unitPrice);
        if (!form.name.trim() || !form.category || !form.supplier.trim() || !form.warehouse.trim()) {
          setError(t('form.required'));
          return;
        }
        if (!Number.isInteger(qty) || qty < 1) {
          setError(t('form.invalidInteger'));
          return;
        }
        if (form.unitPrice === '' || !Number.isFinite(unitPrice) || unitPrice < 0) {
          setError(t('form.invalidAmount'));
          return;
        }
        if (!expectedAt) {
          setError(t('form.invalidDate'));
          return;
        }
        onSubmit({
          name: form.name, category: form.category, model: form.model, manufacturer: form.manufacturer,
          serialNumber: form.serialNumber, qty, unitPrice, supplier: form.supplier, poNumber: form.poNumber,
          expectedAt, warehouse: form.warehouse, note: form.note,
        });
      };
      return h(Modal, {
        title: t('inbound.formTitle'), subtitle: t('inbound.formSubtitle'),
        onClose, onSubmit: submit, closeLabel: t('common.close'), width: '640px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'plus' }, t('inbound.formSubmit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'ab-form-grid' },
        h(Field, { label: t('form.name'), htmlFor: 'ab-inbound-name', required: true, className: 'ab-span-2' },
          h('input', {
            id: 'ab-inbound-name', className: 'ab-input', value: form.name, autoComplete: 'off',
            placeholder: t('form.namePlaceholder'), onChange: (event) => update('name', event.target.value),
          })),
        h(Field, { label: t('form.category'), htmlFor: 'ab-inbound-category', required: true },
          h('select', {
            id: 'ab-inbound-category', className: 'ab-select', value: form.category,
            onChange: (event) => update('category', event.target.value),
          }, h('option', { value: '' }, t('form.categoryPlaceholder')),
          CATEGORY_CODES.map((code) => h('option', { key: code, value: code }, t(`category.${code}`))))),
        h(Field, { label: t('form.model'), htmlFor: 'ab-inbound-model' },
          h('input', {
            id: 'ab-inbound-model', className: 'ab-input', value: form.model, autoComplete: 'off',
            placeholder: t('form.modelPlaceholder'), onChange: (event) => update('model', event.target.value),
          })),
        h(Field, { label: t('form.manufacturer'), htmlFor: 'ab-inbound-manufacturer' },
          h('input', {
            id: 'ab-inbound-manufacturer', className: 'ab-input', value: form.manufacturer, autoComplete: 'off',
            placeholder: t('form.manufacturerPlaceholder'), onChange: (event) => update('manufacturer', event.target.value),
          })),
        h(Field, { label: t('form.serial'), htmlFor: 'ab-inbound-serial' },
          h('input', {
            id: 'ab-inbound-serial', className: 'ab-input', value: form.serialNumber, autoComplete: 'off',
            placeholder: t('form.serialPlaceholder'), onChange: (event) => update('serialNumber', event.target.value),
          })),
        h(Field, { label: t('form.qty'), htmlFor: 'ab-inbound-qty', required: true },
          h('input', {
            id: 'ab-inbound-qty', className: 'ab-input', type: 'number', min: '1', step: '1',
            value: form.qty, onChange: (event) => update('qty', event.target.value),
          })),
        h(Field, { label: t('form.unitPrice'), htmlFor: 'ab-inbound-price', required: true },
          h('input', {
            id: 'ab-inbound-price', className: 'ab-input', type: 'number', min: '0', step: '0.01',
            value: form.unitPrice, placeholder: '0.00', onChange: (event) => update('unitPrice', event.target.value),
          })),
        h(Field, { label: t('form.supplier'), htmlFor: 'ab-inbound-supplier', required: true },
          h('input', {
            id: 'ab-inbound-supplier', className: 'ab-input', value: form.supplier, autoComplete: 'off',
            placeholder: t('form.supplierPlaceholder'), onChange: (event) => update('supplier', event.target.value),
          })),
        h(Field, { label: t('form.po'), htmlFor: 'ab-inbound-po' },
          h('input', {
            id: 'ab-inbound-po', className: 'ab-input', value: form.poNumber, autoComplete: 'off',
            placeholder: t('form.poPlaceholder'), onChange: (event) => update('poNumber', event.target.value),
          })),
        h(Field, { label: t('form.expectedDate'), htmlFor: 'ab-inbound-expected', required: true },
          h('input', {
            id: 'ab-inbound-expected', className: 'ab-input', type: 'date', value: form.expectedAt,
            onChange: (event) => update('expectedAt', event.target.value),
          })),
        h(Field, { label: t('form.warehouse'), htmlFor: 'ab-inbound-warehouse', required: true, className: 'ab-span-2' },
          h('input', {
            id: 'ab-inbound-warehouse', className: 'ab-input', value: form.warehouse, autoComplete: 'off',
            placeholder: t('form.warehousePlaceholder'), onChange: (event) => update('warehouse', event.target.value),
          })),
        h(Field, { label: t('form.note'), htmlFor: 'ab-inbound-note', className: 'ab-span-2' },
          h('textarea', {
            id: 'ab-inbound-note', className: 'ab-textarea', rows: 3, value: form.note,
            placeholder: t('form.notePlaceholder'), onChange: (event) => update('note', event.target.value),
          }))),
      h('div', { className: 'ab-form-hint' }, h(Icon, { name: 'shield', size: 15 }), h('span', null, t('inbound.autoHint'))));
    }

    function PartFormModal({ t, onClose, onSubmit }) {
      const [form, setForm] = useState({
        name: '', spec: '', applicableCategory: 'general', unit: '件', stock: '0', safetyStock: '2',
        maxStock: '10', unitPrice: '', location: '', supplier: '', leadTimeDays: '7',
      });
      const [error, setError] = useState('');
      const update = (key, value) => { setForm((prev) => ({ ...prev, [key]: value })); setError(''); };
      const submit = () => {
        if (!form.name.trim() || !form.unit.trim() || !form.location.trim() || !form.supplier.trim()) {
          setError(t('form.required'));
          return;
        }
        for (const key of ['stock', 'safetyStock', 'maxStock', 'leadTimeDays']) {
          const n = Number(form[key]);
          if (!Number.isInteger(n) || n < 0) {
            setError(t('form.invalidNumber'));
            return;
          }
        }
        const unitPrice = Number(form.unitPrice);
        if (form.unitPrice === '' || !Number.isFinite(unitPrice) || unitPrice < 0) {
          setError(t('form.invalidAmount'));
          return;
        }
        const maxStock = Number(form.maxStock);
        onSubmit({
          name: form.name, spec: form.spec, applicableCategory: form.applicableCategory, unit: form.unit,
          stock: Number(form.stock), safetyStock: Number(form.safetyStock),
          maxStock: maxStock || Math.max(Number(form.stock), Number(form.safetyStock), 1),
          unitPrice, location: form.location, supplier: form.supplier, leadTimeDays: Number(form.leadTimeDays),
        });
      };
      return h(Modal, {
        title: t('parts.addTitle'), subtitle: t('parts.addSubtitle'),
        onClose, onSubmit: submit, closeLabel: t('common.close'), width: '640px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'plus' }, t('parts.addSubmit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'ab-form-grid' },
        h(Field, { label: t('form.partName'), htmlFor: 'ab-part-name', required: true, className: 'ab-span-2' },
          h('input', {
            id: 'ab-part-name', className: 'ab-input', value: form.name, autoComplete: 'off',
            placeholder: t('form.partNamePlaceholder'), onChange: (event) => update('name', event.target.value),
          })),
        h(Field, { label: t('form.spec'), htmlFor: 'ab-part-spec' },
          h('input', {
            id: 'ab-part-spec', className: 'ab-input', value: form.spec, autoComplete: 'off',
            placeholder: t('form.specPlaceholder'), onChange: (event) => update('spec', event.target.value),
          })),
        h(Field, { label: t('form.applicable'), htmlFor: 'ab-part-category' },
          h('select', {
            id: 'ab-part-category', className: 'ab-select', value: form.applicableCategory,
            onChange: (event) => update('applicableCategory', event.target.value),
          }, h('option', { value: 'general' }, t('category.general')),
          CATEGORY_CODES.map((code) => h('option', { key: code, value: code }, t(`category.${code}`))))),
        h(Field, { label: t('form.unit'), htmlFor: 'ab-part-unit', required: true },
          h('input', {
            id: 'ab-part-unit', className: 'ab-input', value: form.unit, autoComplete: 'off',
            placeholder: t('form.unitPlaceholder'), onChange: (event) => update('unit', event.target.value),
          })),
        h(Field, { label: t('form.stock'), htmlFor: 'ab-part-stock', required: true },
          h('input', {
            id: 'ab-part-stock', className: 'ab-input', type: 'number', min: '0', step: '1',
            value: form.stock, onChange: (event) => update('stock', event.target.value),
          })),
        h(Field, { label: t('form.safetyStock'), htmlFor: 'ab-part-safety', required: true },
          h('input', {
            id: 'ab-part-safety', className: 'ab-input', type: 'number', min: '0', step: '1',
            value: form.safetyStock, onChange: (event) => update('safetyStock', event.target.value),
          })),
        h(Field, { label: t('form.maxStock'), htmlFor: 'ab-part-max' },
          h('input', {
            id: 'ab-part-max', className: 'ab-input', type: 'number', min: '0', step: '1',
            value: form.maxStock, onChange: (event) => update('maxStock', event.target.value),
          })),
        h(Field, { label: t('form.unitPricePart'), htmlFor: 'ab-part-price', required: true },
          h('input', {
            id: 'ab-part-price', className: 'ab-input', type: 'number', min: '0', step: '0.01',
            value: form.unitPrice, placeholder: '0.00', onChange: (event) => update('unitPrice', event.target.value),
          })),
        h(Field, { label: t('form.location'), htmlFor: 'ab-part-location', required: true },
          h('input', {
            id: 'ab-part-location', className: 'ab-input', value: form.location, autoComplete: 'off',
            placeholder: t('form.locationPlaceholder'), onChange: (event) => update('location', event.target.value),
          })),
        h(Field, { label: t('form.supplier'), htmlFor: 'ab-part-supplier', required: true },
          h('input', {
            id: 'ab-part-supplier', className: 'ab-input', value: form.supplier, autoComplete: 'off',
            placeholder: t('form.supplierPlaceholder'), onChange: (event) => update('supplier', event.target.value),
          })),
        h(Field, { label: t('form.leadTime'), htmlFor: 'ab-part-leadtime' },
          h('input', {
            id: 'ab-part-leadtime', className: 'ab-input', type: 'number', min: '0', step: '1',
            value: form.leadTimeDays, onChange: (event) => update('leadTimeDays', event.target.value),
          }))),
      null);
    }

    function StockModal({ t, part, initialMode = 'receive', onClose, onSubmit }) {
      const [mode, setMode] = useState(initialMode === 'issue' ? 'issue' : 'receive');
      const [qty, setQty] = useState('1');
      const [note, setNote] = useState('');
      const [error, setError] = useState('');
      const amount = Number(qty);
      const validAmount = Number.isInteger(amount) && amount > 0 ? amount : 0;
      const after = mode === 'receive' ? part.stock + validAmount : Math.max(0, part.stock - validAmount);
      const submit = () => {
        if (!Number.isInteger(amount) || amount <= 0) {
          setError(t('stock.invalidQty'));
          return;
        }
        if (mode === 'issue' && amount > part.stock) {
          setError(t('stock.insufficient'));
          return;
        }
        onSubmit({ type: mode, qty: amount, note });
      };
      return h(Modal, {
        title: t('stock.modalTitle'), subtitle: t('stock.modalSubtitle'),
        onClose, onSubmit: submit, closeLabel: t('common.close'), width: '520px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, {
            variant: 'primary', type: 'submit', icon: mode === 'receive' ? 'inbound' : 'upload',
          }, mode === 'receive' ? t('stock.submitReceive') : t('stock.submitIssue'))),
      },
      h('div', { className: 'ab-stock-modal-head' },
        h('div', null,
          h('div', { className: 'ab-stock-modal-name' }, part.name),
          h('div', { className: 'ab-cell-sub' }, `${part.id} · ${part.spec || '—'} · ${part.location}`)),
        h(StockStatusPill, { part, t })),
      h('div', { className: 'ab-stock-preview' },
        h('div', null, h('span', null, t('stock.current', { n: part.stock, unit: part.unit }))),
        h('div', null, h('span', null, t('stock.safety', { n: part.safetyStock, unit: part.unit }))),
        h('div', { className: 'is-after' }, h('span', null, t('stock.after', { n: after, unit: part.unit })))),
      h(FormError, null, error),
      h('div', { className: 'ab-stock-type' },
        h(Segmented, {
          value: mode, ariaLabel: t('stock.modalTitle'),
          options: [
            { value: 'receive', label: t('stock.type.receive') },
            { value: 'issue', label: t('stock.type.issue') },
          ],
          onChange: (next) => { setMode(next); setError(''); },
        })),
      h('div', { className: 'ab-form-grid ab-form-grid-single' },
        h(Field, { label: t('stock.qty'), htmlFor: 'ab-stock-qty', required: true },
          h('input', {
            id: 'ab-stock-qty', className: 'ab-input', type: 'number', min: '1', step: '1', value: qty,
            onChange: (event) => { setQty(event.target.value); setError(''); },
          })),
        h(Field, { label: t('stock.note'), htmlFor: 'ab-stock-note' },
          h('input', {
            id: 'ab-stock-note', className: 'ab-input', value: note, autoComplete: 'off',
            placeholder: t('stock.notePlaceholder'), onChange: (event) => setNote(event.target.value),
          }))));
    }

    function WorkOrderFormModal({ t, state, defaults = {}, onClose, onSubmit }) {
      const fallbackAsset = state.assets[0] ? state.assets[0].id : '';
      const assetId = defaults.assetId && state.assets.some((asset) => asset.id === defaults.assetId)
        ? defaults.assetId : fallbackAsset;
      const [form, setForm] = useState({
        title: defaults.title || '', assetId, type: defaults.type || 'corrective',
        priority: defaults.priority || 'P2', assignee: defaults.assignee || '',
        dueAt: dateKey(defaults.dueAt || addDays(Date.now(), 3)), description: defaults.description || '',
      });
      const [error, setError] = useState('');
      const planId = defaults.planId || null;
      const update = (key, value) => { setForm((prev) => ({ ...prev, [key]: value })); setError(''); };
      const submit = () => {
        const dueAt = parseDateInput(form.dueAt);
        if (!form.title.trim() || !form.assetId || !form.description.trim()) {
          setError(t('form.required'));
          return;
        }
        if (!dueAt) {
          setError(t('form.invalidDate'));
          return;
        }
        onSubmit({
          title: form.title, assetId: form.assetId, type: form.type, priority: form.priority,
          assignee: form.assignee, dueAt, description: form.description, planId,
        });
      };
      return h(Modal, {
        title: t('repairs.createTitle'), subtitle: t('repairs.createSubtitle'),
        onClose, onSubmit: submit, closeLabel: t('common.close'), width: '620px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'plus' }, t('repairs.createSubmit'))),
      },
      h(FormError, null, error),
      planId ? h('div', { className: 'ab-form-hint' }, h(Icon, { name: 'calendar', size: 15 }),
        h('span', null, t('repairs.fromPlan', { id: planId }))) : null,
      h('div', { className: 'ab-form-grid' },
        h(Field, { label: t('repairs.form.title'), htmlFor: 'ab-wo-title', required: true, className: 'ab-span-2' },
          h('input', {
            id: 'ab-wo-title', className: 'ab-input', value: form.title, autoComplete: 'off',
            placeholder: t('repairs.form.titlePlaceholder'), onChange: (event) => update('title', event.target.value),
          })),
        h(Field, { label: t('repairs.form.asset'), htmlFor: 'ab-wo-asset', required: true, className: 'ab-span-2' },
          h('select', {
            id: 'ab-wo-asset', className: 'ab-select', value: form.assetId,
            onChange: (event) => update('assetId', event.target.value),
          }, h('option', { value: '' }, t('repairs.form.assetPlaceholder')),
          state.assets.map((asset) => h('option', { key: asset.id, value: asset.id }, `${asset.id} · ${asset.name}`)))),
        h(Field, { label: t('repairs.form.type'), htmlFor: 'ab-wo-type' },
          h('select', {
            id: 'ab-wo-type', className: 'ab-select', value: form.type,
            onChange: (event) => update('type', event.target.value),
          }, WO_TYPES.map((type) => h('option', { key: type, value: type }, t(`woType.${type}`))))),
        h(Field, { label: t('repairs.form.priority'), htmlFor: 'ab-wo-priority' },
          h('select', {
            id: 'ab-wo-priority', className: 'ab-select', value: form.priority,
            onChange: (event) => update('priority', event.target.value),
          }, WO_PRIORITIES.map((priority) => h('option', { key: priority, value: priority }, t(`woPriority.${priority}`))))),
        h(Field, { label: t('repairs.form.assignee'), htmlFor: 'ab-wo-assignee' },
          h('input', {
            id: 'ab-wo-assignee', className: 'ab-input', value: form.assignee, autoComplete: 'off',
            placeholder: t('repairs.form.assigneePlaceholder'), onChange: (event) => update('assignee', event.target.value),
          })),
        h(Field, { label: t('repairs.form.due'), htmlFor: 'ab-wo-due', required: true },
          h('input', {
            id: 'ab-wo-due', className: 'ab-input', type: 'date', value: form.dueAt,
            onChange: (event) => update('dueAt', event.target.value),
          })),
        h(Field, { label: t('repairs.form.description'), htmlFor: 'ab-wo-description', required: true, className: 'ab-span-2' },
          h('textarea', {
            id: 'ab-wo-description', className: 'ab-textarea', rows: 4, value: form.description,
            placeholder: t('repairs.form.descriptionPlaceholder'),
            onChange: (event) => update('description', event.target.value),
          }))));
    }

    function CompleteWorkOrderModal({ t, workOrder, asset, onClose, onSubmit }) {
      const [form, setForm] = useState({ hours: '1', cost: '0', note: '' });
      const [error, setError] = useState('');
      const update = (key, value) => { setForm((prev) => ({ ...prev, [key]: value })); setError(''); };
      const submit = () => {
        const hours = Number(form.hours);
        const cost = Number(form.cost);
        if (!Number.isFinite(hours) || hours < 0 || form.cost === '' || !Number.isFinite(cost) || cost < 0 || !form.note.trim()) {
          setError(t('repairs.completeError'));
          return;
        }
        onSubmit({ laborHours: hours, laborCost: cost, note: form.note });
      };
      return h(Modal, {
        title: t('repairs.completeTitle'), subtitle: t('repairs.completeSubtitle'),
        onClose, onSubmit: submit, closeLabel: t('common.close'), width: '560px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'check' }, t('repairs.completeSubmit'))),
      },
      h('div', { className: 'ab-complete-summary' },
        h('div', { className: 'ab-complete-summary-main' }, workOrder.title),
        h('div', { className: 'ab-cell-sub' }, `${workOrder.id}${asset ? ` · ${asset.name}` : ''}`)),
      h(FormError, null, error),
      h('div', { className: 'ab-form-grid' },
        h(Field, { label: t('repairs.completeHours'), htmlFor: 'ab-complete-hours', required: true },
          h('input', {
            id: 'ab-complete-hours', className: 'ab-input', type: 'number', min: '0', step: '0.5',
            value: form.hours, onChange: (event) => update('hours', event.target.value),
          })),
        h(Field, { label: t('repairs.completeCost'), htmlFor: 'ab-complete-cost', required: true },
          h('input', {
            id: 'ab-complete-cost', className: 'ab-input', type: 'number', min: '0', step: '0.01',
            value: form.cost, onChange: (event) => update('cost', event.target.value),
          })),
        h(Field, { label: t('repairs.completeNote'), htmlFor: 'ab-complete-note', required: true, className: 'ab-span-2' },
          h('textarea', {
            id: 'ab-complete-note', className: 'ab-textarea', rows: 4, value: form.note,
            placeholder: t('repairs.completeNotePlaceholder'),
            onChange: (event) => update('note', event.target.value),
          }))));
    }

    function readingValuesFor(state, assetId) {
      const values = {};
      for (const sensor of state.sensors.filter((item) => item.assetId === assetId)) {
        const value = latestReading(sensor);
        values[sensor.type] = String(value === null ? round(sensor.warn * 0.8, 1) : value);
      }
      return values;
    }

    function CollectReadingModal({ t, state, analytics, onClose, onSubmit }) {
      const defaultId = analytics.sortedAnalyses[0]
        ? analytics.sortedAnalyses[0].assetId
        : (state.assets[0] ? state.assets[0].id : '');
      const [assetId, setAssetId] = useState(defaultId);
      const [values, setValues] = useState(() => readingValuesFor(state, defaultId));
      const [error, setError] = useState('');
      const sensors = state.sensors.filter((sensor) => sensor.assetId === assetId);
      const asset = state.assets.find((item) => item.id === assetId);
      const analysis = analytics.analysisByAsset.get(assetId);
      const orderedAssets = analytics.sortedAnalyses.map((item) => state.assets.find((asset) => asset.id === item.assetId)).filter(Boolean);
      const selectAsset = (id) => {
        setAssetId(id);
        setValues(readingValuesFor(state, id));
        setError('');
      };
      const setReading = (type, value) => { setValues((prev) => ({ ...prev, [type]: value })); setError(''); };
      const simulate = () => {
        const next = {};
        for (const sensor of sensors) {
          next[sensor.type] = String(round(sensor.alarm * 1.03, 1));
        }
        setValues(next);
        setError('');
      };
      const submit = () => {
        const readings = {};
        for (const sensor of sensors) {
          const n = asFiniteNumber(values[sensor.type]);
          if (n === null || n < 0) {
            setError(t('pred.invalidReading'));
            return;
          }
          readings[sensor.type] = n;
        }
        if (!sensors.length) {
          setError(t('pred.noSensors'));
          return;
        }
        onSubmit({ assetId, readings });
      };
      return h(Modal, {
        title: t('pred.collectTitle'), subtitle: t('pred.collectSubtitle'),
        onClose, onSubmit: submit, closeLabel: t('common.close'), width: '600px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'pulse' }, t('pred.collectSubmit'))),
      },
      h('div', { className: 'ab-form-grid ab-form-grid-single' },
        h(Field, { label: t('pred.collectAsset'), htmlFor: 'ab-reading-asset', required: true },
          h('select', {
            id: 'ab-reading-asset', className: 'ab-select', value: assetId,
            onChange: (event) => selectAsset(event.target.value),
          }, orderedAssets.map((item) => {
            const itemAnalysis = analytics.analysisByAsset.get(item.id);
            return h('option', { key: item.id, value: item.id },
              `${item.id} · ${item.name}${itemAnalysis ? ` · ${t(`risk.${itemAnalysis.risk}`)}` : ''}`);
          })))),
      analysis && asset ? h('div', { className: 'ab-reading-asset-summary' },
        h(Badge, { tone: riskTone(analysis.risk) }, t(`risk.${analysis.risk}`)),
        h('span', { className: 'ab-reading-asset-text' },
          `${t('pred.health')} ${analysis.health} · ${t('pred.rulShort')} ${rulText(analysis, t)} · ${t('pred.failureMode')}：${analysis.failureMode}`)) : null,
      h('div', { className: 'ab-reading-toolbar' },
        h('div', { className: 'ab-form-hint ab-form-hint-tight' }, h(Icon, { name: 'pulse', size: 15 }),
          h('span', null, t('pred.collectHint'))),
        h(Button, {
          variant: 'subtle', size: 'sm', icon: 'spark', title: t('pred.simulateHint'),
          onClick: simulate, disabled: !sensors.length,
        }, t('pred.simulate'))),
      h(FormError, null, error),
      sensors.length
        ? h('div', { className: 'ab-form-grid ab-reading-grid' }, sensors.map((sensor) => h(Field, {
          key: sensor.id, label: t(`sensor.${sensor.type}`), htmlFor: `ab-reading-${sensor.type}`, required: true,
          hint: t('pred.threshold', { warn: sensor.warn, alarm: sensor.alarm, unit: sensor.unit }),
        },
        h('div', { className: 'ab-input-unit' },
          h('input', {
            id: `ab-reading-${sensor.type}`, className: 'ab-input', type: 'number', min: '0', step: '0.1',
            value: values[sensor.type] === undefined ? '' : values[sensor.type],
            onChange: (event) => setReading(sensor.type, event.target.value),
          }),
          h('span', null, sensor.unit)))))
        : h('div', { className: 'ab-muted-note' }, t('pred.noSensors')));
    }

    const PAGES = ['overview', 'assets', 'inbound', 'parts', 'repairs', 'predictive'];

    function readInitialNav() {
      try {
        const raw = localStorage.getItem(UI_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && PAGES.includes(parsed.page)) return { page: parsed.page, params: {}, nonce: 0 };
        }
      } catch (error) { /* noop */ }
      return { page: 'overview', params: {}, nonce: 0 };
    }

    function App({ ctx, t }) {
      const [state, setState] = useState(loadState);
      const [nav, setNav] = useState(readInitialNav);
      const [modal, setModal] = useState(null);
      const [toast, setToast] = useState(null);
      const [saved, setSaved] = useState(true);
      const [clock, setClock] = useState(() => Date.now());
      const fileInputRef = useRef(null);
      const scrollRef = useRef(null);
      const locale = localeTagFor(ctx.locale.getSnapshot().active);
      const analytics = useMemo(() => computeAnalytics(state, clock), [state, clock]);

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          setSaved(true);
        } catch (error) {
          setSaved(false);
        }
      }, [state]);

      useEffect(() => {
        try { localStorage.setItem(UI_KEY, JSON.stringify({ page: nav.page })); } catch (error) { /* noop */ }
      }, [nav.page]);

      useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
      }, [nav.page, nav.nonce]);

      useEffect(() => {
        const timer = setInterval(() => setClock(Date.now()), 60000);
        return () => clearInterval(timer);
      }, []);

      useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), 3800);
        return () => clearTimeout(timer);
      }, [toast]);

      function showToast(message, tone = 'success') {
        setToast({ id: uid('toast'), message, tone });
      }
      function navigate(page, params = {}) {
        if (!PAGES.includes(page)) return;
        setNav((prev) => ({ page, params, nonce: prev.nonce + 1 }));
      }
      const closeModal = () => setModal(null);

      function handleInboundAction(action, id) {
        const now = Date.now();
        if (action === 'start') {
          const result = startInbound(state, id, now);
          if (result.ok) { setState(result.state); showToast(t('inbound.startedToast')); }
        } else if (action === 'accept') {
          const result = acceptInbound(state, id, now);
          if (result.ok) {
            setState(result.state);
            showToast(t('inbound.acceptedToast', { id: result.assetId }));
          }
        } else if (action === 'return') {
          const result = returnInbound(state, id, now);
          if (result.ok) { setState(result.state); showToast(t('inbound.returnedToast')); }
        }
      }
      function handleCreateInbound(payload) {
        const result = registerInbound(state, payload, Date.now());
        if (!result.ok) { showToast(t('app.saveFailed'), 'danger'); return; }
        setState(result.state);
        setModal(null);
        showToast(t('inbound.createdToast', { id: result.inbound.id }));
      }
      function handleCreatePart(payload) {
        const result = createPart(state, payload, Date.now());
        if (!result.ok) { showToast(t('app.saveFailed'), 'danger'); return; }
        setState(result.state);
        setModal(null);
        showToast(t('parts.addedToast', { name: result.part.name }));
      }
      function handleStockChange(payload) {
        const part = state.parts.find((item) => item.id === modal.partId);
        if (!part) { setModal(null); return; }
        const result = adjustStock(state, part.id, payload.type, payload.qty, payload.note, Date.now());
        if (!result.ok) {
          showToast(result.error === 'insufficient' ? t('stock.insufficient') : t('app.saveFailed'), 'danger');
          return;
        }
        setState(result.state);
        setModal(null);
        showToast(payload.type === 'receive'
          ? t('stock.doneReceive', { name: part.name, qty: payload.qty })
          : t('stock.doneIssue', { name: part.name, qty: payload.qty }));
      }
      function handleCreateWorkOrder(payload) {
        const result = createWorkOrder(state, payload, Date.now());
        if (!result.ok) { showToast(t('app.saveFailed'), 'danger'); return; }
        setState(result.state);
        setModal(null);
        showToast(t('repairs.createdToast', { id: result.workOrder.id }));
      }
      function handleTransition(id, action) {
        const result = transitionWorkOrder(state, id, action, {}, Date.now());
        if (!result.ok) { showToast(t('app.saveFailed'), 'danger'); return; }
        setState(result.state);
        if (action === 'start') showToast(t('repairs.startToast'));
        else if (action === 'wait') showToast(t('repairs.waitingToast'));
        else if (action === 'resume') showToast(t('repairs.resumeToast'));
        else if (action === 'complete') showToast(t('repairs.completedToast'));
      }
      function handleAddPart(workOrderId, partId, qty) {
        const result = addPartToWorkOrder(state, workOrderId, partId, qty, Date.now());
        if (result.ok) {
          setState(result.state);
          showToast(t('repairs.partAddedToast', { name: result.part.name, qty }));
        }
        return result;
      }
      function handleCompleteWorkOrder(workOrderId, payload) {
        const result = transitionWorkOrder(state, workOrderId, 'complete', payload, Date.now());
        if (!result.ok) { showToast(t('app.saveFailed'), 'danger'); return; }
        setState(result.state);
        setModal(null);
        showToast(t('repairs.completedToast'));
      }
      function handleCollectReadings(payload) {
        const result = collectReadings(state, payload.assetId, payload.readings, Date.now());
        if (!result.ok) { showToast(t('app.saveFailed'), 'danger'); return; }
        setState(result.state);
        setModal(null);
        showToast(t('pred.collected'));
      }
      function handleUpdateStatus(assetId, status) {
        const result = changeAssetStatus(state, assetId, status, Date.now());
        if (!result.ok) return;
        setState(result.state);
        showToast(t('assets.statusChanged', { status: t(`assetStatus.${status}`) }));
      }
      function handleReset() {
        setState(seedState(Date.now()));
        setModal(null);
        setNav((prev) => ({ page: 'overview', params: {}, nonce: prev.nonce + 1 }));
        showToast(t('app.resetDone'));
      }
      async function handleImportFile(event) {
        const input = event.target;
        const file = input.files && input.files[0];
        input.value = '';
        if (!file) return;
        try {
          const raw = JSON.parse(await file.text());
          const normalized = normalizeState(raw);
          setModal({ type: 'importConfirm', next: normalized, fileName: file.name || 'data.json' });
        } catch (error) {
          showToast(t('app.importFailed', { brand: t('app.brand') }), 'danger');
        }
      }
      function handleImportConfirm() {
        if (!modal || modal.type !== 'importConfirm' || !modal.next) return;
        setState({ ...modal.next, updatedAt: Date.now() });
        setModal(null);
        setNav((prev) => ({ page: 'overview', params: {}, nonce: prev.nonce + 1 }));
        showToast(t('app.importSuccess'));
      }
      function handleExport() {
        try {
          const blob = new Blob([JSON.stringify(exportableState(state), null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `industrial-assets-${dateKey(Date.now())}.json`;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast(t('app.exported'));
        } catch (error) {
          showToast(t('app.exportFailed'), 'danger');
        }
      }

      const navBadges = {
        inbound: state.inbound.filter((item) => item.status === 'pending' || item.status === 'inspecting').length,
        parts: analytics.lowStockParts.length,
        repairs: analytics.activeWorkOrders.length,
        predictive: analytics.riskCounts.high,
      };
      const navGroups = [
        { label: t('nav.group.operate'), items: [{ id: 'overview', icon: 'dashboard' }] },
        { label: t('nav.group.assets'), items: [{ id: 'assets', icon: 'assets' }, { id: 'inbound', icon: 'inbound' }] },
        { label: t('nav.group.service'), items: [
          { id: 'parts', icon: 'parts' }, { id: 'repairs', icon: 'wrench' }, { id: 'predictive', icon: 'pulse' },
        ] },
      ];
      const avgTone = analytics.avgHealth >= 80 ? 'success' : analytics.avgHealth >= 65 ? 'warn' : 'danger';
      const navNode = h('nav', { className: 'ab-nav', 'aria-label': t('nav.title') },
        h('div', { className: 'ab-brand' },
          h('div', { className: 'ab-brand-mark' }, h(BrandGlyph, { size: 27 })),
          h('div', { className: 'ab-brand-copy' },
            h('div', { className: 'ab-brand-name' }, t('app.brand')),
            h('div', { className: 'ab-brand-sub' }, t('app.brandSub')))),
        h('div', { className: 'ab-nav-groups' }, navGroups.map((group) => h('div', { key: group.label, className: 'ab-nav-group' },
          h('div', { className: 'ab-nav-group-label' }, group.label),
          group.items.map((item) => h('button', {
            key: item.id, type: 'button',
            className: `ab-nav-item ${nav.page === item.id ? 'is-active' : ''}`.trim(),
            'aria-current': nav.page === item.id ? 'page' : undefined,
            title: t(`nav.${item.id}`),
            onClick: () => navigate(item.id),
          },
          h(Icon, { name: item.icon, size: 17 }),
          h('span', { className: 'ab-nav-label' }, t(`nav.${item.id}`)),
          item.id === 'predictive' && navBadges.predictive
            ? h('span', { className: 'ab-nav-badge ab-nav-badge-danger' }, navBadges.predictive)
            : navBadges[item.id]
              ? h('span', { className: 'ab-nav-badge' }, navBadges[item.id])
              : null))))),
        h('div', { className: 'ab-nav-foot' },
          h('div', { className: 'ab-nav-health' },
            h('div', { className: 'ab-nav-health-head' },
              h('span', null, t('nav.health')), h('strong', { className: `ab-text-${avgTone}` }, analytics.avgHealth)),
            h('div', { className: 'ab-health-bar' },
              h('span', { className: `ab-health-fill ab-text-${avgTone}`, style: { width: `${analytics.avgHealth}%` } })),
            analytics.riskCounts.high
              ? h('div', { className: 'ab-nav-health-note ab-text-danger' }, t('nav.riskHigh', { n: analytics.riskCounts.high }))
              : h('div', { className: 'ab-nav-health-note ab-text-success' }, t('nav.riskNormal'))),
          h('div', { className: 'ab-nav-local' }, h(Icon, { name: 'shield', size: 13 }), h('span', null, t('nav.local')))));

      const topbar = h('header', { className: 'ab-topbar' },
        h('div', { className: 'ab-topbar-copy' },
          h('h1', { className: 'ab-topbar-title' }, t(`page.${nav.page}.title`)),
          h('p', { className: 'ab-topbar-subtitle' }, t(`page.${nav.page}.subtitle`))),
        h('div', { className: 'ab-topbar-actions' },
          h('span', { className: `ab-save-state ${saved ? '' : 'is-error'}`.trim(), title: saved ? t('app.saved') : t('app.saveFailed') },
            h(Icon, { name: saved ? 'checkCircle' : 'alert', size: 14 }),
            h('span', { className: 'ab-save-text' }, saved ? t('app.saved') : t('app.saveFailed'))),
          h(Button, {
            variant: 'ghost', size: 'sm', icon: 'upload', onClick: () => fileInputRef.current && fileInputRef.current.click(),
          }, t('app.import')),
          h(Button, { variant: 'ghost', size: 'sm', icon: 'download', onClick: handleExport }, t('app.export')),
          h(Button, {
            variant: 'ghost', size: 'sm', onClick: () => setModal({ type: 'reset' }),
          }, t('app.reset'))));

      let pageNode = null;
      const pageProps = { state, analytics, t, locale, navigate, openModal: setModal };
      if (nav.page === 'overview') pageNode = h(Dashboard, { ...pageProps, openModal: setModal });
      else if (nav.page === 'assets') pageNode = h(AssetsPage, { ...pageProps, params: nav.params, onUpdateStatus: handleUpdateStatus });
      else if (nav.page === 'inbound') pageNode = h(InboundPage, { ...pageProps, params: nav.params, onInboundAction: handleInboundAction });
      else if (nav.page === 'parts') pageNode = h(PartsPage, { ...pageProps, params: nav.params });
      else if (nav.page === 'repairs') pageNode = h(WorkOrdersPage, {
        ...pageProps, params: nav.params, onTransition: handleTransition, onAddPart: handleAddPart,
      });
      else if (nav.page === 'predictive') pageNode = h(PredictivePage, { ...pageProps, params: nav.params, navigate });

      let modalNode = null;
      if (modal) {
        const currentPart = modal.partId ? state.parts.find((part) => part.id === modal.partId) : null;
        const currentWO = modal.workOrderId ? state.workOrders.find((wo) => wo.id === modal.workOrderId) : null;
        const currentAsset = currentWO ? state.assets.find((asset) => asset.id === currentWO.assetId) : null;
        if (modal.type === 'inbound') modalNode = h(InboundFormModal, { t, onClose: closeModal, onSubmit: handleCreateInbound });
        else if (modal.type === 'part') modalNode = h(PartFormModal, { t, onClose: closeModal, onSubmit: handleCreatePart });
        else if (modal.type === 'stock' && currentPart) modalNode = h(StockModal, {
          t, part: currentPart, initialMode: modal.mode || 'receive', onClose: closeModal, onSubmit: handleStockChange,
        });
        else if (modal.type === 'workOrder') modalNode = h(WorkOrderFormModal, {
          t, state, defaults: modal.defaults || {}, onClose: closeModal, onSubmit: handleCreateWorkOrder,
        });
        else if (modal.type === 'completeWO' && currentWO) modalNode = h(CompleteWorkOrderModal, {
          t, workOrder: currentWO, asset: currentAsset, onClose: closeModal,
          onSubmit: (payload) => handleCompleteWorkOrder(currentWO.id, payload),
        });
        else if (modal.type === 'collect') modalNode = h(CollectReadingModal, {
          t, state, analytics, onClose: closeModal, onSubmit: handleCollectReadings,
        });
        else if (modal.type === 'reset') modalNode = h(ConfirmDialog, {
          title: t('app.resetTitle'), message: t('app.resetBody'),
          confirmLabel: t('app.resetConfirm'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'),
          danger: true, onCancel: closeModal, onConfirm: handleReset,
        });
        else if (modal.type === 'importConfirm' && modal.next) modalNode = h(ConfirmDialog, {
          title: t('app.importConfirmTitle'),
          message: t('app.importConfirmBody', {
            file: modal.fileName || 'data.json',
            assets: modal.next.assets.length,
            workOrders: modal.next.workOrders.length,
            parts: modal.next.parts.length,
            current: state.assets.length,
          }),
          confirmLabel: t('app.importConfirm'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'),
          danger: true, onCancel: closeModal, onConfirm: handleImportConfirm,
        });
      }

      return h('div', { className: 'ab-root' },
        navNode,
        h('main', { className: 'ab-main' },
          topbar,
          h('div', { className: 'ab-scroll', id: 'ab-main-scroll', ref: scrollRef },
            h('div', { className: 'ab-content', key: `${nav.page}-${nav.nonce}` }, pageNode))),
        modalNode,
        h(Toast, { toast }),
        h('input', {
          ref: fileInputRef, type: 'file', accept: '.json,application/json', className: 'ab-visually-hidden',
          tabIndex: -1, 'aria-hidden': 'true', onChange: handleImportFile,
        }));
    }

    function PanelIcon({ size = 18, active = false }) {
      return h('span', {
        className: 'ab-panel-icon', 'data-active': active ? 'true' : 'false',
        style: { width: size, height: size },
      }, h(BrandGlyph, { size: Math.max(17, Math.round(size * 1.06)) }));
    }

    function apply(ctx) {
      const t = ctx.locale.bind(NS);
      ctx.effect(() => ctx.locale.register(NS, DICTS), 'industrial-assets: dictionaries');
      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = NS;
        style.dataset.pluginCss = 'industrial-assets.css';
        style.textContent = CSS_TEXT;
        document.head.appendChild(style);
        return () => { style.remove(); };
      }, 'industrial-assets: styles');

      function Workbench() {
        const subscribe = useCallback((callback) => ctx.locale.subscribe(callback), [ctx]);
        const getSnapshot = useCallback(() => ctx.locale.getSnapshot(), [ctx]);
        useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
        return h(App, { ctx, t });
      }

      ctx.effect(() => {
        const disposeMain = ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: NS, locale: NS,
        }, () => h(Workbench)));
        const disposeNav = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: NS, order: 30, label: () => t('nav.title'), locale: NS,
        }, (props) => h(PanelIcon, { size: props && typeof props.size === 'number' ? props.size : 18, active: !!(props && props.active) })));
        return () => {
          if (typeof disposeMain === 'function') disposeMain();
          if (typeof disposeNav === 'function') disposeNav();
        };
      }, 'industrial-assets: slots');
    }

    return {
      inject: ['slots', 'locale'],
      apply,
      __test: {
        seedState, normalizeState, computeAnalytics, analyzeAsset, workOrderCost,
        makeSensors, registerInbound, startInbound, acceptInbound, returnInbound,
        createPart, adjustStock, createWorkOrder, transitionWorkOrder, addPartToWorkOrder,
        collectReadings, changeAssetStatus, dateKey, parseDateInput, formatMoney, stockStatus,
        exportableState,
      },
    };
  },
});

