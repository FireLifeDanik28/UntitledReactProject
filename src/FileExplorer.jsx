import FileTree from './FileTree'

function FileExplorer( fileSystem ) {
  
  return (
    <>
        <FileTree fileSystem={fileSystem}/>
    </>
  )
}

export default FileExplorer