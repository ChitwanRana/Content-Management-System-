import { Editor } from "@tinymce/tinymce-react";

interface Props {
  value: string;
  onChange: (
    value: string
  ) => void;
}

export default function TextBlock({
  value,
  onChange,
}: Props) {
  return (
    <Editor
      value={value}
      onEditorChange={
        onChange
      }
      init={{
        height: 400,

        menubar: true,

        plugins: [
          "lists",
          "link",
          "table",
          "code",
          "wordcount",
        ],

        toolbar:
          "undo redo | " +
          "blocks | " +
          "bold italic underline | " +
          "alignleft aligncenter alignright alignjustify | " +
          "bullist numlist | " +
          "link table | " +
          "removeformat code",

        block_formats:
          "Paragraph=p;" +
          "Heading 1=h1;" +
          "Heading 2=h2;" +
          "Heading 3=h3;" +
          "Heading 4=h4;" +
          "Heading 5=h5;" +
          "Heading 6=h6",
      }}
    />
  );
}