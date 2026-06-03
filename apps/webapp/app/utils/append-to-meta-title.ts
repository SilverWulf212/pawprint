/** Small helper that appends `Pawprint` to the current route meta title */
export const appendToMetaTitle = (title: string | null | undefined) =>
  `${title ? title : "Not found"} | Pawprint`;
