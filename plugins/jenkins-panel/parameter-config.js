import { execFile } from 'node:child_process';
import { join } from 'node:path';

export const extendedChoiceClass = 'com.cwctravel.hudson.plugins.extended_choice_parameter.ExtendedChoiceParameterDefinition';

// XStream escapes underscores in the XML element name. The reader extracts
// static choices and never evaluates the job's configured scripts.
const readConfiguration = [
  "$ErrorActionPreference = 'Stop'",
  '$settings = [System.Xml.XmlReaderSettings]::new()',
  "$settings.DtdProcessing = 'Prohibit'",
  '$settings.XmlResolver = $null',
  '$settings.MaxCharactersInDocument = 2097152',
  '$xml = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::In.ReadToEnd()))',
  '$reader = [System.Xml.XmlReader]::Create([System.IO.StringReader]::new($xml), $settings)',
  'try {',
  '  $doc = [System.Xml.XmlDocument]::new()',
  '  $doc.XmlResolver = $null',
  '  $doc.Load($reader)',
  '  $hash = [System.Security.Cryptography.SHA256]::Create()',
  '  try { $fingerprint = [Convert]::ToBase64String($hash.ComputeHash([Text.Encoding]::UTF8.GetBytes($doc.DocumentElement.OuterXml))) } finally { $hash.Dispose() }',
  "  $items = @($doc.SelectNodes('/*/properties/*/parameterDefinitions/*') | ForEach-Object {",
  "    if ($_.LocalName -ne 'com.cwctravel.hudson.plugins.extended__choice__parameter.ExtendedChoiceParameterDefinition') { return }",
  "    if ($_.type -ne 'PT_CHECKBOX' -or $_.quoteValue -eq 'true') { return }",
  '    if ($_.propertyFile -or $_.groovyScript -or $_.groovyScriptFile -or',
  '        $_.defaultPropertyFile -or $_.defaultGroovyScript -or $_.defaultGroovyScriptFile) { return }',
  '    [pscustomobject]@{name = [string]$_.name; choices = [string]$_.value; defaults = [string]$_.defaultValue}',
  '  })',
  "  $config = [ordered]@{root=$doc.DocumentElement.LocalName; fingerprint=$fingerprint; repo=$doc.SelectSingleNode('/*/definition/scm/userRemoteConfigs/*/url').InnerText; branch=$doc.SelectSingleNode('/*/definition/scm/branches/*/name').InnerText; scriptPath=$doc.SelectSingleNode('/*/definition/scriptPath').InnerText; checkboxes=$items}",
  '  $json = ConvertTo-Json -InputObject $config -Depth 4 -Compress',
  '  [Console]::Out.Write([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($json)))',
  '} finally { $reader.Dispose() }',
].join('\n');

export async function inspectConfiguration(xml, signal) {
  const shell = join(process.env.SystemRoot ?? 'C:\\Windows', 'System32/WindowsPowerShell/v1.0/powershell.exe');
  const document = xml.replace(/^(\uFEFF?<\?xml\s+version\s*=\s*["'])1\.1(?=["'])/, (_match, prefix) => prefix + '1.0');
  const result = await new Promise((resolve, reject) => {
    const child = execFile(shell, ['-NoProfile', '-NonInteractive', '-Command', readConfiguration], {
      windowsHide: true, timeout: 5000, maxBuffer: 2 * 1024 * 1024, signal,
    }, (error, stdout) => {
      if (error) reject(error);
      else resolve(stdout);
    });
    child.stdin.on('error', () => {});
    child.stdin.end(Buffer.from(document, 'utf8').toString('base64'));
  });
  return JSON.parse(Buffer.from(result, 'base64').toString('utf8'));
}

export async function staticCheckboxChoices(xml, signal) {
  const { checkboxes: records } = await inspectConfiguration(xml, signal);
  const options = new Map();
  for (const { name, choices, defaults } of records) {
    const list = [...new Set(choices.split(',').map(choice => choice.trim()).filter(Boolean))];
    if (!name || list.length === 0 || list.length > 256 || list.some(choice => choice.length > 2048)) continue;
    const selected = new Set(defaults.split(',').map(choice => choice.trim()).filter(Boolean));
    options.set(name, { choices: list, defaultValue: list.filter(choice => selected.has(choice)) });
  }
  return options;
}
