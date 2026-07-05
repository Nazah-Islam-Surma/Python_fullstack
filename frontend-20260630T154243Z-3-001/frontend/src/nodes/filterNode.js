import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      fields={[
        { name: 'condition', label: 'Condition:', type: 'select', options: ['Equals', 'Contains', 'Greater Than'], defaultValue: 'Equals' },
      ]}
      inputs={[{ id: 'value' }]}
      outputs={[{ id: 'result' }]}
    />
  );
};