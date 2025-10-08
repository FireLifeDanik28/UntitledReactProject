import { useState } from "react"
import "./FolderItem.css"
import FileItem from "./FileItem"

function FolderItem({name, files}) {
    const [isExpanded]
    /*const files = [
        { id: 1, name: 'cp', type: 'pdf', size: '2', sizeUnit: 'TB' }
    ]*/


        function handleExpanded() {
        setIsExpanded(!isExpanded)
            if (isExpanded) {
                console.log("Folder jest rozwinięty")
            }
            else {
                console.log("Folder nie jest rozwinięty")
            }
        }
        
    


  return (
    <>
        <div onClick={handleExpanded} className="folder">
            <p>{isExpanded ? ":)" : ":("}</p>
            <p>Nazwa</p>
            <p>Ilość elementów ???</p>
            
        </div>
        <div className="folder-content">
            {isExpanded && files.map(
                (node) => {
                    if (node.type === "file") {
                        return <FileItem name={node.name} type={node.type} size={node.size} />
                    } else {

                        return <FolderItem  />
                    }
                }

                    <FileTree fileSystem={node.children}/>
                    //<FileItem key={file.id} name={file.name} type={file.type} size={file.size} unit={file.sizeUnit}/>
                )
            )}
        </div>
    </>
  
}

export default FolderItem