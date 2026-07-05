import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Math"
      fields={[
        { name: 'operation', label: 'Operation:', type: 'select', options: ['Add', 'Subtract', 'Multiply', 'Divide'], defaultValue: 'Add' },
      ]}
      inputs={[{ id: 'num1' }, { id: 'num2' }]}
      outputs={[{ id: 'result' }]}
    />
  );
};