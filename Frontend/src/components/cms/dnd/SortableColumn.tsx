import { Box, IconButton } from "@mui/material";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  id: string;
  children: React.ReactNode;
}

export default function SortableColumn({ id, children }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });

  return (
    <Box
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      sx={{
        position: "relative",
        borderRadius: 2,
        // CRITICAL FIX: Push inner text/children out from behind the button zone
        pt: 7,  // Makes space vertically
        px: 2,  // Padding left and right
        pb: 2,  
        transition: "box-shadow 0.2s ease",
        ...(isDragging && {
          zIndex: 20,
          boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
        }),
      }}
    >
      
      <IconButton
        size="small"
        disableRipple
        sx={{
          position: "absolute",
          top: 12,
          left: 12,
          zIndex: 10,
          p: 0.75,
          borderRadius: "8px",
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.paper",
          backdropFilter: "blur(8px)",
          color: "text.secondary",
          cursor: isDragging ? "grabbing" : "grab",
          "&:active": { cursor: "grabbing" },
          transition: "all 0.2s ease",
          "&:hover": {
            color: "primary.main",
            transform: "scale(1.05)",
          },
        }}
        {...attributes}
        {...listeners}
      >
        <ViewColumnIcon sx={{ fontSize: 18 }} />
      </IconButton>

      {children}
    </Box>
  );
}
