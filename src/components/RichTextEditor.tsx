import React, { useState } from 'react';
import { EditorState, ContentState, convertToRaw } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

interface RichTextEditorProps {
  onChange: (content: string) => void;
  initialContent?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ onChange, initialContent = '' }) => {
  const [editorState, setEditorState] = useState(
    EditorState.createWithContent(ContentState.createFromText(initialContent))
  );

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
    const content = convertToRaw(state.getCurrentContent());
    onChange(JSON.stringify(content));
  };

  return (
    <div aria-label="Rich Text Editor">
      <Editor
        editorState={editorState}
        onEditorStateChange={handleEditorChange}
        toolbarClassName="toolbarClassName"
        wrapperClassName="wrapperClassName"
        editorClassName="editorClassName"
      />
    </div>
  );
};

export default RichTextEditor;