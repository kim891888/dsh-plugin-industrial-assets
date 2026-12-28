import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
const day = 24 * 60 * 60 * 1000;
const now = new Date(2026, 11, 28, 12, 0, 0).getTime();

let captured = null;
let styleText = '';
let styleRemoved = 0;
const sandbox = {
  window: { __ModuleLoader__: { load(definition) { captured = definition; } } },
  document: {
    createElement() {
      return { dataset: {}, textContent: '', remove() { styleRemoved += 1; } };
    },
    head: { appendChild(node) { styleText = node.textContent; } },
  },
  console,
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
assert.ok(captured, 'client module registers with the DSH module loader');
assert.equal(captured.id, 'dsh-plugin-industrial-assets');

const componentStub = new Proxy({}, { get: () => () => null });
const mod = captured.factory(() => componentStub);
assert.equal(typeof mod.apply, 'function');
assert.deepEqual([...mod.inject].sort(), ['locale', 'slots']);
assert.equal(mod.inject.includes('slots'), true);
const T = mod.__test;

// The real plugin apply path registers both slots and installs scoped resources.
let registeredDicts = null;
const registrations = [];
const cleanups = [];
const localeStub = {
  bind(ns) {
    assert.equal(ns, 'dsh-plugin-industrial-assets');
    return (key, params) => {
      let value = (registeredDicts && registeredDicts.zh && registeredDicts.zh[key]) || key;
      if (params) value = value.replace(/\{(\w+)\}/g, (_, name) => (name in params ? String(params[name]) : `{${name}}`));
      return value;
    };
  },
  register(ns, dicts) {
    registeredDicts = dicts;
    return () => {};
  },
  subscribe() { return () => {}; },
  getSnapshot() { return { active: 'zh', locales: [], revision: 1 }; },
};
const ctx = {
  locale: localeStub,
  slots: {
    inject(name, callback) {
      assert.ok(['main', 'sidebar.panellist'].includes(name));
      callback();
      return () => {};
    },
    register(options, component) {
      registrations.push({ options, component });
      return () => {};
    },
  },
  effect(callback) {
    const dispose = callback();
    if (typeof dispose === 'function') cleanups.push(dispose);
  },
};
mod.apply(ctx);
assert.ok(registeredDicts.zh && registeredDicts.en, 'both baseline locale dictionaries are registered');
assert.equal(Object.keys(registeredDicts.zh).length, Object.keys(registeredDicts.en).length);
assert.equal(registeredDicts.zh['nav.title'], '新精英设备资产管理');
assert.equal(registeredDicts.en['nav.title'], 'New Elite Assets');
const mainRegistration = registrations.find((item) => item.options.name === 'main');
const navRegistration = registrations.find((item) => item.options.name === 'sidebar.panellist');
assert.ok(mainRegistration, 'main panel is registered');
assert.ok(navRegistration, 'sidebar panel icon entry is registered');
assert.equal(mainRegistration.options.key, 'dsh-plugin-industrial-assets');
assert.equal(navRegistration.options.id, 'dsh-plugin-industrial-assets');
assert.equal(navRegistration.options.label(), '新精英设备资产管理');
assert.equal(typeof navRegistration.component, 'function');
assert.ok(styleText.includes('.ab-root'), 'scoped stylesheet is installed');
for (const dispose of cleanups) dispose();
assert.equal(styleRemoved, 1, 'stylesheet cleanup is registered as a plugin effect');

const zh = JSON.parse(fs.readFileSync(path.join(root, 'src/i18n.zh.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(root, 'src/i18n.en.json'), 'utf8'));
assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort(), 'zh/en keys match');
for (const [key, value] of Object.entries(zh)) {
  assert.ok(value.length > 0, `zh empty value: ${key}`);
  assert.ok(en[key].length > 0, `en empty value: ${key}`);
}
const dynamicKeyPrefixes = [
  ...['running', 'standby', 'maintenance', 'fault', 'inbound'].map((value) => `assetStatus.${value}`),
  ...['pending', 'inspecting', 'stored', 'returned'].map((value) => `inboundStatus.${value}`),
  ...['open', 'in_progress', 'waiting_parts', 'completed'].map((value) => `woStatus.${value}`),
  ...['ok', 'low', 'out'].map((value) => `stockStatus.${value}`),
  ...['high', 'medium', 'low'].map((value) => `risk.${value}`),
  ...['A', 'B', 'C'].map((value) => `criticality.${value}`),
  ...['cnc-machining', 'injection', 'robotics', 'power', 'cutting', 'welding', 'logistics', 'cnc-lathe', 'warehousing', 'general'].map((value) => `category.${value}`),
  ...['corrective', 'preventive', 'predictive', 'inspection'].map((value) => `woType.${value}`),
  ...['P1', 'P2', 'P3'].map((value) => `woPriority.${value}`),
  ...['temperature', 'vibration', 'current', 'oil'].map((value) => `sensor.${value}`),
  ...['created', 'started', 'waiting_parts', 'resumed', 'completed', 'part_added'].map((value) => `repairs.event.${value}`),
  ...['inboundCreated', 'inboundStarted', 'inboundStored', 'inboundReturned', 'woCreated', 'woStarted',
    'woWaiting', 'woResumed', 'woCompleted', 'woPartAdded', 'partReceived', 'partIssued', 'partCreated',
    'readingCollected', 'assetStatus'].map((value) => `activity.${value}`),
  'pred.alertHigh', 'pred.alertMedium', 'pred.alertLow', 'pred.createHigh', 'pred.createMedium', 'pred.createLow',
  'pred.woSuffixPredictive', 'pred.woSuffixPreventive', 'pred.reco.high', 'pred.reco.medium', 'pred.reco.low',
  ...[
    'overview', 'assets', 'inbound', 'parts', 'repairs', 'predictive',
  ].flatMap((page) => [`page.${page}.title`, `page.${page}.subtitle`]),
];
for (const key of dynamicKeyPrefixes) {
  assert.ok(key in zh, `missing dynamic zh key: ${key}`);
  assert.ok(key in en, `missing dynamic en key: ${key}`);
}
for (const file of ['30-pages.js', '35-pages2.js', '40-modals.js', '50-app.js', '20-ui.js']) {
  const fileText = fs.readFileSync(path.join(root, 'src', file), 'utf8');
  for (const match of fileText.matchAll(/(?<![A-Za-z0-9_])t\((['"])([A-Za-z][A-Za-z0-9_.-]*)\1/g)) {
    const key = match[2];
    if (!key.includes('.')) continue;
    assert.ok(key in zh, `missing translation key ${key} used in ${file}`);
  }
}

const state = T.seedState(now);
assert.equal(state.version, 1);
assert.equal(state.assets.length, 10);
assert.equal(state.sensors.length, 40);
assert.equal(state.inbound.length, 3);
assert.equal(state.parts.length, 12);
assert.equal(state.workOrders.length, 6);
assert.equal(state.plans.length, 6);
assert.equal(state.activity.length, 7);
assert.ok(state.assets.every((asset) => asset.supplier && asset.purchasePrice > 0));
assert.ok(state.workOrders.some((wo) => wo.status === 'completed' && wo.completionNote));

let analytics = T.computeAnalytics(state, now);
assert.equal(analytics.riskCounts.high, 3);
assert.equal(analytics.riskCounts.medium, 4);
assert.equal(analytics.riskCounts.low, 3);
assert.equal(analytics.availability, 80);
assert.equal(analytics.activeWorkOrders.length, 4);
assert.equal(analytics.p1Active, 1);
assert.equal(analytics.lowStockParts.length, 4);
assert.equal(analytics.outOfStock, 1);
assert.equal(analytics.completedMonth, 2);
assert.equal(analytics.sensorPoints, 40);
assert.equal(analytics.repairCost, 360);
assert.equal(analytics.sortedAnalyses[0].assetId, 'EQ-0101');
assert.equal(analytics.analysisByAsset.get('EQ-0101').risk, 'high');
assert.equal(analytics.analysisByAsset.get('EQ-0101').health, 52);
assert.equal(analytics.analysisByAsset.get('EQ-0101').rulDays, 0);
assert.equal(analytics.analysisByAsset.get('EQ-0104').risk, 'medium');
assert.equal(analytics.analysisByAsset.get('EQ-0105').risk, 'low');
assert.equal(T.stockStatus(state.parts.find((part) => part.id === 'SP-007')), 'out');
assert.equal(T.stockStatus(state.parts.find((part) => part.id === 'SP-002')), 'low');
assert.equal(T.stockStatus(state.parts.find((part) => part.id === 'SP-003')), 'ok');

// Inbound: pending -> inspecting -> accepted into stock -> automatic ledger + sensors.
const pendingInbound = state.inbound.find((item) => item.status === 'pending');
let result = T.startInbound(state, pendingInbound.id, now + 1000);
assert.equal(result.ok, true);
assert.equal(result.state.inbound.find((item) => item.id === pendingInbound.id).status, 'inspecting');
assert.equal(state.inbound.find((item) => item.id === pendingInbound.id).status, 'pending', 'operations are immutable');
result = T.acceptInbound(result.state, pendingInbound.id, now + 2000);
assert.equal(result.ok, true);
const accepted = result.state.assets.find((asset) => asset.id === result.assetId);
assert.ok(accepted);
assert.equal(accepted.status, 'standby');
assert.equal(accepted.inventoryStatus ?? accepted.status, 'standby');
assert.equal(accepted.purchasePrice, pendingInbound.unitPrice);
assert.equal(result.state.assets.length, 11);
assert.equal(result.state.sensors.length, 44);
assert.equal(result.state.inbound.find((item) => item.id === pendingInbound.id).assetId, accepted.id);
assert.equal(result.state.activity[0].code, 'activity.inboundStored');
assert.equal(T.computeAnalytics(result.state, now + 2000).analysisByAsset.get(accepted.id).risk, 'low');
const inspectingInbound = state.inbound.find((item) => item.status === 'inspecting');
const returned = T.returnInbound(state, inspectingInbound.id, now + 3000);
assert.equal(returned.ok, true);
assert.equal(returned.state.inbound.find((item) => item.id === inspectingInbound.id).status, 'returned');
assert.equal(T.returnInbound(state, pendingInbound.id, now).ok, false);

// Spare parts: receive, issue, guard rails, create.
result = T.adjustStock(state, 'SP-007', 'receive', 3, 'test', now + 1000);
assert.equal(result.ok, true);
assert.equal(result.part.stock, 3);
assert.equal(analytics.lowStockParts.length, 4);
let afterStock = T.computeAnalytics(result.state, now + 1000);
assert.equal(afterStock.outOfStock, 0);
assert.equal(afterStock.lowStockParts.length, 3);
assert.equal(T.adjustStock(result.state, 'SP-008', 'issue', 99, '', now).ok, false);
assert.equal(T.adjustStock(state, 'SP-008', 'issue', 0, '', now).ok, false);
assert.equal(T.adjustStock(state, 'SP-008', 'issue', 1.5, '', now).ok, false);
result = T.adjustStock(state, 'SP-008', 'issue', 2, '', now);
assert.equal(result.ok, true);
assert.equal(result.part.stock, 0);
assert.equal(T.stockStatus(result.part), 'out');
result = T.createPart(state, {
  name: '测试备件', spec: 'TEST', applicableCategory: 'general', unit: '件', stock: 0,
  safetyStock: 1, maxStock: 5, unitPrice: 10, location: 'Z-01', supplier: '测试供应商', leadTimeDays: 3,
}, now);
assert.equal(result.ok, true);
assert.equal(result.part.id, 'SP-013');
assert.equal(T.stockStatus(result.part), 'out');
assert.equal(result.state.activity[0].code, 'activity.partCreated');

// Work orders: create, start, issue part, wait, resume, complete.
result = T.createWorkOrder(state, {
  title: '测试主轴检修', assetId: 'EQ-0101', type: 'preventive', priority: 'P3',
  assignee: '王磊', dueAt: now + 2 * day, description: '检查主轴轴承。', planId: null,
}, now);
assert.equal(result.ok, true);
const woId = result.workOrder.id;
assert.ok(woId.startsWith(`WO-${T.dateKey(now).replace(/-/g, '')}-`));
assert.equal(result.state.assets.find((asset) => asset.id === 'EQ-0101').status, 'running');
let woState = result.state;
result = T.transitionWorkOrder(woState, woId, 'start', {}, now + 1000);
assert.equal(result.ok, true);
assert.equal(result.workOrder.status, 'in_progress');
assert.equal(result.state.assets.find((asset) => asset.id === 'EQ-0101').status, 'maintenance');
assert.equal(T.transitionWorkOrder(result.state, woId, 'start', {}, now + 1200).ok, false, 'duplicate start is rejected');
woState = result.state;
result = T.addPartToWorkOrder(woState, woId, 'SP-001', 1, now + 2000);
assert.equal(result.ok, true);
assert.equal(result.part.stock, 3);
assert.equal(result.workOrder.parts[0].qty, 1);
assert.equal(result.state.activity[0].code, 'activity.woPartAdded');
assert.equal(T.addPartToWorkOrder(result.state, woId, 'SP-001', 99, now + 2500).ok, false);
assert.equal(T.addPartToWorkOrder(result.state, woId, 'SP-001', 1.5, now + 2500).ok, false);
woState = result.state;
result = T.transitionWorkOrder(woState, woId, 'wait', { note: '等待轴承' }, now + 3000);
assert.equal(result.workOrder.status, 'waiting_parts');
result = T.transitionWorkOrder(result.state, woId, 'resume', {}, now + 4000);
assert.equal(result.workOrder.status, 'in_progress');
result = T.transitionWorkOrder(result.state, woId, 'complete', {
  laborHours: 2.5, laborCost: 300, note: '已更换轴承并试运行正常。',
}, now + 5000);
assert.equal(result.ok, true);
assert.equal(result.workOrder.status, 'completed');
assert.equal(result.workOrder.laborHours, 2.5);
assert.equal(result.workOrder.completedAt, now + 5000);
assert.equal(result.workOrder.completionNote, '已更换轴承并试运行正常。');
assert.equal(result.state.assets.find((asset) => asset.id === 'EQ-0101').status, 'running');
assert.equal(T.workOrderCost(result.workOrder, result.state.parts), 2150);
const completedEvent = result.workOrder.timeline[result.workOrder.timeline.length - 1];
assert.equal(completedEvent.code, 'completed');
assert.equal(completedEvent.data.note, '已更换轴承并试运行正常。');
assert.equal(result.state.activity[0].code, 'activity.woCompleted');
assert.equal(T.createWorkOrder(state, { title: 'x', assetId: 'missing', description: 'x' }, now).ok, false);

// Completing a work order created from a plan advances that plan's next due date.
const plan = state.plans.find((item) => item.id === 'PM-001');
result = T.createWorkOrder(state, {
  title: plan.task, assetId: plan.assetId, type: 'preventive', priority: 'P3', assignee: plan.owner,
  dueAt: plan.dueAt, description: '按计划保养。', planId: plan.id,
}, now);
assert.equal(result.ok, true);
const planWO = result.workOrder.id;
result = T.transitionWorkOrder(result.state, planWO, 'start', {}, now + 1000);
result = T.transitionWorkOrder(result.state, planWO, 'complete', {
  laborHours: 1, laborCost: 0, note: '保养完成。',
}, now + 2000);
assert.equal(result.ok, true);
const advancedPlan = result.state.plans.find((item) => item.id === plan.id);
assert.ok(advancedPlan.dueAt > plan.dueAt);
assert.ok(advancedPlan.dueAt > now);

// Collecting a fresh alarm-level reading immediately reclassifies a low-risk asset.
const lowAssetId = 'EQ-0105';
const alarmReadings = {};
for (const sensor of state.sensors.filter((item) => item.assetId === lowAssetId)) {
  alarmReadings[sensor.type] = Number((sensor.alarm * 1.03).toFixed(1));
}
result = T.collectReadings(state, lowAssetId, alarmReadings, now + 6000);
assert.equal(result.ok, true);
assert.equal(result.state.sensors.find((sensor) => sensor.assetId === lowAssetId && sensor.type === 'temperature').trend.length, 11);
assert.equal(result.state.activity[0].code, 'activity.readingCollected');
const alarmedAnalysis = T.computeAnalytics(result.state, now + 6000).analysisByAsset.get(lowAssetId);
assert.equal(alarmedAnalysis.risk, 'high');
assert.equal(alarmedAnalysis.rulDays, 0);
assert.equal(T.collectReadings(state, lowAssetId, { temperature: -1, vibration: 1, current: 1, oil: 1 }, now).ok, false);
assert.equal(T.collectReadings(state, 'EQ-0101', { temperature: 70, vibration: 3, current: 20, oil: 4 }, now).ok, true);

// Asset status update is reflected in risk assessment.
result = T.changeAssetStatus(state, lowAssetId, 'fault', now);
assert.equal(result.ok, true);
assert.equal(result.state.assets.find((asset) => asset.id === lowAssetId).status, 'fault');
assert.equal(T.computeAnalytics(result.state, now).analysisByAsset.get(lowAssetId).risk, 'high');
assert.equal(T.changeAssetStatus(state, lowAssetId, 'inbound', now).ok, false);
assert.equal(T.changeAssetStatus(state, 'NOPE', 'fault', now).ok, false);

// Persistence and import guards.
const roundTrip = T.normalizeState(JSON.parse(JSON.stringify(state)));
assert.equal(roundTrip.assets.length, state.assets.length);
assert.equal(roundTrip.updatedAt, state.updatedAt);
const exported = T.exportableState(state);
assert.equal(typeof exported.exportedAt, 'string');
assert.equal(T.normalizeState(JSON.parse(JSON.stringify(exported))).assets.length, state.assets.length);
assert.throws(() => T.normalizeState({ ...state, version: 99 }));
assert.throws(() => T.normalizeState({ ...state, assets: null }));
assert.throws(() => T.normalizeState({ ...state, parts: [{ nope: true }] }));
assert.equal(T.dateKey(now), '2026-12-28');
assert.equal(T.parseDateInput('2026-12-28'), new Date(2026, 11, 28, 12).getTime());
assert.equal(T.parseDateInput('2026-02-30'), null);
assert.equal(T.parseDateInput('nonsense'), null);
assert.ok(T.formatMoney(123456, 'zh-CN').includes('123,456'));
assert.ok(T.formatMoney(123456, 'zh-CN', true).length > 0);

console.log('domain tests passed:', {
  assets: state.assets.length,
  sensors: state.sensors.length,
  risk: analytics.riskCounts,
  workOrders: state.workOrders.length,
  spareParts: state.parts.length,
  localeKeys: Object.keys(zh).length,
});
