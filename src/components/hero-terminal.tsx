"use client";

import { useEffect, useState } from "react";

const command = "whoami";
const output = [
  "Dawit Dereje",
  "Computer Science student",
  "Exploring software and the web",
];

export function HeroTerminal() {
  const [typedCommand, setTypedCommand] = useState("");
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedCommand(command);
      setVisibleLines(output.length);
      return;
    }

    let index = 0;
    let lineIndex = 0;
    let typingTimer: ReturnType<typeof setTimeout> | undefined;
    let outputTimer: ReturnType<typeof setTimeout> | undefined;

    const typeNext = () => {
      index += 1;
      setTypedCommand(command.slice(0, index));
      if (index < command.length) {
        typingTimer = setTimeout(typeNext, 85);
      } else {
        outputTimer = setTimeout(revealNext, 360);
      }
    };

    const revealNext = () => {
      lineIndex += 1;
      setVisibleLines(lineIndex);
      if (lineIndex < output.length) {
        outputTimer = setTimeout(revealNext, 280);
      }
    };

    typingTimer = setTimeout(typeNext, 500);
    return () => {
      if (typingTimer) clearTimeout(typingTimer);
      if (outputTimer) clearTimeout(outputTimer);
    };
  }, []);

  return (
    <div className="terminal-window" aria-label="Animated terminal showing Dawit's profile">
      <div className="terminal-window-top">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>profile.terminal</span>
        <span className="terminal-window-state"><span /> local session</span>
      </div>
      <div className="terminal-window-body">
        <div className="terminal-command-line">
          <span className="terminal-prompt">$</span>
          <span>{typedCommand}</span>
          <span className="terminal-cursor" aria-hidden="true" />
        </div>
        <div className="terminal-output-lines" aria-live="polite">
          {output.slice(0, visibleLines).map((line, index) => (
            <p key={line} className={index === 0 ? "terminal-output-name" : "terminal-output-detail"}>
              {index === 0 ? <span className="terminal-success">&gt;</span> : <span className="terminal-output-prefix">/</span>}
              {line}
            </p>
          ))}
        </div>
      </div>
      <div className="terminal-window-bottom"><span>DAVBITWISE</span><span>Computer Science</span></div>
    </div>
  );
}
