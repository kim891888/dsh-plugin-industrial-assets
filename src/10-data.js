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
