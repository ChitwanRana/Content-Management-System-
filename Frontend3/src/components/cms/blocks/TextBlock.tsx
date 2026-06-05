import {
  Button,
  Stack,
  Paper,
} from "@mui/material";

import {
  EditorContent,
  useEditor,
} from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";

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
  const editor =
    useEditor({
      extensions: [
        StarterKit,
        Underline,
        Link,
        TextAlign.configure({
          types: [
            "heading",
            "paragraph",
          ],
        }),
      ],

      content: value,

      onUpdate({
        editor,
      }) {
        onChange(
          editor.getHTML()
        );
      },
    });

  if (!editor) {
    return null;
  }

  return (
    <Paper
      sx={{
        p: 2,
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        mb={2}
        flexWrap="wrap"
      >
        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBold()
              .run()
          }
        >
          Bold
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleItalic()
              .run()
          }
        >
          Italic
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleUnderline()
              .run()
          }
        >
          Underline
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBulletList()
              .run()
          }
        >
          Bullet
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleOrderedList()
              .run()
          }
        >
          Number
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 1,
              })
              .run()
          }
        >
          H1
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 2,
              })
              .run()
          }
        >
          H2
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .undo()
              .run()
          }
        >
          Undo
        </Button>

        <Button
          size="small"
          onClick={() =>
            editor
              .chain()
              .focus()
              .redo()
              .run()
          }
        >
          Redo
        </Button>
      </Stack>

      <EditorContent
        editor={editor}
      />
    </Paper>
  );
}