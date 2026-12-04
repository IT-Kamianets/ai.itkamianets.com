// Writes src/assets/agents.json, served at https://ai.itkamianets.com/agents.json: the agents a server
// can install with `sudo ai-server add <name>`, and the list the Agent Server web app shows.
// Generated from src/data/catalog/agents.json (agents with a "server" entry); edit that, not the output.
//
// Usage: node tools/catalog/generate-agents-json.mjs

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const agents = JSON.parse(await readFile(path.join(rootDir, 'src/data/catalog/agents.json'), 'utf8'));

const installable = agents
	.filter((agent) => agent.server)
	.map((agent) => ({
		name: agent.slug,
		title: agent.name,
		package: agent.server.package,
		port: agent.server.port,
		description: agent.tagline,
		...(agent.server.envPrefix ? { envPrefix: agent.server.envPrefix } : {}),
		...(agent.server.env?.length ? { env: agent.server.env } : {}),
	}));

const out = { schemaVersion: 1, agents: installable };
await writeFile(path.join(rootDir, 'src/assets/agents.json'), `${JSON.stringify(out, null, '\t')}\n`);
console.log(`agents.json: ${installable.length} agent${installable.length === 1 ? '' : 's'} for ai-server`);
