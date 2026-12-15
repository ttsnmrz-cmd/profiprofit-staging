## Agent delegation & Usage efficiency

1. Use GPT-6.2 Sol with Medium reasoning as the default main model.
2. Handle simple, self-contained tasks with a suitable efficient model in the main session, without spawning agents.
3. Delegate only bounded, independent tasks when the added model usage is justified. Give each agent a precise scope and expected result.
4. Keep at most two subagents open concurrently. Never launch every role together or allow nested delegation.
5. Reuse the project map, previous findings, test results, and checkpoints. Repeat checks only when a change or an evidence gap warrants it.
6. Return compact reports with relevant file references, commit SHA, results, and limitations.
7. Use Max, Ultra, or Fast only when the task warrants the extra usage.
8. Follow existing testing, security, and Definition of Done requirements.
9. Keep production, migrations, secrets, issue closure, and releases under the main agent's control and follow existing approval rules.
10. When less than 15% of the weekly Codex allowance remains, obtain approval before starting a large task. Use the actual usage reading when available.

The main agent assesses task complexity, decides whether delegation is worthwhile, and selects roles automatically. The user does not need to choose roles. Handle simple tasks directly. For complex work, delegate suitable independent subtasks to specialized agents based on task fit and model cost, within the limits above.

Use the subagents' findings and test results, verify their quality, and integrate them into the final result. Avoid repeating equivalent work unless a finding needs confirmation or the underlying change invalidates prior evidence.

Role selection within these limits needs no separate approval. Obtain approval before using higher-cost modes such as Max, Ultra, or Fast, or exceeding an agreed usage limit. Existing security and operation approvals still apply.

If a configured model is unavailable, report the affected role and wait for an explicit choice before substituting a model. Use the existing Codex subscription and approval settings.
