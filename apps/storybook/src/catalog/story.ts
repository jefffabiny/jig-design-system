export function foundationStory(page: string) {
  return () => {
    const el = document.createElement("jig-foundations-page");
    el.setAttribute("page", page);
    return el;
  };
}
