import React from 'react';
import { IFS } from './registry.js';

// Evidence Chain pattern (Patterns › Evidence Chain 12:339982, section 31:74911). Rules: guide/components.md › Pattern: Evidence chain.

const cx = (...a) => a.filter(Boolean).join(' ');
function useCtl(value, def, onChange) {
  const [inner, setInner] = React.useState(def);
  const controlled = value !== undefined;
  return [controlled ? value : inner, (v, ...r) => { if (!controlled) setInner(v); onChange && onChange(v, ...r); }];
}

/* ------------------------------------------------------------------------------------------ */
// Figma: source-card (fafdbabda4e12538ef46da239997daad283c2291; IFS DS 1440:5362). The Patterns file instances older copies
// of the set: "Property 1=Default" (file + quote + badge, 12:192928), "Variant2" (file + plain text + badge, 12:192934),
// "Variant3" (user + quote, 31:74319) and a second "source card" set "State=Default" (label + quote, 31:74840).
// One piece of evidence behind a Cooper value: where it came from, what it says, and what it supports.
// Props: type file|user (Figma Type) — file: `title` on a Tertiary S LinkButton (12-C B, owner Dec 16: opening a source is a move to
//   it, so `href` = the document, opened in a new tab with the external icon; icon default system-file, null = label only). A long name
//   ends in an ellipsis inside the card (full name in the tooltip). onOpen without href keeps a Tertiary S Button, only for a source that
//   opens on this screen; user: `user` = Avatar props ({ name, initials, type }) + name (Heading/H3/medium).
// content quote|text (Figma Content: quote = left rule + inset, text = plain paragraph), children = the excerpt,
// finding = what the source led to (Q2, owner Dec 16): the card's title, Label/M/medium, first; then the excerpt in soft text; then the
//   source (file button or person, + date) last, its name and icons soft at rest. `badge` is the old name of finding (string or { label }),
//   kept until 3.0; Figma's info badge with system-access-point is gone (a finding is not a link, so no blue).
// loading (Figma Loading=True skeleton).
// date (CD-16, Figma refresh Dec 9): when the source is from, at the end of the source row in soft text (a Date goes through IFS.format.date).
// content="image" (CD-17): src + alt (required; the image is the evidence), children = an optional caption under it. A map thumbnail waits
// for the phase 2 Explore panels.
let srcAltWarned = false;
function SourceCard({ type = 'file', title, icon = 'system-file', href, onOpen, user, content = 'quote', children, finding, badge, date, src, alt, loading, className, ...rest }) {
  if (loading) {
    return (
      <div className={cx('ifs-source-card', 'ifs-source-card--loading', className)} aria-busy="true" {...rest}>
        <span className="ifs-skeleton-bar ifs-sk" style={{ width: '10rem', height: 'var(--size-24)' }} />
        <span className="ifs-skeleton-bar ifs-sk" style={{ width: '100%', height: 'var(--size-16)' }} />
        <span className="ifs-skeleton-bar ifs-sk" style={{ width: '62%', height: 'var(--size-16)' }} />
      </div>
    );
  }
  const f = finding != null ? finding : badge == null ? null : typeof badge === 'object' && !React.isValidElement(badge) ? badge.label : badge;
  if (content === 'image' && !alt && !srcAltWarned && typeof console !== 'undefined' && (srcAltWarned = true)) console.warn('IFS.SourceCard: content="image" needs alt text (the image is the evidence)');
  return (
    <div className={cx('ifs-source-card', `ifs-source-card--${type}`, className)} {...rest}>
      {f != null && f !== '' && <p className="ifs-source-card__finding">{f}</p>}
      {content === 'image' && src && <img className="ifs-source-card__image" src={src} alt={alt || ''} data-light-content /* S1-SOLID: an image is light content */ />}
      {children != null && <p className={cx('ifs-source-card__text', content === 'quote' && 'ifs-source-card__text--quote')}>{children}</p>}
      <div className="ifs-source-card__source">
        {type === 'user' && user ? <>
          <IFS.Avatar size="s" type="auto" tooltip={false} {...user} />
          <span className="ifs-source-card__name">{user.name}</span>
        </> : href
          ? <IFS.LinkButton href={href} external type="tertiary" size="s" iconLeft={icon || undefined} onClick={onOpen} title={typeof title === 'string' ? title : undefined}>{title}</IFS.LinkButton>
          : <IFS.Button type="tertiary" size="s" iconLeft={icon || undefined} onClick={onOpen} title={typeof title === 'string' ? title : undefined}>{title}</IFS.Button>}
        {date != null && <span className="ifs-source-card__date">{date instanceof Date && IFS.format ? IFS.format.date(date) : date}</span>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: the "Slot" blocks of the Evidence chain drawer (Patterns 31:76667 / 31:76673 / 31:76678): a 1px top rule, a
// Label/M/medium title (sentence case; Figma: Caption/regular-UPPER) and a list of source cards (8px apart). Titles in Figma: "Why it's flagged", "Decisions",
// "Considered but not included". Props: title, items = [SourceCard props + key] or children.
function EvidenceSection({ title, items, children, className, ...rest }) {
  const id = React.useId ? React.useId() : undefined;
  return (
    <section className={cx('ifs-evidence-section', className)} aria-labelledby={id} {...rest}>
      <h3 id={id} className="ifs-evidence-section__title">{title}</h3>
      <ul className="ifs-evidence-section__list">
        {items ? items.map((it, i) => { const { key, ...p } = it; return <li key={key || i}><SourceCard {...p} /></li>; })
          : React.Children.map(children, (c, i) => c && <li key={i}>{c}</li>)}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: Peer benchmark tab of the Evidence chain drawer (Patterns 31:77627; empty 297:76637).
// Props: description (Body/M, secondary), summary = [{ label, value }] (key/value rows under "Summary"),
// scope = { label, value, legend: [{ label, color }], columns: [{ label, segments: [{ value, color }] }] (top → bottom),
//   max (y-axis top, default 100), ticks (default 100…0 by 20), yTitle ('Number of utilities'), xTitle ('Years') },
// empty (true → "Peer benchmark isn't available" empty state; no action — nothing the user does fills it),
// emptyHeading / emptyBody to override the copy.
function PeerBenchmark({ description, summary = [], scope, empty, emptyHeading = 'Peer benchmark isn’t available',
  emptyBody = 'There are too few comparable ideas to compare fairly. Cooper won’t show a benchmark it can’t stand behind.', className, ...rest }) {
  if (empty) {
    return (
      <div className={cx('ifs-peer-benchmark', 'ifs-peer-benchmark--empty', className)} {...rest}>
        <IFS.RegionState cause="empty-container" size="section" icon="node" heading={emptyHeading} body={emptyBody} />
      </div>
    );
  }
  const max = (scope && scope.max) || 100;
  const ticks = (scope && scope.ticks) || [100, 80, 60, 40, 20, 0];
  return (
    <div className={cx('ifs-peer-benchmark', className)} {...rest}>
      {description && <p className="ifs-peer-benchmark__desc">{description}</p>}
      {summary.length > 0 && <>
        <div className="ifs-peer-benchmark__label">Summary</div>
        {/* A11Y M3 (final audit): each term-value pair is its own <dl>, so the scope's legend and chart sit outside a description list */}
        <div className="ifs-peer-benchmark__rows">
          {summary.map(r => <dl key={r.label} className="ifs-peer-benchmark__row"><dt className="ifs-peer-benchmark__key">{r.label}</dt><dd className="ifs-peer-benchmark__value">{r.value}</dd></dl>)}
          {scope && <div className="ifs-peer-benchmark__scope">
            <dl className="ifs-peer-benchmark__row"><dt className="ifs-peer-benchmark__key">{scope.label}</dt><dd className="ifs-peer-benchmark__value">{scope.value}</dd></dl>
            {scope.legend && <div className="ifs-peer-benchmark__legend">{scope.legend.map(l => <IFS.LegendSwatch key={l.label} color={l.color} label={l.label} />)}</div>}
            {scope.columns && <figure className="ifs-peer-benchmark__chart" style={{ margin: 0 }} aria-label={`${scope.label} by ${scope.xTitle || 'Years'}`}>
              <div className="ifs-peer-benchmark__ytitle"><span>{scope.yTitle || 'Number of utilities'}</span></div>
              <div className="ifs-peer-benchmark__ticks" aria-hidden="true">{ticks.map(t => <span key={t}>{t}</span>)}</div>
              <div className="ifs-peer-benchmark__plot">
                <div className="ifs-peer-benchmark__bars">
                  <div className="ifs-peer-benchmark__grid" aria-hidden="true">{ticks.map(t => <span key={t} />)}</div>
                  {scope.columns.map(c => {
                    const total = c.segments.reduce((s, x) => s + x.value, 0);
                    const label = `${c.label}: ${c.segments.map((s, i) => `${(scope.legend && scope.legend[scope.legend.length - 1 - i] || {}).label || ''} ${s.value}`).join(', ')}`;
                    return <IFS.VerticalBarChartItem key={c.label} label={label} width="auto" height={148} value={total} max={max}
                      segments={c.segments.map(s => ({ value: total ? s.value / total : 0, fill: s.color }))} role="img" />;
                  })}
                </div>
                <div className="ifs-peer-benchmark__x" aria-hidden="true">{scope.columns.map(c => <span key={c.label}>{c.label}</span>)}</div>
                <div className="ifs-peer-benchmark__xtitle" aria-hidden="true">{scope.xTitle || 'Years'}</div>
              </div>
            </figure>}
          </div>}
        </div>
      </>}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Confidence zones (Figma dev note 31:79279): <70 % Reject, 70–90 % Review, >90 % Approve; labelled Low / Medium / High confidence since
// WF-P1 (owner Dec 17: the bar says how sure Cooper is, not a decision). zone ids stay reject / review / approve for code. Boundaries follow EvidenceStrength
// (value < 70 reject, 70 to 90 review, over 90 approve; exactly 90 is Review) so the bar and the behaviour never disagree. Returns { zone, label, autoApply, behaviour } for a value. Thresholds are the EvidenceStrength defaults.
function evidenceZone(value, thresholds = [70, 90]) {
  const [t1, t2] = thresholds;
  if (value < t1) return { zone: 'reject', label: 'Low confidence', autoApply: false, fills: false,
    behaviour: 'Cooper doesn’t apply the value. A reviewer decides manually.' };
  if (value <= t2) return { zone: 'review', label: 'Medium confidence', autoApply: false, fills: true,
    behaviour: 'Cooper proposes the value and fills it in, then waits for a human to check it.' };
  return { zone: 'approve', label: 'High confidence', autoApply: true, fills: true,
    behaviour: 'Cooper applies the value automatically; the Evidence chain stays open to inspection.' };
}


/* ------------------------------------------------------------------------------------------ */
// Figma: drawer-organism "Evidence chain" (Patterns 31:76682; same content in modal-organism 297:76633 on the empty-state frames).
// The sources and reasoning steps behind one Cooper value (glass box). Two shells, one content (DRAWER-STD, owner Dec 17):
//   EvidenceChainPanel   the docked panel (AppShell push panel, the page reflows beside it; one right panel at a time, rule 3.18): it takes
//                        the place of the panel it was opened from (Readiness, a form's side panel). Everywhere except the map and the canvas.
//   EvidenceChainDrawer  the drawer, only on the spatial surfaces (map, canvas): on the canvas it opens beside the node details panel (CV-P16 B).
// Header "Evidence chain" + ✕; content: EvidenceStrength (no title; captions <70% Low · {value}% Medium · >90% High, WF-P1),
// SegmentedControl M Rationale | Peer benchmark, then the tab:
//   Rationale = EvidenceSection list (`rationale` = [{ title, items: [SourceCard props] }]) — never empty;
//   Peer benchmark = PeerBenchmark props (`benchmark`; null/{ empty: true} → empty state, tab stays selectable).
// Props (both): open / defaultOpen / onOpenChange (✕ and Esc close), value (confidence %), thresholds,
// tab / defaultTab ('rationale') / onTabChange, rationale, benchmark, title, className, style. Drawer only: floating (slide-in animation);
// placement is the screen's job: it floats top-end, one --layout-float-inset in (C4, Nov 23: the page margin, below the header; components.md Evidence rule 2).
function EvidenceChainBody({ value, thresholds, tab, defaultTab, onTabChange, rationale, benchmark }) {
  const [cur, setCur] = useCtl(tab, defaultTab, onTabChange);
  const [t1, t2] = thresholds;
  const z = evidenceZone(value, thresholds);
  const labels = [`<${t1}% Low`, z.zone === 'review' ? `${value}% Medium` : `${t1}–${t2}% Medium`, `>${t2}% High`]; // WF-P1 (Dec 17)
  return <>
    <IFS.EvidenceStrength value={value} thresholds={thresholds} min={Math.max(0, t1 - (t2 - t1))} labels={labels} title={z.label} />
    <IFS.SegmentedControl size="m" fullWidth value={cur} onChange={setCur} aria-label="Evidence view"
      options={[{ value: 'rationale', label: 'Rationale' }, { value: 'benchmark', label: 'Peer benchmark' }]} />
    <div className="ifs-evidence-chain__panel" id="ifs-ec-rationale" hidden={cur !== 'rationale'}>
      {rationale.map(s => <EvidenceSection key={s.title} title={s.title} items={s.items} />)}
    </div>
    <div className="ifs-evidence-chain__panel" id="ifs-ec-benchmark" hidden={cur !== 'benchmark'}>
      <PeerBenchmark {...(benchmark || { empty: true })} />
    </div>
  </>;
}
// Focus goes to the surface (drawer) or its title (panel) when it opens (rule 9.17), so Esc and Tab start there.
function useEvidenceFocus(ref, isOpen, selector) {
  React.useEffect(() => {
    if (!isOpen) return;
    const el = ref.current;
    if (el && el.querySelector) { const d = el.querySelector(selector); if (d) { if (!d.hasAttribute('tabindex')) d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true }); } }
  }, [isOpen]);
}
function EvidenceChainDrawer({ open, defaultOpen = true, onOpenChange, value = 87, thresholds = [70, 90], tab, defaultTab = 'rationale', onTabChange,
  rationale = [], benchmark, title = 'Evidence chain', floating = true, className, style }) {
  const [isOpen, setOpen] = useCtl(open, defaultOpen, onOpenChange);
  const ref = React.useRef();
  useEvidenceFocus(ref, isOpen, '.ifs-drawer');
  if (!isOpen) return null;
  return (
    <div ref={ref} className={cx('ifs-evidence-chain-wrap', floating && 'ifs-evidence-chain--floating')} style={{ display: 'flex', ...style }}
      onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } }}>
      <IFS.Drawer inline title={title} collapsible={false} onOpenChange={v => { if (!v) setOpen(false); }} className={cx('ifs-evidence-chain', className)}>
        <EvidenceChainBody value={value} thresholds={thresholds} tab={tab} defaultTab={defaultTab} onTabChange={onTabChange} rationale={rationale} benchmark={benchmark} />
      </IFS.Drawer>
    </div>
  );
}
EvidenceChainDrawer.panelMode = 'over'; // on the map and the canvas only: the drawer floats beside the details panel
function EvidenceChainPanel({ open, defaultOpen = true, onOpenChange, value = 87, thresholds = [70, 90], tab, defaultTab = 'rationale', onTabChange,
  rationale = [], benchmark, title = 'Evidence chain', className, style }) {
  const [isOpen, setOpen] = useCtl(open, defaultOpen, onOpenChange);
  const ref = React.useRef();
  useEvidenceFocus(ref, isOpen, '.ifs-panel .ifs-surface__title'); // rule 9.17: the title
  if (!isOpen) return null;
  return (
    <div ref={ref} className="ifs-evidence-chain-wrap ifs-evidence-chain-wrap--panel" style={style} onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } }}>
      <IFS.Panel title={title} onClose={() => setOpen(false)} showEvidence={false} className={cx('ifs-evidence-chain', 'ifs-evidence-chain--panel', className)}>
        <EvidenceChainBody value={value} thresholds={thresholds} tab={tab} defaultTab={defaultTab} onTabChange={onTabChange} rationale={rationale} benchmark={benchmark} />
      </IFS.Panel>
    </div>
  );
}
EvidenceChainPanel.panelMode = 'push'; // DRAWER-STD (owner Dec 17): docked, the page reflows beside it (was over, Nov 19)

Object.assign(IFS, { SourceCard, EvidenceSection, PeerBenchmark, EvidenceChainPanel, EvidenceChainDrawer, evidenceZone });
export { SourceCard, EvidenceSection, PeerBenchmark, EvidenceChainPanel, EvidenceChainDrawer, evidenceZone };
