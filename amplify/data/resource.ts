import { defineData, a } from '@aws-amplify/backend';

const schema = a.schema({
  Todo: a.model({
    name: a.string().required(),
    description: a.string(),
    completed: a.boolean().required(),
    dueDate: a.string(),
    category: a.string(),
  }).authorization(allow => [allow.publicApiKey()]),
});

export type Schema = typeof schema;
export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
