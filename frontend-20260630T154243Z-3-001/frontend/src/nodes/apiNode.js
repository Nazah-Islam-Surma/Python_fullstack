import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="API"
      fields={[
        { name: 'url', label: 'URL:', type: 'text', defaultValue: 'https://api.example.com' },
        { name: 'method', label: 'Method:', type: 'select', options: ['GET', 'POST'], defaultValue: 'GET' },
      ]}
      inputs={[{ id: 'trigger' }]}
      outputs={[{ id: 'response' }]}
    />
  );
};