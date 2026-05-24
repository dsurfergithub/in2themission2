import { useState, useEffect, useRef, useCallback, useMemo } from "react"

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Share+Tech+Mono&family=Barlow:wght@300;400;500&display=swap');

:root {
  --bg: #0c0b0a;
  --surface: #131210;
  --surface2: #1a1815;
  --surface3: #222018;
  --orange: #e85d04;
  --orange-bright: #f87c26;
  --orange-dim: rgba(232,93,4,0.12);
  --orange-border: rgba(232,93,4,0.3);
  --cyan: #00d4ff;
  --cyan-dim: rgba(0,212,255,0.10);
  --cyan-border: rgba(0,212,255,0.28);
  --yellow: #d4f700;
  --yellow-dim: rgba(212,247,0,0.10);
  --yellow-border: rgba(212,247,0,0.28);
  --red: #cc2a2a;
  --red-dim: rgba(204,42,42,0.13);
  --text: #e8e2d4;
  --text2: #9a9080;
  --muted: #5a5248;
  --border: #1e1c18;
  --border2: #272420;
  --glow-orange: 0 0 8px rgba(232,93,4,0.6), 0 0 20px rgba(232,93,4,0.25);
  --glow-cyan: 0 0 8px rgba(0,212,255,0.55), 0 0 20px rgba(0,212,255,0.2);
  --glow-yellow: 0 0 6px rgba(212,247,0,0.5), 0 0 16px rgba(212,247,0,0.18);
}

* { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

body { background: var(--bg); color: var(--text); font-family: 'Barlow', sans-serif; min-height: 100vh; overflow-x: hidden; }
body::before {
  content: ''; position: fixed; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
  pointer-events: none; z-index: 0;
}

.app { max-width: 480px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; position: relative; z-index: 1; }

.header { background: var(--surface); border-bottom: 1px solid var(--border2); padding: 0 16px; position: sticky; top: 0; z-index: 50; }
.header-top { display: flex; align-items: center; justify-content: space-between; padding: 10px 0 7px; border-bottom: 1px solid var(--border); }
.logo { font-family: 'Oswald', sans-serif; font-size: 18px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: var(--orange-bright); text-shadow: var(--glow-orange); }
.logo span { color: var(--cyan); text-shadow: var(--glow-cyan); }
.header-meta { display: flex; align-items: center; gap: 10px; }
.rank-badge { font-family: 'Oswald', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 2px; color: #0c0b0a; background: var(--orange-bright); padding: 3px 10px; clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%); box-shadow: var(--glow-orange); }
.rank-badge.engineer { background: var(--yellow); box-shadow: var(--glow-yellow); }
.wanted-row { display: flex; gap: 3px; }
.w-star { font-size: 13px; transition: all 0.2s; }
.w-star.on { color: var(--yellow); text-shadow: var(--glow-yellow); }
.w-star.off { color: #252220; }
.header-bottom { display: flex; align-items: center; gap: 12px; padding: 7px 0 9px; }
.respect-bar-wrap { flex: 1; }
.respect-label-row { display: flex; justify-content: space-between; margin-bottom: 4px; align-items: center; gap: 8px; }
.respect-label { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 2px; color: var(--muted); }
.streak-indicator { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--yellow); text-shadow: var(--glow-yellow); }
.daily-indicator { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--cyan); text-shadow: var(--glow-cyan); }
.respect-pts { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--orange-bright); text-shadow: 0 0 6px rgba(248,124,38,0.5); margin-left: auto; }
.respect-track { height: 5px; background: var(--surface3); border: 1px solid var(--border2); overflow: hidden; }
.respect-fill { height: 100%; background: linear-gradient(90deg, var(--orange) 0%, var(--cyan) 100%); transition: width 0.7s cubic-bezier(0.4,0,0.2,1); box-shadow: 0 0 8px rgba(0,212,255,0.4); }
.turf-count { font-family: 'Share Tech Mono', monospace; font-size: 11px; color: var(--muted); white-space: nowrap; }
.turf-count span { color: var(--cyan); text-shadow: var(--glow-cyan); }

.tabs { display: flex; background: var(--surface); border-bottom: 1px solid var(--border2); overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tab { flex: 1; min-width: 70px; padding: 11px 4px; text-align: center; font-family: 'Oswald', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; color: var(--muted); cursor: pointer; border: none; background: none; border-bottom: 2px solid transparent; transition: all 0.15s; white-space: nowrap; }
.tab.active { color: var(--orange-bright); border-bottom-color: var(--orange); text-shadow: var(--glow-orange); }
.tab:hover:not(.active) { color: var(--text2); }

.content { flex: 1; padding: 14px 14px 80px; overflow-y: auto; }

.location-row { display: flex; gap: 6px; margin-bottom: 14px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
.location-row::-webkit-scrollbar { display: none; }
.loc-btn { font-family: 'Oswald', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; padding: 7px 13px; border: 1px solid var(--border2); background: none; color: var(--muted); cursor: pointer; white-space: nowrap; transition: all 0.15s; clip-path: polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%); position: relative; }
.loc-btn.active { background: var(--cyan-dim); border-color: var(--cyan-border); color: var(--cyan); text-shadow: var(--glow-cyan); }
.loc-btn:hover:not(.active) { color: var(--text2); }
.loc-btn.edit-mode { border-color: var(--orange-border); color: var(--orange-bright); font-size: 9px; }
.loc-count-badge { font-family: 'Share Tech Mono', monospace; font-size: 8px; margin-left: 5px; opacity: 0.7; }

.section-label { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 3px; color: var(--muted); text-transform: uppercase; margin-bottom: 9px; }

.filter-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 12px; }
.filter-chip { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 1px; padding: 4px 9px; border: 1px solid var(--border2); background: none; color: var(--muted); cursor: pointer; transition: all 0.15s; text-transform: uppercase; }
.filter-chip.active { border-color: var(--orange-border); color: var(--orange-bright); background: var(--orange-dim); }
.filter-chip:hover:not(.active) { color: var(--text2); }

.add-form { background: var(--surface); border: 1px solid var(--border2); border-top: 2px solid var(--orange); box-shadow: 0 0 20px rgba(232,93,4,0.08); padding: 14px; margin-bottom: 14px; animation: slideDown 0.2s ease-out; }
@keyframes slideDown { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }

.field-row { display: flex; flex-direction: column; gap: 4px; margin-bottom: 11px; }
.field-label { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 2px; color: var(--muted); }
.field-input { background: var(--bg); border: 1px solid var(--border2); color: var(--text); font-family: 'Barlow', sans-serif; font-size: 14px; padding: 9px 12px; outline: none; width: 100%; transition: border-color 0.15s; }
.field-input:focus { border-color: var(--orange); box-shadow: 0 0 8px rgba(232,93,4,0.2); }
.field-input::placeholder { color: var(--muted); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 11px; }

.diff-selector { display: flex; gap: 5px; }
.diff-btn { flex: 1; font-family: 'Oswald', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 1px; padding: 9px 4px; border: 1px solid var(--border2); background: none; color: var(--muted); cursor: pointer; transition: all 0.15s; text-align: center; }
.diff-btn.active.easy { border-color: var(--yellow-border); color: var(--yellow); background: var(--yellow-dim); }
.diff-btn.active.medium { border-color: var(--orange-border); color: var(--orange-bright); background: var(--orange-dim); }
.diff-btn.active.hard { border-color: rgba(204,42,42,0.4); color: #ff4444; background: var(--red-dim); }

.recur-selector { display: flex; gap: 5px; }
.recur-btn { flex: 1; font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 1px; padding: 8px 4px; border: 1px solid var(--border2); background: none; color: var(--muted); cursor: pointer; transition: all 0.15s; text-align: center; text-transform: uppercase; }
.recur-btn.active { border-color: var(--cyan-border); color: var(--cyan); background: var(--cyan-dim); text-shadow: var(--glow-cyan); }

.form-actions { display: flex; gap: 8px; margin-top: 4px; }

.task-list { display: flex; flex-direction: column; gap: 7px; margin-bottom: 14px; }
.task-item { background: var(--surface); border: 1px solid var(--border2); border-left: 3px solid var(--border2); display: flex; align-items: center; gap: 10px; padding: 10px 12px; transition: all 0.15s; animation: fadeIn 0.2s ease-out; }
@keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
.task-item.easy { border-left-color: rgba(212,247,0,0.4); }
.task-item.easy:hover { border-left-color: var(--yellow); box-shadow: -2px 0 10px rgba(212,247,0,0.15); }
.task-item.medium { border-left-color: rgba(232,93,4,0.4); }
.task-item.medium:hover { border-left-color: var(--orange-bright); box-shadow: -2px 0 10px rgba(232,93,4,0.2); }
.task-item.hard { border-left-color: rgba(204,42,42,0.4); }
.task-item.hard:hover { border-left-color: #ff4444; box-shadow: -2px 0 10px rgba(204,42,42,0.2); }
.task-info { flex: 1; min-width: 0; }
.task-name { font-family: 'Oswald', sans-serif; font-size: 14px; font-weight: 500; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 3px; display: flex; align-items: center; gap: 6px; }
.recur-icon { font-size: 10px; color: var(--cyan); text-shadow: var(--glow-cyan); }
.task-meta { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.task-time { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--muted); }
.task-cat { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 1px; color: var(--muted); text-transform: uppercase; }
.task-pts-easy { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--yellow); text-shadow: var(--glow-yellow); }
.task-pts-medium { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--orange-bright); }
.task-pts-hard { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: #ff5555; }
.task-play { font-family: 'Oswald', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; padding: 8px 13px; background: var(--orange-dim); border: 1px solid var(--orange-border); color: var(--orange-bright); cursor: pointer; transition: all 0.15s; white-space: nowrap; min-height: 44px; display: flex; align-items: center; clip-path: polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%); }
.task-play:hover { background: rgba(232,93,4,0.22); box-shadow: var(--glow-orange); color: #fff; }
.task-delete { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 15px; padding: 4px 6px; min-height: 44px; display: flex; align-items: center; transition: color 0.15s; }
.task-delete:hover { color: #ff4444; }

.save-slot { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: var(--surface2); border: 1px solid var(--border2); margin-bottom: 12px; }
.save-label { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 2px; color: var(--cyan); text-shadow: var(--glow-cyan); }
.save-time { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--muted); }

.mission-card { background: var(--surface); border: 1px solid var(--border2); border-top: 2px solid var(--orange); box-shadow: 0 0 30px rgba(232,93,4,0.1), inset 0 0 40px rgba(0,0,0,0.3); animation: missionIn 0.3s cubic-bezier(0.34,1.56,0.64,1); }
@keyframes missionIn { from { opacity:0; transform:translateY(-12px) scale(0.98); } to { opacity:1; transform:translateY(0) scale(1); } }
.mission-header { padding: 8px 12px; background: var(--surface2); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
.mission-status { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 3px; color: var(--orange-bright); text-shadow: var(--glow-orange); animation: blink 2s step-end infinite; }
@keyframes blink { 50% { opacity: 0.5; } }
.mission-diff { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 1px; padding: 2px 8px; border: 1px solid; }
.mission-diff.easy { color: var(--yellow); border-color: var(--yellow-border); }
.mission-diff.medium { color: var(--orange-bright); border-color: var(--orange-border); }
.mission-diff.hard { color: #ff4444; border-color: rgba(204,42,42,0.4); }
.mission-body { padding: 16px 14px; }
.mission-location { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 2px; color: var(--cyan); text-shadow: var(--glow-cyan); margin-bottom: 8px; text-transform: uppercase; }
.mission-title { font-family: 'Oswald', sans-serif; font-size: 24px; font-weight: 700; color: var(--text); letter-spacing: 1px; text-transform: uppercase; line-height: 1.1; margin-bottom: 6px; }
.mission-cat { font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 2px; color: var(--muted); text-transform: uppercase; margin-bottom: 16px; }

.timer-block { background: var(--bg); border: 1px solid var(--border2); text-align: center; padding: 18px; margin-bottom: 14px; position: relative; overflow: hidden; }
.timer-block::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at center, rgba(0,212,255,0.04) 0%, transparent 70%); pointer-events:none; }
.timer-digits { font-family: 'Oswald', sans-serif; font-size: 56px; font-weight: 700; color: var(--cyan); letter-spacing: 8px; line-height: 1; text-shadow: var(--glow-cyan); transition: color 0.3s, text-shadow 0.3s; }
.timer-digits.urgent { color: #ff4444; text-shadow: 0 0 10px rgba(255,68,68,0.7), 0 0 25px rgba(255,68,68,0.3); animation: urgentPulse 0.7s ease-in-out infinite; }
@keyframes urgentPulse { 50% { opacity: 0.45; } }
.timer-sublabel { font-family: 'Share Tech Mono', monospace; font-size: 8px; letter-spacing: 4px; color: var(--muted); margin-top: 6px; }

.pts-preview { display: flex; gap: 6px; margin-bottom: 16px; }
.pts-chip { flex: 1; background: var(--surface2); border: 1px solid var(--border2); padding: 8px 10px; text-align: center; }
.pts-chip-val { font-family: 'Oswald', sans-serif; font-size: 20px; font-weight: 700; color: var(--orange-bright); text-shadow: var(--glow-orange); }
.pts-chip-lbl { font-family: 'Share Tech Mono', monospace; font-size: 8px; letter-spacing: 1.5px; color: var(--muted); margin-top: 2px; }

.btn { font-family: 'Oswald', sans-serif; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; border: none; cursor: pointer; transition: all 0.15s; min-height: 44px; }
.btn:active { transform: scale(0.97); }
.btn-primary { background: var(--orange); color: #fff; padding: 13px 16px; font-size: 13px; width: 100%; margin-bottom: 8px; box-shadow: var(--glow-orange); clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%); }
.btn-primary:hover { background: var(--orange-bright); }
.btn-outline { background: none; border: 1px solid var(--border2); color: var(--text2); padding: 10px 16px; font-size: 12px; width: 100%; }
.btn-outline:hover { border-color: rgba(204,42,42,0.5); color: #ff4444; }
.btn-sm { padding: 8px 14px; font-size: 11px; }
.btn-add { background: var(--cyan-dim); border: 1px solid var(--cyan-border); color: var(--cyan); padding: 9px 16px; font-size: 11px; }
.btn-add:hover { background: rgba(0,212,255,0.18); box-shadow: var(--glow-cyan); }
.btn-yellow { background: var(--yellow-dim); border: 1px solid var(--yellow-border); color: var(--yellow); padding: 9px 16px; font-size: 11px; }
.btn-yellow:hover { background: rgba(212,247,0,0.18); }

.prog-item { margin-bottom: 14px; }
.prog-row { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 5px; }
.prog-name { font-family: 'Oswald', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; color: var(--text); }
.prog-pct { font-family: 'Share Tech Mono', monospace; font-size: 11px; color: var(--orange-bright); }
.prog-track { height: 8px; background: var(--surface2); border: 1px solid var(--border2); overflow: hidden; }
.prog-fill { height: 100%; transition: width 0.6s ease; position: relative; }
.prog-fill::after { content:''; position:absolute; right:0; top:0; bottom:0; width:2px; background:rgba(255,255,255,0.3); }
.prog-pts { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--muted); margin-top: 3px; }

.add-cat-row { display: flex; gap: 8px; margin-top: 14px; }
.add-cat-input { flex:1; background:var(--surface); border:1px solid var(--border2); color:var(--text); font-family:'Barlow',sans-serif; font-size:13px; padding:9px 12px; outline:none; }
.add-cat-input:focus { border-color: var(--cyan); }
.add-cat-input::placeholder { color: var(--muted); }

.rank-card { background: var(--surface); border: 1px solid var(--border2); border-top: 2px solid var(--orange); padding: 18px 14px; margin-bottom: 14px; text-align: center; position: relative; overflow: hidden; box-shadow: 0 0 30px rgba(232,93,4,0.08); }
.rank-card::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 0%, rgba(232,93,4,0.08) 0%, transparent 60%); pointer-events:none; }
.rank-title { font-family: 'Oswald', sans-serif; font-size: 30px; font-weight: 700; letter-spacing: 4px; text-transform: uppercase; position: relative; }
.rank-sub { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 2px; margin-top: 5px; }
.rank-next { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--cyan); margin-top: 8px; text-shadow: var(--glow-cyan); }

.daily-card { background: var(--surface); border: 1px solid var(--border2); border-left: 3px solid var(--cyan); padding: 12px 14px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; }
.daily-card.danger { border-left-color: #ff4444; box-shadow: -2px 0 12px rgba(255,68,68,0.15); }
.daily-card.streak { border-left-color: var(--yellow); box-shadow: -2px 0 12px rgba(212,247,0,0.12); }
.daily-info {}
.daily-title { font-family: 'Oswald', sans-serif; font-size: 14px; font-weight: 600; letter-spacing: 1.5px; color: var(--text); text-transform: uppercase; }
.daily-sub { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--muted); margin-top: 2px; letter-spacing: 1px; }
.daily-status { font-family: 'Oswald', sans-serif; font-size: 22px; font-weight: 700; }

.chart-card { background: var(--surface); border: 1px solid var(--border2); padding: 14px 12px; margin-bottom: 14px; }
.chart-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; }
.chart-title { font-family: 'Oswald', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 2px; color: var(--text); text-transform: uppercase; }
.chart-total { font-family: 'Share Tech Mono', monospace; font-size: 11px; color: var(--orange-bright); }
.chart-bars { display: flex; align-items: flex-end; gap: 6px; height: 90px; padding: 0 4px; }
.chart-day { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px; }
.chart-bar-wrap { width: 100%; height: 65px; display: flex; align-items: flex-end; }
.chart-bar { width: 100%; background: linear-gradient(180deg, var(--orange-bright), var(--orange)); border-radius: 1px; transition: height 0.5s ease; box-shadow: 0 0 6px rgba(232,93,4,0.3); min-height: 2px; }
.chart-bar.today { background: linear-gradient(180deg, var(--cyan), #009ec0); box-shadow: 0 0 8px rgba(0,212,255,0.5); }
.chart-bar.empty { background: var(--surface3); box-shadow: none; }
.chart-day-label { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 1px; color: var(--muted); text-transform: uppercase; }
.chart-day-label.today { color: var(--cyan); text-shadow: 0 0 4px rgba(0,212,255,0.4); }
.chart-day-val { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--text2); }

.stat-rows { display: flex; flex-direction: column; gap: 9px; margin-bottom: 14px; }
.stat-row { background: var(--surface); border: 1px solid var(--border2); padding: 10px 12px; }
.stat-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.stat-name { font-family: 'Oswald', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 2px; color: var(--muted); text-transform: uppercase; }
.stat-val-display { font-family: 'Oswald', sans-serif; font-size: 16px; font-weight: 600; color: var(--text); cursor: pointer; padding: 2px 6px; border: 1px solid transparent; transition: all 0.15s; min-width: 44px; text-align: right; }
.stat-val-display:hover { border-color: var(--orange-border); color: var(--orange-bright); }
.stat-val-input { font-family: 'Oswald', sans-serif; font-size: 16px; font-weight: 600; color: var(--orange-bright); background: var(--surface2); border: 1px solid var(--orange-border); padding: 2px 6px; outline: none; width: 80px; text-align: right; }
.stat-bar-track { height: 6px; background: var(--surface3); border: 1px solid var(--border); overflow: hidden; }
.stat-bar-fill { height: 100%; transition: width 0.4s ease; }

.rank-table-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border: 1px solid transparent; transition: all 0.15s; }
.rank-table-row.current { background: rgba(232,93,4,0.07); border-color: var(--orange-border); }
.rank-table-name { font-family: 'Oswald', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 1px; }
.rank-table-pts { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--muted); }

.history-list { display: flex; flex-direction: column; gap: 7px; }
.history-item { background: var(--surface); border: 1px solid var(--border2); border-left: 3px solid var(--border2); padding: 10px 12px; animation: fadeIn 0.2s ease-out; }
.history-item.completed { border-left-color: var(--orange); }
.history-item.postponed { border-left-color: rgba(204,42,42,0.5); }
.history-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px; }
.history-name { font-family: 'Oswald', sans-serif; font-size: 13px; font-weight: 500; color: var(--text); flex: 1; }
.history-pts { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--orange-bright); white-space: nowrap; margin-left: 8px; }
.history-meta { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.history-time { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--muted); }
.history-loc { font-family: 'Share Tech Mono', monospace; font-size: 9px; color: var(--cyan); }
.history-badge { font-family: 'Share Tech Mono', monospace; font-size: 8px; letter-spacing: 1px; padding: 1px 6px; border: 1px solid; }
.history-badge.completed { color: var(--orange-bright); border-color: var(--orange-border); }
.history-badge.postponed { color: #ff4444; border-color: rgba(204,42,42,0.4); }

.loc-manager { background: var(--surface); border: 1px solid var(--border2); border-top: 2px solid var(--yellow); padding: 14px; margin-bottom: 14px; animation: slideDown 0.2s ease-out; }
.loc-manager-title { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 3px; color: var(--yellow); text-shadow: var(--glow-yellow); margin-bottom: 12px; }
.loc-list { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.loc-item { display: flex; align-items: center; gap: 8px; }
.loc-item-input { flex:1; background:var(--bg); border:1px solid var(--border2); color:var(--text); font-family:'Oswald',sans-serif; font-size:12px; font-weight:600; letter-spacing:2px; padding:7px 10px; outline:none; text-transform:uppercase; }
.loc-item-input:focus { border-color: var(--yellow); }
.loc-del { background:none; border:none; color:var(--muted); cursor:pointer; font-size:14px; padding:4px 6px; min-height:36px; display:flex; align-items:center; }
.loc-del:hover { color: #ff4444; }
.loc-add-row { display: flex; gap: 8px; }
.loc-add-input { flex:1; background:var(--bg); border:1px solid var(--border2); color:var(--text); font-family:'Oswald',sans-serif; font-size:12px; font-weight:600; letter-spacing:2px; padding:8px 10px; outline:none; text-transform:uppercase; }
.loc-add-input:focus { border-color: var(--yellow); }
.loc-add-input::placeholder { color:var(--muted); font-weight:400; letter-spacing:1px; text-transform:none; }

/* ROULETTE */
.roulette-container { display: flex; flex-direction: column; align-items: center; padding: 8px 0 14px; }
.roulette-title { font-family: 'Oswald', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 3px; color: var(--orange-bright); text-shadow: var(--glow-orange); margin-bottom: 4px; text-transform: uppercase; }
.roulette-sub { font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 2px; color: var(--muted); margin-bottom: 16px; text-align: center; }
.roulette-window { width: 100%; height: 200px; position: relative; overflow: hidden; background: var(--bg); border: 1px solid var(--border2); border-top: 2px solid var(--orange); border-bottom: 2px solid var(--orange); margin-bottom: 14px; }
.roulette-window::before, .roulette-window::after { content: ''; position: absolute; left: 0; right: 0; height: 30%; pointer-events: none; z-index: 2; }
.roulette-window::before { top: 0; background: linear-gradient(180deg, var(--bg) 0%, transparent 100%); }
.roulette-window::after { bottom: 0; background: linear-gradient(0deg, var(--bg) 0%, transparent 100%); }
.roulette-selector { position: absolute; top: 50%; left: 0; right: 0; height: 60px; transform: translateY(-50%); border-top: 2px solid var(--cyan); border-bottom: 2px solid var(--cyan); box-shadow: 0 0 20px rgba(0,212,255,0.4), inset 0 0 30px rgba(0,212,255,0.08); z-index: 3; pointer-events: none; }
.roulette-track { position: absolute; left: 0; right: 0; top: 50%; transition: transform 0s; }
.roulette-track.spinning { transition: transform 4s cubic-bezier(0.15, 0.45, 0.25, 1); }
.roulette-item { height: 60px; display: flex; flex-direction: column; justify-content: center; padding: 0 16px; border-bottom: 1px solid var(--border); }
.roulette-item-name { font-family: 'Oswald', sans-serif; font-size: 15px; font-weight: 600; color: var(--text); letter-spacing: 1px; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.roulette-item-meta { font-family: 'Share Tech Mono', monospace; font-size: 9px; letter-spacing: 1px; color: var(--muted); margin-top: 3px; }
.roulette-item-meta .pts.easy { color: var(--yellow); }
.roulette-item-meta .pts.medium { color: var(--orange-bright); }
.roulette-item-meta .pts.hard { color: #ff5555; }
.spin-btn { background: linear-gradient(135deg, var(--orange) 0%, var(--orange-bright) 100%); color: #fff; padding: 14px 30px; font-family: 'Oswald', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; border: none; cursor: pointer; box-shadow: var(--glow-orange); clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%); transition: all 0.2s; min-height: 44px; }
.spin-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 0 16px rgba(248,124,38,0.7); }
.spin-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.roulette-result { background: var(--surface); border: 1px solid var(--orange-border); padding: 14px; margin-top: 16px; animation: missionIn 0.4s ease-out; box-shadow: 0 0 25px rgba(232,93,4,0.15); }
.result-label { font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 3px; color: var(--cyan); text-shadow: var(--glow-cyan); margin-bottom: 8px; }
.result-title { font-family: 'Oswald', sans-serif; font-size: 20px; font-weight: 700; color: var(--text); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 6px; }
.result-meta { font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 1px; color: var(--muted); margin-bottom: 14px; }

.empty-state { text-align: center; padding: 44px 20px; }
.empty-icon { font-size: 30px; margin-bottom: 12px; opacity: 0.2; }
.empty-title { font-family: 'Oswald', sans-serif; font-size: 15px; font-weight: 500; letter-spacing: 3px; color: var(--muted); margin-bottom: 6px; }
.empty-sub { font-family: 'Share Tech Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 1px; }

.divider { border: none; border-top: 1px solid var(--border2); margin: 14px 0; }
.reset-btn { background: none; border: 1px solid var(--border2); color: var(--muted); font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 1px; padding: 9px; cursor: pointer; width: 100%; transition: all 0.15s; }
.reset-btn:hover { border-color: rgba(204,42,42,0.5); color: #ff4444; }

.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: var(--surface2); border: 1px solid var(--orange-border); color: var(--orange-bright); font-family: 'Oswald', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 2px; padding: 10px 24px; z-index: 200; white-space: nowrap; box-shadow: var(--glow-orange); animation: toastIn 0.2s ease-out; clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%); }
@keyframes toastIn { from { opacity:0; transform:translateX(-50%) translateY(8px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
.toast.cyan { border-color: var(--cyan-border); color: var(--cyan); box-shadow: var(--glow-cyan); }
.toast.yellow { border-color: var(--yellow-border); color: var(--yellow); box-shadow: var(--glow-yellow); }
`

const RANKS = [
  { name: 'STREET TRASH', min: 0,    max: 100,      color: '#7a7060' },
  { name: 'BUSTER',       min: 100,  max: 250,      color: '#9a9080' },
  { name: 'ASSOCIATE',    min: 250,  max: 500,      color: '#c8a84b' },
  { name: 'HUSTLER',      min: 500,  max: 900,      color: '#e85d04' },
  { name: 'SHOT CALLER',  min: 900,  max: 1400,     color: '#f87c26' },
  { name: 'OG',           min: 1400, max: 2000,     color: '#7aaa44' },
  { name: 'VETERANO',     min: 2000, max: 2800,     color: '#4acfaa' },
  { name: 'BOSS',         min: 2800, max: 3800,     color: '#00d4ff' },
  { name: 'CAPO',         min: 3800, max: 5000,     color: '#aa6aff' },
  { name: 'ENGINEER',     min: 5000, max: Infinity, color: '#d4f700' },
]

const DIFF_PTS = { easy: 10, medium: 25, hard: 50 }
const DEFAULT_LOCATIONS = ['THE CRIB', 'THE HOOD', 'THE TURF', 'AROUND']

const DEFAULT_CATS = [
  { id: 'hogar',       name: 'HOGAR',          pts: 0, color: '#e85d04' },
  { id: 'aprendizaje', name: 'APRENDIZAJE',     pts: 0, color: '#00d4ff' },
  { id: 'relaciones',  name: 'RELACIONES',      pts: 0, color: '#aa6aff' },
  { id: 'mejora',      name: 'MEJORA PERSONAL', pts: 0, color: '#d4f700' },
  { id: 'trabajo',     name: 'TRABAJO',         pts: 0, color: '#f87c26' },
  { id: 'finanzas',    name: 'FINANZAS',        pts: 0, color: '#4acfaa' },
]

function loadLS(key, def) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def } catch { return def } }
function saveLS(key, val) { try { localStorage.setItem(key, JSON.stringify(val)) } catch {} }

function getRank(pts) { return RANKS.find(r => pts >= r.min && pts < r.max) || RANKS[RANKS.length - 1] }
function getNextRank(pts) {
  const idx = RANKS.findIndex(r => pts >= r.min && pts < r.max)
  return idx >= 0 && idx < RANKS.length - 1 ? RANKS[idx + 1] : null
}

function todayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
function dayKey(d) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }

function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    if (type === 'click') {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = 'triangle'; o.frequency.value = 1000
      g.gain.setValueAtTime(0.04, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04)
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.05)
    } else if (type === 'start') {
      [440, 620].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain()
        o.type = 'square'; o.frequency.value = f
        g.gain.setValueAtTime(0.07, ctx.currentTime + i * 0.13); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.13 + 0.1)
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.13); o.stop(ctx.currentTime + i * 0.13 + 0.12)
      })
    } else if (type === 'complete') {
      [330, 392, 494, 660].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain()
        o.type = 'sawtooth'; o.frequency.value = f
        g.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.12); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3)
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.12); o.stop(ctx.currentTime + i * 0.12 + 0.35)
      })
    } else if (type === 'siren') {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = 'sine'
      o.frequency.setValueAtTime(800, ctx.currentTime)
      o.frequency.linearRampToValueAtTime(380, ctx.currentTime + 0.3)
      o.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.6)
      g.gain.setValueAtTime(0.1, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.72)
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.75)
    } else if (type === 'rankup') {
      [523, 659, 784, 1047].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain()
        o.type = 'square'; o.frequency.value = f
        g.gain.setValueAtTime(0.09, ctx.currentTime + i * 0.15); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.4)
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.15); o.stop(ctx.currentTime + i * 0.15 + 0.45)
      })
    } else if (type === 'tick') {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = 'square'; o.frequency.value = 1400
      g.gain.setValueAtTime(0.03, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025)
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.03)
    } else if (type === 'spinEnd') {
      [880, 660, 880, 1320].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain()
        o.type = 'square'; o.frequency.value = f
        g.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.1); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.25)
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.1); o.stop(ctx.currentTime + i * 0.1 + 0.27)
      })
    }
  } catch (e) {}
}

function formatTime(s) { const m = Math.floor(s / 60), sec = s % 60; return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}` }
function getNow() { return new Date().toLocaleTimeString('es-ES', { hour:'2-digit', minute:'2-digit' }) + ' — ' + new Date().toLocaleDateString('es-ES', { day:'2-digit', month:'short' }).toUpperCase() }

// Migrate old tasks (without location) to THE CRIB
function migrateTasks(tasks) {
  return tasks.map(t => ({ ...t, location: t.location || 'THE CRIB', recurring: t.recurring || 'none' }))
}

export default function App() {
  const [tab, setTab]                   = useState('missions')
  const [locations, setLocations]       = useState(() => loadLS('itm_locations', DEFAULT_LOCATIONS))
  const [location, setLocation]         = useState(() => loadLS('itm_locations', DEFAULT_LOCATIONS)[0])
  const [tasks, setTasks]               = useState(() => migrateTasks(loadLS('itm_tasks', [])))
  const [categories, setCategories]     = useState(() => loadLS('itm_cats', DEFAULT_CATS))
  const [respect, setRespect]           = useState(() => loadLS('itm_respect', 0))
  const [wanted, setWanted]             = useState(() => loadLS('itm_wanted', 0))
  const [streak, setStreak]             = useState(() => loadLS('itm_streak', 0))
  const [history, setHistory]           = useState(() => loadLS('itm_history', []))
  const [dailyStreak, setDailyStreak]   = useState(() => loadLS('itm_dailyStreak', 0))
  const [lastDailyDate, setLastDailyDate] = useState(() => loadLS('itm_lastDailyDate', ''))
  const [mission, setMission]           = useState(null)
  const [timerSecs, setTimerSecs]       = useState(0)
  const [timerActive, setTimerActive]   = useState(false)
  const [showAddForm, setShowAddForm]   = useState(false)
  const [showLocMgr, setShowLocMgr]     = useState(false)
  const [newTask, setNewTask]           = useState({ name:'', minutes:'', difficulty:'medium', category:'hogar', recurring:'none' })
  const [newLocName, setNewLocName]     = useState('')
  const [newCat, setNewCat]             = useState('')
  const [editingStat, setEditingStat]   = useState(null)
  const [editVal, setEditVal]           = useState('')
  const [toast, setToast]               = useState(null)
  const [toastType, setToastType]       = useState('orange')
  const [filterDiff, setFilterDiff]     = useState('all')
  const [filterCat, setFilterCat]       = useState('all')
  // Roulette state
  const [spinning, setSpinning]         = useState(false)
  const [rouletteOffset, setRouletteOffset] = useState(0)
  const [rouletteResult, setRouletteResult] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => { saveLS('itm_tasks', tasks) }, [tasks])
  useEffect(() => { saveLS('itm_cats', categories) }, [categories])
  useEffect(() => { saveLS('itm_respect', respect) }, [respect])
  useEffect(() => { saveLS('itm_wanted', wanted) }, [wanted])
  useEffect(() => { saveLS('itm_streak', streak) }, [streak])
  useEffect(() => { saveLS('itm_history', history.slice(0,200)) }, [history])
  useEffect(() => { saveLS('itm_locations', locations) }, [locations])
  useEffect(() => { saveLS('itm_dailyStreak', dailyStreak) }, [dailyStreak])
  useEffect(() => { saveLS('itm_lastDailyDate', lastDailyDate) }, [lastDailyDate])

  // Daily challenge check on load: if we missed yesterday, break the streak
  useEffect(() => {
    if (!lastDailyDate) return
    const today = todayKey()
    if (lastDailyDate === today) return
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
    if (lastDailyDate !== dayKey(yesterday)) {
      // Skipped at least one day
      if (dailyStreak > 0) {
        setDailyStreak(0)
        setRespect(r => Math.max(0, r - 20))
        showToast('DAILY STREAK BROKEN — −20 RESPECT', 'orange')
      }
    }
    // eslint-disable-next-line
  }, [])

  const showToast = useCallback((msg, type='orange') => {
    setToast(msg); setToastType(type); setTimeout(() => setToast(null), 2400)
  }, [])

  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => {
        setTimerSecs(s => {
          if (s <= 1) { clearInterval(timerRef.current); setTimerActive(false); doPostpone(true); return 0 }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [timerActive])

  // Filtered tasks (location + filters)
  const locationTasks = useMemo(() => tasks.filter(t => t.location === location), [tasks, location])
  const filteredTasks = useMemo(() => locationTasks.filter(t =>
    (filterDiff === 'all' || t.difficulty === filterDiff) &&
    (filterCat === 'all' || t.category === filterCat)
  ), [locationTasks, filterDiff, filterCat])

  // Task counts per location
  const locCounts = useMemo(() => {
    const counts = {}
    locations.forEach(l => { counts[l] = tasks.filter(t => t.location === l).length })
    return counts
  }, [tasks, locations])

  function startMission(task) {
    playSound('start')
    setMission({ ...task })
    setTimerSecs(task.minutes * 60)
    setTimerActive(true)
    setTab('missions')
  }

  function doComplete() {
    clearInterval(timerRef.current); setTimerActive(false)
    playSound('complete')
    const mult = streak >= 3 ? 1.5 : 1
    const pts = Math.round(DIFF_PTS[mission.difficulty] * mult)
    const prevRank = getRank(respect)
    const newRespect = respect + pts
    const newRank = getRank(newRespect)
    setRespect(newRespect)
    setWanted(w => Math.max(0, w - 1))
    setStreak(s => s + 1)
    setCategories(cats => cats.map(c => c.id === mission.category ? { ...c, pts: c.pts + pts } : c))
    setHistory(h => [{ name:mission.name, pts, location:mission.location, difficulty:mission.difficulty, category:mission.category, status:'completed', time:getNow(), dayKey:todayKey() }, ...h])

    // Daily challenge update
    const today = todayKey()
    if (lastDailyDate !== today) {
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
      if (lastDailyDate === dayKey(yesterday) || dailyStreak === 0) {
        setDailyStreak(d => d + 1)
      } else {
        setDailyStreak(1)
      }
      setLastDailyDate(today)
    }

    // Handle recurring tasks
    if (mission.recurring && mission.recurring !== 'none') {
      // Keep the task in the list — it'll be available again
    } else {
      // One-shot: remove from task list
      setTasks(ts => ts.filter(t => t.id !== mission.id))
    }

    setMission(null)
    if (newRank.name !== prevRank.name) {
      setTimeout(() => { playSound('rankup'); showToast(`RANK UP — ${newRank.name}`, 'yellow') }, 350)
    } else {
      showToast(`+${pts} RESPECT${streak >= 3 ? ' ⚡ STREAK ×1.5' : ''}`, streak >= 3 ? 'yellow' : 'orange')
    }
  }

  function doPostpone(auto = false) {
    clearInterval(timerRef.current); setTimerActive(false)
    playSound('siren')
    setWanted(w => Math.min(6, w + 1)); setStreak(0)
    if (mission) setHistory(h => [{ name:mission.name, pts:0, location:mission.location, difficulty:mission.difficulty, category:mission.category, status:'postponed', time:getNow(), dayKey:todayKey() }, ...h])
    setMission(null)
    showToast(auto ? 'TIME EXPIRED — WANTED +1' : 'POSTPONED — WANTED +1')
  }

  function addTask() {
    if (!newTask.name.trim() || !newTask.minutes) return
    setTasks(t => [...t, { id:Date.now(), name:newTask.name.trim(), minutes:parseInt(newTask.minutes), difficulty:newTask.difficulty, category:newTask.category, location, recurring:newTask.recurring }])
    setNewTask({ name:'', minutes:'', difficulty:'medium', category:newTask.category, recurring:'none' })
    setShowAddForm(false)
    showToast('TASK ADDED', 'cyan')
  }

  function addCategory() {
    if (!newCat.trim()) return
    const id = newCat.toLowerCase().replace(/\s+/g, '_')
    if (categories.find(c => c.id === id)) return
    const colors = ['#aa6aff','#4acfaa','#f87c26','#ff6688','#66c2ff','#c2ff66']
    setCategories(cs => [...cs, { id, name:newCat.toUpperCase(), pts:0, color:colors[cs.length % colors.length] }])
    setNewCat(''); showToast('CATEGORY ADDED', 'cyan')
  }

  function addLocation() {
    if (!newLocName.trim()) return
    const name = newLocName.toUpperCase().trim()
    if (locations.includes(name)) return
    setLocations(ls => [...ls, name])
    setNewLocName(''); showToast('LOCATION ADDED', 'yellow')
  }

  function updateLocation(idx, val) {
    const oldName = locations[idx]
    const newName = val.toUpperCase()
    setLocations(ls => ls.map((l, i) => i === idx ? newName : l))
    // Update all tasks in this location
    setTasks(ts => ts.map(t => t.location === oldName ? { ...t, location: newName } : t))
    if (location === oldName) setLocation(newName)
  }

  function deleteLocation(idx) {
    if (locations.length <= 1) return
    const removed = locations[idx]
    setLocations(ls => ls.filter((_, i) => i !== idx))
    // Move tasks from deleted location to the first remaining one
    const fallback = locations.find((_, i) => i !== idx) || locations[0]
    setTasks(ts => ts.map(t => t.location === removed ? { ...t, location: fallback } : t))
    if (location === removed) setLocation(fallback)
  }

  function commitEdit(key) {
    const v = parseInt(editVal)
    if (!isNaN(v)) {
      if (key === 'respect') setRespect(Math.max(0, v))
      else if (key === 'wanted') setWanted(Math.min(6, Math.max(0, v)))
      else if (key === 'streak') setStreak(Math.max(0, v))
      else if (key === 'dailyStreak') setDailyStreak(Math.max(0, v))
    }
    setEditingStat(null)
  }

  // ROULETTE LOGIC
  function spinRoulette() {
    if (spinning || tasks.length === 0) return
    setRouletteResult(null)
    setSpinning(true)
    playSound('start')

    // Pick a random task from all tasks
    const targetIdx = Math.floor(Math.random() * tasks.length)
    const targetTask = tasks[targetIdx]

    // We display tasks in a long virtual strip. Pick a far-away position.
    const itemHeight = 60
    const fullSpins = 5
    const totalItems = tasks.length
    const finalIdx = fullSpins * totalItems + targetIdx
    // Center the selected item on selector (which is at translateY(-50%))
    const offset = -(finalIdx * itemHeight) - (itemHeight / 2)

    // Tick sounds during spin
    let tickCount = 0
    const tickInterval = setInterval(() => {
      playSound('tick')
      tickCount++
      if (tickCount > 30) clearInterval(tickInterval)
    }, 130)

    setTimeout(() => setRouletteOffset(offset), 50)

    setTimeout(() => {
      clearInterval(tickInterval)
      playSound('spinEnd')
      setSpinning(false)
      setRouletteResult(targetTask)
    }, 4100)
  }

  function takeRouletteMission() {
    if (!rouletteResult) return
    startMission(rouletteResult)
    setRouletteResult(null)
    setRouletteOffset(0)
  }

  // CHART DATA
  const weekData = useMemo(() => {
    const days = []
    const todayDate = new Date()
    const dayNames = ['DOM','LUN','MAR','MIE','JUE','VIE','SAB']
    for (let i = 6; i >= 0; i--) {
      const d = new Date(todayDate); d.setDate(d.getDate() - i)
      const key = dayKey(d)
      const count = history.filter(h => h.dayKey === key && h.status === 'completed').length
      days.push({ key, count, label: dayNames[d.getDay()], isToday: i === 0 })
    }
    return days
  }, [history])

  const maxDay = Math.max(...weekData.map(d => d.count), 1)

  // Build roulette items: repeat the list enough times to spin
  const rouletteItems = useMemo(() => {
    if (tasks.length === 0) return []
    const reps = 8
    const arr = []
    for (let i = 0; i < reps; i++) arr.push(...tasks)
    return arr
  }, [tasks])

  const rank = getRank(respect)
  const nextRank = getNextRank(respect)
  const rankProgress = nextRank ? ((respect - rank.min) / (nextRank.min - rank.min)) * 100 : 100
  const totalCatPts = categories.reduce((a, c) => a + c.pts, 0)
  const completed = history.filter(h => h.status === 'completed').length
  const dailyDoneToday = history.some(h => h.dayKey === todayKey() && h.status === 'completed')

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">

        <div className="header">
          <div className="header-top">
            <div className="logo">INTO THE<span> MISSION</span></div>
            <div className="header-meta">
              <div className={`rank-badge ${rank.name === 'ENGINEER' ? 'engineer' : ''}`}>{rank.name}</div>
              <div className="wanted-row">
                {[1,2,3,4,5,6].map(i => (<span key={i} className={`w-star ${i <= wanted ? 'on' : 'off'}`}>★</span>))}
              </div>
            </div>
          </div>
          <div className="header-bottom">
            <div className="respect-bar-wrap">
              <div className="respect-label-row">
                <span className="respect-label">RESPECT</span>
                {streak >= 3 && <span className="streak-indicator">⚡ ×{streak}</span>}
                {dailyStreak > 0 && <span className="daily-indicator">📅 {dailyStreak}d</span>}
                <span className="respect-pts">{respect}{nextRank ? ` / ${nextRank.min}` : ' MAX'}</span>
              </div>
              <div className="respect-track">
                <div className="respect-fill" style={{ width:`${Math.min(100, rankProgress)}%` }} />
              </div>
            </div>
            <div className="turf-count">DONE <span>{completed}</span></div>
          </div>
        </div>

        <div className="tabs">
          {[['missions','MISSIONS'],['roulette','SPIN'],['progress','PROGRESS'],['stats','STATS'],['log','LOG']].map(([id, label]) => (
            <button key={id} className={`tab ${tab === id ? 'active' : ''}`}
              onClick={() => { playSound('click'); setTab(id) }}>{label}</button>
          ))}
        </div>

        <div className="content">

          {/* ── MISSIONS ── */}
          {tab === 'missions' && (
            <>
              {!mission && (
                <>
                  <div className="location-row">
                    {locations.map(loc => (
                      <button key={loc} className={`loc-btn ${location === loc ? 'active' : ''}`}
                        onClick={() => { playSound('click'); setLocation(loc) }}>
                        {loc}
                        {locCounts[loc] > 0 && <span className="loc-count-badge">{locCounts[loc]}</span>}
                      </button>
                    ))}
                    <button className="loc-btn edit-mode" onClick={() => { playSound('click'); setShowLocMgr(m => !m) }}>
                      {showLocMgr ? '✕' : '⚙ EDIT'}
                    </button>
                  </div>

                  {showLocMgr && (
                    <div className="loc-manager">
                      <div className="loc-manager-title">◉ MANAGE LOCATIONS</div>
                      <div className="loc-list">
                        {locations.map((loc, idx) => (
                          <div key={idx} className="loc-item">
                            <input className="loc-item-input" defaultValue={loc}
                              onBlur={e => updateLocation(idx, e.target.value)}
                              onKeyDown={e => e.key === 'Enter' && e.target.blur()} />
                            <button className="loc-del" onClick={() => deleteLocation(idx)}
                              disabled={locations.length <= 1}>✕</button>
                          </div>
                        ))}
                      </div>
                      <div className="loc-add-row">
                        <input className="loc-add-input" value={newLocName}
                          onChange={e => setNewLocName(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && addLocation()}
                          placeholder="Nueva localización..." />
                        <button className="btn btn-yellow btn-sm" onClick={addLocation}>+ ADD</button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {mission && (
                <>
                  <div className="save-slot">
                    <span className="save-label">◉ GROVE ST. SAVE POINT</span>
                    <span className="save-time">{getNow()}</span>
                  </div>
                  <div className="mission-card">
                    <div className="mission-header">
                      <span className="mission-status">● ACTIVE MISSION</span>
                      <span className={`mission-diff ${mission.difficulty}`}>{mission.difficulty.toUpperCase()}</span>
                    </div>
                    <div className="mission-body">
                      <div className="mission-location">◉ {mission.location}</div>
                      <div className="mission-title">{mission.name}</div>
                      <div className="mission-cat">{mission.category.toUpperCase()} / {mission.minutes} MIN {mission.recurring !== 'none' && `/ ${mission.recurring.toUpperCase()}`}</div>
                      <div className="timer-block">
                        <div className={`timer-digits ${timerSecs < 60 ? 'urgent' : ''}`}>{formatTime(timerSecs)}</div>
                        <div className="timer-sublabel">TIME REMAINING</div>
                      </div>
                      <div className="pts-preview">
                        <div className="pts-chip">
                          <div className="pts-chip-val">+{Math.round(DIFF_PTS[mission.difficulty] * (streak >= 3 ? 1.5 : 1))}</div>
                          <div className="pts-chip-lbl">RESPECT PTS</div>
                        </div>
                        <div className="pts-chip">
                          <div className="pts-chip-val">{streak >= 3 ? '×1.5' : '×1.0'}</div>
                          <div className="pts-chip-lbl">STREAK MULT</div>
                        </div>
                      </div>
                      <button className="btn btn-primary" onClick={doComplete}>MISSION COMPLETE ✓</button>
                      <button className="btn btn-outline" onClick={() => doPostpone(false)}>POSTPONE ✗</button>
                    </div>
                  </div>
                </>
              )}

              {!mission && (
                <>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                    <div className="section-label">{location} — {filteredTasks.length}/{locationTasks.length}</div>
                    <button className="btn btn-add btn-sm" onClick={() => { playSound('click'); setShowAddForm(f => !f) }}>
                      {showAddForm ? '✕ CANCEL' : '+ ADD HERE'}
                    </button>
                  </div>

                  {showAddForm && (
                    <div className="add-form">
                      <div className="field-row">
                        <div className="field-label">TASK NAME — @ {location}</div>
                        <input className="field-input" value={newTask.name}
                          onChange={e => setNewTask(t => ({ ...t, name:e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && addTask()}
                          placeholder="Describe la tarea..." />
                      </div>
                      <div className="form-row">
                        <div className="field-row" style={{ margin:0 }}>
                          <div className="field-label">TIEMPO (MIN)</div>
                          <input className="field-input" type="number" min="1" max="300"
                            value={newTask.minutes}
                            onChange={e => setNewTask(t => ({ ...t, minutes:e.target.value }))}
                            placeholder="30" />
                        </div>
                        <div className="field-row" style={{ margin:0 }}>
                          <div className="field-label">CATEGORÍA</div>
                          <select className="field-input" value={newTask.category}
                            onChange={e => setNewTask(t => ({ ...t, category:e.target.value }))}>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="field-row">
                        <div className="field-label">DIFFICULTY — RESPECT POINTS</div>
                        <div className="diff-selector">
                          {['easy','medium','hard'].map(d => (
                            <button key={d} className={`diff-btn ${newTask.difficulty === d ? `active ${d}` : ''}`}
                              onClick={() => setNewTask(t => ({ ...t, difficulty:d }))}>
                              {d === 'easy' ? `EASY +${DIFF_PTS.easy}` : d === 'medium' ? `MED +${DIFF_PTS.medium}` : `HARD +${DIFF_PTS.hard}`}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="field-row">
                        <div className="field-label">RECURRING</div>
                        <div className="recur-selector">
                          {[['none','◯ ONCE'],['daily','📅 DAILY'],['weekly','📆 WEEKLY']].map(([v, label]) => (
                            <button key={v} className={`recur-btn ${newTask.recurring === v ? 'active' : ''}`}
                              onClick={() => setNewTask(t => ({ ...t, recurring:v }))}>{label}</button>
                          ))}
                        </div>
                      </div>
                      <div className="form-actions">
                        <button className="btn btn-primary btn-sm" style={{ flex:1, marginBottom:0 }} onClick={addTask}>ADD MISSION</button>
                      </div>
                    </div>
                  )}

                  {locationTasks.length > 0 && (
                    <div className="filter-row">
                      <button className={`filter-chip ${filterDiff === 'all' && filterCat === 'all' ? 'active' : ''}`}
                        onClick={() => { setFilterDiff('all'); setFilterCat('all') }}>ALL</button>
                      {['easy','medium','hard'].map(d => (
                        <button key={d} className={`filter-chip ${filterDiff === d ? 'active' : ''}`}
                          onClick={() => setFilterDiff(filterDiff === d ? 'all' : d)}>{d.toUpperCase()}</button>
                      ))}
                      {categories.filter(c => locationTasks.some(t => t.category === c.id)).map(c => (
                        <button key={c.id} className={`filter-chip ${filterCat === c.id ? 'active' : ''}`}
                          onClick={() => setFilterCat(filterCat === c.id ? 'all' : c.id)}>{c.name}</button>
                      ))}
                    </div>
                  )}

                  {locationTasks.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">◻</div>
                      <div className="empty-title">NO MISSIONS @ {location}</div>
                      <div className="empty-sub">ADD A TASK TO THIS LOCATION</div>
                    </div>
                  ) : filteredTasks.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">◻</div>
                      <div className="empty-title">NO MATCHES</div>
                      <div className="empty-sub">CLEAR FILTERS TO SEE ALL</div>
                    </div>
                  ) : (
                    <div className="task-list">
                      {filteredTasks.map(task => (
                        <div key={task.id} className={`task-item ${task.difficulty}`}>
                          <div className="task-info">
                            <div className="task-name">
                              {task.name}
                              {task.recurring && task.recurring !== 'none' && <span className="recur-icon">⟳</span>}
                            </div>
                            <div className="task-meta">
                              <span className="task-time">{task.minutes}MIN</span>
                              <span className="task-cat">{task.category}</span>
                              <span className={`task-pts-${task.difficulty}`}>+{DIFF_PTS[task.difficulty]}PTS</span>
                              {task.recurring && task.recurring !== 'none' && (
                                <span className="task-cat" style={{ color:'var(--cyan)' }}>{task.recurring.toUpperCase()}</span>
                              )}
                            </div>
                          </div>
                          <button className="task-play" onClick={() => startMission(task)}>▶ GO</button>
                          <button className="task-delete" onClick={() => setTasks(t => t.filter(x => x.id !== task.id))}>✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* ── ROULETTE ── */}
          {tab === 'roulette' && (
            <div className="roulette-container">
              <div className="roulette-title">SPIN THE WHEEL</div>
              <div className="roulette-sub">DEJA QUE EL DESTINO ELIJA TU MISIÓN</div>

              {tasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">⟳</div>
                  <div className="empty-title">NO MISSIONS TO SPIN</div>
                  <div className="empty-sub">ADD TASKS IN ANY LOCATION FIRST</div>
                </div>
              ) : (
                <>
                  <div className="roulette-window">
                    <div className="roulette-selector"></div>
                    <div className={`roulette-track ${spinning ? 'spinning' : ''}`}
                      style={{ transform: `translateY(${rouletteOffset}px)` }}>
                      {rouletteItems.map((t, i) => (
                        <div key={`${t.id}-${i}`} className="roulette-item">
                          <div className="roulette-item-name">{t.name}</div>
                          <div className="roulette-item-meta">
                            ◉ {t.location} / {t.minutes}MIN / <span className={`pts ${t.difficulty}`}>+{DIFF_PTS[t.difficulty]}PTS</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="spin-btn" onClick={spinRoulette} disabled={spinning}>
                    {spinning ? 'SPINNING...' : '⟳ SPIN'}
                  </button>

                  {rouletteResult && !spinning && (
                    <div className="roulette-result" style={{ width:'100%' }}>
                      <div className="result-label">◉ DESTINY HAS SPOKEN</div>
                      <div className="result-title">{rouletteResult.name}</div>
                      <div className="result-meta">
                        ◉ {rouletteResult.location} / {rouletteResult.minutes}MIN / +{DIFF_PTS[rouletteResult.difficulty]}PTS
                      </div>
                      <button className="btn btn-primary" onClick={takeRouletteMission}>ACCEPT MISSION ▶</button>
                      <button className="btn btn-outline" onClick={spinRoulette}>SPIN AGAIN</button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ── PROGRESS ── */}
          {tab === 'progress' && (
            <>
              <div className="section-label">CATEGORY PROGRESS — {totalCatPts} TOTAL PTS</div>
              {categories.map(cat => {
                const pct = totalCatPts > 0 ? Math.round((cat.pts / totalCatPts) * 100) : 0
                return (
                  <div key={cat.id} className="prog-item">
                    <div className="prog-row">
                      <span className="prog-name">{cat.name}</span>
                      <span className="prog-pct">{pct}%</span>
                    </div>
                    <div className="prog-track">
                      <div className="prog-fill" style={{ width:`${pct}%`, background:cat.color, boxShadow:`0 0 8px ${cat.color}66` }} />
                    </div>
                    <div className="prog-pts">{cat.pts} PTS</div>
                  </div>
                )
              })}
              <hr className="divider" />
              <div className="section-label">AÑADIR CATEGORÍA</div>
              <div className="add-cat-row">
                <input className="add-cat-input" value={newCat}
                  onChange={e => setNewCat(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addCategory()}
                  placeholder="Nueva categoría..." />
                <button className="btn btn-add btn-sm" onClick={addCategory}>ADD</button>
              </div>
            </>
          )}

          {/* ── STATS ── */}
          {tab === 'stats' && (
            <>
              <div className="rank-card">
                <div className="rank-title" style={{ color:rank.color, textShadow:`0 0 12px ${rank.color}88` }}>{rank.name}</div>
                <div className="rank-sub">{respect} RESPECT POINTS</div>
                {nextRank
                  ? <div className="rank-next">NEXT: {nextRank.name} — {nextRank.min - respect} PTS TO GO</div>
                  : <div className="rank-next" style={{ color:'var(--yellow)', textShadow:'var(--glow-yellow)' }}>MAXIMUM RANK ACHIEVED</div>
                }
              </div>

              <div className={`daily-card ${dailyDoneToday ? 'streak' : dailyStreak > 0 ? 'danger' : ''}`}>
                <div className="daily-info">
                  <div className="daily-title">DAILY CHALLENGE</div>
                  <div className="daily-sub">
                    {dailyDoneToday
                      ? `✓ COMPLETADO HOY — STREAK ${dailyStreak} DÍAS`
                      : dailyStreak > 0
                        ? `⚠ COMPLETA 1 MISIÓN HOY O PIERDES LA RACHA`
                        : `COMPLETA 1 MISIÓN/DÍA PARA EMPEZAR`}
                  </div>
                </div>
                <div className="daily-status" style={{ color: dailyDoneToday ? 'var(--yellow)' : dailyStreak > 0 ? '#ff4444' : 'var(--muted)' }}>
                  {dailyStreak}🔥
                </div>
              </div>

              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">LAST 7 DAYS</div>
                  <div className="chart-total">{weekData.reduce((a,d) => a+d.count, 0)} MISSIONS</div>
                </div>
                <div className="chart-bars">
                  {weekData.map((d, i) => (
                    <div key={i} className="chart-day">
                      <div className="chart-bar-wrap">
                        <div className={`chart-bar ${d.isToday ? 'today' : ''} ${d.count === 0 ? 'empty' : ''}`}
                          style={{ height:`${d.count === 0 ? 4 : (d.count / maxDay) * 100}%` }} />
                      </div>
                      <div className={`chart-day-label ${d.isToday ? 'today' : ''}`}>{d.label}</div>
                      <div className="chart-day-val">{d.count}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-label">PLAYER STATS — TAP TO EDIT</div>
              <div className="stat-rows">
                {[
                  { key:'respect', label:'RESPECT', color:'var(--orange-bright)', max:nextRank?.min || respect || 1, bar:true },
                  { key:'wanted',  label:'WANTED LEVEL', color:'#ff4444', max:6, bar:true, stars:true },
                  { key:'streak',  label:'SESSION STREAK', color:'var(--cyan)', max:null, bar:false },
                  { key:'dailyStreak', label:'DAILY STREAK', color:'var(--yellow)', max:null, bar:false },
                ].map(({ key, label, color, max, bar, stars }) => {
                  const val = key==='respect' ? respect : key==='wanted' ? wanted : key==='streak' ? streak : dailyStreak
                  const isEditing = editingStat === key
                  return (
                    <div key={key} className="stat-row">
                      <div className="stat-header-row">
                        <div className="stat-name">{label}</div>
                        {stars ? (
                          <div style={{ display:'flex', gap:3, cursor:'pointer' }}
                            onClick={() => { setEditingStat(key); setEditVal(String(val)) }}>
                            {[1,2,3,4,5,6].map(i => (
                              <span key={i} style={{ fontSize:15, color: i <= val ? '#ffcc00':'#252220', textShadow: i <= val ? 'var(--glow-yellow)':'none' }}>★</span>
                            ))}
                          </div>
                        ) : isEditing ? (
                          <input className="stat-val-input" value={editVal}
                            onChange={e => setEditVal(e.target.value)}
                            onBlur={() => commitEdit(key)}
                            onKeyDown={e => e.key === 'Enter' && commitEdit(key)}
                            autoFocus />
                        ) : (
                          <div className="stat-val-display" onClick={() => { setEditingStat(key); setEditVal(String(val)) }}>{val}</div>
                        )}
                      </div>
                      {bar && !stars && max && (
                        <div className="stat-bar-track">
                          <div className="stat-bar-fill" style={{ width:`${Math.min(100,(val/max)*100)}%`, background:color, boxShadow:`0 0 6px ${color}88` }} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="section-label" style={{ marginTop:14 }}>RANK TABLE</div>
              <div style={{ display:'flex', flexDirection:'column', gap:3, marginBottom:14 }}>
                {RANKS.map(r => (
                  <div key={r.name} className={`rank-table-row ${rank.name === r.name ? 'current' : ''}`}>
                    <span className="rank-table-name" style={{ color: rank.name === r.name ? r.color : 'var(--muted)', textShadow: rank.name === r.name ? `0 0 8px ${r.color}66` : 'none' }}>{r.name}</span>
                    <span className="rank-table-pts">{r.max === Infinity ? `${r.min}+` : `${r.min}–${r.max}`} PTS</span>
                  </div>
                ))}
              </div>

              <hr className="divider" />
              <button className="reset-btn" onClick={() => {
                if (window.confirm('RESET ALL PROGRESS?')) {
                  setRespect(0); setWanted(0); setStreak(0); setDailyStreak(0); setLastDailyDate('')
                  setTasks([]); setCategories(DEFAULT_CATS)
                  setHistory([]); setLocations(DEFAULT_LOCATIONS); setLocation(DEFAULT_LOCATIONS[0])
                  showToast('RESET COMPLETE')
                }
              }}>RESET ALL DATA</button>
            </>
          )}

          {/* ── LOG ── */}
          {tab === 'log' && (
            <>
              <div className="section-label">MISSION LOG — {history.length} ENTRIES</div>
              {history.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">◻</div>
                  <div className="empty-title">NO MISSIONS LOGGED</div>
                  <div className="empty-sub">COMPLETE A MISSION TO SEE IT HERE</div>
                </div>
              ) : (
                <div className="history-list">
                  {history.map((h, i) => (
                    <div key={i} className={`history-item ${h.status}`}>
                      <div className="history-top">
                        <div className="history-name">{h.name}</div>
                        {h.pts > 0 && <div className="history-pts">+{h.pts} PTS</div>}
                      </div>
                      <div className="history-meta">
                        <span className="history-time">{h.time}</span>
                        <span className="history-loc">{h.location}</span>
                        <span className={`history-badge ${h.status}`}>{h.status === 'completed' ? 'PASSED' : 'POSTPONED'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

        </div>

        {toast && <div className={`toast ${toastType}`}>{toast}</div>}
      </div>
    </>
  )
}
