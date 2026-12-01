import { test } from 'node:test';
import assert from 'node:assert/strict';
import { audienceFromName, withName } from './audienceFromName.js';

test('a name with "brothers" or "sisters" implies that audience', () => {
  assert.equal(audienceFromName('Sisters Halaqa'), 'sisters');
  assert.equal(audienceFromName('weekly BROTHERS basketball'), 'brothers');
  assert.equal(audienceFromName("Sisters' Iftar"), 'sisters');
  assert.equal(audienceFromName('Sisters-only swim'), 'sisters');
});

test('a name with both, or neither, or the singular implies no single audience', () => {
  assert.equal(audienceFromName('Brothers & Sisters Iftar'), 'both');
  assert.equal(audienceFromName('Weekly Halaqa'), null);
  assert.equal(audienceFromName("Sister Aisha's talk"), null);
  assert.equal(audienceFromName('Brotherhood night'), null);
  assert.equal(audienceFromName(''), null);
  assert.equal(audienceFromName(undefined), null);
});

/** Types `text` into a form's name one character at a time. */
function type(form, field, text) {
  for (const ch of text) form = withName(form, field, form[field] + ch);
  return form;
}

test('typing "sisters" sets the audience, and the rest of the name keeps it', () => {
  const form = type({ name: '', audience: 'both' }, 'name', 'Sisters Halaqa');
  assert.equal(form.audience, 'sisters');
  assert.equal(form.name, 'Sisters Halaqa');
});

test('a choice made by hand survives further typing', () => {
  let form = type({ title: '', audience: 'both' }, 'title', 'Sisters');
  form = { ...form, audience: 'both' }; // the admin overrides it
  form = type(form, 'title', ' and family night');
  assert.equal(form.audience, 'both');
});

test('adding the other word makes it for everyone', () => {
  const form = type({ name: '', audience: 'both' }, 'name', 'Brothers & Sisters Iftar');
  assert.equal(form.audience, 'both');
});

test('deleting the word undoes the audience it set, not one picked by hand', () => {
  const set = withName({ name: '', audience: 'both' }, 'name', 'Sisters');
  assert.equal(withName(set, 'name', 'Halaqa').audience, 'both');

  const picked = { name: 'Sisters', audience: 'brothers' };
  assert.equal(withName(picked, 'name', 'Halaqa').audience, 'brothers');
});

test('an unrelated name leaves the audience alone', () => {
  assert.equal(withName({ name: '', audience: 'brothers' }, 'name', 'Basketball').audience, 'brothers');
});
