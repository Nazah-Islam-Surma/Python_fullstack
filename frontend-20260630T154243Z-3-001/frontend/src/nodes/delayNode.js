import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Delay"
      fields={[
        { name: 'duration', label: 'Duration (ms):', type: 'text', defaultValue: '1000' },
      ]}
      inputs={[{ id: 'value' }]}
      outputs={[{ id: 'result' }]}
    />
  );
};