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
