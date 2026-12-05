import type { ConsolesMutateFn } from "../../../types/consoles/consoles-mutate-fn.type.js";
import mutateTitleUsingDefaultStrategy from "../titles/mutate-title-using-default-strategy.helper.js";

const mutateConsolesUsingDefaultStrategy: ConsolesMutateFn = (consoles) => {
  for (const [, konsole] of consoles) {
    for (const [, title] of konsole.titles)
      mutateTitleUsingDefaultStrategy(title);
    konsole.update();
  }
};

export default mutateConsolesUsingDefaultStrategy;
