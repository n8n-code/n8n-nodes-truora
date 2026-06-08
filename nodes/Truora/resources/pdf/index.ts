import type { INodeProperties } from 'n8n-workflow';

export const pdfDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Pdf"
					]
				}
			},
			"options": [
				{
					"name": "Get PDF",
					"value": "Get PDF",
					"action": "Get PDF",
					"description": "Downloads the PDF in the specified language, Spanish by default.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/checks/{{$parameter[\"check_id\"]}}/pdf"
						}
					}
				},
				{
					"name": "Create PDF",
					"value": "Create PDF",
					"action": "Create PDF",
					"description": "Creates a PDF containing the background check results.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/checks/{{$parameter[\"check_id\"]}}/pdf"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/checks/{check_id}/pdf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pdf"
					],
					"operation": [
						"Get PDF"
					]
				}
			}
		},
		{
			"displayName": "Lang",
			"name": "lang",
			"description": "Used to specify the language for the PDF, if not specified the PDF will be downloaded in Spanish.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "lang",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pdf"
					],
					"operation": [
						"Get PDF"
					]
				}
			}
		},
		{
			"displayName": "Check Id",
			"name": "check_id",
			"required": true,
			"description": "ID of the check",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pdf"
					],
					"operation": [
						"Get PDF"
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
						"Pdf"
					],
					"operation": [
						"Get PDF"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/checks/{check_id}/pdf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pdf"
					],
					"operation": [
						"Create PDF"
					]
				}
			}
		},
		{
			"displayName": "Check Id",
			"name": "check_id",
			"required": true,
			"description": "ID of the check",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Pdf"
					],
					"operation": [
						"Create PDF"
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
						"Pdf"
					],
					"operation": [
						"Create PDF"
					]
				}
			}
		},
];
