import type { INodeProperties } from 'n8n-workflow';

export const checksDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					]
				}
			},
			"options": [
				{
					"name": "List Checks",
					"value": "List Checks",
					"action": "List Checks",
					"description": "Lists the existing checks in the account or in a specified report.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/checks"
						}
					}
				},
				{
					"name": "Create Check",
					"value": "Create Check",
					"action": "Create a background check",
					"description": "Creates a background check and queues it to start collecting information. The full details of background checks can be retrieved with their respective Check IDs using getCheck endpoint. Keep in mind that, depending on the check type, input document, and country of a search, certain inputs are required. You should always provide as many inputs as possible in order to get the highest accuracy.\n\nIf your check type is not referenced in the following table, please reach out to find out the fields that apply for you.\n\n| Country | Person-National | PersonForeigner | Company | Vehicle-National | Vehicle-Foreigner |\n|:-------:|:---------------:|:---------------:|:-------:|:----------------:|:-----------------:|\n| Chile<br>CL | national_id*<br>date_of_birth<br>phone_number | foreign_id*<br>date_of_birth*<br>phone_number<br>first_name*<br>last_name*<br>native_country* | N/A | national_id*<br>license_plate*<br>payment_date (Santiago only)<br>driver_license (Santiago only) | foreign_id*<br>first_name*<br>last_name*<br>date_of_birth*<br>native_country*<br>license_plate*<br>payment_date (Santiago only)<br>driver_license (Santiago only) |\n| Colombia<br>CO | national_id*<br>date_of_birth<br>issue_date<br>phone_number | foreign_id* or PEP*<br>date_of_birth<br>phone_number<br>issue_date* | tax_id*<br>national_id | national_id*<br>date_of_birth<br>phone_number<br>license_plate*<br>owner_document_type<br>owner_document_id | foreign_id*<br>date_of_birth<br>phone_number<br>license_plate*<br>issue_date* |\n| Mexico<br>MX | national_id*<br>phone_number | foreign_id* | tax_id* | license_plate*<br>national_id<br>vehicle_id<br>driver_license(Estado de Mexico only) | N/A |\n| Brazil<br>BR | national_id*<br>date_of_birth*<br>region*<br>phone_number | N/A | tax_id* | license_plate* | N/A |\n| Costa Rica<br>CR | national_id*<br>phone_number | foreign_id* | N/A | license_plate* | N/A |\n| Ecuador<br>EC | national_id*<br>phone_number | foreign_id* | tax_id* | license_plate* | N/A |\n| Peru<br>PE | national_id*<br>date_of_birth<br>phone_number | foreign_id*<br>ptp<br>date_of_birth*<br>phone_number | N/A | national_id*<br>date_of_birth<br>license_plate* | foreign_id*<br>ptp<br>date_of_birth*<br>license_plate* |\n| Argentina<br>AR | national_id* | N/A | N/A | national_id* | N/A |\n| International<br>ALL | name* | name* | company_name* | N/A | N/A |\n\n(*) Required field",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/checks"
						}
					}
				},
				{
					"name": "Get Health Dashboard",
					"value": "Get Health Dashboard",
					"action": "Get Health Dashboard",
					"description": "Get the status of a database",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/checks/health"
						}
					}
				},
				{
					"name": "Get Check",
					"value": "Get Check",
					"action": "Get Background Check",
					"description": "Returns the results of the check that matches the ID provided, complete with a set of scores explained below.\n\n### Scores:\n\n\n- **Global Score**: Average risk associated with a person, company or vehicle, according to  the background check results. The global score considers results that are validated with the  ID number provided. The score ranges from 0 to 1, where 0 represents high risk and 1 low risk.\n\n\n- **ID Score**: Average risk associated with a person according to the background check  results. The ID score considers the results that are validated with a person identity  document. The score ranges from 0 to 1, where 0 represents high risk and 1 low risk. \n\n\n- **Homonym Score**: Average risk associated with a person according to the background check  results. The homonym score considers results that are validated against the name of a person and could not be validated with their ID number. These results might have homonyms associated with them. The score ranges from 0 to 1, where 0 represents high risk and 1 low risk.\n\n\nIn order to calculate these scores, a weighted average is considered with different weights allocated to each dataset. Scores can be customized using the config endpoints by assigning a weight to each dataset according to its relevance.\n\nKeep in mind that results from the API vary depending on the country, check type and the inputs entered on check creation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/checks/{{$parameter[\"check_id\"]}}"
						}
					}
				},
				{
					"name": "List Check Details",
					"value": "List Check Details",
					"action": "List Check Details",
					"description": "Lists all details associated with a Check. It can be paginated.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/checks/{{$parameter[\"check_id\"]}}/details"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"List Checks"
					]
				}
			}
		},
		{
			"displayName": "Start Key",
			"name": "start_key",
			"description": "Start key value for the pagination",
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
						"Checks"
					],
					"operation": [
						"List Checks"
					]
				}
			}
		},
		{
			"displayName": "Report Id",
			"name": "report_id",
			"description": "Report id checks to be returned",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "report_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"List Checks"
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
						"Checks"
					],
					"operation": [
						"List Checks"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Create Check"
					]
				}
			}
		},
		{
			"displayName": "Truora Priority",
			"name": "Truora-Priority",
			"description": "Describes the background check priority. The amount of high priority checks is limited by country. Medium priority is used by default",
			"default": "low",
			"type": "options",
			"options": [
				{
					"name": "Low",
					"value": "low"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "High",
					"value": "high"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Truora-Priority": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Create Check"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/checks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Create Check"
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
						"Checks"
					],
					"operation": [
						"Create Check"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/checks/health",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Health Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "Country in ISO 3166, uppercase",
			"default": "",
			"type": "string",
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
						"Checks"
					],
					"operation": [
						"Get Health Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Unix Timestamp Seconds",
			"name": "unixTimestampSeconds",
			"description": "Unix timestamp in seconds. Send a day timestamp to view the database hourly status for that day or send the current time to know the current database status",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "unixTimestampSeconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Health Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Unixtimezone Offset Seconds",
			"name": "unixtimezoneOffsetSeconds",
			"description": "Offset between the local time and the UTC time in seconds. (e.g., Colombia is at UTC -18000 seconds)\r\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "unixtimezoneOffsetSeconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Health Dashboard"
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
						"Checks"
					],
					"operation": [
						"Get Health Dashboard"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/checks/{check_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Check"
					]
				}
			}
		},
		{
			"displayName": "Check Id",
			"name": "check_id",
			"required": true,
			"description": "Check ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Check"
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
						"Checks"
					],
					"operation": [
						"Get Check"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/checks/{check_id}/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Start Key",
			"name": "start_key",
			"description": "Start key value for the pagination",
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
						"Checks"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Lang",
			"name": "lang",
			"description": "This parameter is used to specify the language wanted for details, if not specified details will come in their original language.",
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
						"Checks"
					],
					"operation": [
						"List Check Details"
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
						"Checks"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
];
