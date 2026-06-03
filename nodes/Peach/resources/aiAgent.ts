import { INodeProperties } from 'n8n-workflow';

export const aiAgentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['aiAgent'],
			},
		},
		options: [
			{
				name: 'Connect',
				value: 'connect',
				description: 'Connect a contact to an AI Agent',
				action: 'Connect a contact to an ai agent',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v1/events',
						body: {
							event_type: 'connect_to_ai_agent',
							contact: {
								phone_number: '={{$parameter["phoneNumber"]}}',
								name: '={{$parameter["additionalFields"]["name"] || undefined}}',
								email: '={{$parameter["additionalFields"]["email"] || undefined}}',
							},
							template_message: {
								whats_app_template_id: '={{$parameter["templateId"]}}',
								liquid_values: '={{$parameter["liquidValues"]}}',
								retry_until: '={{$parameter["additionalFields"]["retryUntil"] || undefined}}',
								retry_window: '={{$parameter["additionalFields"]["retryWindow"] ? { start_at: $parameter["additionalFields"]["retryWindow"]["retryWindowProperties"]["startAt"], end_at: $parameter["additionalFields"]["retryWindow"]["retryWindowProperties"]["endAt"], timezone: $parameter["additionalFields"]["retryWindow"]["retryWindowProperties"]["timezone"] } : undefined}}',
							},
							ai_agent: {
								id: '={{$parameter["agentId"]}}',
							},
						},
					},
				},
			},
		],
		default: 'connect',
	},
];

export const aiAgentFields: INodeProperties[] = [
	{
		displayName: 'Phone Number',
		name: 'phoneNumber',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['aiAgent'],
				operation: ['connect'],
			},
		},
		default: '',
		description: 'The phone number of the contact (including country code)',
	},
	{
		displayName: 'AI Agent ID',
		name: 'agentId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['aiAgent'],
				operation: ['connect'],
			},
		},
		default: '',
		description: 'The ID of the AI Agent to connect',
	},
	{
		displayName: 'Template ID',
		name: 'templateId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['aiAgent'],
				operation: ['connect'],
			},
		},
		default: '',
		description: 'The ID of the WhatsApp template to send',
	},
	{
		displayName: 'Liquid Values',
		name: 'liquidValues',
		type: 'json',
		displayOptions: {
			show: {
				resource: ['aiAgent'],
				operation: ['connect'],
			},
		},
		default: '{}',
		description: 'The variables for the template (e.g., {"name": "John"}) in JSON format',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['aiAgent'],
				operation: ['connect'],
			},
		},
		options: [
			{
				displayName: 'Contact Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'The name of the recipient contact',
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
				description: 'The email address of the recipient contact',
			},
			{
				displayName: 'Retry Until',
				name: 'retryUntil',
				type: 'dateTime',
				default: '',
				description: 'ISO 8601 datetime until which the Template Message will be attempted to be re-sent',
			},
			{
				displayName: 'Retry Window',
				name: 'retryWindow',
				type: 'fixedCollection',
				default: {},
				description: 'The hour and minute window during which to retry delivery',
				options: [
					{
						displayName: 'Retry Window Properties',
						name: 'retryWindowProperties',
						values: [
							{
								displayName: 'Start At (HH:MM)',
								name: 'startAt',
								type: 'string',
								default: '08:00',
								placeholder: '08:00',
								description: 'The hour and minute (in HH:MM format) at which the retry window starts',
							},
							{
								displayName: 'End At (HH:MM)',
								name: 'endAt',
								type: 'string',
								default: '20:00',
								placeholder: '20:00',
								description: 'The hour and minute (in HH:MM format) at which the retry window ends',
							},
							{
								displayName: 'Timezone',
								name: 'timezone',
								type: 'string',
								default: 'Asia/Kolkata',
								placeholder: 'Asia/Kolkata',
								description: 'The timezone in which the retry window is configured',
							},
						],
					},
				],
			},
		],
	},
];
