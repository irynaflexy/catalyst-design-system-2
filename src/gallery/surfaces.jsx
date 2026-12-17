import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { Tooltip, InlineNotification, ToastNotification, Snackbar, Modal, Drawer, Panel, Popover, FloatingBar, Overlay, Button, IconButton } = IFS;
  const Row = ({ label, children, top }) => <div className="g-row" style={top ? { alignItems: 'flex-start' } : undefined}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const Live = ({ children }) => <Row label="live">{children}</Row>;
  const Filler = ({ h = 120, children }) => <div className="t-body-m-regular" style={{ color: 'var(--color-text-softer)', minHeight: h }}>{children}</div>;
  const Black = ({ children }) => <IFS.Inline gap="600" align="center" style={{ background: 'var(--color-surface-primary)', padding: 'var(--space-400)' }}>{children}</IFS.Inline>;

  IFS_GALLERY.push({ name: 'Tooltip', figma: 'tooltip-organism (67:6151)', render: () => <>
    {['black', 'grey'].map(c => <React.Fragment key={c}>
      <Row label={`${c} · bottom / top`}><Black>
        {['bottom', 'top'].map(t => ['left', 'center', 'right'].map(a => <Tooltip key={t + a} inline color={c} type={t} arrow={a} content="{label}" hotkey="⌘K" />))}
      </Black></Row>
      <Row label={`${c} · left / right`}><Black>
        <Tooltip inline color={c} type="left" content="{label}" hotkey="⌘K" />
        <Tooltip inline color={c} type="right" content="{label}" hotkey="⌘K" />
      </Black></Row>
    </React.Fragment>)}
    <Live>
      {['bottom', 'top', 'left', 'right'].map(t => <Tooltip key={t} color="grey" type={t} content={`type=${t}`} hotkey="⌘K"><Button>Hover {t}</Button></Tooltip>)}
      <IconButton icon="system-settings" label="Settings" type="secondary" />
    </Live>
  </> });

  IFS_GALLERY.push({ name: 'InlineNotification', figma: 'alert-organism (1440:5440)', render: () => <SurfDemoInline /> });
  function SurfDemoInline() {
    const [shown, setShown] = React.useState(true);
    const Region = ({ children }) => <div style={{ width: 480, display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' }}>{children}</div>;
    return <>
      <Row label="types (full width of its region)" top><Region>
        {['info', 'warning', 'error'].map(t => <InlineNotification key={t} type={t} title="title" action="{label}" closable={false}>text</InlineNotification>)}
      </Region></Row>
      <Row label="with action (the status icon always shows, owner Dec 10 6-A)" top><Region>
        <InlineNotification type="info" closable={false} title="Name invited you to edit Record" action="Accept" secondaryAction={{ label: 'Decline', onClick: () => {} }} /* CO-P1: the invitee view */>You can view it now. Accept to edit it.</InlineNotification>
        <InlineNotification type="info" closable={false} title="You’re viewing version 12" action="Restore version">Changes are read-only. Restore this version to edit it.</InlineNotification>
        <InlineNotification type="warning" closable={false} title="This plan is out of date" action="Re-run optimization">Unit costs changed after the last optimization. Re-run it before you review.</InlineNotification>
        <InlineNotification type="error" closable={false} title="Couldn’t load the spend forecast" action="Try again">The chart shows last week’s numbers. Check your connection and try again.</InlineNotification>
      </Region></Row>
      <Live><Region>{shown ? <InlineNotification type="warning" title="Unsaved changes" closable onClose={() => setShown(false)}>Save the draft before you leave this page.</InlineNotification> : <Button onClick={() => setShown(true)}>Show it again</Button>}</Region></Live>
    </>;
  }

  IFS_GALLERY.push({ name: 'ToastNotification', figma: 'snackbar-organism (3795:29459)', render: () => <>
    <Row label="from the system (title + action)"><ToastNotification title="Optimization completed" primaryAction={{ label: 'View results' }} /></Row>
    <Row label="someone else’s event (avatar)"><ToastNotification avatar={{ initials: 'MC', name: 'Mia Chen' }} title="Mia Chen approved Substation 12 rebuild" /></Row>
    <Row label="status warning"><ToastNotification status="warning" title="Item can’t be added here" /></Row>
    <Row label="status error"><ToastNotification status="error" title="Upload failed" primaryAction={{ label: 'Try again' }} /></Row>
    <Row label="progress + onCancel (F-5 B)"><ToastNotification title="Re-scoring 1,621 investments…" progress={{ value: 40 }} onCancel={() => {}} onClose={() => {}} /></Row>
    <Row label="progress valueText"><ToastNotification title="Importing spend forecasts…" progress={{ value: 42, valueText: '520 of 1,240' }} onCancel={() => {}} onClose={() => {}} /></Row>
    <Live><Button type="primary" onClick={() => IFS.toast({ avatar: { initials: 'MC', name: 'Mia Chen' }, title: 'Mia Chen invited you to Substation 12 rebuild' })}>Show a toast notification</Button></Live>
    <Live><Button type="secondary" onClick={() => ['Couldn’t save the spend forecast', 'Couldn’t save the cost range', 'Value model is out of date', 'Couldn’t save the risk notes', 'Two alternatives have no timing']
      .forEach((title, i) => IFS.toast({ status: i === 2 || i === 4 ? 'warning' : 'error', title }))}>Show 5 toasts (3 show, “+2 more”, F-4 A)</Button></Live>
    <Live><Button type="secondary" onClick={() => { let v = 0; const id = IFS.toast({ title: 'Re-scoring 1,621 investments…', progress: { value: 0 }, onCancel: () => clearInterval(t) });
      const t = setInterval(() => { v += 10; if (v >= 100) { clearInterval(t); IFS.toast.dismiss(id); IFS.toast({ title: '1,621 investments re-scored' }); } else IFS.toast.update(id, { progress: { value: v } }); }, 600); }}>Start a progress toast (F-5 B)</Button></Live>
  </> });

  // TOAST-P (owner Dec 17): the result of the person's own action. One line, the action at the end, no close; bottom centre; only the latest shows.
  IFS_GALLERY.push({ name: 'Snackbar', figma: 'none yet (TOAST-P, owner Dec 17; drawn on toast-cases.html)', render: () => <>
    <Row label="message + Undo"><Snackbar message="Widget removed" action={{ label: 'Undo', iconLeft: 'arrow-back-up' }} /></Row>
    <Row label="message only"><Snackbar message="Link to “Capital plan FY27” copied" /></Row>
    <Row label="long message (ellipsis)"><div style={{ width: 352 }}><Snackbar message="“Substation 12 rebuild and feeder reconductoring, phase 2” moved to Deferred" action={{ label: 'Undo', iconLeft: 'arrow-back-up' }} /></div></Row>
    <Live><Button type="primary" onClick={() => IFS.snackbar({ message: 'Investment archived', action: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: () => IFS.snackbar({ message: 'Investment restored' }) } })}>Show snackbar</Button></Live>
    <Live><Button type="secondary" onClick={() => { IFS.snackbar({ message: 'Widget removed', action: { label: 'Undo' } }); setTimeout(() => IFS.snackbar({ message: '3 investments deferred', action: { label: 'Undo' } }), 600); }}>Show two (the second replaces the first)</Button></Live>
  </> });

  IFS_GALLERY.push({ name: 'Modal', figma: 'modal-organism (4169:208596) + overlay-background (338:21403)', render: () => <SurfDemoModal /> });
  function SurfDemoModal() {
    const [open, setOpen] = React.useState(false);
    return <>
      <Row label="size s (400, default): a confirmation or one decision" top>
        <Modal inline size="s" title="Delete this comment?" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Delete' }}>
          <span className="t-body-m-regular">The comment and its replies are removed for everyone.</span></Modal>
        <Modal inline size="s" title="Primary disabled" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Save', disabled: true, disabledReason: false }}><div style={{ height: 60 }} /></Modal>
      </Row>
      <Row label="size m (600): a form with several fields" top>
        <Modal inline size="m" title="Invite collaborator" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Invite' }}>
          <IFS.TextField label="Name or role" placeholder="Jordan Price" />
          <IFS.Select label="Access" options={[{ value: 'edit', label: 'Can edit' }, { value: 'view', label: 'Can view' }]} defaultValue="edit" />
          <IFS.TextArea label="Brief" placeholder="What should they look at first?" />
        </Modal>
      </Row>
      <Row label="size l (880): wide content (a table, a compare view)" top>
        <Modal inline size="l" title="Skipped files" secondaryAction={{ label: 'Close' }} primaryAction={{ label: 'Upload again' }}><div style={{ height: 200 }} /></Modal>
      </Row>
      <Row label="overlay (one look, no blur)" top>
        <div style={{ position: 'relative', width: 240, height: 160, overflow: 'hidden', background: 'linear-gradient(135deg,#335,#a63)' /* raw-ok: demo backdrop art behind the glass sample */ }}>
          <Overlay inline style={{ inset: '0 0 0 50%' }} />
        </div>
      </Row>
      <Live>
        <Button type="primary" onClick={() => setOpen(true)}>Open modal</Button>
        <Modal open={open} onOpenChange={setOpen} title="Archive this investment?"
          secondaryAction={{ label: 'Cancel', onClick: () => setOpen(false) }} primaryAction={{ label: 'Archive', onClick: () => setOpen(false) }}>
          <Filler h={80}>Esc, the ✕ or a click on the overlay closes it. Tab stays inside.</Filler>
        </Modal>
      </Live>
    </>;
  }

  const Seg = () => <div className="t-body-m-regular" style={{ height: 28, borderRadius: 'var(--radius-control)', background: 'var(--color-surface-secondary)', color: 'var(--color-text-softer)', display: 'flex', alignItems: 'center', padding: '0 var(--space-200)' }}>segmented-control slot</div>;
  const Tabs = () => <div className="t-body-m-regular" style={{ height: 40, color: 'var(--color-text-softer)', display: 'flex', alignItems: 'center', boxShadow: 'inset 0 calc(-1 * var(--border-width-default)) 0 var(--color-border-soft)' }}>tab-organism slot</div>;

  IFS_GALLERY.push({ name: 'Drawer', figma: 'drawer-organism (4394:21241)', render: () => <SurfDemoDrawer /> });
  function SurfDemoDrawer() {
    const [open, setOpen] = React.useState(false);
    const [blocking, setBlocking] = React.useState(false);
    return <>
      <Row label="small · folded (header only)" top>
        <Drawer inline height={709} title="{title}" tabs={<Tabs />} subtitle="{Subtitle}" segmented={<Seg />} />
        <Drawer inline title="{title}" defaultExpanded={false} />
      </Row>
      <Row label="large (600, the large panel width)" top>
        <Drawer inline height={400} title="{title}" defaultSize="large" subtitle="{Subtitle}" />
      </Row>
      <Live>
        <Button type="primary" onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer open={open} onOpenChange={setOpen} title="Node details" subtitle="Pump station 4"><Filler>Esc or ✕ closes. The arrows button switches small ↔ large; the diagonal button folds it to the header.</Filler></Drawer>
      </Live>
      <Row label="blocking: dismissible={false} (SF-5, rule 14.14)">
        <Button onClick={() => setBlocking(true)}>Open blocking drawer</Button>
        <Drawer open={blocking} onOpenChange={setBlocking} dismissible={false} overlay="strong" title="Finish the import">
          <Filler h={80}>No ✕ and no collapse; Esc and the overlay click do nothing. The task closes it.</Filler>
          <Button type="primary" onClick={() => setBlocking(false)}>Finish import</Button>
        </Drawer>
      </Row>
    </>;
  }

  IFS_GALLERY.push({ name: 'Panel', figma: 'panel-organism (4305:365421)', render: () => <>
    <Row label="Expanded true / false" top>
      <IFS.Inline gap="600" style={{ height: 420 }}>
        <Panel title="{title}" />
        <Panel title="{title}" defaultExpanded={false} />
        <Panel title="{title}" defaultExpanded={false} dot="error" />
        <Panel title="{title}" defaultExpanded={false} dot="warning" />
      </IFS.Inline>
    </Row>
    <Row label="actions + onClose (✕ instead of collapse)" top>
      <IFS.Inline gap="600" style={{ height: 240 }}>
        <Panel title="Details" showEvidence={false} onClose={() => {}} actions={<Button type="tertiary" size="s" iconLeft="system-plus">Add</Button>} />
      </IFS.Inline>
    </Row>
    <Row label="title as a node: the region is named by it (SF-3, aria-labelledby)" top>
      <IFS.Inline gap="600" style={{ height: 240 }}>
        <Panel title={<>Open questions <IFS.Counter size="s">3</IFS.Counter></>} showEvidence={false} />
      </IFS.Inline>
    </Row>
    <Row label="live"><span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>The panels above collapse with |→ and expand from the 48px rail’s ←|.</span></Row>
  </> });

  function SurfPopoverSearch() {
    const [q, setQ] = React.useState('north');
    const rows = ['Northgate substation', 'North river crossing', 'Southfield depot'].filter(r => r.toLowerCase().includes(q.toLowerCase()));
    return <Popover inline title="Documents" count={rows.length} search searchValue={q} onSearchChange={setQ} showClose={false}>
      {rows.map(r => <div key={r} className="t-body-m-regular">{r}</div>)}
    </Popover>;
  }
  IFS_GALLERY.push({ name: 'Popover', figma: 'popover-organism (4394:56471)', render: () => <>
    <Row label="default" top><Popover inline title="{title}" count={3} search onFilter={() => {}} style={{ height: 360 }} /></Row>
    <Row label="controlled search (clearable)" top><SurfPopoverSearch /></Row>
    <Row label='size="s": compact, small pick lists (3-B, owner Dec 8) · with and without a title' top>
      <Popover inline size="s" title="More filters" count={4}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' }}>{['Shaping', 'Under review', 'Grid reliability', 'Has risk'].map(n => <IFS.Chip key={n}>{n}</IFS.Chip>)}</div>
      </Popover>
      <Popover inline size="s" showClose={false} aria-label="Applied filters">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' }}>{['Shaping', 'Under review'].map(n => <IFS.Chip key={n}>{n}</IFS.Chip>)}</div>
      </Popover>
    </Row>
    <Live>
      <Popover trigger={<Button iconRight="arrow-chevron-down">16 Documents</Button>} title="Documents" count={16} search onFilter={() => {}}>
        <Filler h={80}>Esc, outside click or ✕ closes.</Filler>
      </Popover>
      <Popover trigger={<Button iconRight="arrow-chevron-down">Sort</Button>} showClose={false} size="s">
        <Filler h={40}>No title: the dialog is named by its trigger, "Sort" (SF-4).</Filler>
      </Popover>
    </Live>
  </> });

  IFS_GALLERY.push({ name: 'FloatingBar', figma: 'floating-bar-organism (7405:22521)', render: () => <SurfDemoFloatingBar /> });
  function SurfDemoFloatingBar() {
    const [open, setOpen] = React.useState(false);
    const [n, setN] = React.useState(675);
    const badge = <span className="t-label-m-medium" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)', height: 16, padding: '0 var(--space-150)', borderRadius: 'var(--radius-pill)', background: 'var(--color-background-danger-soft)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)', color: 'var(--color-text-danger)' }}>● 3</span>;
    return <>
      <Row label="default"><FloatingBar inline category="Folder" item="Item" badge={badge} secondaryAction={{ label: 'View details' }} primaryAction={{ label: 'Study area' }} onClose={() => {}} /></Row>
      <Live>
        <Button type="primary" onClick={() => { setN(675); setOpen(true); }}>Select 675 assets</Button>
        <Button disabled={!open} disabledReason={false} onClick={() => setN(v => v + 1)}>Add one more</Button>
        <span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>Announced once when it appears and when the item changes (SF-1). Tab reaches it once; ← / → and Home / End move across its buttons (SF-2).</span>
        <FloatingBar open={open} category="Selected" item={`${n} assets`} secondaryAction={{ label: 'View details' }} primaryAction={{ label: 'Study area' }} onClose={() => setOpen(false)} />
      </Live>
    </>;
  }
}
