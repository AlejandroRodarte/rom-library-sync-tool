import { ALL_AND_NONE_SET } from "../../../constants/all-and-none.constant.js";
import type { AllOrNone } from "../../../types/all-or-none.type.js";

const isAllOrNone = (s: string): s is AllOrNone =>
  ALL_AND_NONE_SET.has(s as AllOrNone);

export default isAllOrNone;
