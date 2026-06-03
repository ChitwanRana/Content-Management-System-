import {
  Stack,
} from "@mui/material";

import SectionCard from "./SectionCard";

import type {
  Section,
} from "../../../types/cms.types";

interface Props {
  sections: Section[];

  onTextChange: (
    blockId: string,
    value: string
  ) => void;
}

export default function BuilderCanvas({
  sections,
  onTextChange,
}: Props) {
  return (
    <Stack spacing={3}>
      {sections.map(
        (section) => (
          <SectionCard
            key={section.id}
            section={section}
            onTextChange={
              onTextChange
            }
          />
        )
      )}
    </Stack>
  );
}