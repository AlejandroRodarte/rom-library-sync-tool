import { ALL_MEDIA_NAMES_SET } from "../../../constants/media/all-media-names.constant.js";
import type { MediaName } from "../../../types/media/media-name.type.js";

const isMediaName = (m: string): m is MediaName =>
  ALL_MEDIA_NAMES_SET.has(m as MediaName);

export default isMediaName;
