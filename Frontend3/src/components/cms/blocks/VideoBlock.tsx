import {
  Button,
  Stack,
} from "@mui/material";

interface Props {
  url?: string;
  onUpload: (
    file: File
  ) => Promise<void>;
}

export default function VideoBlock({
  url,
  onUpload,
}: Props) {
  return (
    <Stack spacing={2}>
      {url && (
        <video
          controls
          width="100%"
          src={url}
        />
      )}

      <Button
        component="label"
        variant="outlined"
      >
        Upload Video

        <input
          hidden
          type="file"
          accept="video/*"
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