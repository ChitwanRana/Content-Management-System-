import type { Block, Section } from "../../../types/cms.types";

interface Props {
  sections: Section[];
}

export default function PostPreview({ sections }: Props) {
  const blocks: Block[] = [];

  sections.forEach((section) => {
    section.data.columns.forEach((column) => {
      blocks.push(...column.blocks);
    });
  });

  const firstImage = blocks.find((block) => block.type === "image");

  if (firstImage) {
    return (
      <img
        src={firstImage.data.url}
        alt=""
        style={{
          width: "100%",
          maxHeight: 280,
          objectFit: "cover",
          borderRadius: 12,
        }}
      />
    );
  }

  const firstVideo = blocks.find((block) => block.type === "video");

  if (firstVideo) {
    return (
      <video
        controls
        style={{
          width: "100%",
          borderRadius: 12,
        }}
      >
        <source src={firstVideo.data.url} />
      </video>
    );
  }

  const firstText = blocks.find((block) => block.type === "text");

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: firstText?.data.text ?? "<p>No Preview</p>",
      }}
    />
  );
}
