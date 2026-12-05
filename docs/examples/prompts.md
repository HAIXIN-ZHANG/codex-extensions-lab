# Example prompts

Adapt these to your current client and materials. English commands and Chinese equivalents are accepted. A specific request runs the corresponding workflow directly.

| Goal | Prompt | What to expect |
| --- | --- | --- |
| Choose a study action | `$skilldock-learning Show my study options.` | A menu with no private reads. |
| Resume a course | `$skilldock-learning Continue AWS IAM.` | The last available study point, open items and choices. The skill identifies any unavailable history. |
| Draft notes | `$skilldock-learning Draft notes from the IAM example we discussed.` | A Markdown preview in chat. |
| Store notes | `$skilldock-learning Save the IAM note locally.` | A local draft path when the host can write. |
| Resume on a different device | `$skilldock-learning Sync the IAM draft to my linked private hub.` | The verified result for that draft. A second device can then read the remote note. |
| Practise a grammar point | `$skilldock-english Give me one exercise on the present perfect. Wait for my answer.` | A question with no solution revealed. |
| Learn from a rewrite | `$skilldock-english Collect the expression from the revised sentence. Remove workplace details.` | A generic example and an explanation of meaning or register. |
| Review saved language | `$skilldock-english Review two saved expressions from my English Foundations plan.` | Practice based on indexed entries in the selected plan. |
| Scope a live search | `$skilldock-job-search Scan for part-time backend roles from the last 14 days.` | A ranked scan using available sources. Mail review is a separate action. |
| Review supplied property evidence | `$skilldock-property-search Compare these two listing excerpts. Do not browse.` | A comparison and evidence gaps using the supplied text. |
| Review an authorized mailbox | `$skilldock-job-search Check application replies since Monday and draft changes to my tracker.` | Evidence-backed proposals from an available authorized mailbox. “Draft” keeps proposals in chat. |
| Prepare a transferable handoff | `$skilldock-agent-handoff Summarize the current approach, evidence and next action in chat.` | A handoff with the current context and verification limits. |

Live actions require the relevant authorized access. The local English speech helper requires Node.js 24 and an installed macOS voice. See [setup](../setup.md).
