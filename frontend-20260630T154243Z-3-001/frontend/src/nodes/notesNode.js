import { BaseNode } from './BaseNode';

export const NotesNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Notes"
      fields={[
        { name: 'note', label: 'Note:', type: 'text', defaultValue: 'Add your note here' },
      ]}
    />
  );
};