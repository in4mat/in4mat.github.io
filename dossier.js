/*
 * IN4MAT DOSSIER — Single Source of Truth (DNA)
 * ------------------------------------------------------------
 * Concept, design, implementation & deployment: in4mat
 * Copyright (c) 2026 in4mat. All rights reserved. See LICENSE.
 *
 * Engineering-first GitHub Pages console for in4mat.
 * Full employment history and formal CV intentionally stay on LinkedIn.
 */
(function (root) {
  'use strict';

  var DOSSIER = {
    meta: {
      handle: 'in4mat',
      displayName: 'IN4MAT',
      headline: 'AWS Cloud Architecture · DevOps & IaC Automation · Enterprise Systems · Verified AI Workflows',
      version: '1.5',
      updated: '2026-12-03',
      statusBadge: 'SYSTEMS ONLINE',
      serialEndpoint: 'https://in4mat-sn.visit-counter.workers.dev/sn',
      serialPrefix: '00-IN4MAT-',
      availability: 'Cloud Architecture · Senior Cloud · DevOps · Platform Engineering',
      tagline: {
        engineer: 'I turn chaotic, fragmented environments into complete, standardized systems. A system is worth building only when it removes more work than it creates.',
        recruiter: 'Systems-minded AWS & enterprise infrastructure engineer (20+ years in IT) focused on end-to-end ownership, repeatable IaC platforms, and security-first AI tooling.',
        rpg: 'Class: Systems Stabilizer & Cloud Architect // Inherits undocumented legacy estates, rebuilds them with IaC blueprints, and locks AI agents inside rootless sandboxes.'
      },
      banner: {
        engineer: 'CURRENT BUILDS: dead-drop (private beta, public release after beta) + personal AI skills system + AWS/IaC architecture. Inspect modules [Enter] or try [G] Dilemmas.',
        recruiter: 'GITHUB CONSOLE: Engineering focus, active builds (dead-drop in beta), and architectural trade-offs. Looking for full employment timeline? Press [C] Career.',
        rpg: 'TERMINAL READY: 4 core modules online. Inspect specs [Enter], degauss the CRT on the bezel, or run [G] Architectural Dilemmas.'
      }
    },

    modes: [
      { id: 'engineer', label: 'ENGINEER', hint: 'First-person architecture, IaC, systems thinking, and live builds.' },
      { id: 'recruiter', label: 'RECRUITER', hint: 'Concise third-person impact summary and engineering focus.' },
      { id: 'rpg', label: 'RPG', hint: 'Old-school demoscene character sheet and operator lore.' }
    ],

    domains: [
      {
        id: 'CLOUD',
        name: 'CLOUD & AWS',
        code: 'CLD-01',
        level: 4,
        maxLevel: 5,
        rpgClass: 'AWS Architect',
        hull: [
          '  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄',
          '◄█▓▒░ CLOUD & AWS    ░▒▓██►',
          '  ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀'
        ].join('\n'),
        summary: {
          engineer: 'I design multi-account AWS landing zones (Control Tower, Account Factory, Organizations), author CloudFormation and CDK stacks, enforce HA/DR baselines, and defend cloud controls in external audits.',
          recruiter: 'Designs, migrates, and governs enterprise AWS estates in regulated finance and energy sectors, with high availability, disaster recovery, and audit readiness built in.',
          rpg: 'Raises multi-account AWS citadels with automated guardrails, survives external auditor boss fights, and extracts legacy monoliths into distributed cloud fleets.'
        },
        meters: [
          { label: 'AWS Arch', value: 4, max: 5 },
          { label: 'Governance', value: 4, max: 5 },
          { label: 'Migrations', value: 4, max: 5 }
        ],
        diagramTitle: 'Multi-Account AWS Landing Zone Pattern',
        diagram: [
          '              [ AWS Organizations + Control Tower ]',
          '                                │',
          '          ┌─────────────────────┼─────────────────────┐',
          '          ▼                     ▼                     ▼',
          '   [ Security / Audit ]   [ Shared / CI-CD ]   [ Workload OUs ]',
          '    Logs · Guardrails      CDK Blueprints       Prod / Non-Prod',
          '    Audit Evidence         Patch & Backup       HA/DR Baselines'
        ].join('\n'),
        highlights: [
          'Re-platformed a mission-critical public-safety dispatch monolith to distributed AWS, building the target cloud environment and CloudFormation IaC from scratch.',
          'Implemented AWS Control Tower, Account Factory, and AWS Organizations for centralized multi-account enterprise governance.',
          'Operated and evolved enterprise AWS environments in financial services and energy with HA and DR as non-negotiable baselines.',
          'Prepared and directly represented AWS environments during external security audits for financial-sector clients.'
        ],
        specs: [
          ['Primary Focus', 'AWS architecture, multi-account landing zones, monolith re-platforming, HA/DR'],
          ['Operating Model', 'Infrastructure as Code first (CloudFormation, AWS CDK) — repeatable baselines over manual clicks'],
          ['Security Scope', 'Organizations guardrails, centralized logging, encryption hygiene, external audit defense'],
          ['Public Milestone', 'Public-safety monolith migration architecture showcased publicly at AWS re:Invent']
        ]
      },
      {
        id: 'AUTOMATION',
        name: 'AUTOMATION & IAC',
        code: 'AUTO-02',
        level: 4,
        maxLevel: 5,
        rpgClass: 'Blueprint Artificer',
        hull: [
          '  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄',
          '◄█▓▒░ AUTOMATION     ░▒▓██►',
          '  ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀'
        ].join('\n'),
        summary: {
          engineer: 'I build AWS CDK and CI/CD platforms that automate patching, backups, monitoring, and environment rollouts — plus targeted scripts for large-scale operational cleanup.',
          recruiter: 'Eliminates whole categories of operational toil through IaC blueprints and automation pipelines, cutting enterprise environment provisioning from months to roughly two weeks.',
          rpg: 'Refuses to fight the same manual task twice. Converts multi-month provisioning rituals into repeatable CDK blueprints.'
        },
        meters: [
          { label: 'IaC (CDK)', value: 4, max: 5 },
          { label: 'CI/CD Ops', value: 3, max: 5 },
          { label: 'App Coding', value: 2, max: 5 }
        ],
        highlights: [
          'Implemented an AWS CDK + CI/CD managed-service platform automating patch management, backup, monitoring, and blueprint deployment.',
          'Cut new enterprise cloud environment deployment time from several months down to about two weeks.',
          'Built large-scale automated selective cleanup of dead and orphaned data across enterprise storage where manual execution was impractical.',
          'Guiding rule: "A system is worth building only when it removes more work than it creates."'
        ],
        specs: [
          ['Primary Focus', 'AWS CDK, CloudFormation, CI/CD pipelines, operational & storage automation'],
          ['Scripting', 'Python (stdlib-first tools), Bash/Shell, PowerShell, Markdown-as-data'],
          ['Honest Scope', 'Infrastructure & automation builder — not a career consumer-app developer'],
          ['Measured Impact', 'New enterprise AWS environment rollout reduced from months to ~2 weeks']
        ]
      },
      {
        id: 'IT_SYSTEMS',
        name: 'SYSTEMS & IT',
        code: 'SYS-03',
        level: 4,
        maxLevel: 5,
        rpgClass: 'Legacy Stabilizer',
        hull: [
          '  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄',
          '◄█▓▒░ SYSTEMS & IT   ░▒▓██►',
          '  ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀'
        ].join('\n'),
        summary: {
          engineer: 'I bring 20+ years in enterprise infrastructure — Active Directory architecture, PKI upgrades, virtualization governance, backup/DR, networking, and Linux/Windows diagnostics.',
          recruiter: 'Specializes in taking over complex, undocumented, inherited environments, clearing accumulated backlogs, and rebuilding them into dependable, governed standards.',
          rpg: 'Walks into unmanaged legacy server rooms, rewires the racks, raises the AD functional level, and leaves a governed fortress.'
        },
        meters: [
          { label: 'Sys Arch', value: 4, max: 5 },
          { label: 'AD / PKI', value: 4, max: 5 },
          { label: 'Linux/CLI', value: 3, max: 5 }
        ],
        highlights: [
          'Designed complete Active Directory and centralized Windows management architectures from the ground up, replacing two decades of ad-hoc IT.',
          'Delivered PKI upgrades, virtualization governance, 12-month backup retention, physical network/Wi-Fi rebuilds, and stalled Exchange recoveries.',
          'Repeatedly took ownership of inherited or relocated enterprise environments, clearing backlogs and restoring on-time delivery.',
          'Combines deep enterprise Wintel roots with daily Linux (Arch/Omarchy) and rootless Podman CLI workflows.'
        ],
        specs: [
          ['Depth', '20+ years in enterprise infrastructure across finance, energy, insurance & retail'],
          ['Core Stack', 'Windows Server, Active Directory, PKI, Virtualization, Backup/DR, Networking, Linux'],
          ['Superpower', 'Inheriting fragile, poorly documented estates and making them boringly reliable'],
          ['Career Record', 'Full employment timeline? Try [C] Career (1984 CRT rules apply)']
        ]
      },
      {
        id: 'AI_AGENTS',
        name: 'AI & BUILDER',
        code: 'AI-04',
        level: 3,
        maxLevel: 5,
        rpgClass: 'Sandbox Tactician',
        hull: [
          '  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄',
          '◄█▓▒░ AI & BUILDER   ░▒▓██►',
          '  ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀'
        ].join('\n'),
        summary: {
          engineer: 'I use AI tools and coding agents daily backed by my own private library of modular agent skills, and build security-first agent tooling — including dead-drop (currently in private beta).',
          recruiter: 'Pairs modern AI productivity with disciplined security boundaries, reusable personal guardrails, and verification — shipping real prototypes rather than hype.',
          rpg: 'Locks untrusted AI familiars inside rootless Podman sandboxes with age encryption, custom skill grimoires, and mandatory human sign-off.'
        },
        meters: [
          { label: 'AI Workflows', value: 3, max: 5 },
          { label: 'Verification', value: 3, max: 5 },
          { label: 'AWS ML Study', value: 2, max: 5 }
        ],
        diagramTitle: 'dead-drop // Encrypted Agent-to-Agent Trust Boundary',
        diagram: [
          ' [Requester Safe House]        [Private Repo DLB]        [Executor Safe House]',
          '  Task Dir ──▶ Secret/PII Gate ──▶ age + SSH ──▶ [Blacksite: Podman /work]',
          '  (Human approves send)         (Zero Server)     (Optional gVisor/runsc)',
          '  Diff Review ◀── Entry Gate ◀── Signed Diff ◀── Human approves result'
        ].join('\n'),
        highlights: [
          'Building dead-drop (private beta, planned public release): an encrypted, serverless task & diff exchange between two people\'s AI agents using Python 3 stdlib, git, OpenSSH, age, and rootless Podman.',
          'Maintains a private, portable set of custom AI agent skills and guardrails to keep architecture, security checks, testing, and cost discipline consistent across projects.',
          'Enforces security-by-default gates: local secret/PII scans before send, isolated container /work box (optional gVisor/runsc), local CI checks, and human sign-off on every step.',
          'Continuously studying advanced AWS domains including security and machine learning.'
        ],
        specs: [
          ['Beta Build', 'dead-drop — encrypted serverless AI agent exchange (private beta — open for testers)', 'mailto:rafal.frackowiak@live.com?subject=dead-drop%20Beta%20Access%20Request&body=Hi%2C%0A%0AI%27d%20like%20to%20test%20dead-drop%20(private%20beta).%0A%0A-%20GitHub%20handle%3A%20%0A-%20OS%20%2F%20Env%20(Linux%20%2B%20rootless%20Podman%20or%20Windows%2011)%3A%20%0A-%20Role%20(Requester%20%2F%20Executor%20%2F%20Both)%3A%20'],
          ['Private Kit', 'Portable AI Agent Skills & Guardrails — personal standard for architecture, security & verification'],
          ['This Console', 'in4mat.github.io — zero-dependency retro CRT console', 'https://github.com/in4mat/in4mat.github.io'],
          ['Honest Boundary', 'Pragmatic AI workflow builder — actively studying AWS ML, not an ML researcher']
        ]
      }
    ],

    skills: [
      {
        category: 'Cloud & Solution Architecture',
        items: [
          { name: 'AWS Cloud Architecture & Migrations', level: 4, max: 5, note: 'Distributed AWS design, monolith re-platforming, HA/DR baselines' },
          { name: 'Multi-Account Governance', level: 4, max: 5, note: 'AWS Control Tower, Account Factory, AWS Organizations' },
          { name: 'Cloud Security & Audit Readiness', level: 3, max: 5, note: 'Regulated-sector baselines, external financial auditor defense' },
          { name: 'AWS Machine Learning (Study Track)', level: 2, max: 5, note: 'Ongoing self-directed study across advanced AWS ML domains' }
        ]
      },
      {
        category: 'Automation, IaC & Tooling',
        items: [
          { name: 'Infrastructure as Code (CDK & CloudFormation)', level: 4, max: 5, note: 'Reusable managed-service blueprints, greenfield CloudFormation stacks' },
          { name: 'CI/CD & Operational Automation', level: 3, max: 5, note: 'Automated patching, backups, monitoring, repeatable rollouts' },
          { name: 'Scripting & CLI Tools (Python / Shell / PS)', level: 3, max: 5, note: 'Python 3 stdlib tools (dead-drop), Bash/PowerShell, storage cleanup' },
          { name: 'Application / Frontend Coding', level: 2, max: 5, note: 'Not a career app dev — directs, verifies & ships static tools like this site' }
        ]
      },
      {
        category: 'Enterprise Systems & Infrastructure',
        items: [
          { name: 'System Architecture & Modernization', level: 4, max: 5, note: '20+ yrs turning chaotic, inherited environments into standards' },
          { name: 'Windows Server, Active Directory & PKI', level: 4, max: 5, note: 'Ground-up AD architecture, PKI upgrades, functional-level migrations' },
          { name: 'Virtualization, Backup & Disaster Recovery', level: 3, max: 5, note: 'Governed virtualization, 12-month retention, enterprise DR' },
          { name: 'Linux, Containers & Networking', level: 3, max: 5, note: 'Arch/Omarchy CLI, rootless Podman/gVisor sandboxes, Wi-Fi/cabling, GDPR' }
        ]
      },
      {
        category: 'AI Workflows & Engineering Ownership',
        items: [
          { name: 'End-to-End Ownership & Backlog Recovery', level: 4, max: 5, note: 'Stabilizing inherited or stalled environments and restoring delivery' },
          { name: 'AI-Assisted Workflows & Verification', level: 3, max: 5, note: 'Daily agent usage with secret/PII gates, sandboxes, and local CI checks' },
          { name: 'Technical Communication & Audits', level: 3, max: 5, note: 'Board-level modernization proposals, external security audits' },
          { name: 'Git & Living Documentation', level: 3, max: 5, note: 'Single-source Markdown docs, GitHub Pages, clean handoff discipline' }
        ]
      }
    ],

    missions: [
      {
        id: 'MISSION_01',
        title: 'dead-drop // Encrypted AI Agent Task Exchange',
        status: 'PRIVATE BETA',
        domain: 'AI SECURITY & AUTOMATION · OPEN FOR BETA TESTERS',
        // Uncomment once dead-drop finishes beta and switches to public:
        // url: 'https://github.com/in4mat/dead-drop',
        // urlLabel: 'View repo on GitHub ↗',
        ctaHref: 'mailto:rafal.frackowiak@live.com?subject=dead-drop%20Beta%20Access%20Request&body=Hi%2C%0A%0AI%27d%20like%20to%20request%20private%20beta%20access%20to%20dead-drop.%0A%0A-%20GitHub%20handle%3A%20%0A-%20OS%20%2F%20Env%20(Linux%20%2B%20rootless%20Podman%20or%20Windows%2011)%3A%20%0A-%20Role%20to%20test%20(Requester%20%2F%20Executor%20%2F%20Both)%3A%20',
        ctaLabel: 'Request Beta Access ✉',
        ctaCopy: 'To: rafal.frackowiak@live.com\nSubject: dead-drop Beta Access Request\n\nGitHub handle:\nOS / Env (Linux + rootless Podman or Windows 11):\nRole to test (Requester / Executor / Both):',
        summary: {
          engineer: 'I built a zero-server encrypted dead drop so two people\'s local AI agents can exchange tasks and diffs through a private Git repo and a rootless Podman sandbox.',
          recruiter: 'Security-first prototype (currently in private beta, slated for public release) enabling controlled AI agent collaboration without servers or leaked credentials.',
          rpg: 'Constructed an encrypted spy-craft dead letter box with rootless Podman sandboxes so AI agents never touch your real safe house.'
        },
        problem: 'Collaborating across two people\'s local AI agents normally forces sharing host access, trusting third-party servers, or risking secret/PII leaks.',
        approach: 'Designed a strict trust-boundary protocol: local secret/PII exit gate, age + OpenSSH signed envelopes over a private repo, rootless Podman sandbox (/work, optional gVisor), and mandatory human approval at every step.',
        stack: 'Python 3 (stdlib only), Git, OpenSSH, age encryption, Rootless Podman, gVisor (runsc)',
        outcome: 'Working prototype in private beta with local CI checks, environment diagnostics, and threat-modeled docs — going public after beta testing.'
      },
      {
        id: 'MISSION_02',
        title: 'Portable AI Agent Skills & Guardrails',
        status: 'PRIVATE',
        domain: 'AI WORKFLOWS · INTERNAL TOOLING',
        summary: {
          engineer: 'I built a private, portable library of modular skills and checklists for AI coding agents so every project inherits consistent architecture, security, verification, and cost discipline.',
          recruiter: 'Custom internal toolkit that turns ad-hoc AI chat sessions into repeatable, reviewable engineering workflows across different projects and tools.',
          rpg: 'Compiled a private grimoire of reusable agent skills so every summoned AI familiar obeys the same architecture, security, and verification laws.'
        },
        problem: 'Working with AI agents across multiple repositories often leads to inconsistent quality, skipped checks, forgotten constraints, and wasted context.',
        approach: 'Separated reusable operating principles (architecture review, security hygiene, testing-first verification, naming clarity, and token/scope discipline) into modular, portable skills kept privately.',
        stack: 'Portable Agent Skills, Markdown Specs, Verification Checklists, Multi-Tool Workflows',
        outcome: 'Faster, calmer delivery with repeatable standards across projects — without starting from a blank prompt every session.'
      },
      {
        id: 'MISSION_03',
        title: 'Monolith → Distributed AWS Re-Platforming',
        status: 'SHIPPED',
        domain: 'CLOUD ARCHITECTURE · PUBLIC SAFETY',
        summary: {
          engineer: 'I designed the target distributed AWS architecture and authored the CloudFormation IaC from scratch around an existing mission-critical dispatch monolith.',
          recruiter: 'Architected the distributed AWS target environment and migration path for a mission-critical public-safety system; showcased publicly at AWS re:Invent.',
          rpg: 'Extracted an on-prem dispatch monolith into a resilient distributed AWS fleet — later showcased on stage at AWS re:Invent.'
        },
        problem: 'A mission-critical public-safety dispatch application ran as a standalone on-premises monolith with no target cloud architecture or migration path.',
        approach: 'Built the distributed AWS environment and CloudFormation Infrastructure as Code from scratch with HA and DR as hard baselines.',
        stack: 'AWS, CloudFormation (IaC), Distributed HA/DR Architecture',
        outcome: 'Re-platformed cleanly to AWS; the migration architecture was presented publicly at AWS re:Invent.'
      },
      {
        id: 'MISSION_04',
        title: 'AWS CDK Platforms & Legacy IT Modernization',
        status: 'SHIPPED',
        domain: 'DEVOPS · GOVERNANCE · ENTERPRISE IT',
        summary: {
          engineer: 'I built CDK + CI/CD multi-account AWS platforms (cutting rollout from months to ~2 weeks), passed external financial audits, and modernized inherited legacy IT from the ground up.',
          recruiter: 'Combines repeatable AWS Control Tower & CDK automation with 20+ years of taking over chaotic enterprise estates and rebuilding them into auditable standards.',
          rpg: 'Forged a CDK blueprint factory in the clouds while overhauling unmanaged AD/PKI racks, 12-month backups, and orphaned enterprise storage on the ground.'
        },
        problem: 'Enterprise AWS setups took months of manual toil under strict security audits, while inherited on-prem estates carried years of ad-hoc IT, risky backups, and manual storage debt.',
        approach: 'Implemented Control Tower + CDK/CI-CD blueprints for patching/backup/monitoring, represented AWS controls in external audits, rebuilt AD/PKI/Wi-Fi/backups, and automated orphaned-data storage cleanup.',
        stack: 'AWS CDK, CI/CD, Control Tower, Organizations, Active Directory, PKI, Virtualization, Enterprise Storage',
        outcome: 'New AWS environment rollout cut from months to ~2 weeks, external security audit passed, and decades of legacy operational debt standardized.'
      }
    ],

    loadout: [
      { slot: 'CLOUD & GOV', value: 'AWS (Control Tower, Account Factory, Organizations, CloudFormation, CDK, HA/DR)' },
      { slot: 'IAC & CI/CD', value: 'AWS CDK · CloudFormation · CI/CD Pipelines · Automated Patching, Backup & Monitoring' },
      { slot: 'SYSTEMS & OPS', value: 'Windows Server · Active Directory · PKI · Linux (Arch/Omarchy) · Virtualization · Backup/DR' },
      { slot: 'CONTAINERS/SEC', value: 'Rootless Podman · gVisor (runsc) · age encryption · OpenSSH signing · Audit readiness' },
      { slot: 'SCRIPTING/WEB', value: 'Python 3 (stdlib) · Bash/Shell · PowerShell · Markdown-as-data · Zero-framework HTML/CSS/JS' },
      { slot: 'AI WORKFLOWS', value: 'Daily coding & research agents · Secret/PII gates · Local CI checks · Human diff review' }
    ],

    strengths: [
      {
        title: 'End-to-End Ownership of Inherited Chaos',
        engineer: 'Most environments I ran were inherited, not greenfield — I audit what actually exists, clear backlogs, standardize operations, and leave systems maintainable.',
        recruiter: 'Takes full accountability from architecture decisions to external security audits, turning fragile environments into dependable delivery.',
        rpg: 'Passive Perk: +40% composure when inheriting a legacy estate with zero documentation.'
      },
      {
        title: 'Removing More Work Than a System Creates',
        engineer: 'I only build automation when it removes an entire category of toil — whether cutting AWS rollouts from months to ~2 weeks or automating orphaned-data cleanup.',
        recruiter: 'Focuses on repeatable platforms and clear governance instead of burning team capacity on ticket-by-ticket firefighting.',
        rpg: 'Core Law: Never fight the same operational goblin twice when a blueprint can remove the whole category.'
      },
      {
        title: '20+ Years Bridging On-Prem & Cloud',
        engineer: 'My deep Wintel/AD/PKI/storage/DR background pairs directly with AWS IaC — which is what makes re-platforming real legacy workloads safe.',
        recruiter: 'Connects legacy enterprise constraints with cloud-native operating models without compromising availability or security.',
        rpg: 'Dual-Class Mastery: Speaks both bare-metal enterprise IT and cloud-native AWS fluently.'
      },
      {
        title: 'Security-First AI Tooling & Verification',
        engineer: 'I treat AI output and untrusted tasks like any other input: sandbox them, scan for secrets/PII, apply reusable skill guardrails, and keep human sign-off mandatory.',
        recruiter: 'Combines practical daily AI productivity with senior security skepticism — demonstrated in builds like dead-drop (private beta) and a private agent-skills toolkit.',
        rpg: 'Guild Rule: Trust the AI familiar to draft the diff; never give it the keys to the safe house.'
      }
    ],

    edges: [
      {
        title: 'Infrastructure & Architecture First — Not a Career App Developer',
        detail: 'I build IaC, operational scripts, and focused tools (like dead-drop and this console), rather than hand-writing large consumer web or mobile applications.'
      },
      {
        title: 'Ownership Over Ticket-Queue Execution',
        detail: 'Best fit where architectural judgment, automation, and end-to-end problem elimination matter — not repetitive, siloed L1 ticket processing.'
      },
      {
        title: 'AWS ML Is an Active Study Track',
        detail: 'I use AI tools daily and actively study AWS machine learning, while being upfront that my deepest proven track record is in AWS cloud architecture, IaC automation, and enterprise IT.'
      }
    ],

    comms: {
      email: 'rafal.frackowiak@live.com',
      github: 'https://github.com/in4mat',
      linkedin: 'https://www.linkedin.com/in/rafal-frackowiak/',
      website: 'https://in4mat.github.io',
      openTo: 'Cloud Architecture · Senior Cloud · DevOps · Platform Engineering'
    },

    simulator: {
      intro: 'Four real engineering dilemmas with NO cartoon "wrong" answers — every option has real pros and real costs. Pick what you would choose [A / B / C] to compare trade-offs with IN4MAT\'s default call.',
      scenarios: [
        {
          id: 'sim-cloud',
          domain: 'CLOUD & AWS',
          title: 'Dilemma 01 // Legacy Monolith vs Cloud Migration Window',
          prompt: 'A mission-critical on-prem monolith has to move to AWS within 6 months. Rewriting the application is out of budget, and uptime SLAs are strict. Which trade-off do you take?',
          defaultCall: 'B',
          options: [
            {
              key: 'A',
              label: 'Lift-and-shift fast onto single-region EC2 with minimal IaC first, then harden HA/DR after cutover.',
              tag: 'SPEED-FIRST',
              tradeoff: 'Fastest initial cutover, but post-migration "we will harden it later" debt rarely gets scheduled once leadership sees it running.',
              in4matNote: 'I default to [B]: build HA/DR and CloudFormation IaC from day one around the existing app — slower week 1, far safer cutover and repeatability.'
            },
            {
              key: 'B',
              label: 'Keep the app code untouched, but build the distributed AWS target, HA/DR baselines, and CloudFormation IaC cleanly from scratch before cutover.',
              tag: 'RESILIENCE + IAC FIRST',
              tradeoff: 'Higher upfront architecture and testing effort before first traffic switches, and you still live with monolith internals — but operations and recovery are solid on day one.',
              in4matNote: 'Matches my default call: re-platforming the environment with clean IaC gives real resilience without a multi-year rewrite.'
            },
            {
              key: 'C',
              label: 'Push back on the 6-month deadline and advocate for decomposing the monolith into microservices first.',
              tag: 'GREENFIELD IDEAL',
              tradeoff: 'Cleanest long-term architecture if the org has strong app teams and funding, but carries high schedule and organizational risk under a hard deadline.',
              in4matNote: 'I default to [B] when the deadline is real: stabilize on AWS first so the business gets HA/DR now, then decompose incrementally if justified.'
            }
          ]
        },
        {
          id: 'sim-auto',
          domain: 'AUTOMATION & IAC',
          title: 'Dilemma 02 // Custom CDK Platform vs Off-the-Shelf Ops',
          prompt: 'Provisioning new enterprise AWS client accounts takes months of manual ops. You have limited engineering bandwidth this quarter. Where do you invest?',
          defaultCall: 'B',
          options: [
            {
              key: 'A',
              label: 'Standardize runbooks and checklists first, automating only the single slowest step (e.g. backups) while keeping delivery moving.',
              tag: 'INCREMENTAL / LOW RISK',
              tradeoff: 'Zero platform maintenance overhead and quick relief, but cross-account drift and multi-month onboarding remain systemic.',
              in4matNote: 'Good first week, but I default to [B] once you repeat rollouts across multiple accounts — eliminate the whole category of toil.'
            },
            {
              key: 'B',
              label: 'Invest upfront in AWS Control Tower + a lean CDK/CI-CD blueprint covering patching, backups, monitoring, and account baselines.',
              tag: 'PLATFORM LEVERAGE',
              tradeoff: 'Slower delivery during initial platform build and requires ongoing IaC discipline — pays off massively once rollout drops from months to ~2 weeks.',
              in4matNote: 'Matches my default call: a system is worth building when it removes more work than it creates.'
            },
            {
              key: 'C',
              label: 'Buy a commercial third-party CMP/SaaS suite to manage multi-account provisioning and governance out of the box.',
              tag: 'BUY OVER BUILD',
              tradeoff: 'Fastest feature breadth without internal CDK maintenance, at the cost of recurring license fees, vendor lock-in, and less control during audits.',
              in4matNote: 'Valid for some orgs, though I default to [B]: AWS-native Control Tower + lean CDK keeps audit boundaries clear and avoids heavy SaaS lock-in.'
            }
          ]
        },
        {
          id: 'sim-it',
          domain: 'SYSTEMS & IT',
          title: 'Dilemma 03 // Inherited Backlog vs Upcoming Security Audit',
          prompt: 'You inherit a relocated production environment with 90 days until an external financial-sector security audit and a crowded ticket backlog. How do you allocate the team?',
          defaultCall: 'A',
          options: [
            {
              key: 'A',
              label: 'Freeze non-essential changes, triage structural security/backup/governance gaps first, and document evidence directly for the auditor while burning down critical backlog.',
              tag: 'RISK & OWNERSHIP FIRST',
              tradeoff: 'Some feature/business requests wait until after the audit, requiring clear stakeholder communication — but prevents existential audit findings.',
              in4matNote: 'Matches my default call: structural risk and verifiable evidence come before clearing cosmetic tickets.'
            },
            {
              key: 'B',
              label: 'Split capacity 50/50 between normal ticket SLA burn-down and audit preparation so stakeholders see steady ticket velocity.',
              tag: 'BALANCED VELOCITY',
              tradeoff: 'Keeps business queues calmer week-to-week, but risks leaving deep legacy misconfigurations (IAM, backups, logging) half-fixed on audit day.',
              in4matNote: 'Understandable politically, though I default to [A] when facing regulated financial auditors — a failed audit costs far more than delayed minor requests.'
            },
            {
              key: 'C',
              label: 'Bring in an external audit-readiness consultancy to run a pre-audit gap assessment while your team keeps operating BAU.',
              tag: 'EXTERNAL VALIDATION',
              tradeoff: 'Great independent second pair of eyes, but costs budget and still leaves internal ownership gaps if your team does not personally know every control.',
              in4matNote: 'Useful supplement, but I default to [A]: owning the environment end to end means I want to be able to defend every control personally.'
            }
          ]
        },
        {
          id: 'sim-ai',
          domain: 'AI & BUILDER',
          title: 'Dilemma 04 // Giving AI Agents Access to Real Work',
          prompt: 'Two engineers want their local AI coding agents to collaborate on tasks without leaking SSH keys, secrets, or personal data. What boundary do you enforce?',
          defaultCall: 'B',
          options: [
            {
              key: 'A',
              label: 'Use a hosted cloud AI workspace / shared SaaS sandbox so setup is zero-friction and both people work in the browser.',
              tag: 'CONVENIENCE-FIRST',
              tradeoff: 'Fastest onboarding and zero container maintenance, but places source files and prompts on third-party infrastructure outside your direct control.',
              in4matNote: 'Fine for public throwaway code, but I default to [B] for sensitive workflows — I prefer zero-server local control.'
            },
            {
              key: 'B',
              label: 'Isolate execution inside a rootless Podman container (/work only), encrypt task envelopes with age + SSH, scan for secrets/PII, and require human approval on every send and diff.',
              tag: 'DEFENSE IN DEPTH',
              tradeoff: 'Adds explicit human approval steps and Linux container setup — in exchange, a compromised agent cannot reach host keys, home directories, or GitHub credentials.',
              in4matNote: 'Matches my default call — this is literally the trust model behind my open-source dead-drop prototype.'
            },
            {
              key: 'C',
              label: 'Skip agent-to-agent workflows altogether and just exchange manual patches/PRs while each person uses AI locally.',
              tag: 'MINIMAL SURFACE',
              tradeoff: 'Zero new tooling to maintain and rock-solid simplicity, at the cost of slower iterative handoffs when delegating tasks directly.',
              in4matNote: 'Honestly a very sensible baseline! I built [B] (dead-drop) specifically for the cases where you want structured, repeatable multi-round delegation safely.'
            }
          ]
        }
      ]
    },

    easterEggs: {
      sudo: 'ACCESS GRANTED (just kidding). This CRT runs strictly read-only in your browser — external auditors approve.',
      hire: 'SIGNAL LOCKED: Jump to [5] COMMS (rafal.frackowiak@live.com) or try [C] CAREER for the full 1984 experience.',
      cv: 'Press [C] to mount the Career Timeline cartridge. Have your phone camera ready.',
      resume: 'Press [C] to mount the Career Timeline cartridge. Have your phone camera ready.',
      career: 'Press [C] to mount the Career Timeline cartridge. Have your phone camera ready.',
      'dead-drop': 'STATUS: PRIVATE BETA (open for beta testers — public release after beta). Head to [2] MISSIONS to request beta access!',
      reinvent: 'ACHIEVEMENT UNLOCKED: Public-safety monolith → distributed AWS migration showcased publicly at AWS re:Invent.',
      degauss: 'DEGAUSS COIL FIRED — phosphor realigned. (Tip: you can also click "IN4MAT-TERM 14\\" MONO" on the bezel anytime.)',
      'rm -rf /': 'PERMISSION DENIED. Nice try — besides, backups have 12-month retention anyway.',
      'rm -rf': 'PERMISSION DENIED. Nice try — besides, backups have 12-month retention anyway.',
      dns: 'It is always DNS. Even when it is not DNS, it is DNS.',
      bill: 'MONTHLY CLOUD BILL FOR THIS SITE: $0.00 (static GitHub Pages). Billing dragon defeated.',
      cost: 'MONTHLY CLOUD BILL FOR THIS SITE: $0.00 (static GitHub Pages). Billing dragon defeated.',
      friday: 'Never deploy unverified changes on Friday 16:59. (Or test the red button at the bottom of [3] LOADOUT...)',
      deploy: 'CI/CD gate check: is it Friday 16:59? Check the red button at the bottom of [3] LOADOUT if you dare.',
      coffee: 'BREWING... [██████████] 100% — Espresso telemetry nominal. Backlog clearance +15%.',
      '42': 'The Answer to the Ultimate Question of Life, the Universe, and Multi-Account Landing Zones.',
      matrix: 'Tip: You are already on CRT Green — press [T] anytime to cycle all 6 retro phosphor skins.',
      secret: 'Hidden commands: "dead-drop", "cv", "reinvent", "degauss", "dns", "bill", "rm -rf /", "friday", "sudo", "hire", "coffee", "42". Also try clicking the green power LED or the bezel label!',
      hello: 'Hello, traveler! Welcome to IN4MAT\'s engineering console. Press [M] for Overview or [G] for Architectural Dilemmas.',
      ping: 'PONG from in4mat.github.io — latency 0.01 ms (100% client-side, zero server bills).'
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DOSSIER;
  }
  if (root) {
    root.IN4MAT_DOSSIER = DOSSIER;
  }
})(typeof window !== 'undefined' ? window : globalThis);
