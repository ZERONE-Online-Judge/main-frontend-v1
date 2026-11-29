export type ContestStatus =
  | 'draft'
  | 'schedule_tbd'
  | 'scheduled'
  | 'open'
  | 'running'
  | 'ended'
  | 'finalized'
  | 'archived';

export type ContestVisibility = 'public' | 'private';
export type ContestResourceAccess = 'private' | 'participants' | 'public';

export type Contest = {
  contest_id: string;
  title: string;
  organization_name: string;
  start_at: string;
  end_at: string;
  status: ContestStatus;
  visibility: ContestVisibility;
  visibility_after_end: ContestVisibility;
  scoreboard_public_during_contest?: boolean;
  problem_access_after_end?: ContestResourceAccess;
  scoreboard_access_after_end?: ContestResourceAccess;
  submission_access_after_end?: ContestResourceAccess;
  board_access_after_end?: ContestResourceAccess;
  notice_access_after_end?: ContestResourceAccess;
  editorial_access_after_end?: ContestResourceAccess;
};
