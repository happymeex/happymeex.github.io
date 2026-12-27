import fs from "node:fs";
import path from "node:path";
import type { PageServerLoad } from "./$types";

const ARTWORKS = [
    { file: "helstri.png", alt: "Portrait of two figures in warm sunlight" },
    {
        file: "lalawag.png",
        alt: "Illustration of a blonde warrior with blades and crows",
    },
    { file: "horimiya.png", alt: "Man giving candy illustration" },
    { file: "blu.png", alt: "Forest ninja illustration" },
    { file: "siblings.jpg", alt: "Forest river illustration" },
    { file: "hobie.png", alt: "Hobie Brown fan art" },
    { file: "xiao.png", alt: "Asian village nighttime illustration" },
    { file: "yelan.png", alt: "Asian village daytime illustration" },
    { file: "homura.jpg", alt: "Homura fan art" },
];

function getImageDimensions(filePath: string): { width: number; height: number } {
    const buf = fs.readFileSync(filePath);

    // PNG: 8-byte signature followed by IHDR chunk (width at 16, height at 20)
    if (
        buf.length >= 24 &&
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
    ) {
        return {
            width: buf.readUInt32BE(16),
            height: buf.readUInt32BE(20),
        };
    }

    // JPEG: scan segments for Start of Frame (SOF) marker
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
        let offset = 2;
        while (offset + 4 < buf.length) {
            if (buf[offset] !== 0xff) break;
            while (buf[offset] === 0xff) offset++;
            const marker = buf[offset++];
            if (marker === 0xd9 || marker === 0xda) break; // EOI or SOS
            const len = buf.readUInt16BE(offset);
            const isSof =
                (marker >= 0xc0 && marker <= 0xc3) ||
                (marker >= 0xc5 && marker <= 0xc7) ||
                (marker >= 0xc9 && marker <= 0xcb) ||
                (marker >= 0xcd && marker <= 0xcf);
            if (isSof && offset + 7 < buf.length) {
                return {
                    height: buf.readUInt16BE(offset + 3),
                    width: buf.readUInt16BE(offset + 5),
                };
            }
            offset += len;
        }
    }

    throw new Error(`Unsupported image format or corrupt header: ${filePath}`);
}

export const load: PageServerLoad = () => {
    const artDir = path.resolve("static/art");
    const images = ARTWORKS.map((art) => ({
        ...art,
        ...getImageDimensions(path.join(artDir, art.file)),
    }));
    return { images };
};
