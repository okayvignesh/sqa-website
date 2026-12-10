'use client';

/* /mcp: SimplifyQA MCP. The stage plays the MCP demos in the assistant the visitor picks;
   below it, how it works, the one settings entry that installs it, and what works where. */

import { useRef, useState, type ReactNode } from 'react';
import { Check, Download, ListChecks, Sparkles } from 'lucide-react';
import Stage, { type StageHandle } from './Stage';
import { SCENES, SCENE_ORDER } from './stage/scenes';
import { LiveCTA, LivePage, Seg } from './parts';
import { ASSISTANTS, MCP_CONFIG, MCP_CONFIG_NOTES, MCP_MATRIX, MCP_STATS, MCP_STEPS } from './data';

const MCP_SCENES = SCENE_ORDER.filter((id) => SCENES[id].group === 'mcp');

/** Colour the keys and the string values of the settings JSON. */
function highlight(json: string): ReactNode[] {
  return json.split('\n').map((line, n) => {
    const key = line.match(/^(\s*)("[^"]+")(\s*:\s*)(.*)$/);
    const strings = (text: string) =>
      text.split(/("[^"]*")/).map((part, i) => (part.startsWith('"') ? <span className="s" key={i}>{part}</span> : part));
    return (
      <span key={n}>
        {key ? (
          <>
            {key[1]}
            <span className="k">{key[2]}</span>
            {key[3]}
            {strings(key[4])}
          </>
        ) : (
          strings(line)
        )}
        {'\n'}
      </span>
    );
  });
}

export default function LiveMcpPage() {
  const [scene, setScene] = useState('story');
  const [client, setClient] = useState(0);
  const [tab, setTab] = useState(0);
  const [copy, setCopy] = useState('Copy');
  const stage = useRef<StageHandle>(null);

  const copyConfig = async () => {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG);
      setCopy('Copied');
      window.setTimeout(() => setCopy('Copy'), 1600);
    } catch {
      setCopy('Select and copy');
    }
  };

  return (
    <LivePage>
      <section className="lv-hero left" style={{ paddingBottom: 10 }}>
        <div className="lv-wrap">
          <div className="lv-hero-split">
            <div>
              <span className="eyebrow">
                <Sparkles /> SimplifyQA MCP
              </span>
              <h1>
                Use SimplifyQA
                <br />
                <span className="gradient-text">from your AI.</span>
              </h1>
              <p className="lv-lede">
                Connect your AI assistant to SimplifyQA. Create test cases from user stories, record and run tests on
                seven technologies, write custom methods while recording, and find out why a run failed.
              </p>
            </div>
            <div className="lv-statcol">
              {MCP_STATS.map(([figure, label]) => (
                <div key={label}>
                  <b>{figure}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 18px', alignItems: 'center', margin: '40px 0 16px' }}>
            <span className="lv-small lv-muted">Your assistant</span>
            <Seg small items={ASSISTANTS} value={client} onChange={setClient} label="AI assistant" />
          </div>
          <Stage ref={stage} scene={scene} client={ASSISTANTS[client]} />
          <div className="lv-pills" style={{ marginTop: 18 }} role="tablist" aria-label="More prompts">
            {MCP_SCENES.map((id) => (
              <button
                key={id}
                className="lv-pill"
                type="button"
                role="tab"
                aria-selected={id === scene}
                onClick={() => (id === scene ? stage.current?.restart() : setScene(id))}
              >
                {SCENES[id].title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="lv-sec soft" style={{ marginTop: 70 }}>
        <div className="lv-wrap">
          <div className="lv-sec-head">
            <span className="eyebrow">
              <ListChecks /> How it works
            </span>
            <h2>
              Six steps. One conversation.
              <br />
              <span className="gradient-text">You approve what is saved.</span>
            </h2>
          </div>
          <div className="lv-six">
            {MCP_STEPS.map(([title, text], i) => (
              <div key={title}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lv-sec" id="install">
        <div className="lv-wrap lv-split even">
          <div style={{ display: 'grid', gap: 16, alignContent: 'start', minWidth: 0 }}>
            <span className="eyebrow" style={{ justifySelf: 'start' }}>
              <Download /> Install
            </span>
            <h2>One entry in your assistant&apos;s settings.</h2>
            <p className="lv-lede">
              Needs Node.js 20 or newer. Recording also needs the SimplifyQA desktop agent on your machine.
            </p>
            <div className="lv-codebox">
              <div className="bar" role="tablist" aria-label="Assistant">
                {ASSISTANTS.map((name, i) => (
                  <button key={name} type="button" role="tab" aria-selected={i === tab} onClick={() => setTab(i)}>
                    {name === 'Claude' ? 'Claude Code' : name}
                  </button>
                ))}
                <button type="button" className="cp" onClick={copyConfig}>
                  {copy}
                </button>
              </div>
              <pre>{highlight(MCP_CONFIG)}</pre>
            </div>
            <p className="lv-small lv-muted">{MCP_CONFIG_NOTES[ASSISTANTS[tab]]}</p>
          </div>
          <div style={{ display: 'grid', gap: 16, alignContent: 'start', minWidth: 0 }}>
            <span className="eyebrow" style={{ justifySelf: 'start' }}>
              <Check /> What works where
            </span>
            <div className="lv-tw lv-plate" style={{ padding: '6px 10px' }}>
              <table className="lv-table">
                <thead>
                  <tr>
                    <th>You point at</th>
                    <th>Record</th>
                    <th>Run</th>
                  </tr>
                </thead>
                <tbody>
                  {MCP_MATRIX.map(([target, record, run]) => (
                    <tr key={target}>
                      <td>{target}</td>
                      {run === null ? <td colSpan={2}>{record}</td> : <><td>{record}</td><td>{run}</td></>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <LiveCTA />
    </LivePage>
  );
}
