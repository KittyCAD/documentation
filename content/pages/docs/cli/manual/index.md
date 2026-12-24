---
title: 'CLI Manual'
excerpt: Install the Zoo CLI, sign in and automate CAD tasks from your terminal. Use Zoo MCP to work from ChatGPT, Codex, Claude or Grok instead.
---

Zoo CLI, or `zoo`, is a command-line interface to Zoo for use in your terminal or your scripts.

Use the CLI for repeatable commands in a terminal or script. To ask ChatGPT, Codex, Claude or Grok to model a part or convert a CAD file in conversation, [connect Zoo MCP](/docs/developer-tools/mcp).

-   [Available commands](/docs/developer-tools/cli/manual/zoo)

## Installation

You can find installation instructions on [the latest release](https://github.com/KittyCAD/cli/releases).

## Configuration

Run [`zoo auth login`](/docs/developer-tools/cli/manual/zoo_auth_login) to authenticate with your Zoo account. Alternatively, `zoo` will respect the `ZOO_API_TOKEN` [environment variable](/docs/developer-tools/cli/manual/zoo#about).

Declare your aliases for often-used commands with [`zoo alias set`](/docs/developer-tools/cli/manual/zoo_alias_set).

## Support

Ask usage questions and send us feedback in [Discussions](https://github.com/KittyCAD/cli/discussions)

Report bugs or search for existing feature requests in our [issue
tracker](https://github.com/KittyCAD/cli/issues)

For direct help from the Zoo team, email [support@zoo.dev](mailto:support@zoo.dev).
