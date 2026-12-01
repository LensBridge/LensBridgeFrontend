/**
 * The audience a board item's name implies, as a failsafe against an item
 * going to the wrong audience: "Sisters Halaqa" left on Everyone, say.
 *
 * Typing "sisters" or "brothers" into a name sets the audience to match. The
 * admin can still pick another audience: the name is only looked at again
 * when what it implies changes, so further typing never undoes a choice made
 * by hand. Opening an existing item changes nothing either; the form only
 * warns when its name and audience disagree.
 *
 * Plural words only: "Sister Aisha's talk" names a speaker, not who the talk
 * is for. A name with both words ("Brothers & Sisters Iftar") is for everyone.
 */

const BROTHERS = /\bbrothers\b/i;
const SISTERS = /\bsisters\b/i;

/**
 * @param {string} name
 * @returns {'brothers' | 'sisters' | 'both' | null} the audience the name
 *   implies, or null when it implies none
 */
export function audienceFromName(name) {
  const brothers = BROTHERS.test(name || '');
  const sisters = SISTERS.test(name || '');
  if (brothers && sisters) return 'both';
  if (brothers) return 'brothers';
  if (sisters) return 'sisters';
  return null;
}

/**
 * The form after the admin types `name` into its `field`: the audience follows
 * the name whenever what the name implies changes. When the word is deleted
 * again, an audience the name had set goes back to Everyone; one picked by
 * hand stays.
 *
 * @template {{ audience: string }} T
 * @param {T} form
 * @param {keyof T} field the name field ('name', 'title')
 * @param {string} name the new value
 * @returns {T}
 */
export function withName(form, field, name) {
  const before = audienceFromName(form[field]);
  const after = audienceFromName(name);
  let audience = form.audience;
  if (after !== before) {
    if (after) audience = after;
    else if (audience === before) audience = 'both';
  }
  return { ...form, [field]: name, audience };
}
