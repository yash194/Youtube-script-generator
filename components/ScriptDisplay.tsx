// components/ScriptDisplay.tsx
import React from 'react';

interface ScriptDisplayProps {
  script: string | null;
}

const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script }) => {
  if (!script) {
    return <p className="text-gray-500 italic">Waiting for the script to be generated...</p>;
  }

  return (
    <div className="bg-white p-4 rounded shadow-md whitespace-pre-wrap border border-gray-200 script-display">
      <h2 className="text-lg font-semibold mb-2 ">Generated Script</h2>
      <p>{script}</p>
    </div>
  );
};

export default ScriptDisplay;
