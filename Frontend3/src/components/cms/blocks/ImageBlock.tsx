import {
  Box,
  Typography,
} from "@mui/material";

interface Props {
  url?: string;
}

export default function ImageBlock({
  url,
}: Props) {
  return (
    <Box>
      {url ? (
        <img
          src={url}
          alt="Uploaded"
          style={{
            width: "100%",
            borderRadius: 8,
          }}
        />
      ) : (
        <Typography>
          Image upload coming next
        </Typography>
      )}
    </Box>
  );
}