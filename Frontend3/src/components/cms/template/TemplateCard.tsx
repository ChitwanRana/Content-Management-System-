import {
    Card,
    CardContent,
    Chip,
    Stack,
    Typography,
    Button,
} from "@mui/material";

import type { Template } from "../../../types/cms.types";

interface Props {
    template: Template;
    onSelect: (
        template: Template
    ) => void;
}

export default function TemplateCard({
    template,
    onSelect,
}: Props) {
    return (
        <Card
            sx={{
                height: "100%",
            }}
        >
            <CardContent>
                <Stack spacing={2}>
                    <Typography
                        variant="h6"
                    >
                        {template.name}
                    </Typography>

                    <Typography
                        variant="body2"
                    >
                        Sections:
                        {" "}
                        {
                            template.schema
                                .limits
                                .max_sections
                        }
                    </Typography>

                    <Typography
                        variant="body2"
                    >
                        Columns:
                        {" "}
                        {
                            template.schema
                                .limits
                                .max_columns_per_section
                        }
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={1}
                        flexWrap="wrap"
                    >
                        {template.schema.allowed_blocks.map(
                            (block) => (
                                <Chip
                                    key={block}
                                    label={block}
                                    size="small"
                                />
                            )
                        )}
                    </Stack>

                    <Button
                        variant="contained"
                        onClick={() =>
                            onSelect(template)
                        }
                    >
                        Use Template
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    );
}