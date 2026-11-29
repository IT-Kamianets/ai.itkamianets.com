# IT Kamianets AI Framework: packages

Every package of the IT Kamianets AI Framework (also called AI ITKP): what it does, what it depends on, and how to install it. Use this file to choose packages for a new agent.

- Website: https://ai.itkamianets.com
- Source: https://github.com/IT-Kamianets
- This file: https://ai.itkamianets.com/packages.md (generated from the website catalog on every build)

8 packages: 1 schemas, 1 core, 2 providers, 4 integrations. 2 constructors, 2 agents.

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

## Constructors

A constructor is a starter repository for one kind of project: an agent you run as a command, or an app that drives an agent over its HTTP API.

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

For apps that drive an agent over its HTTP API. Built on the ngx-default Angular template: Google sign-in, projects saved to the account, and a chat with tool calls and approvals. It ships to the web today; Android and iOS with Capacitor and Windows, macOS and Linux with Electron come next. The agent itself runs elsewhere, usually on the user's computer.

| | |
|---|---|
| Kind | A web, phone and desktop app for an agent |
| Status | in progress |
| Built with it | wawCode app, openUnity app |
| Starts with | [`ai-api-schema`](#ai-api-schema) |
| Adds when needed | - |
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
| npm | `@itkamianets/ai-api-schema` |
| Status | in progress |
| Depends on | nothing |
| Used by | [`ai-core`](#ai-core) |
| Repository | https://github.com/IT-Kamianets/ai-api-schema |
| Page | https://ai.itkamianets.com/packages/ai-api-schema |

**Purpose.** Apps that drive an agent, such as the openUnity web, mobile and desktop clients, are often written by other developers in other stacks. This package describes the ai-core HTTP API as JSON Schema, with TypeScript types generated from it, so an app can be built and checked without reading the agent's code. ai-core implements the schema; apps validate against it.

**Usage.** Import the types in a TypeScript app, or validate requests and events against the JSON Schema files with any validator. Every response carries the schema version, so an app can tell when the agent is newer than it knows.

**Includes:**

- Version 0.1: six schema files for agent info, sessions, messages, events, approvals and requests.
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
npm install @itkamianets/ai-api-schema
```

Requirements:

- None: JSON Schema files, plus TypeScript types for TypeScript apps

## Core

The agent engine every agent runs on. It has no domain logic.

### ai-core

The agent engine: model providers, tools, prompts, rules, skills, sessions, permissions and an HTTP API with streaming.

| | |
|---|---|
| npm | `@itkamianets/ai-core` |
| Status | in progress |
| Depends on | [`ai-api-schema`](#ai-api-schema) |
| Used by | [`ai-ollama`](#ai-ollama), [`ai-anthropic`](#ai-anthropic), [`ai-unity`](#ai-unity), [`ai-assetra`](#ai-assetra), [`ai-firebase`](#ai-firebase), [`ai-workspace`](#ai-workspace) |
| Repository | https://github.com/IT-Kamianets/ai-core |
| Page | https://ai.itkamianets.com/packages/ai-core |

**Purpose.** Every agent built on the framework runs on ai-core. It owns the agent loop: it sends the conversation to a model provider, runs the tools the model asks for after checking permissions, and streams every step to the terminal or to an app over HTTP. It knows nothing about Unity, Firebase or any other domain. Those come as tool packages, and an agent's own prompts, rules and skills come from the agent.

**Usage.** Create an agent with createAgent and give it a provider, the tool packages it needs, and its prompts, rules and skills. Run it in the terminal with agent.chat(), or start the HTTP server with agent.serve() so apps can connect. Sessions keep the conversation and can be resumed later.

**Includes:**

- Agent loop, providers, tools with permission checks, prompts, rules and skills.
- Terminal chat, one-shot runs and sessions on disk.
- System detection, MCP client and the HTTP API with streaming, on this computer only by default.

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
import { createAgent } from '@itkamianets/ai-core';
import { ollama } from '@itkamianets/ai-ollama';
import { unityTools } from '@itkamianets/ai-unity';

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
npm install @itkamianets/ai-core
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
| npm | `@itkamianets/ai-ollama` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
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
import { detectSystem } from '@itkamianets/ai-core';
import { detectOllama, recommendModels, pullModel } from '@itkamianets/ai-ollama';

const status = await detectOllama();
// Not installed: ask the user, then call installOllama().

const [model] = recommendModels(await detectSystem());
await pullModel(model.name, (progress) => console.log(progress.percent));
```

**Install:**

```text
npm install @itkamianets/ai-ollama
```

Requirements:

- Node.js 24 LTS
- ai-core
- Ollama on the agent host; the package can install it when the user agrees

### ai-anthropic

Claude models through the Anthropic API: streaming chat with tool calls, prompt caching and refusal fallbacks.

| | |
|---|---|
| npm | `@itkamianets/ai-anthropic` |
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
npm install @itkamianets/ai-anthropic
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
| npm | `@itkamianets/ai-unity` |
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
import { unityTools } from '@itkamianets/ai-unity';

const tools = unityTools({ project: 'C:/Projects/MyGame' });
// unity.scene.read, unity.object.create, unity.object.transform,
// unity.object.delete, unity.material.set
```

**Install:**

```text
npm install @itkamianets/ai-unity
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
| npm | `@itkamianets/ai-assetra` |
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
npm install @itkamianets/ai-assetra
```

Requirements:

- Node.js 24 LTS
- ai-core
- An Assetra account for uploads

### ai-firebase

Firebase tools: Authentication, Firestore, Realtime Database and Cloud Storage for an agent.

| | |
|---|---|
| npm | `@itkamianets/ai-firebase` |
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
npm install @itkamianets/ai-firebase
```

Requirements:

- Node.js 24 LTS
- ai-core
- A Firebase project and its credentials

### ai-workspace

Workspace tools: list, read, search, write and edit files, and run commands, inside one folder.

| | |
|---|---|
| npm | `@itkamianets/ai-workspace` |
| Status | in progress |
| Depends on | [`ai-core`](#ai-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/IT-Kamianets/ai-workspace |
| Page | https://ai.itkamianets.com/packages/ai-workspace |

**Purpose.** Coding agents need to read and change a project and run its checks. ai-workspace gives them these tools inside one folder: every path is checked against the folder through real paths, so links cannot lead outside, outputs are bounded, and anything that changes files or runs a command asks the user first.

**Usage.** Add workspaceTools({ root }) to the agent's tools. readOnly offers only the read tools; commands: false leaves out shell.run.

**Includes:**

- Seven tools for files and commands, tested on Windows, including links that point outside.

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
npm install @itkamianets/ai-workspace
```

Requirements:

- Node.js 24 LTS
- ai-core
