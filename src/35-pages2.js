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
