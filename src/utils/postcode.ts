import { locations, exhaustive, type Location, type Status } from '../config/coverage';
export function postcode(raw: string, areas: Location[] = locations, complete = exhaustive) {
  const compact = raw.toUpperCase().replace(/\s/g, '');
  if (
    !/^(?:GIR0AA|(?:[A-PR-UWYZ][0-9](?:[0-9A-HJKSTUW])?|[A-PR-UWYZ][A-HK-Y][0-9](?:[0-9ABEHMNPRVWXY])?)[0-9][ABD-HJLNP-UW-Z]{2})$/.test(
      compact,
    )
  )
    return null;
  const district = compact.slice(0, -3);
  const matching = areas.filter((area) =>
    area.districts.some((code) => code.trim().toUpperCase() === district),
  );
  const status: Status = matching.length
    ? matching.every((m) => m.status === matching[0].status)
      ? matching[0].status
      : 'confirm'
    : complete && areas.length
      ? 'outside'
      : 'confirm';
  return { value: district + ' ' + compact.slice(-3), status };
}
export const messages: Record<Status, string> = {
  covered: 'We cover your postcode district.',
  outside: 'We don’t cover this district yet.',
  confirm: 'We’ll need to confirm coverage for your postcode.',
};
export const invalid = 'Enter a full UK postcode, such as SW1A 1AA.';
