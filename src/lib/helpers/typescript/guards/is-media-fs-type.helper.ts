import { ALL_MEDIA_FS_TYPES_SET } from "../../../constants/media/all-media-fs-types.constant.js";
import type { MediaFsType } from "../../../types/media/media-fs-type.type.js";

const isMediaFsType = (s: string): s is MediaFsType =>
  ALL_MEDIA_FS_TYPES_SET.has(s as MediaFsType);

export default isMediaFsType;
