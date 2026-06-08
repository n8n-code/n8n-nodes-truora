import type { INodeProperties } from 'n8n-workflow';

export const reportsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					]
				}
			},
			"options": [
				{
					"name": "List Reports",
					"value": "List Reports",
					"action": "List Reports",
					"description": "Lists all reports asociated with the client or user requesting.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/reports"
						}
					}
				},
				{
					"name": "Create Report",
					"value": "Create Report",
					"action": "Create Report",
					"description": "Creates a Report to which it is possible to associate multiple Checks.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/reports"
						}
					}
				},
				{
					"name": "Get Report",
					"value": "Get Report",
					"action": "Get Report",
					"description": "Returns a report with the given ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/reports/{{$parameter[\"report_id\"]}}"
						}
					}
				},
				{
					"name": "Batch Upload",
					"value": "Batch Upload",
					"action": "Batch Upload",
					"description": "Upload multiple checks and associate them to the report. The inputs for these checks must be sent in an xlsx file, please use the following templates:\n\n**Person:** [Chile](https://app.truora.com/files/person/person-input-cl.xlsx), [Colombia](https://app.truora.com/files/person/person-input-co.xlsx), [Mexico](https://app.truora.com/files/person/person-input-mx.xlsx), [Peru](https://app.truora.com/files/person/person-input-pe.xlsx), [Costa Rica](https://app.truora.com/files/person/person-input-cr.xlsx), [Brazil](https://app.truora.com/files/person/person-input-br.xlsx)\n\n**Vehicle:** [Chile](https://app.truora.com/files/vehicle/vehicle-input-cl.xlsx), [Colombia](https://app.truora.com/files/vehicle/vehicle-input-co.xlsx), [Mexico](https://app.truora.com/files/vehicle/vehicle-input-mx.xlsx), [Peru](https://app.truora.com/files/vehicle/vehicle-input-pe.xlsx)\n\n**Company** [Colombia](https://app.truora.com/files/company/company-input-co.xlsx), [Mexico](https://app.truora.com/files/company/company-input-mx.xlsx), [Brazil](https://app.truora.com/files/company/company-input-br.xlsx)\n\nKeep in mind that we currently do not support batch uploads for custom check types. Background checks created by batch upload are processed with low priority.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/reports/{{$parameter[\"report_id\"]}}/upload"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/reports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Start Key",
			"name": "start_key",
			"description": "Start value for pagination.",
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
						"Reports"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "filter reports created by the specified username",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"List Reports"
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
						"Reports"
					],
					"operation": [
						"List Reports"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/reports",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Create Report"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/reports<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Create Report"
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
						"Reports"
					],
					"operation": [
						"Create Report"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/reports/{report_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Report"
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
						"Reports"
					],
					"operation": [
						"Get Report"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/reports/{report_id}/upload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Batch Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/reports/{report_id}/upload<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Batch Upload"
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
						"Reports"
					],
					"operation": [
						"Batch Upload"
					]
				}
			}
		},
];
