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
