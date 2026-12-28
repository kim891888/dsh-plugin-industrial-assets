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
