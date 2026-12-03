import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format } from 'prettier';
import { z } from 'zod';

import { PROTOCOL_SCHEMA_REGISTRY } from '../dist/schema-registry.js';

const packageRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const schemaRoot = join(packageRoot, 'schemas', 'v1alpha1');

await rm(schemaRoot, { recursive: true, force: true });
await mkdir(join(schemaRoot, 'mcp'), { recursive: true });

async function writeSchema(relativePath, schema, name) {
  const { $schema, definitions, ...root } = z.toJSONSchema(schema, {
    target: 'draft-07',
    io: 'input',
    reused: 'ref',
  });
  const output = {
    $ref: `#/definitions/${name}`,
    definitions: { [name]: root, ...definitions },
    $schema,
  };
  const target = join(schemaRoot, relativePath);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(
    target,
    await format(JSON.stringify(output), { parser: 'json', printWidth: 100 }),
    'utf8',
  );
}

for (const [name, schema] of Object.entries(PROTOCOL_SCHEMA_REGISTRY)) {
  if (name !== 'mcp') {
    await writeSchema(`${name}.json`, schema, name);
  }
}

for (const [toolName, toolSchemas] of Object.entries(PROTOCOL_SCHEMA_REGISTRY.mcp)) {
  await writeSchema(`mcp/${toolName}-input.json`, toolSchemas.input, `${toolName}Input`);
  await writeSchema(`mcp/${toolName}-output.json`, toolSchemas.output, `${toolName}Output`);
}
