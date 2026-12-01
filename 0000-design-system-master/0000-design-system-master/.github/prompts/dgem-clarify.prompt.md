---
agent: agent
description: Improve UX copy on an AGEM surface — labels, buttons, empty states, and error messages — in a clear, human, AGEM voice.
---

# /dgem-clarify — UX copy pass

Improve the words on the target surface so they are clear, specific, and human. Do not
change layout or behavior — only copy.

Load the `dgem-design` skill.

## Voice
- Plain, confident, professional. Say what the thing does; don't hedge or cheerlead.
- Present tense, active voice, name the actor ("The gateway blocks the request", not
  "The request was blocked").
- Product name is **AGEM**. Never "DGEM" and never "AGEM 2.0".
- Never em dashes (—); use en dashes (–) or restructure.

## Fix
1. **Labels & buttons** — specific verbs ("Save changes", "Run request"), not "Submit"
   / "OK" where a real action exists.
2. **Empty states** — say what this is and the one action to take, not "No data".
3. **Error messages** — what happened, why, and how to recover — in that order. No stack
   traces, no blame, no "Oops!".
4. **Helper & placeholder text** — guidance, not a restatement of the label; placeholders
   are examples, never the only label.
5. **Microcopy** — consistent terminology across the surface (one word per concept).

Output each change as location → old → new with a one-line reason.
