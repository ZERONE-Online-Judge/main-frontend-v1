import { publicRequest } from '@/shared/api/public';

export function getPublicJudgeStatus() {
  return publicRequest<{ active_node_count: number; checked_at?: string }>('judge-status');
}
