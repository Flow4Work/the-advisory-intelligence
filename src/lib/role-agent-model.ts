type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "reach",
    "name": [
      "Owned reach loop",
      "보유 채널 도달 루프"
    ],
    "steps": [
      "Inventory the audience, network and funnel you already own, map it to a founder or advisor segment, then run one weekly channel loop and one outbound sequence against it.",
      "이미 가진 팔로워, 네트워크, 퍼널을 정리해 대표나 어드바이저 집단에 연결하고, 주간 채널 루틴 하나와 아웃바운드 시퀀스 하나를 그것에 붙여 운영합니다."
    ],
    "measurement": [
      "Replies, form submissions and booked conversations by channel each week.",
      "채널별 주간 회신, 양식 제출, 예약 통화 수."
    ],
    "channels": [
      "docs",
      "analytics",
      "gmail"
    ]
  },
  {
    "id": "launch",
    "name": [
      "Initiative launch",
      "이니셔티브 런칭"
    ],
    "steps": [
      "Clear the indexing gate on the live domain, ship a single page that looks established from day one, publish a short walkthrough video and point every channel at the conversation form.",
      "공개 도메인의 색인 차단을 풀고, 첫날부터 자리 잡아 보이는 단일 페이지와 짧은 안내 영상을 올린 뒤, 모든 채널을 대화 양식으로 연결합니다."
    ],
    "measurement": [
      "Landing page visits, video plays and form starts per initiative.",
      "이니셔티브별 랜딩 방문, 영상 재생, 양식 시작 수."
    ],
    "channels": [
      "webflow",
      "video",
      "searchconsole",
      "analytics"
    ]
  },
  {
    "id": "conversations",
    "name": [
      "Interest to booked conversation",
      "관심을 예약 대화로"
    ],
    "steps": [
      "Reply within two days, send one booking link, remind before the half hour, test a shorter founder form and turn every conversation into a warm biweekly letter.",
      "이틀 안에 답하고 예약 링크 하나를 보내며, 30분 통화 전에 알려 주고, 더 짧은 대표 양식을 시험하며, 모든 대화를 격주 레터로 이어 갑니다."
    ],
    "measurement": [
      "Hours to first reply, booked calls, held calls and matches per cohort.",
      "첫 회신까지 걸린 시간, 예약 통화, 진행된 통화, cohort별 매칭 수."
    ],
    "channels": [
      "gmail",
      "analytics",
      "hubspot"
    ]
  },
  {
    "id": "reporting",
    "name": [
      "Plain results reporting",
      "솔직한 성과 보고"
    ],
    "steps": [
      "Review the funnel every week, send a one page monthly memo that says what worked and what you would change, then use that evidence to scope the next initiative.",
      "매주 퍼널을 보고, 무엇이 통했고 무엇을 바꿀지 적은 한 장 월간 보고를 보낸 뒤, 그 근거로 다음 이니셔티브를 설계합니다."
    ],
    "measurement": [
      "Weekly reviews kept, monthly memos delivered and decisions taken from the data.",
      "주간 리뷰 수행, 월간 보고 전달, 데이터로 내린 결정 수."
    ],
    "channels": [
      "analytics",
      "slack",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "site-walkthrough": "launch",
  "method-memo": "reach",
  "funnel-baseline": "reporting",
  "reach-inventory": "reach",
  "index-gate": "launch",
  "weekly-review": "reporting",
  "icp-map": "reach",
  "channel-shortlist": "reach",
  "initiative-landing": "launch",
  "linkedin-loop": "reach",
  "outbound-sequences": "reach",
  "launch-video": "launch",
  "community-seeding": "reach",
  "advisor-referrals": "reach",
  "intake-test": "conversations",
  "booking-flow": "conversations",
  "advisor-onboarding-kit": "conversations",
  "founder-letter": "conversations",
  "monthly-memo": "reporting",
  "next-initiative": "reporting"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
