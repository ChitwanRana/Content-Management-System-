import {
  Box,
  Typography,
} from "@mui/material";

interface Props {
  url?: string;
}

export default function VideoBlock({
  url,
}: Props) {
  return (
    <Box>
      {url ? (
        <video
          controls
          width="100%"
        >
          <source src={url} />
        </video>
      ) : (
        <Typography>
          Video upload coming next
        </Typography>
      )}
    </Box>
  );
}