import Image from "next/image";
import type { TileImage } from "./tile-pictures";

// A picture placed in a tile as in the design: a box of w × h px, centred in the tile and moved `dy` px down (or put
// `top` px from the tile's top), blended into the lilac behind it. Put it inside a `relative overflow-hidden` tile.
// With `phone` set, phones get the photo filling the whole tile instead (only the one on show is downloaded).
const TilePhoto = ({ image }: { image: TileImage }) => (
  <>
    {image.phone && (
    <div aria-hidden="true" className="absolute inset-0 mix-blend-luminosity sm:hidden">
      <Image src={image.src} alt="" fill sizes="300px" className="object-cover" style={{ objectPosition: image.phone }} />
    </div>
  )}
  <div
    aria-hidden="true"
    className={`absolute left-1/2 mix-blend-luminosity ${image.phone ? "max-sm:hidden" : ""}`}
    style={{
      width: image.w,
      height: image.h,
      maxWidth: "100%",
      ...(image.top !== undefined
        ? { top: image.top, translate: "-50% 0" }
        : { top: `calc(50% + ${image.dy ?? 0}px)`, translate: "-50% -50%" }),
    }}
  >
    <div
      className="absolute inset-x-0"
      style={
        image.zoom
          ? { height: `${image.zoom.h}%`, top: `${image.zoom.top}%` }
          : { inset: 0 }
      }
    >
      <Image
        src={image.src}
        alt=""
        fill
        sizes="300px"
        className={image.fill ? "object-fill" : "object-cover"}
        style={{ objectPosition: image.position }}
      />
    </div>
  </div>
  </>
);

export default TilePhoto;
