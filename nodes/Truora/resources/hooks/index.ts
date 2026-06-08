import type { INodeProperties } from 'n8n-workflow';

export const hooksDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					]
				}
			},
			"options": [
				{
					"name": "List Hook",
					"value": "List Hook",
					"action": "Lists all hooks",
					"description": "Lists all the configured hooks in your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/hooks"
						}
					}
				},
				{
					"name": "Create Hook",
					"value": "Create Hook",
					"action": "Creates a hook subscription",
					"description": "Creates a hook subscription to notify events in Truora plataform. Subscriptions broadcast data as events occur and additional subscription instances are not required in order to refresh the information. Events are received in an array as a JWT and are decoded using the signing key returned by this endpoint. Their structure is as follows:\n\n```\n{\n    \"events\": [\n        {\n            \"event_action\": \"created\",\n            \"event_type\": \"check\",\n            \"id\": \"HKEdd28c569cf5eb74e45f0f4c092096e62c1c95ba2\",\n            \"object\": {\n                \"check_id\": \"CHK9c39003424c521aec8566ce59e1ddc86\",\n                \"country\": \"CO\",\n                \"creation_date\": \"2020-04-01T23:00:30.581232281Z\",\n                \"homonym_score\": 0,\n                \"id_score\": 0,\n                \"national_id\": \"1151959906\",\n                \"previous_check\": \"CHK4ec814fecd147eaae41027081d7d5caf\",\n                \"score\": -1,\n                \"status\": \"not_started\",\n                \"type\": \"person\",\n                \"update_date\": \"2020-04-01T23:00:30.680937413Z\"\n            },\n            \"timestamp\": \"2020-04-01T23:00:30Z\",\n            \"version\": \"1.0\"\n        }\n    ],\n    \"iat\": 1585782031,\n    \"iss\": \"Truora\"\n}\n```\n\nKeep in mind that the object attribute varies depending on the event_type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/hooks"
						}
					}
				},
				{
					"name": "Delet Hook",
					"value": "Delet Hook",
					"action": "Deletes hook",
					"description": "Deletes hook configuration.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/hooks/{{$parameter[\"hook_id\"]}}"
						}
					}
				},
				{
					"name": "Update Hook",
					"value": "Update Hook",
					"action": "Updates hook",
					"description": "Updates a hook configuration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/hooks/{{$parameter[\"hook_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/hooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"List Hook"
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
						"Hooks"
					],
					"operation": [
						"List Hook"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/hooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Create Hook"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/hooks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Create Hook"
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
						"Hooks"
					],
					"operation": [
						"Create Hook"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/hooks/{hook_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Delet Hook"
					]
				}
			}
		},
		{
			"displayName": "Hook Id",
			"name": "hook_id",
			"required": true,
			"description": "Hook ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Delet Hook"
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
						"Hooks"
					],
					"operation": [
						"Delet Hook"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/hooks/{hook_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Update Hook"
					]
				}
			}
		},
		{
			"displayName": "Hook Id",
			"name": "hook_id",
			"required": true,
			"description": "Hook ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Update Hook"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/hooks/{hook_id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"Update Hook"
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
						"Hooks"
					],
					"operation": [
						"Update Hook"
					]
				}
			}
		},
];
