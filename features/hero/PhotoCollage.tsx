import Image from "next/image";

const photos = [
  ["badhon-formal", "Badhon Mojumder in a navy suit and red tie", 173, 247, "65% 50%"],
  ["badhon-steps", "Badhon standing by the steps in a blue shirt", 188, 321, "28% 50%"],
  ["nwu-mascot", "Robot mascot at NWU CSE Fest 2025", 249, 281, "50% 32%"],
  ["nwu-group", "Group photo at North Western University CSE Fest", 315, 245, "50% 50%"],
  ["badhon-outdoors", "Badhon outdoors with his arms folded", 315, 255, "50% 55%"],
] as const;

export function PhotoCollage() {
  return (
    <div className="collage" id="projects">
      {[photos.slice(0, 3), photos.slice(3)].map(row => (
        <div key={row[0][0]}>
          {row.map(([file, alt, width, height, objectPosition]) => (
            <div className="photo-frame" key={file}>
              <Image src={`${process.env.NEXT_PUBLIC_PAGES || ""}/images/hero/${file}.jpeg`} alt={alt}
                width={width} height={height} style={{ aspectRatio: `${width}/${height}`, objectPosition }}
                sizes={`(max-width: 960px) ${Math.ceil(width / 6.5)}vw, ${width}px`} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
