export interface BlankSegment {
  text: string;
  answer?: string;
}

export interface WorksheetBullet {
  heading?: string;
  segments: BlankSegment[];
}

export interface WorksheetSubTopic {
  title: string;
  bullets: WorksheetBullet[];
}

export interface WorksheetGlossaryItem {
  term: string;
  definition: string;
}

export interface WorksheetUnitSection {
  id: string;
  code: string;
  title: string;
  subTopics: WorksheetSubTopic[];
  glossary: WorksheetGlossaryItem[];
  activities: string[];
}

export interface WorksheetItem {
  id: string;
  subject: "사회";
  grade: string;
  unit: string;
  unitTitle: string;
  title: string;
  description: string;
  fileName: string;
  fileUrl: string;
  previewImageUrl: string;
  fileType: "HWPX" | "PDF" | "DOCX";
  fileSize: string;
  accentBg: string;
  tags: string[];
  sections: WorksheetUnitSection[];
}

export const SOCIAL_WORKSHEETS: WorksheetItem[] = [
  {
    id: "social-3-unit2",
    subject: "사회",
    grade: "중3 사회",
    unit: "2단원",
    unitTitle: "Ⅱ. 헌법과 국가 기관",
    title: "중 3 사회 2단원 학습지",
    description:
      "국회, 행정부와 대통령, 법원과 헌법 재판소의 개념 정리·용어 쏙쏙·자료 학습·탐구 활동·형성 평가가 모두 수록된 2단원 통합 학습지입니다.",
    fileName: "중 3 사회 2단원 학습지.hwpx",
    fileUrl: "/worksheets/social-3-unit2-worksheet.hwpx",
    previewImageUrl: "/worksheets/social-3-unit2-preview.png",
    fileType: "HWPX",
    fileSize: "2.0 MB",
    accentBg: "bg-[#7ed957]",
    tags: ["1. 국회", "2. 행정부와 대통령", "3. 법원과 헌법 재판소"],
    sections: [
      {
        id: "parliament",
        code: "1. 국회",
        title: "Ⅱ. 헌법과 국가 기관 - 1. 국회",
        subTopics: [
          {
            title: "① 법을 만드는 국민의 대표 기관, 국회",
            bullets: [
              {
                heading: "국회의 의미",
                segments: [
                  { text: "국민이 뽑은 " },
                  { text: "국회 의원", answer: "국회 의원" },
                  {
                    text: "들이 모여 법을 만들고 국가의 주요 의사를 결정하는 국가 기관(입법부)",
                  },
                ],
              },
              {
                heading: "국회의 위상",
                segments: [
                  {
                    text: "국민의 대표 기관 · 입법 기관 · 국가 권력의 감시·견제 기관 → 권력 남용 방지, 국민의 ",
                  },
                  { text: "기본권", answer: "기본권" },
                  { text: " 보장" },
                ],
              },
              {
                heading: "국회의 구성",
                segments: [
                  {
                    text: "지역구 국회 의원(최고 득표자 선출) + 비례 대표 국회 의원(각 정당의 ",
                  },
                  { text: "득표율", answer: "득표율" },
                  { text: "에 비례하여 선출), 국회 의장 1명·부의장 2명" },
                ],
              },
              {
                heading: "주요 조직과 회의",
                segments: [
                  { text: "전문 분야별 상임 위원회 심의 후 본회의에서 각 " },
                  { text: "상임 위원회", answer: "상임 위원회" },
                  {
                    text: " 안건을 최종 결정 · 회의는 정기회(매년 1회)와 ",
                  },
                  { text: "임시회", answer: "임시회" },
                  { text: "(수시 개최), 회의 공개의 원칙" },
                ],
              },
            ],
          },
          {
            title: "② 국회는 어떤 기능을 할까?",
            bullets: [
              {
                heading: "입법에 관한 기능",
                segments: [
                  {
                    text: "법률 제·개정, 헌법 개정안 제안 및 의결, 조약 체결에 대한 ",
                  },
                  { text: "동의권", answer: "동의권" },
                  { text: " 행사" },
                ],
              },
              {
                heading: "재정에 관한 기능",
                segments: [
                  {
                    text: "예산안 심의·확정, 행정부가 ",
                  },
                  { text: "예산", answer: "예산" },
                  {
                    text: "을 제대로 집행했는지 결산 심사 · 조세 법률주의(국회에서 만든 ",
                  },
                  { text: "법률", answer: "법률" },
                  { text: "에 근거해 세금 부과)" },
                ],
              },
              {
                heading: "일반 국정에 관한 기능",
                segments: [
                  {
                    text: "국정 감사(매년 정기) · 국정 조사(특정 사안), ",
                  },
                  { text: "대통령", answer: "대통령" },
                  {
                    text: "의 주요 공무원 임명 동의권, 탄핵 소추 의결권",
                  },
                ],
              },
            ],
          },
        ],
        glossary: [
          {
            term: "국회 의장",
            definition:
              "국회를 대표하는 사람으로서 국회의 질서 유지 및 의사 정리, 사무를 감독하는 역할을 수행함.",
          },
          {
            term: "예산",
            definition: "1년간의 수입과 지출을 계획한 것",
          },
          {
            term: "결산",
            definition: "정부에서 1년간 예산을 집행한 명세를 정리한 것",
          },
        ],
        activities: [
          "자료 학습: 1인 2표제(지역구·비례 대표) 및 법률 제정 절차",
          "탐구 활동: 헌법 조항과 국회의 3대 기능 연결하기",
          "형성 평가: 빈칸 채우기·보기 선택·선 연결 문항 수록",
        ],
      },
      {
        id: "executive",
        code: "2. 행정부와 대통령",
        title: "Ⅱ. 헌법과 국가 기관 - 2. 행정부와 대통령",
        subTopics: [
          {
            title: "① 법률을 집행하는 국가 기관, 행정부",
            bullets: [
              {
                heading: "행정의 의미",
                segments: [
                  { text: "국회가 만든 " },
                  { text: "법률", answer: "법률" },
                  {
                    text: "을 집행하고 공익 실현을 위해 정책을 수립·실행하는 국가 작용",
                  },
                ],
              },
              {
                heading: "행정부 주요 조직",
                segments: [
                  { text: "대통령(최고 책임자) · " },
                  { text: "국무총리", answer: "국무총리" },
                  {
                    text: "(행정 각부 관리·감독) · 행정 각부(구체적 행정 사무 처리)",
                  },
                ],
              },
              {
                heading: "국무 회의 & 감사원",
                segments: [
                  { text: "국무 회의는 행정부 최고 " },
                  { text: "심의", answer: "심의" },
                  {
                    text: " 기관 · 감사원은 조직상 ",
                  },
                  { text: "대통령", answer: "대통령" },
                  { text: " 소속이나 업무상 독립된 최고 감사 기관" },
                ],
              },
            ],
          },
          {
            title: "② 국가 원수이자 행정부 수반, 대통령",
            bullets: [
              {
                heading: "선출과 임기",
                segments: [
                  { text: "" },
                  { text: "국민", answer: "국민" },
                  {
                    text: "의 직접 선거로 선출 · 임기 5년, 중임 불가(장기 집권 및 독재 방지)",
                  },
                ],
              },
              {
                heading: "대통령의 두 가지 지위",
                segments: [
                  { text: "국가를 대표하는 국가 원수 & 행정부를 지휘·감독하는 " },
                  { text: "행정부 수반", answer: "행정부 수반" },
                ],
              },
              {
                heading: "국가 원수로서의 권한",
                segments: [
                  {
                    text: "조약 체결·외교권, 중요 정책 국민 투표 부의권, ",
                  },
                  { text: "국회", answer: "국회" },
                  {
                    text: " 동의를 얻은 헌법 기관 구성권, 긴급 명령 및 계엄 선포권",
                  },
                ],
              },
              {
                heading: "행정부 수반으로서의 권한",
                segments: [
                  { text: "" },
                  { text: "국무 회의", answer: "국무 회의" },
                  {
                    text: " 의장, 국군 통수권, 공무원 임면권, 대통령령 제정권",
                  },
                ],
              },
            ],
          },
        ],
        glossary: [
          { term: "공익", definition: "사회 전체의 이익" },
          {
            term: "외교 사절",
            definition:
              "외교관과 같이 국가 간 외교 교섭을 위하여 파견되는 국가의 대표자",
          },
          {
            term: "긴급 명령",
            definition:
              "비상사태를 극복하기 위하여 법률의 효력을 가지는 명령을 발동하는 것",
          },
          {
            term: "계엄",
            definition:
              "전쟁과 같은 비상사태가 발생했을 때 해당 지역의 사법권과 행정권을 군이 맡아 다스리는 일",
          },
          {
            term: "대통령령",
            definition: "대통령이 제정하여 공포하는 명령",
          },
        ],
        activities: [
          "자료 학습: 국무 회의·감사원 기사 사례 및 헌법 제66·67조 분석",
          "탐구 활동: 행정부의 역할 찾기 & 대통령 권한을 지위별로 구분하기",
          "형성 평가: 행정부 조직과 대통령 권한 객관식·연결형 문항 수록",
        ],
      },
      {
        id: "judiciary",
        code: "3. 법원과 헌법 재판소",
        title: "Ⅱ. 헌법과 국가 기관 - 3. 법원과 헌법 재판소",
        subTopics: [
          {
            title: "① 법을 적용하고 판단하는 국가 기관, 법원",
            bullets: [
              {
                heading: "사법과 사법부의 독립",
                segments: [
                  { text: "법원(" },
                  { text: "사법부", answer: "사법부" },
                  {
                    text: ")은 법을 적용·판단하여 분쟁을 해결 · 법관은 헌법과 법률에 의해 그 ",
                  },
                  { text: "양심", answer: "양심" },
                  { text: "에 따라 독립하여 심판" },
                ],
              },
              {
                heading: "법원의 조직 (3심제)",
                segments: [
                  { text: "지방 법원(1심) → " },
                  { text: "고등 법원", answer: "고등 법원" },
                  { text: "(2심 항소) → " },
                  { text: "대법원", answer: "대법원" },
                  {
                    text: "(3심 상고, 최고 법원) · 기타 가정·행정·특허 법원",
                  },
                ],
              },
              {
                heading: "법원의 주요 기능",
                segments: [
                  {
                    text: "재판(가장 중요한 기능), 법률 위헌 의심 시 ",
                  },
                  { text: "헌법 재판소", answer: "헌법 재판소" },
                  {
                    text: "에 위헌 법률 심판 제청, 명령·규칙·처분 심사",
                  },
                ],
              },
            ],
          },
          {
            title: "② 헌법을 수호하고 기본권을 보장하는 기관, 헌법 재판소",
            bullets: [
              {
                heading: "위상과 구성",
                segments: [
                  { text: "" },
                  { text: "헌법 재판소", answer: "헌법 재판소" },
                  {
                    text: "는 헌법 수호 기관이자 기본권 보장 기관 · 9명의 재판관(대통령 지명 3명, 국회 선출 3명, ",
                  },
                  { text: "대법원장", answer: "대법원장" },
                  { text: " 지명 3명)" },
                ],
              },
              {
                heading: "5가지 헌법 재판 권한",
                segments: [
                  { text: "위헌 법률 심판 · " },
                  { text: "헌법 소원 심판", answer: "헌법 소원 심판" },
                  { text: " · 탄핵 심판 · 권한 쟁의 심판 · 정당 해산 심판(" },
                  { text: "정부", answer: "정부" },
                  { text: " 청구)" },
                ],
              },
            ],
          },
        ],
        glossary: [
          {
            term: "항소",
            definition: "1심 판결에 불복하여 2심 법원에 재판을 청구하는 것",
          },
          {
            term: "상고",
            definition: "2심 판결에 불복하여 3심 법원에 재판을 청구하는 것",
          },
          {
            term: "제청",
            definition:
              "어떤 안건을 해결해 줄 것을 윗사람이나 공식 기구에 정식으로 요청하는 것",
          },
          {
            term: "명령 / 규칙",
            definition:
              "명령은 행정부가 법률 시행을 위해 제정한 규범, 규칙은 지방 자치 단체장이 제정한 법",
          },
          { term: "수호", definition: "지키고 보호함." },
        ],
        activities: [
          "자료 학습: 사법권 독립 헌법 조항, 3심제 구조, 9인 재판관과 권력 분립",
          "탐구 활동: 문제 상황별 찾아가야 할 국가 기관 연결하기",
          "형성 평가: O/X 퀴즈, 사법권 독립, 헌법 재판소 권한 문제 수록",
        ],
      },
    ],
  },
];
