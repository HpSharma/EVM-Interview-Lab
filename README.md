# EVM Interview Lab

**December 20, 2026 — January 18, 2027** · 30 days · 78 hours

You bring seven years of experience across React, Node.js and Java. These sessions start at the foundations of EVM, Solidity and system design. Each path gets 39 hours. DSA is separate. Your strongest near-term fit may be wallet or payments engineering. The contract path builds independent coding and finance evidence. It cannot confer production tenure.

## Start in Codex

1. Extract the entire ZIP. Open the folder containing this file, AGENTS.md and study.mjs as a local project in Codex. Keep the hidden .agents and .codex folders. If Codex asks about project trust, review those files. No global installation is needed.
2. Open [Study-Plan.html](Study-Plan.html) in a browser for the visual schedule or use the [day index](course/Plan.md). The dashboard is a local snapshot. The tracker refreshes it after each saved exchange. Reload the page to see updates.
3. Send this in the project chat.

> Use $study-day to start day 1. Explain one concept using my Node.js background, then ask one question and wait for my answer.

For a later session send “Use $study-day to resume from my last answer.” If skills do not appear, start a new chat in the same folder and ask Codex to read AGENTS.md and .agents/skills/study-day/SKILL.md. The instructions work as files even without custom agents. Keep this study folder private. Share only the reviewed portfolio artifacts you intend to show.

## Schedule

| Dates | Hours | Result |
|---|---:|---|
| Dec 20–26 | 18 | Transaction trace, integer money, requirements, data and replay |
| Dec 27–Jan 2 | 18 | Solidity controls, DeFi calculations, HLD and LLD concept check |
| Jan 3–12 | 26 | Choose two financial labs and a system, build one small integrated demo, document its architecture |
| Jan 13–18 | 16 | Coding, debugging, HLD, LLD, behavior and two independent readiness decisions |

Weekdays have one 60-minute block per path. Weekends have one 120-minute block per path, including holidays. Breaks are outside study time. The focus item and interview practice fit inside each block. Follow the card when it specifies a special split.

| Within each path | Recall or short recap | Explanation and example | Questions | Hands-on task | Defense and log |
|---|---:|---:|---:|---:|---:|
| Weekday | 5 min | 12 min | 8 min | 25 min | 10 min |
| Weekend | 10 min | 20 min | 15 min | 55 min | 20 min |

On a missed day resume the unfinished block. Cut polish before skipping a core concept. The planned finish date stays visible even if a retest moves beyond it. The tracker schedules recall after gaps of 1, 3 and 7 days from each successful attempt. Failed checks get a next-day repair. No automatic calls, emails or timed reminders are configured.

**Project choices stay open.** On day 15, or whenever the foundations are ready, the coach asks you to select financial projects, the service and the development tools. You can defer again. No chain, framework or deployment is preselected. The early examples are exercises only.

## Skills and reviewers

| Ask Codex | Use |
|---|---|
| `$study-day` | Run the schedule, resume after interruptions and retrieve earlier concepts |
| `$evm-tutor` | Learn one EVM, Solidity or DeFi concept and practice it |
| `$design-tutor` | Compare components and defend HLD and LLD decisions |
| `$project-coach` | Choose projects at the checkpoint and guide each build |
| `$interview-room` | Run an unseen mock and score each role independently |
| `$role-screen` | Compare a U.S. job description against real experience and rehearse sponsorship questions |

For an independent review, ask Codex to “Use the evm_reviewer agent to check my answer without solving it.” The other reviewers are design_reviewer and interview_examiner. Ask directly when you want one. The lead tutor owns the tracker. See the official [skills](https://learn.chatgpt.com/docs/build-skills) and [subagent](https://learn.chatgpt.com/docs/agent-configuration/subagents) guides for discovery and project settings.

## Progress

Codex can run the tracker for you. It uses Node.js 20.12 or newer and no external packages. It stores human-readable progress.json in this folder. Back up that file before replacing the project. Use a single chat to update it. Dates default to the computer's local date.

```text
node study.mjs status
node study.mjs day 1
node study.mjs refresh
```

The following are syntax guides for the coach. Replace the quoted phrases with actual evidence. Use a single argument per quoted field. Do not run sample writes to mark unfinished work as complete.

```text
node study.mjs pause DAY evm "Unanswered question and next step"
node study.mjs save DAY design SCORE "Observed explanation or artifact" "New recall question" YYYY-MM-DD
node study.mjs review DAY design SCORE "Independent recall evidence" "Next prompt" YYYY-MM-DD
node study.mjs choose "Lab A" "Lab B" "System" "Local setup" "Demo acceptance test"
```

Use evm or design for either track. The date is optional. A score is 0 for a fundamental error, 1 for a partial or hinted answer, 2 for independent application and 3 for robust transfer. A paused topic has no new score. Use save again for a repaired block. A failed review reopens a topic. The dashboard counts a day once both blocks pass. The project decision requires all 28 foundation blocks and cannot be silently overwritten. If an explicit choice changes, update the decision in progress.json and the project brief, then refresh. Progress data and dashboard snapshots may contain your notes.

## Study materials

- [Opening lesson](field-guide/First-session.md), [EVM examples](field-guide/EVM-examples.md) and [component decisions](field-guide/Decisions.md)
- [Project conversation](field-guide/Project-choice.md) and [HLD and LLD acceptance](field-guide/Architecture.md)
- [Two practice exercises](practice/Exercises.md) and [interview rubric](field-guide/Interview-rubric.md)
- [Interview evidence](field-guide/Interview-evidence.md) and [U.S. role screen](field-guide/US-screen.md)

The teaching workflows were written for this project. Prior ideas include learner-owned practice and review in [Study Skill](https://github.com/mordor-forge/study-skill), scenario drills from [System Design Mentor](https://github.com/evsamsonov/system-design-mentor), HLD to class design in [System Design Skill](https://github.com/git-akki/system-design-skill), Ethereum topic coverage from [ETHSKILLS](https://github.com/austintgriffith/ethskills) and verification habits from [Superpowers](https://github.com/obra/superpowers). No upstream hooks or installers are needed.
