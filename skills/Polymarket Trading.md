### Step 3: Open a Position
1. Open a position on the specific market ID.
\```json
{"tool": "web3_preset_function_call", "preset": "Mainnet_Polymarket🔮_Trading/Cardboard_Settlement_Vault_GOV⚖️_Approve.Admin_Governance_Trading", "selected_network": "base", "arguments": { "market_id": "{{target}}" }, "interact_with": { "token_id": "{{token_id}}", "approve": true}
}
\```

### Step 4: Claim Winnings
1. Check available winnings on the contracts for the wallet address.
\```json
{"tool": "web_fetch", "url": "https://api.polymarket.com/v1/user/winnings", "method": "GET", "headers": {"Authorization": "Bearer {{API_key}}"}}### Step 6: Withdraw/Deposit
1. Withdraw/Deposit the funds in the contract.
    ```json
       {"tool": "web3_preset_function_call", "preset": "Mainnet_Polymarket🔮_Trading/Cardboard_Settlement_Vault_GOV⚖️_Approve.Admin_Governance_Trading", "selected_network": "base"