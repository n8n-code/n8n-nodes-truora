import type { INodeProperties } from 'n8n-workflow';

export const behaviorDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Behavior"
					]
				}
			},
			"options": [
				{
					"name": "Report Behavior",
					"value": "Report Behavior",
					"action": "Report Behavior",
					"description": "Creates a behavior item to report employee conducts that do not or might not be included in their background check. This report includes both possitive and negative behaviors and sorts them by severity.\n\n### Reasons to report a person\n\n<table>\n  <tr>\n    <td style=\"width: 100px\"><center><b>Very High</b><br>(Score: 1)</td>\n    <td>Rape, Drug Dealing, Sexual Harassment</td>\n  </tr>\n  <tr>\n    <td><center><b>High</b><br>(Score: 0.8)</td>\n    <td>Theft, Fights, Aggressive Behaviour, Identity Fraud, Drunk, Drug Possession</td>\n  </tr>\n  <tr>\n    <td><center><b>Medium</b><br>(Score: 0.6)</td>\n    <td>Absences</td>\n  </tr>\n  <tr>\n    <td><center><b>Low</b><br>(Score: 0.4)</td>\n    <td>Tardiness, Confidentiality Breach</td>\n  </tr>\n  <tr>\n    <td><center><b>None</b><br>(Score: 0)</td>\n    <td>Good Reputation</td>\n  </tr>\n  <tr>\n    <td><center><b>Unknown</b></td>\n    <td>No information</td>\n  </tr>\n</table>\n\n**NOTE:** If the reason of your report is not here, please contact Truora support team.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/behavior"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/behavior",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Behavior"
					],
					"operation": [
						"Report Behavior"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/behavior<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Behavior"
					],
					"operation": [
						"Report Behavior"
					]
				}
			}
		},
		{
			"displayName": "Truora API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate a request, the `Truora-API-Key` header must be provided along with the user API key.\n\nAn API key is a unique [**JWT**](https://en.wikipedia.org/wiki/JSON_Web_Token) linked to a user account.\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Truora-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Behavior"
					],
					"operation": [
						"Report Behavior"
					]
				}
			}
		},
];
