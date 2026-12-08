export default {
  '*.cs': files => {
    const paths = files.map(file => JSON.stringify(file.replaceAll('\\', '/')))
    return ['dotnet format Shop.sln --no-restore --include ' + paths.join(' ')]
  },
}
