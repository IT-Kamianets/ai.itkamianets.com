# IT Kamianets AI Framework: packages

Every package of the IT Kamianets AI Framework (also called AI ITKP): what it does, what it depends on, and how to install it. Use this file to choose packages for a new agent.

- Website: https://ai.itkamianets.com
- Source: https://github.com/IT-Kamianets
- This file: https://ai.itkamianets.com/packages.md (generated from the website catalog on every build)

11 packages: 1 schemas, 1 core, 2 providers, 4 integrations, 3 clients. 2 constructors, 2 agents.

**Status: the framework is being designed.** Packages marked planned are not on npm yet; their names and APIs may still change.

## How the framework is built

```text
schemas            ai-*-schema          JSON, no runtime
core               ai-core              the agent engine
providers          ai-<provider>        models: ai-ollama, later hosted ones
integrations       ai-<service>         tools: ai-unity, ai-assetra, ai-firebase
constructors       ai-constructor-*     starter repositories
agent packages     <agent>-*            owned by the agent; outside this catalog
```

Each layer uses only the layers above it in this list. Domain logic never goes into ai-core, and an agent's rules never go into framework packages.

## Using packages

**Start an agent from a starter repository.** Each constructor has one (listed under Constructors). Clone it under your agent's name; its AGENTS.md walks you or your AI agent through what to build first.

**Add a package to an agent.** `npm install <npm name>`. npm installs its dependencies. Node.js 24 LTS, ESM only.

**Name your own packages** `<agent>-<part>`. A new agent starts with `<agent>-cli`, the command itself. A package that more than one agent could use belongs in the framework instead, as `ai-*`.

**Change a framework package through a pull request.** Clone it next to your agent, `npm link` it, work on a branch, open a pull request, and go back to the published version after the merge. Full flow: https://ai.itkamianets.com/docs/build-an-agent

## Packages at a glance

### Schemas

JSON Schema with no runtime: contracts that leave the Node.js process, for apps in any stack.

| Package | What it does | Depends on |
|---|---|---|
| [`ai-api-schema`](#ai-api-schema) | The contract between an agent and its apps: HTTP endpoints, streaming events, sessions and tool calls as JSON Schema. | - |

### Core

The agent engine every agent runs on. It has no domain logic.

| Package | What it does | Depends on |
|---|---|---|
| [`ai-core`](#ai-core) | The agent engine: model providers, tools, prompts, rules, skills, sessions, permissions and an HTTP API with streaming. | `ai-api-schema` |

### Providers

Model providers, one package per source of models, all behind the ai-core provider interface.

| Package | What it does | Depends on |
|---|---|---|
| [`ai-ollama`](#ai-ollama) | Local models through Ollama: detect, install, configure, recommend, download, update, remove and run models. | `ai-core` |
| [`ai-anthropic`](#ai-anthropic) | Claude models through the Anthropic API: streaming chat with tool calls, prompt caching and refusal fallbacks. | `ai-core` |

### Integrations

Tools for one service or program each, which ai-core runs with permission checks.

| Package | What it does | Depends on |
|---|---|---|
| [`ai-unity`](#ai-unity) | Unity Editor tools: inspect scenes, create, move, rotate, scale and delete objects, and set materials. | `ai-core` |
| [`ai-assetra`](#ai-assetra) | Assetra tools: search, download, upload and manage 3D models in the shared library. | `ai-core` |
| [`ai-firebase`](#ai-firebase) | Firebase tools: Authentication, Firestore, Realtime Database and Cloud Storage for an agent. | `ai-core` |
| [`ai-workspace`](#ai-workspace) | Workspace tools: list, read, search, write and edit files, and run commands, inside one folder. | `ai-core` |

### Clients

Code for the apps that drive an agent over its HTTP API: a typed client and UI components.

| Package | What it does | Depends on |
|---|---|---|
| [`ai-client`](#ai-client) | A typed client for the agent HTTP API: every endpoint, streamed events and the chat transcript, for any JavaScript app. | `ai-api-schema` |
| [`ai-ngx`](#ai-ngx) | Angular components for an agent: connect, projects with their sessions, and the chat with tool calls and approvals. | `ai-client` |
| [`ai-host`](#ai-host) | The agent host: installs agent CLIs from npm and runs them, in the desktop app or on a server, where the web app also connects the domain with its HTTPS certificate. | `ai-core`, `ai-ollama` |

## Constructors

A constructor is a starter repository for one kind of project: an agent you run as a command, an app that drives an agent over its HTTP API, or a server that runs several agents.

### CLI Agent

For agents people run as a command in the terminal. The same agent can also serve the HTTP API, so apps on other devices can drive it.

| | |
|---|---|
| Kind | A command in the terminal |
| Status | in progress |
| Built with it | openUnity, wawCode |
| Starts with | [`ai-core`](#ai-core), [`ai-ollama`](#ai-ollama) |
| Adds when needed | [`ai-anthropic`](#ai-anthropic), [`ai-workspace`](#ai-workspace), [`ai-unity`](#ai-unity), [`ai-assetra`](#ai-assetra), [`ai-firebase`](#ai-firebase) |
| Your packages | `<agent>-cli` |
| Starter repository | https://github.com/IT-Kamianets/ai-constructor-cli |
| Page | https://ai.itkamianets.com/constructors/cli |

### Agent App

For apps that drive agents over their HTTP API. Built on the ngx-default Angular template with its public pages and SEO: Google sign-in, settings synced to the account, and the chat and projects from ai-ngx. Projects and sessions live on the agent, so its terminal and every app see the same ones. In settings you choose the agent and the model new sessions run on. The desktop app (Electron) is also a host: it installs agent CLIs from npm and runs them, and installs Ollama and downloads models, so one computer serves its agents to every device.

| | |
|---|---|
| Kind | A web and desktop app for your agents |
| Status | in progress |
| Built with it | wawCode app, openUnity app |
| Starts with | [`ai-client`](#ai-client), [`ai-ngx`](#ai-ngx), [`ai-host`](#ai-host) |
| Adds when needed | [`ai-api-schema`](#ai-api-schema) |
| Your packages | `<agent>-app` |
| Starter repository | https://github.com/IT-Kamianets/ai-constructor-app |
| Page | https://ai.itkamianets.com/constructors/app |

## Agents

Agents built on the framework. Their own packages live outside this catalog.

### openUnity

Builds and edits Unity scenes from plain language. It runs on the user's computer with a local model through Ollama, works in the open Unity Editor, finds models in Assetra and works with Firebase.

| | |
|---|---|
| Status | planned |
| Constructor | CLI Agent |
| Framework packages | [`ai-core`](#ai-core), [`ai-ollama`](#ai-ollama), [`ai-unity`](#ai-unity), [`ai-assetra`](#ai-assetra), [`ai-firebase`](#ai-firebase) |
| Own packages | `open-unity-cli` |
| Applications | openUnity app (https://open-unity.itkamianets.com) |
| Page | https://ai.itkamianets.com/agents/open-unity |

### wawCode

Works in the developer's checkout from the terminal and knows the Web Art Work and IT Kamianets frameworks: the Angular ngx packages and templates, the WAW backend, the Unity 3D engine, the AI framework and the chain framework. It reads each repository's guide before it edits and asks before it changes a file or runs a command.

| | |
|---|---|
| Status | in progress |
| Constructor | CLI Agent |
| Framework packages | [`ai-core`](#ai-core), [`ai-anthropic`](#ai-anthropic), [`ai-ollama`](#ai-ollama), [`ai-workspace`](#ai-workspace) |
| Own packages | `waw-code-cli` |
| Applications | wawCode app (https://github.com/WebArtWork/waw-code-app) |
| Page | https://ai.itkamianets.com/agents/waw-code |

## Schemas

JSON Schema with no runtime: contracts that leave the Node.js process, for apps in any stack.

### ai-api-schema

The contract between an agent and its apps: HTTP endpoints, streaming events, sessions and tool calls as JSON Schema.

| | |
|---|---|
| npm | `@wawjs/ai-api-schema` |
| Status | in progress |
| Depends on | nothing |
| Used by | [`ai-core`](#ai-core), [`ai-client`](#ai-client) |
| Repository | https://github.com/IT-Kamianets/ai-api-schema |
| Page | https://ai.itkamianets.com/packages/ai-api-schema |

**Purpose.** Apps that drive an agent, such as the openUnity web, mobile and desktop clients, are often written by other developers in other stacks. This package describes the ai-core HTTP API as JSON Schema, with TypeScript types generated from it, so an app can be built and checked without reading the agent's code. ai-core implements the schema; apps validate against it.

**Usage.** Import the types in a TypeScript app, or validate requests and events against the JSON Schema files with any validator. Every response carries the schema version, so an app can tell when the agent is newer than it knows.

**Includes:**

- Version 0.2: schema files for agent info, sessions, projects, messages, events, approvals and requests.
- Generated TypeScript types and an example of every event, checked in the tests.

**API:**

| Member | What it does |
|---|---|
| `schemas/session.json` | A session: id, agent, model, created and updated time, and its messages. |
| `schemas/message.json` | One message from the user or the agent, with text and attachments. |
| `schemas/event.json` | One streamed event, told apart by its type field. |
| `schemas/approval.json` | The user's answer to a tool call that needs approval. |

**Example:**

```json
{
  "type": "tool_call",
  "sessionId": "s_01",
  "tool": "unity.object.create",
  "input": { "primitive": "Cube", "position": { "x": 0, "y": 1.2, "z": 0 } },
  "needsApproval": false
}
```

**Install:**

```text
npm install @wawjs/ai-api-schema
```

Requirements:

- None: JSON Schema files, plus TypeScript types for TypeScript apps

## Core

The agent engine every agent runs on. It has no domain logic.

### ai-core

The agent engine: model providers, tools, prompts, rules, skills, sessions, permissions and an HTTP API with streaming.

| | |
|---|---|
| npm | `@wawjs/ai-core` |
| Status | in progress |
| Depends on | [`ai-api-schema`](#ai-api-schema) |
| Used by | [`ai-ollama`](#ai-ollama), [`ai-anthropic`](#ai-anthropic), [`ai-unity`](#ai-unity), [`ai-assetra`](#ai-assetra), [`ai-firebase`](#ai-firebase), [`ai-workspace`](#ai-workspace), [`ai-host`](#ai-host) |
| Repository | https://github.com/IT-Kamianets/ai-core |
| Page | https://ai.itkamianets.com/packages/ai-core |

**Purpose.** Every agent built on the framework runs on ai-core. It owns the agent loop: it sends the conversation to a model provider, runs the tools the model asks for after checking permissions, and streams every step to the terminal or to an app over HTTP. It knows nothing about Unity, Firebase or any other domain. Those come as tool packages, and an agent's own prompts, rules and skills come from the agent.

**Usage.** Create an agent with createAgent and give it a provider, the tool packages it needs, and its prompts, rules and skills. Run it in the terminal with agent.chat(), or start the HTTP server with agent.serve() so apps can connect. Sessions keep the conversation and can be resumed later.

**Includes:**

- Agent loop, providers, tools with permission checks, prompts, rules and skills.
- Terminal chat, one-shot runs and sessions on disk.
- System detection, MCP client and the HTTP API with streaming, on this computer only by default.
- Projects with their own working folder under a workspaces root, shared by the terminal and the HTTP API.

**API:**

| Member | What it does |
|---|---|
| `createAgent(options)` | Creates an agent from a name, a provider, tools, rules and skills. |
| `agent.chat()` | Starts an interactive session in the terminal. |
| `agent.run(prompt)` | Runs one task and returns the result, for scripts and one-shot commands. |
| `agent.serve(options)` | Starts the HTTP API with streaming, on this computer only by default. |
| `defineTool(definition)` | Declares a tool: name, description, JSON Schema input, permissions and the function that runs it. |
| `defineProvider(definition)` | Declares a model provider; ai-<provider> packages are built with it. |
| `mcpTools(server)` | Connects to an MCP server and returns its tools as ai-core tools. |
| `detectSystem()` | Returns the OS, CPU, GPU, RAM and free disk of the agent host. |

**Example:**

```ts
import { createAgent } from '@wawjs/ai-core';
import { ollama } from '@wawjs/ai-ollama';
import { unityTools } from '@wawjs/ai-unity';

const agent = createAgent({
  name: 'my-agent',
  provider: ollama({ model: 'auto' }),
  tools: [...unityTools()],
  rules: ['./rules'],
  skills: ['./skills'],
});

await agent.chat();
```

**Install:**

```text
npm install @wawjs/ai-core
```

Requirements:

- Node.js 24 LTS
- A model provider package, such as ai-ollama

## Providers

Model providers, one package per source of models, all behind the ai-core provider interface.

### ai-ollama

Local models through Ollama: detect, install, configure, recommend, download, update, remove and run models.

| | |
|---|---|
| npm | `@wawjs/ai-ollama` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | [`ai-host`](#ai-host) |
| Repository | https://github.com/IT-Kamianets/ai-ollama |
| Page | https://ai.itkamianets.com/packages/ai-ollama |

**Purpose.** Ollama runs open models on the user's own computer, so an agent works offline and the user's data stays there. ai-ollama finds Ollama or installs it when the user agrees, recommends a model that fits the CPU, GPU, RAM and disk that ai-core detects, downloads and updates it, and implements the ai-core provider interface for inference.

**Usage.** Pass ollama() as the agent's provider. With the model set to 'auto' it picks a recommended model for this computer and downloads it on the first run, after asking. The setup helpers (detect, install, pull, remove) are also there for an agent's own setup command.

**Includes:**

- Provider for chat with tool calls, detection, model recommendations, downloads and first-run setup.
- Tested against a fake Ollama server; not yet tried with a real install.

**API:**

| Member | What it does |
|---|---|
| `ollama(options)` | The provider to pass to createAgent: model name or 'auto', host and options. |
| `detectOllama()` | Whether Ollama is installed and running, and its version. |
| `installOllama()` | Installs Ollama for this OS. Call it only after the user agrees. |
| `recommendModels(system)` | Models that fit this computer, best first. |
| `pullModel(name, onProgress) / removeModel(name)` | Downloads or updates a model with progress, or removes it. |

**Example:**

```ts
import { detectSystem } from '@wawjs/ai-core';
import { detectOllama, recommendModels, pullModel } from '@wawjs/ai-ollama';

const status = await detectOllama();
// Not installed: ask the user, then call installOllama().

const [model] = recommendModels(await detectSystem());
await pullModel(model.name, (progress) => console.log(progress.percent));
```

**Install:**

```text
npm install @wawjs/ai-ollama
```

Requirements:

- Node.js 24 LTS
- ai-core
- Ollama on the agent host; the package can install it when the user agrees

### ai-anthropic

Claude models through the Anthropic API: streaming chat with tool calls, prompt caching and refusal fallbacks.

| | |
|---|---|
| npm | `@wawjs/ai-anthropic` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-anthropic |
| Page | https://ai.itkamianets.com/packages/ai-anthropic |

**Purpose.** For agents that need a strong hosted model, such as a coding agent. It uses the official Anthropic SDK, runs Claude Opus 5.5 at high effort by default, streams text and tool inputs, keeps thinking blocks within a tool loop, and caches the tools and the system prompt so long sessions cost less. Switching from a local model is one line.

**Usage.** Pass anthropic() as the agent's provider. Credentials come from ANTHROPIC_API_KEY or the Anthropic CLI and stay on the agent host.

**Includes:**

- Streaming chat with tool calls on Claude Opus 5.5, with effort, caching and refusal fallbacks.
- Tested with the official SDK against a fake Anthropic API.

**API:**

| Member | What it does |
|---|---|
| `anthropic(options)` | The provider for createAgent: model, effort, maxTokens and fallbacks. |
| `provider.setup(io)` | Checks the credentials and the model with a free lookup. |
| `toAnthropicMessages(messages)` | Framework messages to Anthropic messages. |

**Example:**

```ts
import { createAgent } from 'ai-core';
import { anthropic } from 'ai-anthropic';

const agent = createAgent({
  name: 'my-agent',
  provider: anthropic({ effort: 'high' }),
});

await agent.chat();
```

**Install:**

```text
npm install @wawjs/ai-anthropic
```

Requirements:

- Node.js 24 LTS
- ai-core
- An Anthropic API key or a profile from the Anthropic CLI

## Integrations

Tools for one service or program each, which ai-core runs with permission checks.

### ai-unity

Unity Editor tools: inspect scenes, create, move, rotate, scale and delete objects, and set materials.

| | |
|---|---|
| npm | `@wawjs/ai-unity` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-unity |
| Page | https://ai.itkamianets.com/packages/ai-unity |

**Purpose.** Lets an agent work in a running Unity Editor. The first version drives the Editor through Unity's own command line and MCP server, so the Unity project needs no extra package. If a tool needs something they do not offer, a small Editor package joins the 3D engine at 3d.itkamianets.com. This choice will be revisited once the first tools work.

**Usage.** Add unityTools() to the agent's tools. The agent can then read the open scene and change it. Changes go through the Editor, so they can be undone there.

**Includes:**

- Seven tools: read the scene, create, transform and delete objects, set materials, save and undo.
- Works through the Unity CLI and the Pipeline package; checked in a real Unity 6000.6 Editor.

**API:**

| Member | What it does |
|---|---|
| `unityTools(options)` | The Unity tools for createAgent, for one project. |
| `unity.scene.read` | Returns the open scene's hierarchy with transforms, components and tags. |
| `unity.object.create` | Creates a primitive, a prefab or an empty object. |
| `unity.object.transform` | Moves, rotates and scales an object. |
| `unity.object.delete` | Deletes an object. Needs the user's approval. |
| `unity.material.set` | Assigns a material or changes its color or texture. |

**Example:**

```ts
import { unityTools } from '@wawjs/ai-unity';

const tools = unityTools({ project: 'C:/Projects/MyGame' });
// unity.scene.read, unity.object.create, unity.object.transform,
// unity.object.delete, unity.material.set
```

**Install:**

```text
npm install @wawjs/ai-unity
```

Requirements:

- Node.js 24 LTS
- ai-core
- A Unity 6000.6 Editor with the project open
- Unity's command line or MCP server, whichever the Editor offers

### ai-assetra

Assetra tools: search, download, upload and manage 3D models in the shared library.

| | |
|---|---|
| npm | `@wawjs/ai-assetra` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-assetra |
| Page | https://ai.itkamianets.com/packages/ai-assetra |

**Purpose.** Assetra is the shared library of 3D models used by IT Kamianets games; 3d-unity-assetra works with it from inside Unity. With ai-assetra an agent finds a model for what the user describes, downloads it into the project, and publishes new models with their metadata.

**Usage.** Add assetraTools() to the agent's tools. Searching and downloading work at once; uploading needs the user's Assetra account.

**Includes:**

- Search, metadata and download of library models and catalog assets.
- Upload with an administrator sign-in token from the host.

**API:**

| Member | What it does |
|---|---|
| `assetraTools(options)` | The Assetra tools for createAgent. |
| `assetra.search` | Finds models by text, tags and size. |
| `assetra.download` | Downloads a model into a folder of the project. |
| `assetra.upload` | Publishes a model with its metadata. Needs the user's approval. |

**Install:**

```text
npm install @wawjs/ai-assetra
```

Requirements:

- Node.js 24 LTS
- ai-core
- An Assetra account for uploads

### ai-firebase

Firebase tools: Authentication, Firestore, Realtime Database and Cloud Storage for an agent.

| | |
|---|---|
| npm | `@wawjs/ai-firebase` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-firebase |
| Page | https://ai.itkamianets.com/packages/ai-firebase |

**Purpose.** A toolset that lets an agent work with a Firebase project properly, the way @angular/fire does for Angular apps: read and write data, manage users and files. It knows no project: the agent passes the config, and the project's credentials stay on the agent host.

**Usage.** Add firebaseTools() with the project's credentials to the agent's tools. Choose which services and collections the agent may use, and whether it may write.

**Includes:**

- Firestore, Authentication, Realtime Database and Cloud Storage tools, read-only by default.
- Allow lists for collections, paths and storage prefixes.

**API:**

| Member | What it does |
|---|---|
| `firebaseTools(options)` | The Firebase tools for createAgent, for one project. |
| `firebase.firestore.get / set / query / delete` | Reads and writes Firestore documents. |
| `firebase.auth.users` | Lists, creates and disables users. |
| `firebase.storage.upload / download` | Moves files to and from Cloud Storage. |

**Install:**

```text
npm install @wawjs/ai-firebase
```

Requirements:

- Node.js 24 LTS
- ai-core
- A Firebase project and its credentials

### ai-workspace

Workspace tools: list, read, search, write and edit files, and run commands, inside one folder.

| | |
|---|---|
| npm | `@wawjs/ai-workspace` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-workspace |
| Page | https://ai.itkamianets.com/packages/ai-workspace |

**Purpose.** Coding agents need to read and change a project and run its checks. ai-workspace gives them these tools inside one folder: every path is checked against the folder through real paths, so links cannot lead outside, outputs are bounded, and anything that changes files or runs a command asks the user first.

**Usage.** Add workspaceTools({ root }) to the agent's tools. readOnly offers only the read tools; commands: false leaves out shell.run.

**Includes:**

- Seven tools for files and commands, tested on Windows, including links that point outside.
- Without a root it works in the session's folder, such as the folder of its project.

**API:**

| Member | What it does |
|---|---|
| `workspaceTools(options)` | The tools for createAgent, for one folder: root, readOnly, commands, timeouts and output limits. |
| `files.list / files.read / files.search` | List, read with line numbers, and search the workspace. They run without asking. |
| `files.write / files.edit / files.delete` | Change files. Each asks the user first and shows what will change. |
| `shell.run` | Runs a command in the workspace after the user agrees. |

**Example:**

```ts
import { createAgent } from 'ai-core';
import { workspaceTools } from 'ai-workspace';

const root = process.cwd();
const agent = createAgent({
  name: 'coder',
  provider,
  tools: workspaceTools({ root }),
  cwd: root,
});
```

**Install:**

```text
npm install @wawjs/ai-workspace
```

Requirements:

- Node.js 24 LTS
- ai-core

## Clients

Code for the apps that drive an agent over its HTTP API: a typed client and UI components.

### ai-client

A typed client for the agent HTTP API: every endpoint, streamed events and the chat transcript, for any JavaScript app.

| | |
|---|---|
| npm | `@wawjs/ai-client` |
| Status | in progress |
| Depends on | [`ai-api-schema`](#ai-api-schema) |
| Used by | [`ai-ngx`](#ai-ngx) |
| Repository | https://github.com/IT-Kamianets/ai-client |
| Page | https://ai.itkamianets.com/packages/ai-client |

**Purpose.** Every app that drives an agent needs the same code: requests with the token, reading the event stream, checking the schema version and turning events into a chat. ai-client holds it once, with no framework, so Angular, React, Vue, Electron and Node.js scripts share it.

**Usage.** Create an AgentClient with the agent address and token, then call its methods. sendMessage returns the streamed events; applyEvent folds them into a transcript an app can show.

**Includes:**

- Every endpoint of schema 0.2, with errors as AgentApiError and a version check on the first answer.
- Tested against a real ai-core agent.

**API:**

| Member | What it does |
|---|---|
| `AgentClient` | One agent: info, models, sessions, projects, sendMessage, approve and cancel. |
| `applyEvent, fromSession` | Build the transcript from streamed events or a saved session. |
| `AgentApiError, ContractError` | An error answer of the agent, or an answer that breaks the schema. |

**Example:**

```ts
import { AgentClient, applyEvent, emptyTranscript } from '@wawjs/ai-client';

const client = new AgentClient({ url: 'http://127.0.0.1:53011', token });
const session = await client.createSession({ title: 'Docs' });
let transcript = emptyTranscript;
for await (const event of client.sendMessage(session.id, 'List the files')) {
  transcript = applyEvent(transcript, event);
}
```

**Install:**

```text
npm install @wawjs/ai-client
```

Requirements:

- A browser or Node.js 24 with fetch

### ai-ngx

Angular components for an agent: connect, projects with their sessions, and the chat with tool calls and approvals.

| | |
|---|---|
| npm | `@wawjs/ai-ngx` |
| Status | in progress |
| Depends on | [`ai-client`](#ai-client) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-ngx |
| Page | https://ai.itkamianets.com/packages/ai-ngx |

**Purpose.** The Agent App starter and the apps built from it show the same screens. ai-ngx keeps those screens in one package. They show what the agent holds and send what the user does, with no logic the agent's terminal could not also do.

**Usage.** Add provideAiAgent to the app config, guard the agent pages with aiConnectedGuard and place the components on your pages. They emit outputs and the app navigates.

**Includes:**

- Three components, the agent store and Ukrainian for every string.

**API:**

| Member | What it does |
|---|---|
| `<ai-chat>` | The chat of one session. |
| `<ai-projects>` | Projects with their sessions. |
| `<ai-connect>` | The form that connects to an agent. |
| `provideAiAgent, aiConnectedGuard` | The agent store and the route guard. |

**Example:**

```ts
import { AiChatComponent, AiAgentStore } from '@wawjs/ai-ngx';

@Component({
  imports: [AiChatComponent],
  template: `<ai-chat [client]="store.client()!" [sessionId]="id()" />`,
})
export class SessionPage {
  protected readonly store = inject(AiAgentStore);
  readonly id = input.required<string>();
}
```

**Install:**

```text
npm install @wawjs/ai-ngx
```

Requirements:

- Angular 22 with @wawjs/ngx-ui and @wawjs/ngx-translate, as in ngx-default

### ai-host

The agent host: installs agent CLIs from npm and runs them, in the desktop app or on a server, where the web app also connects the domain with its HTTPS certificate.

| | |
|---|---|
| npm | `@wawjs/ai-host` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core), [`ai-ollama`](#ai-ollama) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-host |
| Page | https://ai.itkamianets.com/packages/ai-host |

**Purpose.** An agent app can install agents from the catalog and run them with their own ports, tokens and settings: on the desktop as a Capacitor plugin with an Electron implementation (with Ollama and local models), and on an Ubuntu server, where one script installs nginx and the ai-host service and the web app manages agents and the domain. All agent logic stays in the agents.

**Usage.** Desktop: add it to the app's dependencies; capacitor sync finds the plugin, and the web code calls AiHost when hostAvailable() is true. Server: run server/setup.sh, open /computer on the server IP, sign in with the host key, install agents and connect the domain; the web code uses detectServerHost() and HostServerClient.

**Includes:**

- 0.2.0: the server host (ai-host serve behind nginx, setup.sh, host key, agents at /agents/<name>, the domain with its Let's Encrypt certificate) and HostServerClient for the web app.
- The AiHost plugin and its Electron implementation; Host for plain Node.js.

**API:**

| Member | What it does |
|---|---|
| `AiHost, hostAvailable` | The plugin and whether this is the desktop app. |
| `catalog, install, start, stop, setEnv` | Agents on this computer. |
| `ollama, installOllama, pullModel` | Ollama and its models, with pullProgress events. |

**Example:**

```ts
import { AiHost, hostAvailable } from '@wawjs/ai-host';

if (hostAvailable()) {
  await AiHost.install({ name: 'waw-code' });
  await AiHost.setEnv({ name: 'waw-code', set: { WAW_CODE_PROVIDER: 'ollama' } });
  const agent = await AiHost.start({ name: 'waw-code' });
  // agent.url and agent.token connect AgentClient
}
```

**Install:**

```text
npm install @wawjs/ai-host
```

Requirements:

- Desktop: an app on @capawesome/capacitor-electron (the Agent App starter's desktop build) and npm from Node.js 24 on the computer
- Server: Ubuntu 24.04 with root access; setup.sh installs the rest
