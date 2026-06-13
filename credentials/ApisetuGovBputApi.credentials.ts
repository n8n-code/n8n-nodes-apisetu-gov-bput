import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovBputApi implements ICredentialType {
        name = 'N8nDevApisetuGovBputApi';

        displayName = 'Apisetu Gov Bput API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovBput/apisetu-gov-bput.svg', dark: 'file:../nodes/ApisetuGovBput/apisetu-gov-bput.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/bput/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/bput/v3',
                        description: 'The base URL of your Apisetu Gov Bput API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
