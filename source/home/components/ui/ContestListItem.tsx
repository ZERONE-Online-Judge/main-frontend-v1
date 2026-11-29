import ContestDirectoryCardContent, {
  type ContestDirectoryMeta,
} from '@/components/ui/ContestDirectoryCardContent';
import type { ContestCardVisibility } from '@/domains/contestAdministration/presentation';

export default function ContestListItem({
  contestId,
  title,
  organization,
  visibility,
  countdownLabel,
  publicResourceLabels,
  directoryMeta,
}: {
  contestId: string;
  title: string;
  organization: string;
  visibility: ContestCardVisibility;
  countdownLabel?: string;
  publicResourceLabels: string[];
  directoryMeta: ContestDirectoryMeta;
}) {
  return (
    <li className="directory-card">
      <a href={`https://contest.zoj.kr/contests/${encodeURIComponent(contestId)}`}>
        <ContestDirectoryCardContent
          title={title}
          organization={organization}
          meta={directoryMeta}
          participant={false}
          operator={false}
          visibility={visibility}
          countdown={countdownLabel}
          publicLabels={publicResourceLabels}
        />
      </a>
    </li>
  );
}
