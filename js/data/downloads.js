export const downloads = {
    apps: [
        {
            id: "maskingx-lite",
            name: "MaskingX Lite",
            description: {
                zh: "只包含基础程序包，可以进行 xlsx/docx 文件的脱敏和还原。不支持 PDF/图片和语义级脱敏。",
                en: "Includes only the base application package. It supports masking and restoration for xlsx/docx files. It does not support PDFs, images, or semantic-level masking.",
            },
            url: "https://github.com/maskingx-ai/MaskingX/releases/download/1.3.3/MaskingX-Lite-1.3.3-b72.zip",
            publishedAt: "2026-12-11T02:40:54Z",
            plugins: [{ id: "masking-core" }],
        },
        {
            id: "maskingx-ocr",
            name: "MaskingX OCR",
            description: {
                zh: "包含 OCR 核心包和 OCR 模型包，可以进行 xlsx/docx、PDF/图片文件的脱敏和还原。不支持语义级脱敏。",
                en: "Includes OCR Core and OCR Model. It supports masking and restoration for xlsx/docx files as well as PDFs and images. It does not support semantic-level masking.",
            },
            url: "https://github.com/maskingx-ai/MaskingX/releases/download/1.3.3/MaskingX-OCR-1.3.3-b73.zip",
            publishedAt: "2026-12-11T02:40:54Z",
            plugins: [
                { id: "masking-core" },
                { id: "mineru-core" },
                { id: "mineru-models" },
            ],
        },
    ],
    plugins: [
        {
            id: "app-shell",
            name: "App Shell",
            description: {
                zh: "提供应用外壳和界面更新。",
                en: "Provides the application shell and interface update.",
            },
            url: "https://github.com/maskingx-ai/MaskingX/releases/download/1.3.3/app-shell-1.3.3-b71.mxpack",
            publishedAt: "2026-12-11T02:40:54Z",
        },
        {
            id: "masking-core",
            name: "Masking Core",
            description: {
                zh: "提供文档脱敏和还原的核心能力。",
                en: "Provides the core capabilities for document masking and restoration.",
            },
            url: "https://github.com/maskingx-ai/MaskingX/releases/download/1.3.3/masking-core-1.2.2-b54.mxpack",
            publishedAt: "2026-12-11T02:40:54Z",
        },
        {
            id: "mineru-core",
            name: "MinerU Core",
            description: {
                zh: "提供 PDF/图片解析和 OCR 识别能力。",
                en: "Provides PDF/image parsing and OCR recognition capabilities.",
            },
            url: "https://github.com/maskingx-ai/MaskingX/releases/download/1.3.0/mineru-core-4.0.11-b44.mxpack",
            publishedAt: "2026-11-12T10:17:34Z",
        },
        {
            id: "mineru-models",
            name: "MinerU Models",
            description: {
                zh: "提供 OCR 识别所需的本地模型文件。",
                en: "Provides the local models required for OCR recognition.",
            },
            url: "https://github.com/maskingx-ai/MaskingX/releases/download/1.3.0/mineru-models-4.0.11-b54.mxpack",
            publishedAt: "2026-11-12T10:17:34Z",
        },
    ],
    channels: {
        qq: { url: "" },
        feishu: { url: "" },
        baidu: {
            url: "https://pan.baidu.com/s/1SQPjkYBvx0R3Jh5ghAw_5w?pwd=csyi",
            code: "csyi",
        },
    },
};
