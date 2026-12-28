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
