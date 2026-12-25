
'use client';

import { useEffect, useMemo, useState } from 'react';
import { PROVIDERS, TASKS, type Task, type Quality } from '@/lib/models';
import { optimize, money, type Workload } from '@/lib/cost-engine';

const blank = (id: string): Workload => ({
  id,
  label: 'Main workload',
  modelId: 'gpt-4.1',
  requests: 40000,
  inputTokens: 1200,
  outputTokens: 350,
  task: 'chat',
  quality: 'good enough is fine',
  repeatedPrefix: 0.35,
  batchable: 0.2,
});

export default function Home() {
  const [lines, setLines] = useState<Workload[]>([blank('1')]);
  const [hydrated, setHydrated] = useState(false);
  const [plain, setPlain] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [spend, setSpend] = useState('$1k–$5k');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('tokenwise-workload');
      if (raw) {
        setLines(JSON.parse(raw) as Workload[]);
      }
    } catch {
      // Ignore invalid saved browser data.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('tokenwise-workload', JSON.stringify(lines));
    }
  }, [lines, hydrated]);

  const result = useMemo(() => {
    try {
      return optimize(lines);
    } catch {
      return null;
    }
  }, [lines]);

  const update = (id: string, patch: Partial<Workload>) => {
    setLines((old) =>
      old.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    );
  };

  async function extract() {
    if (!plain.trim()) return;

    setBusy(true);
    setMessage('');

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: plain }),
      });

      const data: {
        workloads?: Workload[];
        error?: string;
      } = await response.json();

      if (!response.ok || !data.workloads) {
        throw new Error(
          data.error ||
            'Could not extract fields. Please use the manual form.'
        );
      }

      setLines(
        data.workloads.map((item, index) => ({
          ...item,
          id: String(Date.now() + index),
        }))
      );

      setMessage(
        'Draft extracted. Review and edit every inferred value before calculating.'
      );
    } catch (error) {
      setMessage(
        `${error instanceof Error ? error.message : 'Something went wrong.'} Manual entry remains available.`
      );
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    if (!email.includes('@')) {
      setMessage('Enter a valid email to save your report.');
      return;
    }

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          company,
          role,
          spend,
          report: { lines, result },
        }),
      });

      const data: {
        url?: string;
        error?: string;
      } = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Could not save lead');
      }

      setSaved(true);

      if (data.url) {
        history.replaceState({}, '', data.url);
      }

      setMessage(
        'Report saved. Check your inbox when email delivery is configured.'
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Could not save report.'
      );
    }
  }

  const modelOptions = useMemo(
    () => import('@/lib/models').then((module) => module.MODELS),
    []
  );

  const [models, setModels] = useState<
    typeof import('@/lib/models').MODELS
  >([]);

  useEffect(() => {
    modelOptions.then(setModels);
  }, [modelOptions]);

  return (
    <main className="shell">
      <nav className="nav">
        <div className="brand">
          token<span>wise</span>
          <small style={{ fontWeight: 500, color: '#718078' }}>
            {' / by Meterline'}
          </small>
        </div>
        <small>Free LLM spend checkup · No login</small>
      </nav>

      <section className="hero">
        <div className="eyebrow">LLM COST OPTIMIZER</div>
        <h1>
          Spend less on AI.
          <br />
          Keep the quality.
        </h1>
        <p>
          Map your API workload, compare practical model options, and see
          where caching, batch pricing and smarter routing could lower your
          bill.
        </p>
      </section>

      <div className="layout">
        <section className="panel">
          <h2>1. Describe your workload</h2>
          <p className="sub">
            Start in plain English, or enter exact token counts below.
          </p>

          <div className="field">
            <label>DESCRIBE YOUR LLM USAGE</label>
            <textarea
              rows={4}
              placeholder="We run a support bot on GPT-4.1, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets."
              value={plain}
              onChange={(event) => setPlain(event.target.value)}
            />
          </div>

          <button
            className="btn secondary"
            onClick={extract}
            disabled={busy || !plain.trim()}
          >
            {busy ? 'Extracting…' : '✦ Extract workload with AI'}
          </button>

          <p className="small muted">
            AI extraction is optional. All calculations are deterministic
            and editable.
          </p>

          {message && <div className="notice">{message}</div>}

          <div className="divider" />

          <div className="topline">
            <div>
              <h2>2. Workload lines</h2>
              <p className="sub">
                One row per distinct task or model.
              </p>
            </div>

            <button
              className="btn secondary"
              onClick={() =>
                setLines((items) => [
                  ...items,
                  blank(String(Date.now())),
                ])
              }
            >
              + Add line
            </button>
          </div>

          {lines.map((workload, index) => (
            <div className="workline" key={workload.id}>
              <div className="workline-head">
                <span>Workload {index + 1}</span>
                <button
                  className="remove"
                  onClick={() =>
                    setLines((items) =>
                      items.length > 1
                        ? items.filter((item) => item.id !== workload.id)
                        : items
                    )
                  }
                >
                  Remove
                </button>
              </div>

              <div className="field">
                <label>WORKLOAD NAME</label>
                <input
                  value={workload.label}
                  onChange={(event) =>
                    update(workload.id, { label: event.target.value })
                  }
                />
              </div>

              <div className="two">
                <div className="field">
                  <label>PROVIDER</label>
                  <select
                    value={
                      models.find((model) => model.id === workload.modelId)
                        ?.provider ?? ''
                    }
                    onChange={(event) => {
                      const selected = models.find(
                        (model) => model.provider === event.target.value
                      );

                      if (selected) {
                        update(workload.id, { modelId: selected.id });
                      }
                    }}
                  >
                    {PROVIDERS.map((provider) => (
                      <option key={provider}>{provider}</option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label>CURRENT MODEL</label>
                  <select
                    value={workload.modelId}
                    onChange={(event) =>
                      update(workload.id, { modelId: event.target.value })
                    }
                  >
                    {models
                      .filter(
                        (model) =>
                          model.provider ===
                          models.find((item) => item.id === workload.modelId)
                            ?.provider
                      )
                      .map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="two">
                <div className="field">
                  <label>REQUESTS / MONTH</label>
                  <input
                    type="number"
                    min="0"
                    value={workload.requests}
                    onChange={(event) =>
                      update(workload.id, {
                        requests: +event.target.value,
                      })
                    }
                  />
                </div>

                <div className="field">
                  <label>TASK TYPE</label>
                  <select
                    value={workload.task}
                    onChange={(event) =>
                      update(workload.id, {
                        task: event.target.value as Task,
                      })
                    }
                  >
                    {TASKS.map((task) => (
                      <option key={task}>{task}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="two">
                <div className="field">
                  <label>INPUT TOKENS / REQUEST</label>
                  <input
                    type="number"
                    min="0"
                    value={workload.inputTokens}
                    onChange={(event) =>
                      update(workload.id, {
                        inputTokens: +event.target.value,
                      })
                    }
                  />
                </div>

                <div className="field">
                  <label>OUTPUT TOKENS / REQUEST</label>
                  <input
                    type="number"
                    min="0"
                    value={workload.outputTokens}
                    onChange={(event) =>
                      update(workload.id, {
                        outputTokens: +event.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="field">
                <label>QUALITY REQUIREMENT</label>
                <select
                  value={workload.quality}
                  onChange={(event) =>
                    update(workload.id, {
                      quality: event.target.value as Quality,
                    })
                  }
                >
                  <option>must stay frontier</option>
                  <option>good enough is fine</option>
                  <option>cheapest that works</option>
                </select>
              </div>

              <div className="two">
                <div className="field">
                  <label>
                    REPEATED INPUT PREFIX:{' '}
                    {(workload.repeatedPrefix * 100).toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={workload.repeatedPrefix * 100}
                    onChange={(event) =>
                      update(workload.id, {
                        repeatedPrefix: +event.target.value / 100,
                      })
                    }
                  />
                </div>

                <div className="field">
                  <label>
                    BATCHABLE REQUESTS:{' '}
                    {(workload.batchable * 100).toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={workload.batchable * 100}
                    onChange={(event) =>
                      update(workload.id, {
                        batchable: +event.target.value / 100,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="actions">
            <button
              className="btn"
              onClick={() =>
                document
                  .getElementById('results')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Calculate my savings ↓
            </button>

            <button
              className="btn secondary"
              onClick={() => {
                setLines([blank('1')]);
                setPlain('');
                setMessage('Form reset.');
              }}
            >
              Reset
            </button>
          </div>
        </section>

        <aside>
          <div className="panel">
            <h2>What we calculate</h2>
            <p className="sub">
              Five levers, applied in sequence so the same dollar isn&apos;t
              counted twice.
            </p>

            {[
              'Model downgrade',
              'Prompt caching',
              'Batch pricing',
              'Smart routing',
              '20% committed-capacity discount',
            ].map((item, index) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: '1px solid #edf1ee',
                }}
              >
                <span className="pill">0{index + 1}</span>
                <div>
                  <b style={{ fontSize: 13 }}>{item}</b>
                  <div className="small muted">
                    {
                      [
                        'Find lower-cost models within your quality tier.',
                        'Reduce repeated-prefix input charges.',
                        'Discount eligible asynchronous requests.',
                        'Send an assumed share of easy work to a small model.',
                        'Illustrative Meterline discount on remaining spend.',
                      ][index]
                    }
                  </div>
                </div>
              </div>
            ))}

            <div className="notice" style={{ marginTop: 18 }}>
              Price data is a seeded demonstration snapshot, not a live
              quote. Verify provider pricing before making purchasing
              decisions.
            </div>
          </div>

          <div className="panel" style={{ marginTop: 16 }}>
            <h2>Built for engineering teams</h2>
            <p className="sub">
              No account, no API key, no sales call required to see an
              estimate.
            </p>
            <div className="small muted">
              Your workload is stored in this browser while you edit it.
              It is only sent to the server when you use AI extraction or
              submit a lead form.
            </div>
          </div>
        </aside>
      </div>

      {result && (
        <section id="results" style={{ paddingTop: 60 }}>
          <div className="eyebrow">YOUR COST REPORT</div>

          <h2
            style={{
              font: '800 32px Manrope',
              letterSpacing: '-1px',
            }}
          >
            A clearer view of your AI bill.
          </h2>

          <div className="metrics">
            <div className="metric">
              <small>Current monthly spend</small>
              <strong>{money(result.current)}</strong>
            </div>

            <div className="metric primary">
              <small>Optimised monthly estimate</small>
              <strong>{money(result.optimized)}</strong>
            </div>

            <div className="metric">
              <small>Potential annual savings</small>
              <strong>{money(result.annualSavings)}</strong>
            </div>
          </div>

          {result.monthlySavings < 50 ? (
            <div className="notice success">
              Your setup looks relatively efficient. Estimated savings are
              under $50/month; consider monitoring price changes rather
              than switching models aggressively.
            </div>
          ) : result.monthlySavings > 1000 ? (
            <div className="notice success">
              Potential savings exceed $1,000/month. Meterline committed
              capacity may be worth discussing after validating quality
              and actual usage.
            </div>
          ) : null}

          <div className="layout">
            <div>
              <div className="panel">
                <h2>Lever contribution</h2>
                <p className="sub">
                  Sequential savings estimates; each lever applies to the
                  remaining bill.
                </p>

                {result.levers.map((lever) => (
                  <div className="chartrow" key={lever.name}>
                    <span>{lever.name}</span>
                    <div className="bar">
                      <i
                        style={{
                          width: `${
                            result.monthlySavings
                              ? Math.max(
                                  0,
                                  (lever.savings / result.monthlySavings) *
                                    100
                                )
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                    <b>{money(lever.savings)}</b>
                  </div>
                ))}
              </div>

              {result.lines.map((line, index) => (
                <div className="result-card" key={line.workload.id}>
                  <div className="topline">
                    <h3>
                      {index + 1}. {line.workload.label}
                    </h3>
                    <span className="pill">{line.workload.task}</span>
                  </div>

                  <p className="small muted">
                    {line.current.name} → {line.recommended.name}
                  </p>

                  <div className="topline">
                    <span className="small muted">
                      Current monthly cost
                    </span>
                    <b>{money(line.currentCost)}</b>
                  </div>

                  <div className="topline" style={{ marginTop: 8 }}>
                    <span className="small muted">
                      Optimised estimate
                    </span>
                    <b>{money(line.optimizedCost)}</b>
                  </div>

                  <div className="divider" />

                  <b style={{ color: 'var(--green)' }}>
                    Potential savings: {money(line.savings)} / month
                  </b>

                  <p className="small muted">{line.reason}</p>

                  <h3 style={{ marginTop: 18 }}>Top model options</h3>

                  {line.options.map((model) => (
                    <div
                      className="topline"
                      key={model.id}
                      style={{
                        padding: '9px 0',
                        borderBottom: '1px solid #edf1ee',
                      }}
                    >
                      <div>
                        <b style={{ fontSize: 13 }}>{model.name}</b>
                        <div className="small muted">
                          Tier {model.tier} · {model.quality}
                        </div>
                      </div>

                      <b>
                        {money(
                          line.workload.requests *
                            ((line.workload.inputTokens / 1e6) *
                              model.input +
                              (line.workload.outputTokens / 1e6) *
                                model.output)
                        )}
                      </b>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div>
              <div className="panel">
                <h2>Save this report</h2>
                <p className="sub">
                  Email is requested only after results are visible.
                </p>

                <div className="field">
                  <label>WORK EMAIL</label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>

                <div className="emailrow">
                  <div className="field">
                    <label>COMPANY (OPTIONAL)</label>
                    <input
                      value={company}
                      onChange={(event) =>
                        setCompany(event.target.value)
                      }
                      placeholder="Company"
                    />
                  </div>

                  <div className="field">
                    <label>YOUR ROLE</label>
                    <input
                      value={role}
                      onChange={(event) => setRole(event.target.value)}
                      placeholder="Engineer / Founder"
                    />
                  </div>
                </div>

                <div className="field">
                  <label>MONTHLY LLM SPEND</label>
                  <select
                    value={spend}
                    onChange={(event) => setSpend(event.target.value)}
                  >
                    {[
                      'Under $100',
                      '$100–$1k',
                      '$1k–$5k',
                      '$5k–$20k',
                      '$20k+',
                    ].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <button
                  className="btn"
                  style={{ width: '100%' }}
                  onClick={save}
                  disabled={saved}
                >
                  {saved ? 'Report saved' : 'Email me this report'}
                </button>

                <p className="small muted">
                  Public report data excludes your email and company name.
                  Backend storage/email requires environment configuration.
                </p>
              </div>

              <div className="panel" style={{ marginTop: 16 }}>
                <h2>Methodology</h2>
                <p className="small muted">
                  Calculations use per-million-token list prices. Model
                  selection is constrained by the chosen quality tier.
                  Caching is applied to repeated input, batch discounts
                  to eligible traffic, routing to a stated share of easy
                  requests, and the illustrative 20% capacity discount
                  last.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="footer">
        Tokenwise is a demonstration project for Meterline. Estimates are
        directional, not a guarantee of model quality or provider billing.
        Verify current prices and benchmark fit before switching.
      </footer>
    </main>
  );
}
