import { ALL_INDIVIDUAL_RIGHTS_SET } from "../../../constants/rights/all-individual-rights.constant.js";
import type { IndividualRight } from "../../../types/rights/individual-right.type.js";

const isIndividualRight = (r: string): r is IndividualRight =>
  ALL_INDIVIDUAL_RIGHTS_SET.has(r as IndividualRight);

export default isIndividualRight;
