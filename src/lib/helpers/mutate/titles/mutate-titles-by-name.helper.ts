import type Title from "../../../classes/entities/title.new.class.js";

type TitleMutationOps = Map<string, (title: Title) => void>;

const mutateTitlesByName = (
  titles: ReadonlyMap<string, Title>,
  ops: TitleMutationOps,
) => {
  for (const [titleName, operation] of ops) {
    const title = titles.get(titleName);
    if (!title) continue;
    operation(title);
  }
};

export default mutateTitlesByName;
