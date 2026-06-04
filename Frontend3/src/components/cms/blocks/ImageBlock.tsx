import {
  Box,
  Button,
  Stack,
} from "@mui/material";

interface Props {
  url?: string;
  onUpload: (
    file: File
  ) => Promise<void>;
}

export default function ImageBlock({
  url,
  onUpload,
}: Props) {
  return (
    <Stack spacing={2}>
      {url && (
        <Box
          component="img"
          src={url}
          alt="uploaded"
          sx={{
            width: "100%",
            borderRadius: 2,
          }}
        />
      )}

      <Button
        component="label"
        variant="outlined"
      >
        Upload Image

        <input
          hidden
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file =
              e.target.files?.[0];

            if (file) {
              void onUpload(file);
            }
          }}
        />
      </Button>
    </Stack>
  );
}