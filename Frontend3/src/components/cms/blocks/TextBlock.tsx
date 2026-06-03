import { TextField } from "@mui/material";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function TextBlock({
  value,
  onChange,
}: Props) {
  return (
    <TextField
      multiline
      minRows={5}
      fullWidth
      label="Text Content"
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
    />
  );
}