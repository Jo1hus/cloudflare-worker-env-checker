export const sample = {
  input: '# .dev.vars.example\nAPI_KEY=\nAPP_REGION=us-east\n',
  extra: '# .dev.vars\nAPP_REGION=eu-west\nEXTRA_FLAG=on\n',
};
export const extraLabel = 'Local .dev.vars content';
export const extension = 'json';

function parse(text, label) {
  const names = new Set();
  const duplicates = new Set();
  text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((line, index) => {
    if (!line.trim() || /^\s*#/.test(line)) return;
    const name = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z_0-9]*)\s*=/)?.[1];
    if (!name) throw new Error(label + ' has an unrecognized declaration on line ' + (index + 1));
    if (names.has(name)) duplicates.add(name);
    names.add(name);
  });
  return { names, duplicates: [...duplicates] };
}

export function run(input, extra) {
  const template = parse(input, 'Template');
  const local = parse(extra ?? '', 'Local input');
  if (!template.names.size) throw new Error('Provide a template with at least one variable declaration.');
  const missing = [...template.names].filter((name) => !local.names.has(name)).sort();
  const unexpected = [...local.names].filter((name) => !template.names.has(name)).sort();
  return JSON.stringify({ missing, unexpected,
    duplicateTemplateNames: template.duplicates, duplicateLocalNames: local.duplicates }, null, 2) + '\n';
}
