export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "site-walkthrough",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Walk the founder and advisor paths",
    "ko": "대표·어드바이저 흐름 둘러보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Read the homepage and the contact form as both audiences.",
      "Note the words The Advisory uses for its four step process."
    ],
    "stepsKo": [
      "홈페이지와 문의 양식을 두 독자 눈으로 읽습니다.",
      "네 단계 안내에 쓰인 표현을 적어 둡니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 7,
    "end": 84,
    "kind": "monitoring",
    "en": "Run the weekly growth review",
    "ko": "주간 성장 리뷰 운영",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Check submissions, replies and calls against last week.",
      "Write the one decision the coming week needs to test."
    ],
    "stepsKo": [
      "지난주 대비 제출, 회신, 예약 통화를 확인합니다.",
      "다음 주에 검증할 결정 한 가지를 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "method-memo",
    "phase": 0,
    "start": 1,
    "end": 3,
    "kind": "planning",
    "en": "Write your method memo",
    "ko": "내 방식 한 장 정리",
    "channels": [
      "docs"
    ],
    "steps": [
      "Name the one channel you know best and why it fits.",
      "Outline how you would apply it to a new initiative."
    ],
    "stepsKo": [
      "가장 자신 있는 채널 하나와 맞는 이유를 적습니다.",
      "새 이니셔티브에 어떻게 적용할지 짧게 그립니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "funnel-baseline",
    "phase": 0,
    "start": 2,
    "end": 6,
    "kind": "analytics",
    "en": "Baseline the funnel events",
    "ko": "퍼널 이벤트 기준선 잡기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Map Plausible clicks to submission and booked call events.",
      "Record this week's counts as the day one baseline."
    ],
    "stepsKo": [
      "사이트 클릭을 제출과 예약 통화로 이어 봅니다.",
      "이번 주 수치를 1일차 기준선으로 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "site-walkthrough"
    ]
  },
  {
    "id": "linkedin-loop",
    "phase": 1,
    "start": 9,
    "end": 88,
    "kind": "growth",
    "en": "Run the weekly LinkedIn loop",
    "ko": "링크드인 주간 루틴 운영",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Post three times and send twenty targeted invites a week.",
      "End each post with one clear ask to start a conversation."
    ],
    "stepsKo": [
      "주 3회 게시하고 타깃 초대를 20건 보냅니다.",
      "모든 글을 대화 시작으로 마무리합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "reach-inventory",
      "method-memo"
    ],
    "repeatEvery": 7
  },
  {
    "id": "index-gate",
    "phase": 0,
    "start": 4,
    "end": 9,
    "kind": "building",
    "en": "Unblock the site for search",
    "ko": "검색 색인 막힌 설정 풀기",
    "channels": [
      "github",
      "searchconsole"
    ],
    "steps": [
      "Preview robots.txt blocks crawlers and pages carry noindex.",
      "Agree the launch domain and submit a clean sitemap."
    ],
    "stepsKo": [
      "미리보기 설정이 크롤러를 막고 페이지도 색인을 거부합니다.",
      "공개 도메인을 정하고 새 사이트맵을 제출합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "site-walkthrough"
    ]
  },
  {
    "id": "outbound-sequences",
    "phase": 1,
    "start": 13,
    "end": 27,
    "kind": "campaign",
    "en": "Launch targeted founder outbound",
    "ko": "대표 대상 아웃바운드 발송",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Send fifty short personal emails a week to matched founders.",
      "Keep one ask per email and reply within two days."
    ],
    "stepsKo": [
      "맞는 대표 50명에게 매주 짧은 개인 메일을 보냅니다.",
      "메일마다 부탁은 하나만, 이틀 안에 답합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-map",
      "reach-inventory"
    ]
  },
  {
    "id": "reach-inventory",
    "phase": 0,
    "start": 3,
    "end": 8,
    "kind": "research",
    "en": "Inventory your own reach",
    "ko": "내가 가진 유입 자산 정리",
    "channels": [
      "docs"
    ],
    "steps": [
      "List the audience, network and funnel you already own.",
      "Mark which initiative each asset could point at."
    ],
    "stepsKo": [
      "이미 가진 팔로워, 네트워크, 퍼널을 적습니다.",
      "각 자산을 어느 이니셔티브에 붙일 수 있는지 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "method-memo"
    ]
  },
  {
    "id": "launch-video",
    "phase": 1,
    "start": 12,
    "end": 21,
    "kind": "video",
    "en": "Record a short founder walkthrough",
    "ko": "짧은 대표 안내 영상 촬영",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Film how a founder goes from form to first conversation.",
      "Cut a sixty second version for the landing page and LinkedIn."
    ],
    "stepsKo": [
      "대표가 양식에서 첫 대화까지 가는 길을 찍습니다.",
      "랜딩과 링크드인용 60초 버전을 자릅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "site-walkthrough",
      "method-memo"
    ]
  },
  {
    "id": "icp-map",
    "phase": 0,
    "start": 5,
    "end": 12,
    "kind": "research",
    "en": "Map the founder and advisor segments",
    "ko": "대표·어드바이저 핵심 집단 정의",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Pick founder and advisor segments each channel can reach.",
      "Write what each segment is deciding right now."
    ],
    "stepsKo": [
      "채널별로 닿을 대표와 어드바이저 집단을 고릅니다.",
      "각 집단이 지금 겪는 결정을 한 줄로 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "site-walkthrough"
    ]
  },
  {
    "id": "initiative-landing",
    "phase": 1,
    "start": 10,
    "end": 20,
    "kind": "building",
    "en": "Ship the initiative landing page",
    "ko": "새 이니셔티브 랜딩페이지 공개",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Put one promise, one proof and one form on the page.",
      "Mirror the site's four step reply promise in plain words."
    ],
    "stepsKo": [
      "한 줄 약속과 근거, 양식 하나만 담습니다.",
      "사이트의 네 단계 응대 약속을 쉬운 말로 옮깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "method-memo",
      "reach-inventory"
    ]
  },
  {
    "id": "community-seeding",
    "phase": 1,
    "start": 17,
    "end": 40,
    "kind": "seeding",
    "en": "Seed founder communities",
    "ko": "대표 커뮤니티에 꾸준히 공유",
    "channels": [
      "reddit",
      "discord"
    ],
    "steps": [
      "Answer one founder question a day in three communities.",
      "Ask for nothing in return for the first two weeks."
    ],
    "stepsKo": [
      "고른 커뮤니티 셋에서 매일 질문 하나에 답합니다.",
      "첫 2주는 아무것도 요청하지 않습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-map",
      "method-memo"
    ],
    "repeatEvery": 14
  },
  {
    "id": "advisor-referrals",
    "phase": 1,
    "start": 18,
    "end": 35,
    "kind": "partner",
    "en": "Ask the cohort for referrals",
    "ko": "창립 어드바이저에게 소개 요청",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Point advisors to the referral option already on the form.",
      "Send a two line note with what a good introduction looks like."
    ],
    "stepsKo": [
      "양식에 이미 있는 소개 항목으로 어드바이저를 안내합니다.",
      "어떤 소개가 좋은지 두 줄로 적어 부탁합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-map",
      "site-walkthrough"
    ]
  },
  {
    "id": "channel-shortlist",
    "phase": 1,
    "start": 13,
    "end": 20,
    "kind": "research",
    "en": "Shortlist three launch channels",
    "ko": "런칭 채널 세 개 고르기",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Rank LinkedIn, email, paid, content and partnerships by fit.",
      "Keep only the channels your method can run every week."
    ],
    "stepsKo": [
      "링크드인, 메일, 광고, 콘텐츠, 제휴를 적합도로 줄 세웁니다.",
      "매주 직접 운영할 수 있는 채널만 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-map",
      "reach-inventory"
    ]
  },
  {
    "id": "intake-test",
    "phase": 2,
    "start": 26,
    "end": 46,
    "kind": "testing",
    "en": "Test a shorter founder form",
    "ko": "대표용 간단 양식 시험",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Compare the four role choices with a founder first version.",
      "Run four weeks and watch submissions and call bookings."
    ],
    "stepsKo": [
      "네 가지 역할 선택과 대표 전용 간단 양식을 비교합니다.",
      "4주 동안 제출과 예약 통화 수를 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "initiative-landing"
    ]
  },
  {
    "id": "booking-flow",
    "phase": 2,
    "start": 21,
    "end": 33,
    "kind": "conversion",
    "en": "Turn replies into booked calls",
    "ko": "회신을 예약 통화로 연결",
    "channels": [
      "gmail",
      "analytics"
    ],
    "steps": [
      "Add one booking link and a two day reply promise.",
      "Cut no shows with a short reminder before the half hour."
    ],
    "stepsKo": [
      "예약 링크 하나를 붙이고 이틀 내 회신을 약속합니다.",
      "30분 통화 전에 짧게 알려 노쇼를 줄입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "initiative-landing"
    ]
  },
  {
    "id": "advisor-onboarding-kit",
    "phase": 2,
    "start": 30,
    "end": 48,
    "kind": "documentation",
    "en": "Write the advisor starter kit",
    "ko": "어드바이저 안내 자료 제작",
    "channels": [
      "docs",
      "gmail"
    ],
    "steps": [
      "Explain matching and equity terms in plain words.",
      "Give the fifteen founding advisors one place to refer to."
    ],
    "stepsKo": [
      "매칭, 30분 통화, 지분 보상을 쉬운 말로 정리합니다.",
      "창립 어드바이저 15명이 볼 자료 한곳을 만듭니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-map",
      "site-walkthrough"
    ]
  },
  {
    "id": "founder-letter",
    "phase": 2,
    "start": 34,
    "end": 86,
    "kind": "growth",
    "en": "Send a biweekly founder letter",
    "ko": "격주 대표 레터 발송",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Share one advisor story and one clear ask each issue.",
      "Link every issue to one initiative and one question."
    ],
    "stepsKo": [
      "한 통에 어드바이저 이야기 하나와 부탁 하나를 담습니다.",
      "모든 호를 하나의 이니셔티브와 질문으로 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "initiative-landing",
      "booking-flow"
    ],
    "repeatEvery": 14
  },
  {
    "id": "monthly-memo",
    "phase": 3,
    "start": 30,
    "end": 88,
    "kind": "documentation",
    "en": "Send the plain monthly report",
    "ko": "월간 성과 보고 한 장 발송",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Say what worked, what you would change and the next ask.",
      "Keep it to one page with numbers a founder can read."
    ],
    "stepsKo": [
      "잘된 것, 바꿀 것, 다음 부탁을 한 장으로 적습니다.",
      "대표가 바로 읽을 숫자만 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "next-initiative",
    "phase": 3,
    "start": 60,
    "end": 85,
    "kind": "planning",
    "en": "Plan the next initiative launch",
    "ko": "다음 이니셔티브 실행 계획",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Use test results to pick the next channel and offer.",
      "Write a two week launch sketch with owners and dates."
    ],
    "stepsKo": [
      "실험 결과로 다음 채널과 제안을 고릅니다.",
      "담당과 날짜를 넣은 2주 실행 초안을 씁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "intake-test",
      "booking-flow"
    ]
  }
];

const roadmapVersion = "20261228-the-advisory-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'the-advisory-growth-strategy-v1';
    const revisionKey = 'the-advisory-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "site-walkthrough": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Read advsry.org end to end: fifteen advisors across five domains forming one founding cohort, the four step path from submission to match, and the contact form with its founder, advisor, referral and other choices. This is the product a growth marketer has to make reachable.",
    "briefKo": "advsry.org를 처음부터 끝까지 읽습니다. 다섯 영역에 걸친 어드바이저 15명의 창립 cohort, 제출부터 매칭까지 네 단계 안내, 대표·어드바이저·소개·기타 선택지가 있는 문의 양식을 확인합니다. 그로스 마케터가 도달 가능하게 만들어야 할 제품이 바로 이것입니다.",
    "kpi": "One page of notes on the promise, the proof and the ask.",
    "kpiKo": "약속, 근거, 요청을 정리한 메모 한 장.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A half hour every week on the numbers that matter for a project-based role: reach, replies, booked conversations with leadership and matches. The posting asks for someone who tracks results and tells them plainly what is working.",
    "briefKo": "프로젝트 단위 역할에서 중요한 숫자, 즉 도달, 회신, 경영진과의 예약 통화, 매칭을 매주 30분 동안 봅니다. 공고는 결과를 추적하고 무엇이 통하는지 솔직하게 말하는 사람을 요구합니다.",
    "kpi": "One reviewed scorecard and one written decision each week.",
    "kpiKo": "매주 검토한 스코어카드 하나와 결정 하나 기록.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "method-memo": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting's application step asks for a short outline of how you would apply your method to a new initiative, and says whoever brings a method owns it going forward. Write that one page first so every later task ladders up to it.",
    "briefKo": "공고는 지원 시 자신의 방식을 새 이니셔티브에 어떻게 적용할지 짧게 적어 달라고 하고, 방식을 가져온 사람이 그 방식을 끝까지 소유한다고 말합니다. 이 한 장을 먼저 써서 이후 모든 작업이 여기에 이어지게 합니다.",
    "kpi": "A one page memo naming the channel, the offer and the first three steps.",
    "kpiKo": "채널, 제안, 첫 세 단계를 담은 한 장 메모.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "funnel-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The live site already tags Plausible custom events on nav, hero and audience links and on the Contact Submit button (plausible-event-name attributes seen in the page source on 2026-12-28). Add the events for what happens after a submission, then freeze this week's counts as the baseline.",
    "briefKo": "현재 사이트는 내비게이션, 히어로, 독자 링크와 문의 제출 버튼에 Plausible 사용자 이벤트를 이미 붙여 두었습니다(2026-12-28 페이지 소스의 plausible-event-name 속성 확인). 제출 이후 단계의 이벤트를 더하고 이번 주 수치를 기준선으로 고정합니다.",
    "kpi": "Four funnel events defined and baseline counts recorded.",
    "kpiKo": "퍼널 이벤트 네 개 정의와 기준선 수치 기록.",
    "gate": "Fix event names before any A/B test starts.",
    "gateKo": "A/B 테스트 시작 전 이벤트 이름 확정.",
    "url": "/market-research/opportunities"
  },
  "linkedin-loop": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "LinkedIn is the first channel the posting names, and The Advisory keeps a company page (linkedin.com/company/stealth-advisor-network, linked from the site footer). Run one repeatable weekly loop for founders and for prospective advisors, measured by replies and form submissions rather than followers.",
    "briefKo": "링크드인은 공고가 가장 먼저 언급한 채널이고, The Advisory도 회사 페이지(linkedin.com/company/stealth-advisor-network, 사이트 하단 링크)를 운영합니다. 대표와 예비 어드바이저를 위해 매주 반복하는 루틴을 하나 만들고 팔로워 수보다 회신과 양식 제출로 측정합니다.",
    "kpi": "Weekly replies and founder submissions sourced from LinkedIn.",
    "kpiKo": "주간 링크드인발 회신 수와 대표 제출 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "index-gate": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "On 2026-12-28 advsry.org/robots.txt reads Preview build — not for indexing with Disallow for every agent, the page meta is noindex, nofollow, and the sitemap lists https://theadvisory.nyc/sitemap-0.xml while og:url also points at theadvisory.nyc. Any new initiative needs this cleared on its live domain before content or search work can pay off.",
    "briefKo": "2026-12-28 기준 advsry.org/robots.txt에는 미리보기 빌드라 색인하지 말라는 문구와 함께 모든 에이전트를 막는 Disallow가 있고, 페이지 메타도 noindex, nofollow이며, 사이트맵과 og:url은 theadvisory.nyc를 가리킵니다. 콘텐츠나 검색 작업이 성과를 내려면 공개 도메인에서 이 설정부터 정리해야 합니다.",
    "kpi": "Live domain returns 200 to crawlers with an indexable page and sitemap.",
    "kpiKo": "공개 도메인이 크롤러에 200과 색인 가능한 페이지·사이트맵을 반환.",
    "gate": "Confirm which domain is the public home before removing noindex.",
    "gateKo": "noindex 해제 전 공개 대표 도메인 확정.",
    "url": "/market-research/search"
  },
  "outbound-sequences": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting lists sharply targeted outbound as one form of reach. Build a small clean list of founder-led companies facing a decision in one of the five domains, then write a short personal sequence that ends in a conversation rather than a pitch.",
    "briefKo": "공고는 정밀 타깃 아웃바운드를 도달 범위의 한 형태로 꼽습니다. 다섯 영역 중 하나에서 결정을 앞둔 대표 주도 기업의 작고 정확한 명단을 만들고, 영업 제안이 아니라 대화로 끝나는 짧은 개인 메일 시퀀스를 씁니다.",
    "kpi": "Reply rate and booked conversations per fifty emails.",
    "kpiKo": "메일 50건당 회신율과 예약 통화 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "reach-inventory": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting opens with a simple question: tell us who you are and what reach you already bring, such as a social following, a funnel you own, a network built over years, or a distribution idea nobody else would try. Inventory it honestly so the plan leans on real assets.",
    "briefKo": "공고는 첫머리에서 당신이 누구이고 어떤 도달 범위를 가져오는지 말해 달라고 합니다. 팔로워, 직접 가진 퍼널, 오래 쌓은 네트워크, 아무도 시도하지 않은 유통 아이디어 등입니다. 실제 자산 위에서 계획이 굴러가도록 솔직하게 적습니다.",
    "kpi": "A list of owned assets with size, audience and one target initiative each.",
    "kpiKo": "규모, 대상, 붙일 이니셔티브를 적은 보유 자산 목록.",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "launch-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The site promises a four step path: we read it, we reply, a half hour conversation, then a match or a wait. A short screen and voice walkthrough makes that promise tangible for a new initiative and gives the landing page proof that it is established from day one.",
    "briefKo": "사이트는 네 단계, 즉 읽기, 회신, 30분 대화, 매칭 또는 대기라는 약속을 내세웁니다. 짧은 화면과 음성 안내 영상은 새 이니셔티브에서 이 약속을 눈에 보이게 하고, 첫날부터 자리 잡은 듯한 인상을 주는 근거가 됩니다.",
    "kpi": "One published walkthrough with views, watch time and landing page clicks.",
    "kpiKo": "조회, 시청 시간, 랜딩 클릭이 붙는 안내 영상 1편 게시.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "icp-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The site serves two audiences: founder-led companies and the advisors who guide them across Capital Markets, Branding, Strategy, Technology and Legal. Define the two or three segments the launch initiative can realistically reach and the moment each person is deciding.",
    "briefKo": "사이트에는 대표 주도 기업과, 자본시장·브랜딩·전략·기술·법률 다섯 영역에서 이들을 돕는 어드바이저, 두 독자가 있습니다. 런칭 이니셔티브가 현실적으로 닿을 수 있는 두세 집단과 각자가 지금 내려야 하는 결정을 정의합니다.",
    "kpi": "Two audience maps with the decision moment and gathering place for each.",
    "kpiKo": "결정 시점과 모이는 곳을 적은 독자 지도 두 장.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "initiative-landing": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "One of the posting's project examples is getting a new initiative online and looking established from day one. Build a single page that borrows The Advisory's clarity: who it is for, what happens after you write, and one form styled like the existing contact form.",
    "briefKo": "공고가 드는 프로젝트 예시 중 하나가 새 이니셔티브를 올리고 첫날부터 자리 잡아 보이게 만드는 일입니다. The Advisory 특유의 명료함을 빌려 대상 독자, 글을 보낸 뒤 벌어지는 일, 기존 문의 양식과 같은 형태의 양식 하나만 담은 단일 페이지를 만듭니다.",
    "kpi": "A live page with a working form and its first ten submissions.",
    "kpiKo": "작동하는 양식을 갖춘 공개 페이지와 첫 제출 10건.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "community-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Communities are one of the channels the posting names. Choose three places where founder-led companies already ask for help, contribute answers that stand on their own, and only then point people to the conversation form.",
    "briefKo": "커뮤니티는 공고가 직접 언급한 채널입니다. 대표 주도 기업이 이미 도움을 구하는 곳 세 군데를 골라 그 자체로 쓸모 있는 답을 남기고, 그다음에야 대화 양식으로 안내합니다.",
    "kpi": "Answered questions per community and referral visits to the form.",
    "kpiKo": "커뮤니티별 답변 수와 양식으로 온 유입.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "advisor-referrals": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The contact form already offers a role called Introducing or referring someone, with fields for that person's name and email (seen on advsry.org on 2026-12-28). Turn that quiet option into a light referral loop, starting with the fifteen founding cohort advisors.",
    "briefKo": "문의 양식에는 이미 소개하는 분 선택지와 소개받는 사람의 이름·이메일 칸이 있습니다(2026-12-28 advsry.org에서 확인). 조용히 묻혀 있는 이 선택지를 창립 cohort 어드바이저 15명부터 시작하는 가벼운 소개 루프로 바꿉니다.",
    "kpi": "Referral submissions per month from advisor introductions.",
    "kpiKo": "어드바이저 소개로 들어온 월별 제출 수.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "channel-shortlist": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting lists the channels a project can run on: LinkedIn, email, paid social, content, communities, partnerships or something else. Score each against the two audience maps and your own method, then commit to three.",
    "briefKo": "공고는 프로젝트가 운영할 수 있는 채널로 링크드인, 메일, 유료 소셜, 콘텐츠, 커뮤니티, 제휴 등을 꼽습니다. 두 독자 지도와 본인 방식에 비춰 점수를 매기고 세 개만 남깁니다.",
    "kpi": "A ranked channel list with a first test for each.",
    "kpiKo": "채널별 첫 실험을 붙인 우선순위 목록.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "intake-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Today the form asks for name, email, company, a required four way choice of founder, advisor, referral or other, and a message. Test whether a founder first version with fewer decisions lifts completed submissions without lowering the share of qualified conversations.",
    "briefKo": "현재 양식은 이름, 이메일, 회사, 필수 선택인 대표·어드바이저·소개·기타 네 가지 역할, 메시지를 묻습니다. 결정 항목을 줄인 대표 우선 양식이 자격 있는 대화 비율을 떨어뜨리지 않으면서 제출 완료를 높이는지 시험합니다.",
    "kpi": "Submission completion rate and booked call rate per variant.",
    "kpiKo": "버전별 제출 완료율과 예약 통화 전환율.",
    "gate": "Do not start until baseline events are reviewed.",
    "gateKo": "기준선 이벤트 검수 전 테스트 시작 금지.",
    "url": "/market-research/opportunities"
  },
  "booking-flow": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting's deliverables include systems that turn interest into booked conversations with leadership, and the site promises that every submission hears back. Make the path from a submission to a booked half hour concrete, fast and tracked.",
    "briefKo": "공고의 산출물에는 관심을 경영진과의 예약 대화로 바꾸는 시스템이 있고, 사이트는 모든 제출에 답한다고 약속합니다. 제출에서 30분 예약 통화까지 가는 길을 구체적이고 빠르게 만들고 추적합니다.",
    "kpi": "Median hours to first reply and booked calls per week.",
    "kpiKo": "첫 회신까지 걸린 중간 시간과 주간 예약 통화 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "advisor-onboarding-kit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The site tells prospective advisors that compensation follows advisory standards, primarily equity with upside for meaningful contribution, and that selections happen cohort by cohort. Package that into a short plain kit a new advisor can read before the half hour conversation.",
    "briefKo": "사이트는 예비 어드바이저에게 보상이 어드바이저리 관행을 따르며 주로 지분이고 기여가 클수록 상방이 크다고, 선정은 cohort 단위로 이뤄진다고 안내합니다. 이를 새 어드바이저가 30분 대화 전에 읽을 짧고 쉬운 자료로 묶습니다.",
    "kpi": "A five page kit sent to every newly matched advisor.",
    "kpiKo": "새로 매칭된 어드바이저마다 보내는 다섯 장 자료.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "founder-letter": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A funnel you own is the first thing the posting says it wants. Turn conversations, referrals and form submissions into a biweekly letter that keeps founder-led companies warm between cohort matches and gives every issue one clear next step.",
    "briefKo": "공고가 가장 먼저 원하는 것이 바로 직접 소유한 퍼널입니다. 대화, 소개, 양식 제출에서 모인 사람들을 격주 레터로 이어 주도 기업과 cohort 매칭 사이의 온기를 유지하고, 호마다 다음 행동을 하나씩 제시합니다.",
    "kpi": "Open rate, replies and form submissions per issue.",
    "kpiKo": "호별 오픈율, 회신 수, 양식 제출 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "monthly-memo": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Tracking results and telling leadership plainly what is working and what you would change is written into the posting. Send a one page memo every month per initiative: reach, replies, booked conversations, signed deals, and the one thing to change next.",
    "briefKo": "결과를 추적해 무엇이 통하고 무엇을 바꿀지 솔직하게 말하는 일은 공고에 적혀 있습니다. 이니셔티브마다 매달 도달, 회신, 예약 대화, 체결 건수, 다음에 바꿀 한 가지를 담은 한 장 보고를 보냅니다.",
    "kpi": "One page memo delivered every month before the review call.",
    "kpiKo": "매달 리뷰 통화 전에 전달하는 한 장 보고.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "next-initiative": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The company says several new commercial initiatives are coming to market and works project by project. Use what the first ninety days proved to propose the next project: the channel, the offer, the reach it needs and a clear target.",
    "briefKo": "회사는 여러 새 사업 이니셔티브를 준비하고 있으며 프로젝트 단위로 일합니다. 첫 90일이 입증한 것을 바탕으로 다음 프로젝트, 즉 채널, 제안, 필요한 도달 범위, 분명한 목표를 제안합니다.",
    "kpi": "A one page proposal for the next initiative with a forecast.",
    "kpiKo": "예측을 붙인 다음 이니셔티브 제안서 한 장.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
