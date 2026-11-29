---
title: AI agents
description: Set up Astro on your Discord server by chatting with Claude, ChatGPT or any other AI assistant
---

## Quick start

Copy this message and send it to Claude or ChatGPT:

```
I want to set up Astro, a Discord bot for temporary voice channels, on my Discord server. Read https://astro-bot.space/guides/ai-agents, help me connect Astro to you if it isn't yet, then set it up with me step by step.
```

That's it, the AI will guide you through the rest. The steps below explain what it will ask you to do.

## Connect Astro to your AI

Your AI needs to be connected to Astro before it can change anything in your server. You only need to do this once, using this link:

```
https://mcp.astro-bot.space/mcp
```

### Claude

Open **Customize → Connectors**, click **+ Add** and then **Add custom connector**, name it Astro, paste the link above and click **Add**.

_Custom connectors work on every Claude plan, the free plan can add one._

### ChatGPT

Open **Plugins**, click **+** and then **Add custom MCP server**, name it Astro, paste the link above and create it.

_Custom connectors are only available on some paid ChatGPT plans, and on some of them the AI can only look at your settings without changing them. Check [OpenAI's help page](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-connectors) to see what your plan includes._

## Adding Astro to your server

If Astro isn't in your server yet, the AI gives you a link to add it.  
Open the link, pick your server if Discord asks, click **Authorize**, then go back to the chat and tell the AI you're done.

## What you can do

Once Astro is connected, you can ask the AI to set up and change Astro in the servers you manage, for example:

- _"Create a generator for my gaming category that names channels after the game being played"_
- _"Why are temporary channels not being created in my server?"_
- _"Show me all the voice roles of my server"_

The AI can see and change generators, interfaces, voice roles, templates, the bot profile and language.

## Log in with Discord

The first time the AI uses Astro, it opens a page where you log in with Discord and approve the access.  
You can give **read only** access if you only want the AI to look at your servers, without changing anything.

You can see and disconnect your AI apps at any time from [Connected apps](/connected-apps).

## Coding agents

In Claude Code, Cursor, VS Code, Codex and other coding agents just ask the agent to add Astro for you:

```
Add the Astro MCP server: https://mcp.astro-bot.space/mcp
```

_In Claude Code you can install the Astro plugin instead, it adds the MCP server and teaches the agent how to configure Astro:_

```
/plugin marketplace add bot-astro/astro-mcp
/plugin install astro@astro-mcp
```
