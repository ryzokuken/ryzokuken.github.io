# Sources for the Projects page

Public evidence for each claim in `src/projects.md`. Gathered on 2026-12-30 from commit histories, TC39 notes and agendas, and working group notes. Add a source here when you add a claim.

## TC39

- Elected co-chair in [January 2022](https://github.com/tc39/notes/blob/HEAD/meetings/2022-01/jan-24.md#tc39-chairs-election), and again in [March 2023](https://github.com/tc39/notes/blob/HEAD/meetings/2023-03/mar-22.md#election-of-the-2023-chair-group) and [February 2025](https://github.com/tc39/notes/blob/HEAD/meetings/2025-02/february-18.md#tc39-chair-election).
- Still in the chair group at the [July 2026 meeting](https://github.com/tc39/notes/blob/HEAD/meetings/2026-07/july-20.md). The role ended in August 2026, by Ujjwal's own account; no public source found yet.
- What the chairs do: https://github.com/tc39/how-we-work/blob/HEAD/management.md
- Ecma recognition award, approved by the General Assembly on 8 December 2026: [announcement](https://ecma-international.org/news/ecma-recognition-award-honours-shu-yu-guo-and-ujjwal-sharma-for-their-contributions-and-services-to-ecma/) and [list of recipients](https://ecma-international.org/ecma-fellow-awards-and-ecma-recognition-awards/).

## ECMA-402

- Co-editor since January 2022: https://github.com/tc39/ecma402/pull/637. Still listed after the December 2026 change of editors: https://github.com/tc39/ecma402/pull/1133.
- Yearly editions: metadata for [ES2024](https://github.com/tc39/ecma402/commit/1c1a053cb130130b8ee86699c66e3de589ced288) and [ES2025](https://github.com/tc39/ecma402/commit/4a2dae4c04e7fdc9e9de5946fbcdb31b073e4040). Presented the [approval of ECMA-402 for 2024](https://github.com/tc39/notes/blob/HEAD/meetings/2024-02/feb-8.md#approval-of-ecma-402-for-2024).
- Progress reports to TC39: 20 in the notes, from [November 2020](https://github.com/tc39/notes/blob/HEAD/meetings/2020-11/nov-16.md#ecma-402-intl-status-update) to [July 2026](https://github.com/tc39/notes/blob/HEAD/meetings/2026-07/july-20.md#ecma402-update).
- Co-moderator of the monthly meetings: listed in the notes from [July 2020](https://github.com/tc39/ecma402/blob/HEAD/meetings/notes-2020-07-09.md) to [June 2026](https://github.com/tc39/ecma402/blob/HEAD/meetings/notes-2026-06-11.md).
- `notation` in `Intl.PluralRules`: https://github.com/tc39/ecma402/pull/989, presented in [April 2025](https://github.com/tc39/notes/blob/HEAD/meetings/2025-04/april-14.md#normative-add-notation-to-pluralrules).

### Intl.MessageFormat

- Champion since 26 April 2024: https://github.com/tc39/proposal-intl-messageformat/commit/23454d3ec79e756bd912e7ac6c52d3ebcdf67ad1
- Spec text for functions: https://github.com/tc39/proposal-intl-messageformat/pull/48 and https://github.com/tc39/proposal-intl-messageformat/pull/51 (`:date` and `:time`).
- Design document for the default functions: https://github.com/unicode-org/message-format-wg/pull/457
- Documentation: [syntax guide and reference](https://github.com/unicode-org/messageformat.dev/commit/2f288aed497b7c149d510d212cc6d60357bb143b), [JavaScript guide](https://github.com/unicode-org/messageformat.dev/commit/e8ab0a636ac94d6b09e014c2e99c5e0d1bfebac2).
- Working group: named in 36 sets of meeting notes from 2021 to 2025, and in the [spec's acknowledgements](https://github.com/unicode-org/message-format-wg/blob/HEAD/spec/appendices.md).
- Not found: a TC39 session where Ujjwal presented this proposal. The notes name Eemeli Aro as presenter in 2022, 2023 and 2024, and Shane Carr in June 2024.

### Intl.DurationFormat

- Champion and author: https://github.com/tc39/proposals/blob/HEAD/ecma402/finished-proposals.md
- First spec text, May 2020: the [first commit](https://github.com/tc39/proposal-intl-duration-format/commit/ccd1973cda631c625a317ca1c5048a3228526d1e) starts from an empty template.
- Presented for [Stage 3 in October 2021](https://github.com/tc39/notes/blob/HEAD/meetings/2021-10/oct-25.md#durationformat) and [Stage 4 in December 2024](https://github.com/tc39/notes/blob/HEAD/meetings/2024-12/december-02.md#intldurationformat-for-stage-4). Younies Mahmoud presented Stage 2.

### Other proposals

- Intl era and month code: [spec work](https://github.com/tc39/proposal-intl-era-monthcode/commit/cb9b02a602781b1a6527ceae488ed21709b57112) in June and July 2025, and [Stage 2.7](https://github.com/tc39/notes/blob/HEAD/meetings/2025-07/july-30.md#intl-era-and-month-code) in July 2025.
- Intl Locale Info: https://github.com/tc39/test262/pull/2987 and https://github.com/tc39/test262/pull/3007.
- More time zone name styles (`timeZoneName`): co-author of https://github.com/tc39/ecma402/commit/1ba5ee7c08379e037ffb0a42c08bc14711831842.
- `formatRange`: https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange/commit/2ee3b409bd39a7256891f5de96974e2706746444 (editorial).

## Temporal

- "The biggest addition to ECMAScript since ES2015": Jason Williams, a Temporal champion, on Bloomberg's JavaScript blog, as reported by https://socket.dev/blog/tc39-advances-temporal-to-stage-4. No source found for the stronger "largest proposal ever".
- Stage 4: [March 2026](https://github.com/tc39/notes/blob/HEAD/meetings/2026-03/march-11.md#temporal-for-stage-4), with 12,000 lines of spec text in ECMA-262 and 1,600 in ECMA-402.
- Champion since May 2020: https://github.com/tc39/proposal-temporal/commit/6c1517ebdbb3dceaa337f11a3ec7073b6980a3e2
- First spec text for calendars: https://github.com/tc39/proposal-temporal/commit/78f1730c555598c18ac3ca1cadda796d94d4fca8
- `Plain` names: https://github.com/tc39/proposal-temporal/commit/f3e43aae46e4c9e11700467822ed6191a68b702b
- `Intl` part of the spec: https://github.com/tc39/proposal-temporal/commit/f2cd489c77cc986cf7d1d6f76a7c7e45538e45a8
- Presented to TC39 in [September 2020](https://github.com/tc39/notes/blob/HEAD/meetings/2020-09/sept-23.md#temporal-stage-2-update), [November 2020](https://github.com/tc39/notes/blob/HEAD/meetings/2020-11/nov-18.md#tour-of-temporal), [January 2021](https://github.com/tc39/notes/blob/HEAD/meetings/2021-01/jan-27.md#temporal) and [June 2022](https://github.com/tc39/notes/blob/HEAD/meetings/2022-06/jun-06.md#temporal-normative-changes), and with others in March 2020 and August 2021.

## RFC 9557

- Authors and date: https://www.rfc-editor.org/rfc/rfc9557.html
- Origin: Ujjwal's individual draft, `draft-ryzokuken-datetime-extended`, was adopted by the SEDATE working group, as reported to TC39 in [August 2021](https://github.com/tc39/notes/blob/HEAD/meetings/2021-08/aug-31.md#temporal).
- Security section written during IETF review: [January 2023](https://github.com/tc39/notes/blob/HEAD/meetings/2023-01/jan-31.md#temporal-stage-3-update-and-normative-prs).

## Test262

- Commits: https://github.com/tc39/test262/commits?author=ryzokuken. Most date from September to November 2018.

## Node.js

- Collaborator, April 2018: https://github.com/nodejs/node/pull/20081
- `vm.compileFunction`: https://github.com/nodejs/node/pull/21571
- CommonJS loader: https://github.com/nodejs/node/pull/21573
- V8 7.4: https://github.com/nodejs/node/pull/26685
- Other V8 upgrade work: build files for [8.4](https://github.com/nodejs/node/pull/33579) and [8.6](https://github.com/nodejs/node/pull/35415).
- Emeritus: listed under "Collaborator emeriti" in https://github.com/nodejs/node/blob/HEAD/README.md
- gyp-next: Ujjwal's [first commit](https://github.com/nodejs/gyp-next/commit/a6e98c5881764ff16eed6c3bda14c9b4e3f47b28) in November 2019 created the repository from Node.js's own copy of GYP. GYP had been abandoned upstream, and the copies in Node.js and node-gyp had drifted apart during the move to Python 3: https://github.com/nodejs/build-toolchain-next/issues/4. Not written from scratch, so the page says "revived". Adopted by [Node.js](https://github.com/nodejs/node/pull/32698) and [node-gyp](https://github.com/nodejs/node-gyp/commit/ebc34ec823d20b593ee9713bb0887daaa363cbe2) in April 2020.
- HTTP/2: https://github.com/nodejs/node/pull/20643. Crypto (documentation): https://github.com/nodejs/node/pull/19810.
- Reviews: 337 commits on the main branch carry "Reviewed-By: Ujjwal Sharma", counted on 2026-12-30.
- Mentorship and motivation: Ujjwal's own account.

## V8

- First commit: [August 2018](https://github.com/v8/v8/commit/521e846496c40909ff6bc4973f716d171d5212a8). How it came about: Ujjwal's own account.
- `Intl` in C++: [Collator](https://github.com/v8/v8/commit/521e846496c40909ff6bc4973f716d171d5212a8), [BreakIterator](https://github.com/v8/v8/commit/f2d07ec516fc069e93df4b2983cbd112a8ade3e9), [PluralRules](https://github.com/v8/v8/commit/6020cd5b54e1a73bf4e08c33e91d428e2137a47c)
- Torque: [startsWith](https://github.com/v8/v8/commit/44ffcca48804d8d39d7e28fd1c3adce1eed593c8), [endsWith](https://github.com/v8/v8/commit/155ccadda6bae127049c47a503126c0b1a41232e)
- TurboFan fast path: https://github.com/v8/v8/commit/094435b6b65ba71701a2dbbf8814d62450fad79d

## Electron

- Maintainer until October 2019, when Ujjwal left the Upgrades Working Group: https://www.ryzokuken.dev/blog/new-beginnings/. Code search found no commits in `electron/electron`.
- What the group does: https://github.com/electron/governance/tree/HEAD/wg-upgrades
- Upgrades Working Group: [joined May 2019](https://github.com/electron/governance/commit/61023e7f5a8850a112cc54a211f8dd0c19292143), [left October 2019](https://github.com/electron/governance/commit/7cf1a95846b5fe305ae94ce44c2183e2e7cdf660)

## Cranelift

- Igalia Coding Experience, left midway to join the compilers team and work on Temporal: Ujjwal's own account. No public source found yet.
- About the program: https://www.igalia.com/coding-experience/
- Carry and borrow: [add](https://github.com/bytecodealliance/cranelift/commit/3e71ee04140e85b8f9d4c4c40d28262a0410fc54), [subtract](https://github.com/bytecodealliance/cranelift/commit/f9cec789a1e0c40e3f73a8838fc547a50a63bd67)
- 64-bit and 128-bit operands: [multiply](https://github.com/bytecodealliance/cranelift/commit/d13e14bb9615510279af7a6ac12891335cdb3472), [compare](https://github.com/bytecodealliance/cranelift/commit/61a5b9eb679b69fe63d17dfdccf105605ef0da3c)

## Public Lab

- Commenting through the API: https://github.com/publiclab/plots2/pull/1513
- A/B testing on wiki pages: https://github.com/publiclab/plots2/pull/1353
- Contributions from September 2016: https://github.com/publiclab/plots2/commits?author=ryzokuken
- Google Summer of Code 2017, "Bot for Publiclab": https://summerofcode.withgoogle.com/archive/2017/projects/5622907296284672
- plotsbot: https://github.com/publiclab/plotsbot. 153 of its commits are Ujjwal's, the most of anyone. The administration and greeting features are in `src/behaviors/`.
