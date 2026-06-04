import { Editor } from "@tinymce/tinymce-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function TextBlock({
  value,
  onChange,
}: Props) {
  return (
    <Editor
      apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
      value={value}
      onEditorChange={onChange}
      init={{
        height: 400,
        menubar: false,
        branding: false,

        plugins: [
          "link",
          "lists",
          "autolink",
        ],

        toolbar:
          "undo redo | " +
          "blocks fontfamily fontsize | " +
          "bold italic underline strikethrough | " +
          "forecolor backcolor | " +
          "alignleft aligncenter alignright alignjustify | " +
          "bullist numlist outdent indent | " +
          "link removeformat",

        block_formats:
          "Paragraph=p;" +
          "Heading 1=h1;" +
          "Heading 2=h2;" +
          "Heading 3=h3;" +
          "Heading 4=h4;" +
          "Heading 5=h5;" +
          "Heading 6=h6",

        font_size_formats:
          "12px 14px 16px 18px 20px 24px 28px 32px 36px 48px 64px 72px",
      }}
    />
  );
}