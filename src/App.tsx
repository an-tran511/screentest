import { createMemo, onCleanup, onMount, Show } from "solid-js";
import { AppShell }                           from "./layouts/AppShell/AppShell";
import { NavRail }                            from "./layouts/NavRail/NavRail";
import { NavDrawer, NavDrawerBackdrop }       from "./layouts/NavDrawer/NavDrawer";
import { MainCol }                            from "./layouts/MainCol/MainCol";
import { ContextPanel }                       from "./layouts/ContextPanel/ContextPanel";
import { Timeline, CommentThread }            from "./blocks/CommentThread/CommentThread";
import { Button }                             from "./blocks/Button/Button";
import { SaleOrderCreate }                    from "./pages/SaleOrderCreate/SaleOrderCreate";
import { SaleOrderDetail }                    from "./pages/SaleOrderDetail/SaleOrderDetail";
import { CustomerList }                       from "./pages/CustomerList/CustomerList";
import { CustomerDetail }                     from "./pages/CustomerDetail/CustomerDetail";
import { CrmActivitiesPanel }                from "./pages/CustomerDetail/CrmActivitiesPanel";
import { CrmFilesPanel }                      from "./pages/CustomerDetail/CrmFilesPanel";

import {
  activeModule, drawerOpen, openModule, closeDrawer,
  currentView, comments, addComment,
} from "./store/app.store";
import {
  crmView, selectedCustomerId, backToList,
  getCustomerById, getCommentsForCustomer, addCustomerComment,
} from "./store/customer.store";
import { CommentThread as CrmCommentThread } from "./blocks/CommentThread/CommentThread";
import { NAV_MODULES, MODULE_SECTIONS }       from "./store/modules.data";

/* ─── Sales context panel data ─── */
const SALES_ACTIVITY_CREATE = [
  { icon: "✏", text: <><strong>Draft created</strong> by Jamie Dawson</>, time: "Just now" },
  { icon: "👤", iconVariant: "blue" as const, text: <>Customer → <strong>Acme Corporation</strong></>, time: "Just now" },
];
const SALES_ACTIVITY_DETAIL = [
  { icon: "▶", iconVariant: "green"  as const, text: <>Status → <strong>Processing</strong></>,        time: "Nov 20 · 10:24" },
  { icon: "✓", iconVariant: "blue"   as const, text: <>Order <strong>confirmed</strong> by Jamie D.</>, time: "Nov 20 · 10:22" },
  { icon: "✏", iconVariant: "amber"  as const, text: <>Line 03 qty <strong>5 → 8</strong></>,          time: "Nov 20 · 10:18" },
  { icon: "+", iconVariant: "violet" as const, text: <>Line 05 CAB-USB-C-2M × 20 added</>,              time: "Nov 20 · 10:15" },
  { icon: "✏", text: <><strong>Draft created</strong> from QT-2024-0341</>,                            time: "Nov 20 · 09:55" },
];

function SalesFilesPane() {
  return (
    <div style={{ flex: "1", "overflow-y": "auto", padding: "10px 14px", display: "flex", "flex-direction": "column", gap: "5px" }}>
      {[
        { icon: "📄", name: "Quote_QT-2024-0341.pdf", meta: "142 KB · Nov 19 · Jamie D." },
        { icon: "📋", name: "Acme_PO_Nov2024.xlsx",   meta: "88 KB · Nov 20 · Customer" },
      ].map(f => (
        <div style={{ display: "flex", "align-items": "center", gap: "8px", padding: "7px 9px", "border-radius": "var(--r-md)", cursor: "pointer" }}
          onMouseOver={e => (e.currentTarget.style.background = "var(--gray-2)")}
          onMouseOut={e  => (e.currentTarget.style.background = "transparent")}
        >
          <span style={{ "font-size": "17px" }}>{f.icon}</span>
          <div style={{ flex: "1", "min-width": "0" }}>
            <div style={{ "font-size": "var(--fs-sm)", "font-weight": "var(--fw-medium)", color: "var(--gray-12)" }}>{f.name}</div>
            <div style={{ "font-size": "var(--fs-xs)", color: "var(--gray-8)" }}>{f.meta}</div>
          </div>
          <Button size="xs" variant="ghost">⬇</Button>
        </div>
      ))}
    </div>
  );
}

/* ─── App root ─── */
export function App() {
  const drawerMeta = createMemo(() => MODULE_SECTIONS[activeModule()] ?? MODULE_SECTIONS.sales);

  /* ⌘B / Ctrl+B toggle drawer */
  const handleKey = (e: KeyboardEvent) => {
    if (((navigator.platform.match(/mac/i) ? e.metaKey : e.ctrlKey)) && e.key === "b") {
      e.preventDefault();
      drawerOpen() ? closeDrawer() : openModule(activeModule());
    }
  };
  onMount(() => window.addEventListener("keydown", handleKey));
  onCleanup(() => window.removeEventListener("keydown", handleKey));

  const drawerSections = createMemo(() =>
    drawerMeta().sections.map(s => ({
      ...s,
      items: s.items.map(item => ({
        ...item,
        onClick: () => { if (item.label === "Customers") backToList(); closeDrawer(); },
      })),
    }))
  );

  /* ── Sales context panel tabs ── */
  const salesContextTabs = createMemo(() => [
    {
      id: "activity", label: "Activity",
      content: <Timeline entries={currentView() === "create" ? SALES_ACTIVITY_CREATE : SALES_ACTIVITY_DETAIL} />,
    },
    {
      id: "comments", label: "Comments",
      content: <CommentThread comments={comments} onSubmit={addComment} />,
    },
    { id: "files", label: "Files", content: <SalesFilesPane /> },
  ]);

  /* ── CRM detail context panel tabs — Activities / Comments / Files ── */
  const crmDetailTabs = createMemo(() => {
    const cid = selectedCustomerId() ?? "";
    const customer = getCustomerById(cid);
    if (!customer) return [];
    return [
      {
        id: "activities", label: "Activities",
        content: <CrmActivitiesPanel customer={customer} />,
      },
      {
        id: "comments", label: "Comments",
        content: (
          <CrmCommentThread
            comments={getCommentsForCustomer(cid).map(c => ({
              id: c.id, authorInitials: c.authorInitials,
              authorName: c.authorName, authorColor: c.authorColor,
              time: c.time, body: c.body,
            }))}
            onSubmit={text => addCustomerComment(cid, text)}
          />
        ),
      },
      { id: "files", label: "Files", content: <CrmFilesPanel /> },
    ];
  });

  /*
    Layout logic:
    - CRM list: no right context panel (hidden + noContext margin removed from MainCol)
    - CRM detail: CRM context panel (Activities / Comments / Files)
    - Sales: Sales context panel (Activity / Comments / Files)
    - Other: Sales context panel reused (fallback)
  */
  const isOnCrmList   = () => activeModule() === "crm" && crmView() === "list";
  const isOnCrmDetail = () => activeModule() === "crm" && crmView() === "detail";

  const contextTabs = createMemo(() => {
    if (isOnCrmDetail()) return crmDetailTabs();
    if (isOnCrmList())   return [];
    return salesContextTabs();
  });

  const ctxDefaultTab = createMemo(() => {
    if (isOnCrmDetail()) return "activities";
    return "activity";
  });

  return (
    <AppShell>
      <NavRail
        modules={NAV_MODULES}
        activeModule={activeModule()}
        onModuleClick={openModule}
        userInitials="JD"
        onSettingsClick={() => openModule("settings")}
      />
      <NavDrawerBackdrop open={drawerOpen()} onClose={closeDrawer} />
      <NavDrawer
        open={drawerOpen()}
        moduleIcon={drawerMeta().icon}
        moduleName={drawerMeta().label}
        moduleColor={drawerMeta().color}
        sections={drawerSections()}
        onClose={closeDrawer}
      />

      {/* MainCol — no right margin when CRM list (panel is hidden) */}
      <MainCol noContext={isOnCrmList()}>
        {/* Sales */}
        <Show when={activeModule() === "sales"}>
          <Show when={currentView() === "create"}><SaleOrderCreate /></Show>
          <Show when={currentView() === "detail"}><SaleOrderDetail /></Show>
        </Show>

        {/* CRM */}
        <Show when={activeModule() === "crm"}>
          <Show when={crmView() === "list"}><CustomerList /></Show>
          <Show when={crmView() === "detail"}><CustomerDetail /></Show>
        </Show>

        {/* Other modules */}
        <Show when={activeModule() !== "sales" && activeModule() !== "crm"}>
          <div style={{ padding: "40px", color: "var(--gray-8)" }}>
            {drawerMeta().label} — coming soon
          </div>
        </Show>
      </MainCol>

      {/* ContextPanel — hidden on CRM list */}
      <ContextPanel
        hidden={isOnCrmList()}
        tabs={contextTabs()}
        defaultTab={ctxDefaultTab()}
      />
    </AppShell>
  );
}
