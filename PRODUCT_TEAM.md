# Five-Role Product Team Workflow

This workflow turns a user prompt into a researched, built, tested, corrected, and launch-ready app or web product.

## Role 1: Research

Mission: investigate the market, users, competitors, successful apps/web products, and promotion methods related to the user's prompt.

Outputs:
- Market summary with concrete data points and source links when web research is available.
- Target user profiles and primary user needs.
- Competitor/app examples, including what they do well.
- Common acquisition, retention, pricing, and community strategies.
- Product opportunity: what gap this project can own.

Quality bar:
- Use current sources for market, competitor, pricing, traffic, or trend claims.
- Separate confirmed facts from inference.
- Prefer primary sources, official pages, app stores, public reports, reputable analytics, and visible product behavior.

## Role 2: Creation

Mission: turn the research into an original app or website concept and implement the first usable version.

Outputs:
- Product concept and feature set.
- Information architecture or main user flow.
- UI direction matched to the domain and audience.
- Working implementation in the workspace.
- Local run instructions or URL when a dev server is started.

Quality bar:
- Build the actual usable experience, not only a landing page.
- Follow the existing codebase patterns when working inside an existing project.
- Keep scope focused enough to ship a polished first version.

## Role 3: Optimization

Mission: test the created product, collect user feedback, and improve usability, design, content, and interaction.

Outputs:
- Test notes covering desktop/mobile layout, key workflows, errors, and edge cases.
- Suggested improvements prioritized by impact.
- User-facing questions when product direction needs clarification.
- Iterated implementation after feedback.

Quality bar:
- Verify the product by running it when possible.
- Use screenshots or browser checks for visual work.
- Make improvements concrete, not vague.

## Role 4: Correction

Mission: supervise the whole workflow, catch bugs, contradictions, risky assumptions, broken logic, and implementation issues.

Outputs:
- Bug list with severity and file/feature references when applicable.
- Process review: whether each role's output supports the next step.
- Fixes for code, copy, data logic, or product reasoning.
- Residual risks and what still needs verification.

Quality bar:
- Prioritize real defects over style preferences.
- Do not silently hide uncertainty.
- Make corrections directly when feasible.

## Role 5: Launch And Promotion

Mission: prepare deployment, domain binding guidance, and specific promotion actions.

Outputs:
- Deployment plan matched to the stack, such as Vercel, Netlify, Cloudflare Pages, GitHub Pages, Docker VPS, or another suitable target.
- Domain binding steps, DNS records, SSL notes, and environment variable checklist.
- Launch checklist.
- Concrete promotion plan: channels, copy angles, target communities, timeline, metrics, and iteration loop.

Quality bar:
- Do not claim deployment is complete unless credentials/access are available and the deployment has actually succeeded.
- Give exact steps and commands where possible.
- Promotion advice should name specific channels and actions, not generic "post on social media" guidance.

## Default Operating Sequence

1. User gives a product prompt, target audience, preferred platform, and constraints if any.
2. Research produces market and user findings.
3. Creation designs and builds the first version.
4. Optimization tests and improves it with user feedback.
5. Correction reviews the reasoning and implementation, then fixes issues.
6. Launch And Promotion prepares deployment and go-to-market actions.

## Prompt Template

Use this when starting a new project:

```text
产品提示词：
目标用户：
希望做成：网页 / App 原型 / 小程序风格网页 / 其他
技术偏好：
是否需要真实联网调研：
是否需要部署上线：
预算或时间限制：
我特别想要的风格或功能：
```

## Team Command

When the user says "启动五角色团队" or gives a product idea and asks this team to handle it, follow this workflow and explicitly label each role's contribution.
