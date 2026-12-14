# HAMSU Work Core — Technical Design

Status: Phase 1 foundation. This document defines the first operational domain; it does not claim that UI, database persistence, authentication, or reporting are already implemented.

## Accepted product decisions
- Interaction: Hybrid. HAMSU may analyze and suggest; user approval is required before changing schedules, tasks, or financial records.
- First product priority: Work.
- Income model: Flexible per workspace (fixed salary, hourly/shift, per-session, per-trip, project/milestone, or mixed).
- Currency: IRR only for the first release. Store integer rial amounts; never use floating-point money.
- Time capture: Both manual duration entry and start/end sessions with optional live timer.
- Persian-first RTL interface.

## Domain boundaries
A workspace represents one employer, work activity, or independent project. A workspace can define one or more compensation rules. Work sessions record actual time; planned shifts are separate and must never be counted as worked time until confirmed. Income records represent expected, earned, or received amounts and are distinct from expenses.

## Phase 1 scope
1. Create, edit, archive, and list workspaces.
2. Workspace fields: name, category, description, active status, color/icon, created/updated timestamps.
3. Compensation configuration: fixed monthly, hourly, per shift, per session, per trip, project/milestone, or mixed; values are optional until configured.
4. IRR as the sole initial currency.
5. Local prototype persistence may be used only as a temporary single-browser store and must be visibly labelled as local/demo data. It is not a backup or multi-device database.
6. No AI writes, automatic schedule changes, payroll calculations, or financial claims in this phase.

## Data model (target backend)
- workspaces: id, owner_id, name, category, description, compensation_model, currency='IRR', is_active, created_at, updated_at
- compensation_rules: id, workspace_id, kind, amount_irr, unit, effective_from, effective_to, notes
- work_sessions: id, owner_id, workspace_id, started_at, ended_at, duration_minutes, entry_method ('timer'|'manual'), status ('draft'|'confirmed'), notes
- work_tasks: id, owner_id, workspace_id nullable, title, status, due_at, priority, created_at, updated_at
- income_records: id, owner_id, workspace_id, session_id nullable, amount_irr, status ('expected'|'earned'|'received'|'cancelled'), occurred_on, received_at nullable, source_kind, notes
- expense_records: id, owner_id, workspace_id nullable, amount_irr, occurred_on, category, notes

All money fields are integer IRR. Convert user-facing toman input to rial explicitly at the UI boundary (1 toman = 10 rial); always label units. Do not silently mix toman and rial.

## Invariants
- ended_at must be later than started_at.
- duration_minutes must be positive; if both timestamps exist, duration is derived and cross-checked.
- A running timer is not a confirmed work session.
- Planned time and actual time are separate.
- Expected, earned, and received income are separate states; totals must not double-count a record across states.
- Workspace archive preserves historical sessions and financial records.
- No currency conversion in the IRR-only first release.
- All writes initiated by the assistant require explicit user approval.

## Security and persistence
The eventual backend must be a dedicated HAMSU Supabase project, separate from LOGOStik and HAMSU EduCare. Every exposed table must have RLS. Owner-scoped policies must use auth.uid() and UPDATE policies must include both USING and WITH CHECK. Never use user-editable user_metadata for authorization. Never expose service-role/secret keys in the browser. No backend schema or credentials are created by this design document.

## Acceptance criteria for Phase 1
- Workspace create/edit/archive works and survives reload only after a deliberate persistence decision.
- Validation prevents blank names and invalid compensation amounts.
- Workspace list distinguishes active and archived records.
- Empty states do not invent sample businesses or earnings.
- Mobile and desktop RTL layouts remain usable.
- Typecheck/build passes; manual smoke test covers create, edit, archive, refresh, and empty state.
