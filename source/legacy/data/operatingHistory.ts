/** Add verified records here; keep the timeline layout and metric order shared. */
export type OperatingHistoryEvent = {
  id: string;
  title: string;
  name?: string;
  organization: string;
  date: string;
  duration: string;
  teams: number;
  participants: number;
  submissions: number;
  submissionScope: string;
  problems: number;
  testCases: number;
};

export const operatingHistory: readonly OperatingHistoryEvent[] = [
  {
    id: '2026-erica-computing-symposium',
    title: '한양대학교 ERICA 2026 컴퓨터학부 학술대회',
    organization: '한양대학교 ERICA 컴퓨터학부',
    date: '2026-12-01',
    duration: '1시간 50분',
    teams: 17,
    participants: 17,
    submissions: 272,
    submissionScope: '대회 중 참가자 제출',
    problems: 8,
    testCases: 448,
  },
  {
    id: '2026-dspc',
    title: '2026 DSPC',
    name: 'Dankook Univ. SWAG Programming Contest',
    organization: '단국대학교 알고리즘 동아리 SWAG',
    date: '2026-11-15',
    duration: '3시간',
    teams: 14,
    participants: 14,
    submissions: 226,
    submissionScope: '대회 중 참가자 제출',
    problems: 8,
    testCases: 480,
  },
  {
    id: '2026-zoac',
    title: '2026 ZOAC',
    name: 'Zero One Algorithm Contest',
    organization: '한양대학교 ERICA 학회 영과일',
    date: '2026-11-12',
    duration: '3시간',
    teams: 16,
    participants: 16,
    submissions: 77,
    submissionScope: '대회 중 참가자 제출',
    problems: 10,
    testCases: 569,
  },
  {
    id: '2026-hepc',
    title: '2026 HEPC',
    name: 'Hanyang ERICA Programming Contest',
    organization: '한양대학교 ERICA 학회 영과일',
    date: '2026-05-28',
    duration: '2시간',
    teams: 30,
    participants: 51,
    submissions: 350,
    submissionScope: '전체 제출 건수',
    problems: 15,
    testCases: 728,
  },
];
