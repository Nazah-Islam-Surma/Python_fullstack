import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const found = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      if (!found.includes(match[1])) {
        found.push(match[1]);
      }
    }
    setVariables(found);
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const calculateRows = () => {
    const lineBreaks = (currText.match(/\n/g) || []).length;
    const estimatedWrap = Math.ceil(currText.length / 25);
    return Math.max(2, lineBreaks + 1, estimatedWrap);
  };

  const calculateWidth = () => {
    const longestLine = currText.split('\n').reduce((max, line) => Math.max(max, line.length), 0);
    return Math.max(220, Math.min(400, longestLine * 8 + 40));
  };

  return (
    <div className="base-node" style={{ width: calculateWidth() }}>
      {variables.map((varName, i) => (
        <Handle
          key={varName}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{ top: `${((i + 1) / (variables.length + 1)) * 100}%` }}
        />
      ))}

      <div className="base-node-header">Text</div>

      <div className="base-node-body">
        <textarea
          value={currText}
          onChange={handleTextChange}
          rows={calculateRows()}
          className="base-node-textarea"
        />
      </div>

      <Handle type="source" position={Position.Right} id={`${id}-output`} />
    </div>
  );
};