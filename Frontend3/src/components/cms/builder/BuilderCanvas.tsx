import { Stack, Button } from "@mui/material";

import { DndContext, closestCenter } from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { v4 as uuid } from "uuid";

import toast from "react-hot-toast";

import SectionCard from "./SectionCard";

import SortableSection from "../dnd/SortableSection";

import type { Section, Template } from "../../../types/cms.types";

interface Props {
  sections: Section[];
  template: Template;
  postId: string | null;
  onChange: (sections: Section[]) => void;
}

export default function BuilderCanvas({
  sections,
  template,
  postId,
  onChange,
}: Props) {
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
        section.id === sectionId ? updatedSection : section,
      ),
    );
  };

  const handleSectionDragEnd = (event: any) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = sections.findIndex((section) => section.id === active.id);

    const newIndex = sections.findIndex((section) => section.id === over.id);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    onChange(arrayMove(sections, oldIndex, newIndex));
  };

  return (
    <Stack spacing={4}>
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleSectionDragEnd}
      >
        <SortableContext
          items={sections.map((section) => section.id)}
          strategy={verticalListSortingStrategy}
        >
          <Stack spacing={3}>
            {sections.map((section) => (
              <SortableSection key={section.id} id={section.id}>
                <SectionCard
                  section={section}
                  template={template}
                  postId={postId}
                  onDelete={() => removeSection(section.id)}
                  onChange={(updatedSection) =>
                    updateSection(section.id, updatedSection)
                  }
                />
              </SortableSection>
            ))}
          </Stack>
        </SortableContext>
      </DndContext>

      <Button variant="outlined" onClick={addSection}>
        Add Section
      </Button>
    </Stack>
  );
}
