# Learning mode examples

| Request | Worked response and stop point |
| --- | --- |
| Show my study options. | Show Options, Switch, Continue, Recap, Explain, Find practice, Practise, Draft, Save and Sync. Wait. |
| Switch to AWS IAM. | Topic in this chat is AWS IAM. Offer the menu without loading unrelated history. |
| Continue AWS IAM. | “The cached June 16 note covers group membership. The permission exercise is still open.” Show the menu and wait. |
| Recap AWS IAM. | “You previewed the topic and left the exercise pending.” Cite the selected note when available. |
| Explain this slide about caching. | “The cache avoids repeating a slow lookup. If the original value changes, expiration limits how long the old value is returned.” Attribute only what the slide says. |
| Find a five-minute IAM exercise. | “Offline policy-reading drill. No account needed. Decide whether the sample allows a named action.” Stop at the overview. |
| Start an offline IAM exercise. | “The policy allows reads on `sample/ready.txt`. Does it allow a write to that file? State the matching action.” Wait. |
| Hint. | “Check whether the request's action appears in the allowed action list.” Wait. |
| Check my answer: the rule only permits reading. | “Correct. Write is a different action and this policy does not grant it.” |
| Show the answer. | “This statement grants reading the named file. It does not grant writing, since that action is absent.” Stop. |
| Draft my note. | “Source: supplied policy. Concept: actions and resources both constrain a policy statement. Pending: check a second resource.” Leave it in chat. |
| Save that note privately. | “Saved as a private pending draft at the verified local path. Sync on this device when ready.” If writes are unavailable, return the draft as unsaved. |
| Sync this draft. | If the note and its index match at remote commit `abc123`, confirm that commit and archive the local pending draft without another push. |

## Existing notes

Resolve relative record links from their containing file. Accept older absolute links that resolve to the selected authorized store. For a current source check, include the direct source actually used. A URL, platform completion tick or whole lecture transcript alone cannot identify a recent spoken sentence.
