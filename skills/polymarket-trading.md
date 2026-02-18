---
name: polymarket-trading
version: 1.0.0
author: StarkBot
requires_tools: 
among {where [tool polymarket_api, tool web_fetch, tool twitter]
homepage: https://docs.example.com
arguments:
actions_inputs:
target: 
  description: "Find tradable assets select values"
  required: true
  polity_nft:
  description: Find's user polly market totals 
  required: false
position: 
  description: How many positions a user has
  required: false
details: 
  [...other_action_settings]
datetime_aware: 
  [...datetime_aware settings]

---


# My Brand New Skill

## Overview
This skill subscribes to reserved trader portfolios

## Prerequisites

\`\`\`json
{
   "tool": "polymarket_api",
   "asset_id": "{{target}}",
   "data": "relevant)
}
