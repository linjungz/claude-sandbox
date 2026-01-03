# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This repository contains a custom Claude Code agent configuration for number-to-English word conversion functionality.

## Custom Agents

### number-to-english-converter

Located at `.claude/agents/number-to-english-converter.md`

This agent specializes in implementing number-to-English word conversion systems for web applications. It handles:
- Integer conversion (negative billions to positive billions)
- Decimal/fractional number conversion
- Proper English grammar and hyphenation rules
- Input validation and error handling
- Web application architecture for conversion features

The agent is invoked automatically when users request number-to-words conversion functionality or need help implementing such features in web applications.
