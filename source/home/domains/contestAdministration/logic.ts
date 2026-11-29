import type { Contest, ContestResourceAccess } from './types';

export function isScheduleTbd(contestOrStatus: Contest | string) {
  const status =
    typeof contestOrStatus === 'string'
      ? contestOrStatus
      : contestOrStatus.status;
  return status === 'schedule_tbd' || status === 'draft';
}

export function isContestEnded(contest: Contest) {
  if (isScheduleTbd(contest)) return false;

  return (
    contest.status === 'ended' ||
    contest.status === 'finalized' ||
    contest.status === 'archived' ||
    new Date(contest.end_at).getTime() <= Date.now()
  );
}

export function contestAccessPhase(
  contest: Contest,
): 'schedule_tbd' | 'before' | 'running' | 'ended' {
  if (isScheduleTbd(contest)) return 'schedule_tbd';

  const now = Date.now();
  if (isContestEnded(contest)) return 'ended';
  if (now < new Date(contest.start_at).getTime()) return 'before';

  return 'running';
}

export function contestResourceAccess(
  contest: Contest,
  resource:
    | 'problem'
    | 'scoreboard'
    | 'submission'
    | 'board'
    | 'notice'
    | 'editorial',
): ContestResourceAccess {
  if (resource === 'problem') {
    return contest.problem_access_after_end ?? 'private';
  }
  if (resource === 'scoreboard') {
    if (contestAccessPhase(contest) === 'running') {
      return contest.scoreboard_public_during_contest
        ? 'public'
        : 'participants';
    }
    return contest.scoreboard_access_after_end ?? 'private';
  }
  if (resource === 'submission') {
    return contest.submission_access_after_end ?? 'private';
  }
  if (resource === 'board')
    return contest.board_access_after_end ?? 'participants';
  if (resource === 'editorial') {
    return contest.editorial_access_after_end ?? 'private';
  }
  return contest.notice_access_after_end ?? 'public';
}
