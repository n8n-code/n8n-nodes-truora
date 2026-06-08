import type { INodeProperties } from 'n8n-workflow';

export const customTypeDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					]
				}
			},
			"options": [
				{
					"name": "Delete Custom Type",
					"value": "Delete Custom Type",
					"action": "Delete Custom Type",
					"description": "Allows deleting a custom type. Person, vehicle, and company types cannot be deleted",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/config"
						}
					}
				},
				{
					"name": "List Score Configs",
					"value": "List Score Configs",
					"action": "List Score Configurations",
					"description": "Lists the custom score configurations of the associated account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/config"
						}
					}
				},
				{
					"name": "Create Score Config",
					"value": "Create Score Config",
					"action": "Create Score Configurations",
					"description": "Create a custom score configuration selecting the weight for each background check dataset and the country where it applies. Weights are numbers between 0 and 1 that represent how impactful the dataset is for the score. Keep in mind that the sum of all weights must equal 1.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/config"
						}
					}
				},
				{
					"name": "Update Custom Type",
					"value": "Update Custom Type",
					"action": "Update Custom Type",
					"description": "Allows updating a custom type. Person, vehicle, and company types are not modifiable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/config"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Delete Custom Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "Name of the custom type to be deleted",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Delete Custom Type"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "Country where the custom type is valid",
			"default": "BR",
			"type": "options",
			"options": [
				{
					"name": "BR",
					"value": "BR"
				},
				{
					"name": "CL",
					"value": "CL"
				},
				{
					"name": "CO",
					"value": "CO"
				},
				{
					"name": "CR",
					"value": "CR"
				},
				{
					"name": "EC",
					"value": "EC"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "PE",
					"value": "PE"
				},
				{
					"name": "ALL",
					"value": "ALL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Delete Custom Type"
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
						"Custom Type"
					],
					"operation": [
						"Delete Custom Type"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"List Score Configs"
					]
				}
			}
		},
		{
			"displayName": "Start Key",
			"name": "start_key",
			"description": "The key to start the pagination",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"List Score Configs"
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
						"Custom Type"
					],
					"operation": [
						"List Score Configs"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Create Score Config"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/config<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Create Score Config"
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
						"Custom Type"
					],
					"operation": [
						"Create Score Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Update Custom Type"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/config<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Type"
					],
					"operation": [
						"Update Custom Type"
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
						"Custom Type"
					],
					"operation": [
						"Update Custom Type"
					]
				}
			}
		},
];
