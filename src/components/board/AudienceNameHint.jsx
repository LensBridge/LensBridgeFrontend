import { audienceFromName } from '../../utils/audienceFromName';

const LABELS = { both: 'Everyone', brothers: 'Brothers', sisters: 'Sisters' };

/**
 * Under an Audience picker: says when the audience was matched to the item's
 * name, and warns when the two disagree (a "Sisters" poster going to
 * Brothers), so a deliberate override is fine but an accidental one is seen.
 */
export default function AudienceNameHint({ name, audience }) {
  const implied = audienceFromName(name);
  if (!implied) return null;
  if (implied === audience) {
    if (implied === 'both') return null;
    return (
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        Matched to the name. Pick another audience to override.
      </p>
    );
  }
  return (
    <p role="alert" className="mt-1 text-xs text-amber-700 dark:text-amber-400">
      The name says {implied === 'both' ? 'brothers and sisters' : implied}, but the audience is{' '}
      {LABELS[audience] || audience}. Check this is intended.
    </p>
  );
}
