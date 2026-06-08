import type { INodeProperties } from 'n8n-workflow';

export const continuousDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					]
				}
			},
			"options": [
				{
					"name": "List Continuous Checks",
					"value": "List Continuous Checks",
					"action": "List Continuous Checks",
					"description": "Lists all continuous checks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/continuous-checks"
						}
					}
				},
				{
					"name": "Create Continuous Check",
					"value": "Create Continuous Check",
					"action": "Create Continuous Check",
					"description": "Creates a continuous check that will run background checks recurrently according to the frequency provided.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/continuous-checks"
						}
					}
				},
				{
					"name": "Get Continuous Check",
					"value": "Get Continuous Check",
					"action": "Get Continuous Check",
					"description": "Lists history associated with a Check. It can be paginated",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/continuous-checks/{{$parameter[\"continuous_check_id\"]}}"
						}
					}
				},
				{
					"name": "Update Continuous Check",
					"value": "Update Continuous Check",
					"action": "Update Continuous Check",
					"description": "Updates a continuous check",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/continuous-checks/{{$parameter[\"continuous_check_id\"]}}"
						}
					}
				},
				{
					"name": "GET V 1 Continuous Checks History",
					"value": "GET V 1 Continuous Checks History",
					"action": "GET V 1 Continuous Checks History",
					"description": "Lists background check logs. It can be paginated\r\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/continuous-checks/{{$parameter[\"continuous_check_id\"]}}/history"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/continuous-checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"List Continuous Checks"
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
						"Continuous"
					],
					"operation": [
						"List Continuous Checks"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/continuous-checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"Create Continuous Check"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/continuous-checks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"Create Continuous Check"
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
						"Continuous"
					],
					"operation": [
						"Create Continuous Check"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/continuous-checks/{continuous_check_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"Get Continuous Check"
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
						"Continuous"
					],
					"operation": [
						"Get Continuous Check"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/continuous-checks/{continuous_check_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"Update Continuous Check"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/continuous-checks/{continuous_check_id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"Update Continuous Check"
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
						"Continuous"
					],
					"operation": [
						"Update Continuous Check"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/continuous-checks/{continuous_check_id}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"GET V 1 Continuous Checks History"
					]
				}
			}
		},
		{
			"displayName": "Continuous Check Id",
			"name": "continuous_check_id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Continuous"
					],
					"operation": [
						"GET V 1 Continuous Checks History"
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
						"Continuous"
					],
					"operation": [
						"GET V 1 Continuous Checks History"
					]
				}
			}
		},
];
