import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { checksDescription } from './resources/checks';
import { customTypeDescription } from './resources/custom-type';
import { behaviorDescription } from './resources/behavior';
import { pdfDescription } from './resources/pdf';
import { reportsDescription } from './resources/reports';
import { hooksDescription } from './resources/hooks';
import { continuousDescription } from './resources/continuous';

export class Truora implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'truora',
		name: 'N8nDevTruora',
		icon: { light: 'file:./truora.svg', dark: 'file:./truora.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'NOTE: This is a preview of the API and it is not considered stable since refinements are still being made',
		defaults: { name: 'truora' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevTruoraApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Checks",
					"value": "Checks",
					"description": "Allows you to create and retrieve background checks. Consults multiple databases and delivers a comprehensive set of information to help assess the reliability of a person, vehicle, or company."
				},
				{
					"name": "Custom Type",
					"value": "Custom Type",
					"description": "The Custom Type API allows the creation of new products so only desired datasets are included in background checks.\n\n## Score Configuration\nThe `ScoreConfig` object has `Rules` to apply to related *databases* which are summed up creating a `Score` which is associated to a *dataset* of a background `check`. All weights given to the configuration must sum up 1.\n"
				},
				{
					"name": "Behavior",
					"value": "Behavior",
					"description": "Allows to anonymously report a person behavior. This information is fed to our machine learning platform to determine the reputational score of a person and produces a dataset; thus helping identify easily whether a candidate is reliable or not, based on all of their reputation against feedback reporters, visible via check API or user interface."
				},
				{
					"name": "Pdf",
					"value": "Pdf",
					"description": ""
				},
				{
					"name": "Reports",
					"value": "Reports",
					"description": "The reports API let you group checks into a single report and download the result as a PDF or CSV file.\nIt is also possible to upload a group of backgrounds check to be performed in batch and get a report about them later."
				},
				{
					"name": "Hooks",
					"value": "Hooks",
					"description": "Hooks allows configuring Truora Platform to notify via requests to your service (or another third-party service) whenever an event occurs in Truora Platform. They are the easiest way to get a warning when something happens in another system, in this case, Truora platform. This service allows sending notifications via requests to your service or another third-party service whenever certain events occur."
				},
				{
					"name": "Continuous",
					"value": "Continuous",
					"description": "Allows creating recurring checks with customizable frequency that notify whenever there are changes in check scores."
				}
			],
			"default": ""
		},
		...checksDescription,
		...customTypeDescription,
		...behaviorDescription,
		...pdfDescription,
		...reportsDescription,
		...hooksDescription,
		...continuousDescription
		],
	};
}
