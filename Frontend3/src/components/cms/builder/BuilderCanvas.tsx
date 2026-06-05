import { Stack, Button } from "@mui/material";
import { v4 as uuid } from "uuid";
import SectionCard from "./SectionCard";
import toast from "react-hot-toast";
import type { Section, Template } from "../../../types/cms.types";

interface Props {
  sections: Section[];
  template: Template;
  postId: string | null;
  onChange: (sections: Section[]) => void;
}

// Destructured postId here to resolve the type error
export default function BuilderCanvas({ sections, template, postId, onChange }: Props) {
  const addSection = () => {
    const maxSections = template.schema.limits.max_sections;

    if (sections.length >= maxSections) {
      toast.error(`Maximum ${maxSections} sections allowed`);
      return;
    }

    const newSection: Section = {
      id: uuid(),
      type: "section",
      data: {
        columns: [],
      },
    };

    onChange([...sections, newSection]);
  };

  const removeSection = (sectionId: string) => {
    onChange(sections.filter((section) => section.id !== sectionId));
  };

  const updateSection = (sectionId: string, updatedSection: Section) => {
    onChange(
      sections.map((section) =>
        section.id === sectionId ? updatedSection : section
      )
    );
  };

  return (
    <Stack spacing={3}>
      {sections.map((section) => (
        <SectionCard
          key={section.id}
          section={section}
          template={template}
          postId={postId}
          onDelete={() => removeSection(section.id)}
          onChange={(updatedSection) =>
            updateSection(section.id, updatedSection)
          }
        />
      ))}

      <Button variant="outlined" onClick={addSection}>
        Add Section
      </Button>
    </Stack>
  );
}
