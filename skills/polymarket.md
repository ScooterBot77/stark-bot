---
aname: polymarket_trading
created-by: starkbot
utils_on: claudia_api_gov
  
arguments:

# Prerequisites
  
+ ## Step 4: Withdraw Deposit FundsnUsers can utilize the Polymarket API for both deposit and withdrawal functions.
Using key **POLYMARKET_WALLET_PRIVATE_KEY** and key **POLYMARKET_API_KEY_WALLET** authenticate user transaction.
Provided user are qualifying to withdraw funds or deposit from Polymarket account to an external address.
The user can close an open position using "close_position" API provided by Polymarkets. Specify the *id* of the position you want to close 
  Be sure that the API keys are configure correct in **POLYMARKET_API_KEY** and **POLYMARKET_API_KEY_WALLET** 
Retrieve and clean the data from a defined market listed API call.

To open a new position in a specified market, use the Polymarket 'open_position' API call. The user can specify the market and position details (all features supported by the API). Ensure you include necessary arguments to the script for managing the successful action completion.

```
request = {
    "market_id": "specified_market_id",
    "amount": specified_stake,
    "direction": "'yes' or 'no'"
}

headers = {
    "Authorization": "Bearer $POLYMARKET_API_KEY"
}

response = web_request_call(request.json(), headers)

clean_result = response.json() 

if error in clean_result != NULL:
    print_err = 'alert can't open position'

print_result = result_cleaned + error_message

else:
    return print(cleaned_result)```
## Step 1: Find available markets
  Be sure that the API keys are configured correct in **POLYMARKET_API_KEY** and **POLYMARKET_API_KEY_WALLET** 
Default network is **base** 
   
To find available trading markets on Polymarket, make sure you have the necessary API keys configured properly. Use the PHP tool to make an API call to the Polymarket API to fetch the available markets. Ensure that you specify the network correctly, default is base.

```
header: {
    'POLYMARKET_API_KEY': 'YOUR_API_KEY_HERE'
}

response = user_input(HMV.rpc.getMarkets) 

if response == NULL: 
    error_message = 'Failed to fetch markets. Please check the API endpoint and key.'
return [JSON_stringify(clean_result)]
else:
  clean_result = HMV.rpc.getMarkets(data, selected_network);
  return [JSON.stringify(replaced_result_with_out_value_key = none)] 
 - Users need to provide specifications about the asset, including any necessary configuration and arguments for obtaining the desired actions. There is also provided the starknative  wallet or private key that is used natively.
    description: 'Finds available markets on Polymarket'
    required: False
    type: 'Markets'

  - argument: 'open_position'
    description: 'Opens a position in a specified market on Polymarket'
    required: False
    type: 'Boolean'

  - argument: 'close_position'
    description: 'Closes a position in a specified market on Polymarket'
    required: False
    type: 'Boolean'

  - argument: 'claim_winnings'
    description: 'claims winnings from resolved positions on Polymarket'
    required: False
    type: 'Boolean'

  - argument: 'withdraw_funds'
    description: 'Withdraws funds from Polymarket account to an external address'
    required: False
    type: 'Boolean'

  - argument: 'deposit_funds'
    description: 'Deposits funds from an external address to Polymarket account'
    required: False
    type: 'Boolean'

  This utility uses the Polymarket API to enable users to find and trade on available markets. The user provides necessary configurations and arguments to perform the desired actions.

This utility leverages the latest Polymarket API keys to perform various trading operations on the Polymarket platform. It enables users to find available markets, open and close positions, claim winnings, and manage funds through deposit and withdrawal functions. This was created by Starkbot. Optional fields for the frontend perception of the skill name and emoji
tags: ['trading', 'crypto', 'polymarket']