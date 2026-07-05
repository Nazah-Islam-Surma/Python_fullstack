//BaseNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({ id, data, title, fields = [], inputs = [], outputs = [], children }) => {
  const [values, setValues] = useState(() => {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = data?.[f.name] || f.defaultValue || '';
    });
    return initial;
  });

  const handleChange = (name, value) => {
    setValues({ ...values, [name]: value });
  };

  return (
    <div className="base-node">
      {inputs.map((input, i) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: `${((i + 1) / (inputs.length + 1)) * 100}%` }}
        />
      ))}

      <div className="base-node-header">{title}</div>

      <div className="base-node-body">
        {fields.map((field) => (
          <label key={field.name} className="base-node-field">
            {field.label}
            {field.type === 'select' ? (
              <select value={values[field.name]} onChange={(e) => handleChange(field.name, e.target.value)}>
                {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            ) : (
              <input type="text" value={values[field.name]} onChange={(e) => handleChange(field.name, e.target.value)} />
            )}
          </label>
        ))}
        {children}
      </div>

      {outputs.map((output, i) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: `${((i + 1) / (outputs.length + 1)) * 100}%` }}
        />
      ))}
    </div>
  );
}