import { useState } from 'react';
import { WorkshopProject } from '../data/portfolioData';

interface ProjectPreviewVisualProps {
  type: WorkshopProject['previewType'];
  accentColor: string;
}

export function ProjectPreviewVisual({ type, accentColor }: ProjectPreviewVisualProps) {
  const [helpdeskRole, setHelpdeskRole] = useState<'Admin' | 'Agent' | 'Employee'>('Admin');
  const [hostelView, setHostelView] = useState<'warden' | 'student'>('warden');
  const [analyticsDomain, setAnalyticsDomain] = useState<'Retail' | 'Aviation' | 'Healthcare' | 'E-Commerce'>('Retail');

  if (type === 'helpdesk-sla') {
    const tickets =
      helpdeskRole === 'Admin'
        ? [
            { id: 'INC-402', title: 'VPN Gateway Timeout', sla: '01h 18m left', status: 'In Progress', priority: 'High' },
            { id: 'INC-399', title: 'Role Provisioning Sync', sla: '03h 40m left', status: 'Assigned', priority: 'Medium' },
            { id: 'INC-394', title: 'Laptop Imaging Queue', sla: 'Met (42m)', status: 'Resolved', priority: 'Low' },
          ]
        : helpdeskRole === 'Agent'
          ? [
              { id: 'INC-402', title: 'VPN Gateway Timeout', sla: '01h 18m left', status: 'Escalated', priority: 'High' },
              { id: 'INC-405', title: 'Outlook OAuth Refresh', sla: '02h 05m left', status: 'Open', priority: 'Medium' },
              { id: 'INC-401', title: 'Printer Driver Rollout', sla: '05h 12m left', status: 'In Progress', priority: 'Low' },
            ]
          : [
              { id: 'INC-408', title: 'Access to Service Studio', sla: '04h 10m left', status: 'Submitted', priority: 'Medium' },
              { id: 'INC-391', title: 'Monitor Dock Replacement', sla: 'Met (1h 15m)', status: 'Resolved', priority: 'Low' },
              { id: 'INC-385', title: 'Password Reset Verification', sla: 'Met (18m)', status: 'Closed', priority: 'Low' },
            ];

    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#0F131D]">
        {/* Browser chrome */}
        <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-[#141926]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <span className="font-mono-tabular text-[11px] text-zinc-500 dark:text-zinc-400">
            OutSystems 11 · Smart IT Helpdesk
          </span>
        </div>

        <div className="p-5">
          {/* Interactive Role Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                SLA Compliance Console
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Role view: {helpdeskRole}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
              {(['Admin', 'Agent', 'Employee'] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setHelpdeskRole(role)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    helpdeskRole === role
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Strip */}
          <div className="mt-4 grid grid-cols-3 gap-3 border-y border-zinc-100 py-3 dark:border-zinc-800/80">
            <div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">SLA Met</p>
              <p className="font-mono-tabular text-base font-bold text-zinc-950 dark:text-white">96.4%</p>
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Active Queue</p>
              <p className="font-mono-tabular text-base font-bold text-zinc-950 dark:text-white">
                {helpdeskRole === 'Employee' ? '01' : '14'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Avg Resolve</p>
              <p className="font-mono-tabular text-base font-bold text-zinc-950 dark:text-white">48m</p>
            </div>
          </div>

          {/* Ticket rows */}
          <div className="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {tickets.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                <div className="min-w-0">
                  <span className="font-mono-tabular text-[11px] font-medium text-blue-600 dark:text-blue-400">
                    {t.id}
                  </span>
                  <p className="truncate font-medium text-zinc-800 dark:text-zinc-200">{t.title}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono-tabular text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                    {t.sla}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {t.status} · {t.priority}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'odc-studio') {
    const layers = [
      { step: '01', name: 'Entities & Static Entities', detail: 'Normalized relational schema + referential integrity' },
      { step: '02', name: 'Aggregates & Server Actions', detail: 'Filtered queries, business logic & role checks' },
      { step: '03', name: 'Reactive Screens & Blocks', detail: 'Client Actions, Screen Logic & Forge Components' },
      { step: '04', name: 'ODC Cloud-Native & REST', detail: 'Containerized ODC Studio modules & Integration Studio' },
    ];
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#0F131D]">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <span className="font-display text-sm font-bold text-zinc-900 dark:text-white">
            OutSystems O11 → ODC Layer Blueprint
          </span>
          <span className="font-mono-tabular text-[11px] text-zinc-500 dark:text-zinc-400">
            Service Studio / ODC
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {layers.map((layer) => (
            <div
              key={layer.step}
              className="flex items-start gap-3.5 rounded-xl bg-zinc-50 px-4 py-3 dark:bg-[#151B28]"
            >
              <span
                className="font-mono-tabular text-xs font-semibold pt-0.5 shrink-0"
                style={{ color: accentColor }}
              >
                {layer.step}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-900 dark:text-white">{layer.name}</p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{layer.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'hostelguard') {
    const bars = [42, 58, 49, 76, 64, 88];
    const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#0F131D]">
        <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-[#141926]">
          <span className="font-display text-xs font-bold text-zinc-900 dark:text-white">
            HostelGuard
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-zinc-200/70 p-0.5 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setHostelView('warden')}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                hostelView === 'warden'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Warden Dashboard
            </button>
            <button
              type="button"
              onClick={() => setHostelView('student')}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                hostelView === 'student'
                  ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Student Portal
            </button>
          </div>
        </div>

        <div className="p-5">
          {hostelView === 'warden' ? (
            <>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Approved Today</p>
                  <p className="font-mono-tabular text-lg font-bold text-zinc-950 dark:text-white">28</p>
                </div>
                <div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Parent Verified</p>
                  <p className="font-mono-tabular text-lg font-bold text-indigo-600 dark:text-indigo-400">94%</p>
                </div>
                <div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Pending Review</p>
                  <p className="font-mono-tabular text-lg font-bold text-zinc-950 dark:text-white">04</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Monthly Outpass Volume
                </p>
                <div className="mt-3 flex h-24 items-end gap-2.5">
                  {bars.map((val, i) => (
                    <div key={months[i]} className="flex flex-1 flex-col items-center gap-1.5">
                      <div
                        className="w-full rounded-t-md transition-all duration-300"
                        style={{
                          height: `${val}%`,
                          backgroundColor: i === bars.length - 1 ? accentColor : 'rgba(99, 102, 241, 0.28)',
                        }}
                      />
                      <span className="font-mono-tabular text-[10px] text-zinc-500 dark:text-zinc-400">
                        {months[i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <span>Filterable table · Automated parent verification</span>
                <span className="font-medium text-zinc-800 dark:text-zinc-200">CSV Export Ready</span>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-[#151B28]">
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Active Outpass Request</p>
                <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">
                  Weekend Home Visit · Block B, Room 214
                </p>
                <p className="mt-1 font-mono-tabular text-xs text-zinc-600 dark:text-zinc-400">
                  Departure: Fri 17:00 · Return: Sun 19:30
                </p>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1">
                  <span className="text-zinc-600 dark:text-zinc-400">1. Request Submitted</span>
                  <span className="font-medium text-zinc-900 dark:text-white">Completed</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-zinc-600 dark:text-zinc-400">2. Automated Parent Verification</span>
                  <span className="font-medium text-indigo-600 dark:text-indigo-400">Verified</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-zinc-600 dark:text-zinc-400">3. Warden Gate Pass Issuance</span>
                  <span className="font-medium text-zinc-900 dark:text-white">Approved</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === 'leave-tracker') {
    const requests = [
      { emp: 'Arjun S.', type: 'Sick Leave', dates: 'Aug 12 – Aug 13', status: 'Approved' },
      { emp: 'Priya M.', type: 'Casual Leave', dates: 'Aug 18 – Aug 19', status: 'Pending' },
      { emp: 'Karthik R.', type: 'Earned Leave', dates: 'Aug 24 – Aug 26', status: 'Approved' },
    ];
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-[#0F131D]">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
            Leave Request Tracker
          </p>
          <span className="font-mono-tabular text-[11px] text-zinc-500 dark:text-zinc-400">
            HTML · CSS · JS
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-lg border border-zinc-200/80 px-3 py-2 dark:border-zinc-800">
            <span className="block text-[10px] text-zinc-400">Leave Category</span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">Casual / Medical</span>
          </div>
          <div className="rounded-lg border border-zinc-200/80 px-3 py-2 dark:border-zinc-800">
            <span className="block text-[10px] text-zinc-400">Validation</span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">Date Range &amp; Balance</span>
          </div>
        </div>
        <div className="mt-4 divide-y divide-zinc-100 text-xs dark:divide-zinc-800/80">
          {requests.map((r) => (
            <div key={r.emp} className="flex items-center justify-between py-2.5">
              <div>
                <p className="font-medium text-zinc-900 dark:text-white">{r.emp}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {r.type} · {r.dates}
                </p>
              </div>
              <span className="font-mono-tabular text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'rag-pipeline') {
    const stages = [
      { num: '01', label: 'Knowledge Ingestion', desc: 'Policy docs & tickets chunked into retrievable context units' },
      { num: '02', label: 'Semantic Retrieval', desc: 'Query matches top-k relevant passages before generation' },
      { num: '03', label: 'Grounded Prompt Assembly', desc: 'Structured JSON payload fuses user query + retrieved facts' },
      { num: '04', label: 'LLM Application Output', desc: 'Verified response returned to Reactive Web / REST consumer' },
    ];
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#0F131D]">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <span className="font-display text-sm font-bold text-zinc-900 dark:text-white">
            Retrieval-Augmented Generation Flow
          </span>
          <span className="font-mono-tabular text-[11px] text-zinc-500 dark:text-zinc-400">
            RAG · LLM · JSON
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {stages.map((s) => (
            <div
              key={s.num}
              className="flex items-start gap-3 rounded-xl bg-zinc-50 px-4 py-3 dark:bg-[#151B28]"
            >
              <span
                className="font-mono-tabular text-xs font-semibold pt-0.5 shrink-0"
                style={{ color: accentColor }}
              >
                {s.num}
              </span>
              <div>
                <p className="text-xs font-semibold text-zinc-900 dark:text-white">{s.label}</p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'rest-integration') {
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#111520] p-5 text-zinc-200 shadow-sm dark:border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <span className="font-mono-tabular text-xs text-zinc-400">fetch_dataset.py</span>
          <span className="font-mono-tabular text-[11px] text-teal-400">REST · JSON · Python Requests</span>
        </div>
        <pre className="mt-4 overflow-x-auto font-mono-tabular text-xs leading-relaxed text-zinc-300">
{`import requests

response = requests.get(
    endpoint_url,
    headers={"Accept": "application/json"},
    timeout=15,
)
response.raise_for_status()
records = response.json()["data"]

# Normalize into tabular structure for SQL & BI
normalized = [
    {"id": r["id"], "metric": r["value"]}
    for r in records
]`}
        </pre>
      </div>
    );
  }

  if (type === 'analytics-suite') {
    const domainStats: Record<
      typeof analyticsDomain,
      { metricA: string; labelA: string; metricB: string; labelB: string; bars: number[] }
    > = {
      Retail: {
        metricA: '14.2%',
        labelA: 'YoY Basket Lift',
        metricB: '3.8x',
        labelB: 'Inventory Turn',
        bars: [55, 68, 62, 79, 86, 94],
      },
      Aviation: {
        metricA: '91.6%',
        labelA: 'On-Time Index',
        metricB: '12 Routes',
        labelB: 'Delay Root-Cause',
        bars: [72, 65, 81, 78, 88, 91],
      },
      Healthcare: {
        metricA: '18 min',
        labelA: 'Median Intake',
        metricB: '98.1%',
        labelB: 'Record Completeness',
        bars: [60, 70, 74, 82, 85, 92],
      },
      'E-Commerce': {
        metricA: '4.6%',
        labelA: 'Funnel Conversion',
        metricB: '29.4%',
        labelB: 'Repeat Buyers',
        bars: [48, 56, 67, 73, 84, 90],
      },
    };
    const active = domainStats[analyticsDomain];
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#0F131D]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-[#141926]">
          <span className="font-display text-xs font-bold text-zinc-900 dark:text-white">
            Power BI &amp; Pandas Suite
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 p-0.5 dark:bg-zinc-900">
            {(['Retail', 'Aviation', 'Healthcare', 'E-Commerce'] as const).map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setAnalyticsDomain(dom)}
                className={`rounded-md px-2 py-1 text-[10px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  analyticsDomain === dom
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{active.labelA}</p>
              <p className="font-mono-tabular text-xl font-bold text-zinc-950 dark:text-white">
                {active.metricA}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{active.labelB}</p>
              <p className="font-mono-tabular text-xl font-bold text-zinc-950 dark:text-white">
                {active.metricB}
              </p>
            </div>
          </div>

          <div className="mt-5 flex h-24 items-end gap-2.5">
            {active.bars.map((height, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md transition-all duration-300"
                  style={{
                    height: `${height}%`,
                    backgroundColor:
                      idx === active.bars.length - 1 ? accentColor : 'rgba(234, 106, 61, 0.28)',
                  }}
                />
                <span className="font-mono-tabular text-[10px] text-zinc-400">P{idx + 1}</span>
              </div>
            ))}
          </div>

          <p className="mt-4 border-t border-zinc-100 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            Labmentix Program · EDA, ETL, SQL, Python Pandas &amp; Power BI
          </p>
        </div>
      </div>
    );
  }

  // etl-sql
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#111520] p-5 text-zinc-200 shadow-sm dark:border-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <span className="font-mono-tabular text-xs text-zinc-400">kpi_window_model.sql</span>
        <span className="font-mono-tabular text-[11px] text-orange-400">CTEs · Joins · Window Functions</span>
      </div>
      <pre className="mt-4 overflow-x-auto font-mono-tabular text-xs leading-relaxed text-zinc-300">
{`WITH monthly_sales AS (
  SELECT d.region, DATE_TRUNC('month', o.order_date) AS m,
         SUM(o.net_amount) AS revenue
  FROM orders o
  JOIN dim_regions d ON o.region_id = d.id
  GROUP BY 1, 2
)
SELECT region, m, revenue,
       RANK() OVER (PARTITION BY m ORDER BY revenue DESC) AS rk
FROM monthly_sales;`}
      </pre>
    </div>
  );
}
