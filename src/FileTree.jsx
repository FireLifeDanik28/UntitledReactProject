import FileItem from "./FileItem"
import FolderItem from "./FolderItem"

function FileTree() {
  return (
    <ul>
        {
            fileSystem.children.map(
                (node) => {
                    if (node.type === "file") {
                        return <FileItem key={node.id} name={node.name} type={node.type} size={node.size} />
                    } else {

                        return <FolderItem name={node.name} files={node.children} />
                    }
                }
            )
        }
    </ul>
  )
}

export default FileTree