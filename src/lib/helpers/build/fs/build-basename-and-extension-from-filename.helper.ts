const buildBasenameAndExtensionFromFilename = (
  filename: string,
): { basename: string; extension: string | null } => {
  const dotLastIndex = filename.lastIndexOf(".");
  const basename =
    dotLastIndex === -1 ? filename : filename.substring(0, dotLastIndex);
  const extension =
    dotLastIndex === -1 ? null : filename.substring(dotLastIndex + 1);
  return { basename, extension };
};

export default buildBasenameAndExtensionFromFilename;
