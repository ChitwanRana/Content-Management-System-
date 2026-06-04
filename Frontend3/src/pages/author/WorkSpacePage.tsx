import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import toast from "react-hot-toast";

import BuilderCanvas from "../../components/cms/builder/BuilderCanvas";
import PublishDialog from "../../components/cms/dialogs/PublishDialog";
import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";

import { cmsService } from "../../services/cmsService";
import { mediaService } from "../../services/mediaService";

import type {
  Block,
  Section,
  Template,
} from "../../types/cms.types";

export default function WorkspacePage() {
  const [selectedTemplate, setSelectedTemplate] =
    useState<Template | null>(null);

  const [draftId, setDraftId] =
    useState<string | null>(null);

  const [title, setTitle] =
    useState("Untitled Post");

  const [sections, setSections] =
    useState<Section[]>([]);

  const [publishOpen, setPublishOpen] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const builderReady = useMemo(
    () =>
      !!selectedTemplate &&
      !!draftId,
    [selectedTemplate, draftId]
  );

  const createInitialSection =
    (): Section => ({
      id: crypto.randomUUID(),
      type: "section",
      data: {
        columns: [
          {
            id: crypto.randomUUID(),
            blocks: [],
          },
        ],
      },
    });

  const createDraft =
    async (
      template: Template
    ) => {
      try {
        const initialContent = [
          createInitialSection(),
        ];

        const post =
          await cmsService.createPost({
            title:
              "Untitled Post",
            template_id:
              template.id,
            category_ids: [],
            tag_names: [],
            content:
              initialContent,
          });

        setDraftId(post.id);

        setSelectedTemplate(
          template
        );

        setSections(
          post.content ??
          initialContent
        );

        setTitle(
          post.title ??
          "Untitled Post"
        );

        toast.success(
          "Draft created"
        );
      } catch {
        toast.error(
          "Failed to create draft"
        );
      }
    };

  const updateBlock =
    (
      blockId: string,
      updater: (
        block: Block
      ) => Block
    ) => {
      setSections(
        (prevSections) =>
          prevSections.map(
            (section) => ({
              ...section,
              data: {
                ...section.data,
                columns:
                  section.data.columns.map(
                    (
                      column
                    ) => ({
                      ...column,
                      blocks:
                        column.blocks.map(
                          (
                            block
                          ) =>
                            block.id ===
                              blockId
                              ? updater(
                                block
                              )
                              : block
                        ),
                    })
                  ),
              },
            })
          )
      );
    };

  const addBlock =
    (
      columnId: string,
      type:
        | "text"
        | "image"
        | "video"
    ) => {
      const newBlock: Block =
      {
        id:
          crypto.randomUUID(),
        type,
        data:
          type === "text"
            ? {
              text: "",
            }
            : {
              url: "",
            },
      };

      setSections(
        (prevSections) =>
          prevSections.map(
            (section) => ({
              ...section,
              data: {
                ...section.data,
                columns:
                  section.data.columns.map(
                    (
                      column
                    ) =>
                      column.id ===
                        columnId
                        ? {
                          ...column,
                          blocks: [
                            ...column.blocks,
                            newBlock,
                          ],
                        }
                        : column
                  ),
              },
            })
          )
      );
    };

  const handleTextChange =
    (
      blockId: string,
      value: string
    ) => {
      updateBlock(
        blockId,
        (block) => ({
          ...block,
          data: {
            ...block.data,
            text: value,
          },
        })
      );
    };

  const handleImageUpload =
    async (
      blockId: string,
      file: File
    ) => {
      if (!draftId) return;

      try {
        const url =
          await mediaService.upload(
            draftId,
            file
          );

        updateBlock(
          blockId,
          (block) => ({
            ...block,
            data: {
              ...block.data,
              url,
            },
          })
        );

        toast.success(
          "Image uploaded"
        );
      } catch {
        toast.error(
          "Image upload failed"
        );
      }
    };

  const handleVideoUpload =
    async (
      blockId: string,
      file: File
    ) => {
      if (!draftId) return;

      try {
        const url =
          await mediaService.upload(
            draftId,
            file
          );

        updateBlock(
          blockId,
          (block) => ({
            ...block,
            data: {
              ...block.data,
              url,
            },
          })
        );

        toast.success(
          "Video uploaded"
        );
      } catch {
        toast.error(
          "Video upload failed"
        );
      }
    };

  const saveDraft =
    async () => {
      if (
        !draftId ||
        !selectedTemplate
      ) {
        return;
      }

      try {
        setIsSaving(true);

        await cmsService.updatePost(
          draftId,
          {
            title,
            content:
              sections,
          }
        );
      } catch {
        console.error(
          "Draft autosave failed"
        );
      } finally {
        setIsSaving(false);
      }
    };

  useEffect(() => {
    if (!builderReady) {
      return;
    }

    const timer =
      setTimeout(() => {
        void saveDraft();
      }, 2000);

    return () =>
      clearTimeout(timer);
  }, [
    title,
    sections,
    builderReady,
  ]);

  const publishPost =
    async (
      tags: string[]
    ) => {
      if (!draftId) {
        return;
      }

      try {
        await cmsService.updatePost(
          draftId,
          {
            tag_names: tags,
            title,
            content:
              sections,
          }
        );

        await cmsService.publishPost(
          draftId
        );

        toast.success(
          "Post published"
        );

        setPublishOpen(
          false
        );
      } catch (
      error: any
      ) {
        toast.error(
          error?.response?.data
            ?.detail?.error
            ?.message ??
          "Publish failed"
        );
      }
    };

  return (
    <>
      <TemplateSelectionDialog
        open={
          !selectedTemplate
        }
        onSelect={(
          template
        ) =>
          void createDraft(
            template
          )
        }
      />

      <PublishDialog
        open={publishOpen}
        onClose={() =>
          setPublishOpen(
            false
          )
        }
        onPublish={
          publishPost
        }
      />

      {builderReady && (
        <Box p={4}>
          <Paper
            sx={{
              p: 3,
              mb: 3,
            }}
          >
            <Stack
              spacing={2}
            >
              <Typography
                variant="h4"
              >
                Workspace
              </Typography>

              <TextField
                fullWidth
                label="Post Title"
                value={title}
                onChange={(
                  e
                ) =>
                  setTitle(
                    e.target
                      .value
                  )
                }
              />

              <Stack
                direction="row"
                spacing={2}
              >
                <Button
                  variant="outlined"
                  onClick={() =>
                    setSections(
                      (
                        prev
                      ) => [
                          ...prev,
                          createInitialSection(),
                        ]
                    )
                  }
                >
                  Add Section
                </Button>

                <Button
                  variant="contained"
                  onClick={() =>
                    setPublishOpen(
                      true
                    )
                  }
                >
                  Publish
                </Button>

                <Typography
                  sx={{
                    alignSelf:
                      "center",
                  }}
                >
                  {isSaving
                    ? "Saving..."
                    : "Saved"}
                </Typography>
              </Stack>
            </Stack>
          </Paper>

          <BuilderCanvas
            sections={
              sections
            }
            onTextChange={
              handleTextChange
            }
            onImageUpload={
              handleImageUpload
            }
            onVideoUpload={
              handleVideoUpload
            }
            onAddText={(
              columnId
            ) =>
              addBlock(
                columnId,
                "text"
              )
            }
            onAddImage={(
              columnId
            ) =>
              addBlock(
                columnId,
                "image"
              )
            }
            onAddVideo={(
              columnId
            ) =>
              addBlock(
                columnId,
                "video"
              )
            }
          />
        </Box>
      )}
    </>
  );
}