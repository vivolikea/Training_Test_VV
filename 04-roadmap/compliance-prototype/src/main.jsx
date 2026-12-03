import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const scenarios = {
  ready: {
    title: 'Proof ready',
    proof: { reference: 'DEMO-PHOTO-001', recipient: 'Sample recipient' },
    fails: false,
  },
  missing: {
    title: 'Missing proof',
    proof: { reference: '', recipient: '' },
    fails: false,
  },
  failure: {
    title: 'Save fails',
    proof: { reference: 'DEMO-PHOTO-001', recipient: 'Sample recipient' },
    fails: true,
  },
};

const stop = { id: '12', destination: 'Example delivery location' };

function initialState(scenario) {
  return {
    scenario,
    screen: 'stop',
    proof: { ...scenarios[scenario].proof },
    failSave: scenarios[scenario].fails,
    record: null,
    error: '',
  };
}

function isValid(proof) {
  return Boolean(proof.reference.trim() && proof.recipient.trim());
}

function App() {
  const [state, setState] = useState(() => initialState('ready'));
  const valid = isValid(state.proof);
  const completed = state.record !== null;

  function submit() {
    setState((current) => {
      if (current.record || !isValid(current.proof)) return current;
      if (current.failSave) {
        return {
          ...current,
          error: 'Simulated save failed. This stop is not complete. Turn off simulated failure to try again.',
        };
      }
      return {
        ...current,
        record: { stopId: stop.id, proof: { ...current.proof } },
        screen: 'success',
        error: '',
      };
    });
  }

  function updateProof(field, value) {
    setState((current) => ({
      ...current,
      proof: { ...current.proof, [field]: value },
      error: '',
    }));
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark" aria-hidden="true">R</span><span>RouteLogic <strong>Velocity</strong></span></div>
        <span className="demo-badge">Prototype</span>
      </header>

      <div className="notice" role="note">
        <strong>Demo only.</strong> Use fictional information. Nothing is sent or saved after this page closes or refreshes.
      </div>

      <section className="scenario-panel" aria-label="Demo scenarios">
        <div>
          <p className="section-label">Test a scenario</p>
          <p className="scenario-hint">Switching scenarios resets this demo.</p>
        </div>
        <div className="scenario-buttons">
          {Object.entries(scenarios).map(([key, scenario]) => (
            <button
              key={key}
              type="button"
              className="scenario-button"
              aria-pressed={state.scenario === key}
              onClick={() => setState(initialState(key))}
            >
              {scenario.title}
            </button>
          ))}
        </div>
        <label className="failure-toggle">
          <input
            type="checkbox"
            checked={state.failSave}
            onChange={(event) => {
              const failSave = event.target.checked;
              setState((current) => ({ ...current, failSave, error: '' }));
            }}
          />
          Simulate save failure
        </label>
      </section>

      <section className="card" aria-live="polite">
        {state.screen === 'stop' && (
          <>
            <p className="section-label">Current stop</p>
            <div className="stop-header">
              <div><h1>Stop {stop.id}</h1><p className="subtitle">{stop.destination}</p></div>
              <span className={`status ${completed ? 'status-complete' : valid ? 'status-ready' : 'status-missing'}`}>
                {completed ? 'Demo completed' : valid ? 'Proof ready' : 'Proof needed'}
              </span>
            </div>
            <div className="divider" />
            {completed ? (
              <>
                <h2>This demo stop is complete</h2>
                <p className="body-copy">The simulated record is available for this session only.</p>
                <button className="primary" type="button" onClick={() => setState((current) => ({ ...current, screen: 'success' }))}>View confirmation</button>
              </>
            ) : (
              <>
                <h2>{valid ? 'Ready to complete' : 'Proof is required'}</h2>
                <p className="body-copy">{valid ? 'Required demo proof is present. Complete this stop in one tap.' : 'Add the missing demo proof before completing this stop.'}</p>
                <ul className="proof-list">
                  <li><span>Proof reference</span><strong>{state.proof.reference.trim() ? 'Provided' : 'Missing'}</strong></li>
                  <li><span>Recipient</span><strong>{state.proof.recipient.trim() ? 'Provided' : 'Missing'}</strong></li>
                </ul>
                {state.error && <p className="error" role="alert">{state.error}</p>}
                {valid ? (
                  <button className="primary" type="button" onClick={submit}>Complete stop</button>
                ) : (
                  <button className="primary" type="button" onClick={() => setState((current) => ({ ...current, screen: 'checklist', error: '' }))}>Review required proof</button>
                )}
              </>
            )}
          </>
        )}

        {state.screen === 'checklist' && (
          <>
            <p className="section-label">Stop {stop.id} · Required proof</p>
            <h1>Complete the checklist</h1>
            <p className="subtitle">Enter demo text only. Both fields are required for this scenario.</p>
            <div className="field">
              <label htmlFor="proof-reference">Proof reference <span>Required</span></label>
              <input id="proof-reference" value={state.proof.reference} onChange={(event) => updateProof('reference', event.target.value)} aria-describedby="reference-help" autoComplete="off" />
              <p id="reference-help" className="field-help">{state.proof.reference.trim() ? 'Reference provided.' : 'Missing: enter a fictional proof reference.'}</p>
            </div>
            <div className="field">
              <label htmlFor="recipient">Recipient <span>Required</span></label>
              <input id="recipient" value={state.proof.recipient} onChange={(event) => updateProof('recipient', event.target.value)} aria-describedby="recipient-help" autoComplete="off" />
              <p id="recipient-help" className="field-help">{state.proof.recipient.trim() ? 'Recipient provided.' : 'Missing: enter a fictional recipient.'}</p>
            </div>
            {state.error && <p className="error" role="alert">{state.error}</p>}
            <button className="primary" type="button" disabled={!valid} onClick={submit}>Complete stop</button>
            <button className="secondary" type="button" onClick={() => setState((current) => ({ ...current, screen: 'stop', error: '' }))}>Back to stop</button>
          </>
        )}

        {state.screen === 'success' && state.record && (
          <>
            <div className="success-icon" aria-hidden="true">✓</div>
            <p className="section-label">Simulated confirmation</p>
            <h1>Stop {state.record.stopId} complete</h1>
            <p className="subtitle">Demo record created in this session only. No actual delivery or compliance record was saved.</p>
            <div className="summary">
              <h2>Recorded demo proof</h2>
              <dl><div><dt>Proof reference</dt><dd>{state.record.proof.reference}</dd></div><div><dt>Recipient</dt><dd>{state.record.proof.recipient}</dd></div></dl>
            </div>
            <button className="primary" type="button" onClick={() => setState((current) => ({ ...current, screen: 'stop' }))}>Return to route</button>
          </>
        )}
      </section>
      <p className="footer-note">Prototype fields are illustrative, not approved compliance requirements.</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
