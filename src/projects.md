---
layout: layout.liquid
title: Ujjwal's Projects
clause: 3
---

# Projects

## Standards

<dl class="entries">
  <div class="entry">
    <dt><a href="https://tc39.es/">TC39</a></dt>
    <dd>The committee that develops the JavaScript standard. I was a co-chair from <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2022-01/jan-24.md#tc39-chairs-election">January 2022</a> to August 2026. With the other chairs, I <a href="https://github.com/tc39/how-we-work/blob/HEAD/management.md">ran its meetings</a>: planning the agenda, keeping the discussion moving and calling for consensus. In December 2026, I received <a href="https://ecma-international.org/news/ecma-recognition-award-honours-shu-yu-guo-and-ujjwal-sharma-for-their-contributions-and-services-to-ecma/">an Ecma recognition award</a> for my contributions.</dd>
  </div>
  <div class="entry">
    <dt><a href="https://github.com/tc39/ecma402">ECMA-402</a></dt>
    <dd>
      <p>The JavaScript Internationalization specification. I have been <a href="https://github.com/tc39/ecma402/pull/637">a co-editor since January 2022</a>: I merge proposals and fixes into the spec, help prepare its yearly editions, and <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2026-07/july-20.md#ecma402-update">present its progress</a> to TC39. I started co-moderating <a href="https://github.com/tc39/ecma402/blob/HEAD/meetings/notes-2020-07-09.md">its monthly meetings</a> in 2020. My own changes include support for <a href="https://github.com/tc39/ecma402/pull/989">the <code>notation</code> option</a> in <code>Intl.PluralRules</code>.</p>
      <p>Proposals I have worked on:</p>
      <ul>
        <li><a href="https://github.com/tc39/proposal-intl-messageformat">Intl.MessageFormat</a>, which brings <a href="https://github.com/unicode-org/message-format-wg">Unicode MessageFormat</a> to JavaScript for formatting localizable messages. I have been a champion since April 2024, and wrote spec text for its built-in functions, including <a href="https://github.com/tc39/proposal-intl-messageformat/pull/51">dates and times</a>. In the Unicode working group, I wrote <a href="https://github.com/unicode-org/message-format-wg/blob/HEAD/exploration/builtin-registry-capabilities.md">the design document</a> for the default set of functions, and the first <a href="https://github.com/unicode-org/messageformat.dev/blob/HEAD/docs/syntax-guide.md">syntax</a> and <a href="https://github.com/unicode-org/messageformat.dev/blob/HEAD/docs/integration/js.md">JavaScript</a> guides for its documentation.</li>
        <li><a href="https://github.com/tc39/proposal-intl-duration-format">Intl.DurationFormat</a>, for locale-aware durations such as “1 hr, 40 min”. As a champion, I wrote the first spec text in 2020 and presented the proposal through to <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2024-12/december-02.md#intldurationformat-for-stage-4">Stage 4 in December 2024</a>.</li>
        <li><a href="https://github.com/tc39/proposal-intl-era-monthcode">Intl era and month code</a>, which defines how Temporal handles eras and months in calendars other than the ISO one. I worked on the spec text in 2025 and <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2025-07/july-30.md#intl-era-and-month-code">presented it for Stage 2.7</a>.</li>
        <li>Minor improvements to other proposals, such as <a href="https://github.com/tc39/test262/pull/2987">the first conformance tests</a> for Intl Locale Info, and small spec changes to <a href="https://github.com/tc39/ecma402/commit/1ba5ee7c08379e037ffb0a42c08bc14711831842">more time zone name styles</a> and <a href="https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange/commit/2ee3b409bd39a7256891f5de96974e2706746444"><code>formatRange</code></a>.</li>
      </ul>
    </dd>
  </div>
  <div class="entry">
    <dt><a href="https://github.com/tc39/proposal-temporal">Temporal</a></dt>
    <dd>
      <p><a href="https://socket.dev/blog/tc39-advances-temporal-to-stage-4">The biggest addition to JavaScript since ES2015</a>, and an ambitious fix for one of the language’s oldest and most pressing problems: working with dates and times. Its ambition and scope are what first motivated me to work on TC39 and standards more deeply.</p>
      <p>I became <a href="https://github.com/tc39/proposal-temporal/pull/553">a champion in May 2020</a>, presented the proposal to TC39 <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2020-11/nov-18.md#tour-of-temporal">between 2020 and 2022</a>, and saw it reach <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2026-03/march-11.md#temporal-for-stage-4">Stage 4 in March 2026</a>. I worked on how it fits with <code>Intl</code>, wrote <a href="https://github.com/tc39/proposal-temporal/commit/78f1730c555598c18ac3ca1cadda796d94d4fca8">the first spec text for calendars</a>, and renamed the types to <a href="https://github.com/tc39/proposal-temporal/commit/f3e43aae46e4c9e11700467822ed6191a68b702b">their <code>Plain</code> names</a>, such as <code>PlainDate</code>. Along the way I built up expertise in date and time handling, calendar calculations and their many edge cases, and worked with other standards groups, including the IETF.</p>
    </dd>
  </div>
  <div class="entry">
    <dt><a href="https://www.rfc-editor.org/rfc/rfc9557.html">RFC 9557</a></dt>
    <dd>The timestamp format that Temporal uses, which adds time zones and calendars to the existing internet standard. It grew out of our work on Temporal: I wrote the first draft, which <a href="https://github.com/tc39/notes/blob/HEAD/meetings/2021-08/aug-31.md#temporal">an IETF working group adopted</a> in 2021, and co-authored the final version with Carsten Bormann. It was published in April 2024.</dd>
  </div>
  <div class="entry">
    <dt><a href="https://github.com/tc39/test262">Test262</a></dt>
    <dd>The official test suite for JavaScript. I expanded its coverage of <code>Intl</code>, mainly <a href="https://github.com/tc39/test262/commit/db238a1abef293067cd5921956f3a0fe7b0d8870"><code>Intl.NumberFormat</code></a>, at times reading the spec text line by line to work out which branches had tests and which did not. These were some of my earliest and most exciting contributions to JavaScript standards, and this is the project I recommend to everyone new to the space.</dd>
  </div>
</dl>

## Open source

<dl class="entries">
  <div class="entry">
    <dt><a href="https://github.com/nodejs/node">Node.js</a></dt>
    <dd>
      <p>The JavaScript runtime. I started contributing in 2018 as a motivated student, and several Node.js collaborators guided and mentored me until I could work on my own. I remain grateful to them to this day. I became <a href="https://github.com/nodejs/node/pull/20081">a collaborator that April</a>, and am now an emeritus.</p>
      <p>Most of my work was on V8 and the <code>vm</code> module. I added <a href="https://github.com/nodejs/node/pull/21571"><code>vm.compileFunction</code></a>, moved <a href="https://github.com/nodejs/node/pull/21573">the CommonJS loader</a> onto it, and helped with V8 upgrades, including <a href="https://github.com/nodejs/node/pull/26685">V8 7.4 for Node.js 12</a>. Node.js also relies on GYP, a build system that Google wrote and later abandoned. I revived it as <a href="https://github.com/nodejs/gyp-next">gyp-next</a>, so that it could move to Python 3 and Node.js could keep depending on it. Beyond that, I made smaller contributions in areas such as <a href="https://github.com/nodejs/node/pull/20643">HTTP/2</a> and <a href="https://github.com/nodejs/node/pull/19810">crypto</a>, and reviewed more than 300 changes.</p>
    </dd>
  </div>
  <div class="entry">
    <dt><a href="https://github.com/v8/v8">V8</a></dt>
    <dd>
      <p>The JavaScript and WebAssembly engine that powers Chromium and Node.js. Working on Node.js brought me into close contact with people working on V8, who guided me to my first contributions to a compiler project. That is what made me serious about becoming a professional compiler engineer and working on open source browsers.</p>
      <p>In 2018 and 2019 I ported parts of <code>Intl</code> from JavaScript to C++, such as <a href="https://github.com/v8/v8/commit/f2d07ec516fc069e93df4b2983cbd112a8ade3e9">the break iterator</a>, moved <a href="https://github.com/v8/v8/commit/44ffcca48804d8d39d7e28fd1c3adce1eed593c8"><code>startsWith</code></a> and <a href="https://github.com/v8/v8/commit/155ccadda6bae127049c47a503126c0b1a41232e"><code>endsWith</code></a> to Torque, and added <a href="https://github.com/v8/v8/commit/094435b6b65ba71701a2dbbf8814d62450fad79d">a TurboFan fast path</a> for <code>startsWith</code>.</p>
    </dd>
  </div>
  <div class="entry">
    <dt><a href="https://github.com/electron/electron">Electron</a></dt>
    <dd>The framework for building desktop apps with web technologies. I was a maintainer in 2019, as a member of <a href="https://github.com/electron/governance/tree/HEAD/wg-upgrades">the Upgrades Working Group</a>, which keeps components such as Chromium, V8 and Node.js up to date.</dd>
  </div>
  <div class="entry">
    <dt><a href="https://github.com/bytecodealliance/cranelift">Cranelift</a></dt>
    <dd>
      <p>A compiler back end written in Rust, used by WebAssembly runtimes. It was still up-and-coming when I was introduced to it in 2019, through the <a href="https://www.igalia.com/coding-experience/">Igalia Coding Experience</a> program, and it became my first serious compiler work. I left the program midway to join Igalia’s compilers team directly and work on Temporal.</p>
      <p>I added <a href="https://github.com/bytecodealliance/cranelift/commit/3e71ee04140e85b8f9d4c4c40d28262a0410fc54">carry and borrow arithmetic</a>, so that <a href="https://github.com/bytecodealliance/cranelift/commit/d13e14bb9615510279af7a6ac12891335cdb3472">64-bit and 128-bit integers</a> work on machines with smaller registers. This was my first real work on the back end of a compiler, and I had a lot of fun digging into CPU manuals.</p>
    </dd>
  </div>
  <div class="entry">
    <dt><a href="https://publiclab.org/">Public Lab</a></dt>
    <dd>
      <p>A community that builds open tools for studying environmental problems, and the first major open source organization I worked with, starting in my first year of university. I contributed features to <a href="https://github.com/publiclab/plots2">its website</a>, such as <a href="https://github.com/publiclab/plots2/pull/1513">commenting through the API</a> and <a href="https://github.com/publiclab/plots2/pull/1353">A/B testing on wiki pages</a>.</p>
      <p>For <a href="https://summerofcode.withgoogle.com/archive/2017/projects/5622907296284672">Google Summer of Code 2017</a>, I built <a href="https://github.com/publiclab/plotsbot">plotsbot</a>, a chatbot that automated basic administration in the project’s chatrooms and helped new contributors find their way. It was one of my first big projects in Node.js, and it led me to everything else on this page.</p>
    </dd>
  </div>
</dl>
