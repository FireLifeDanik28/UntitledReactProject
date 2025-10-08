
function FileTree() {
  return (
    <>
        {
            fileSystem.type === "folder" && fileSystem.children.map(
                (node) => node.type === "folder"
            )
        }
    </>
  )
}

export default FileTree