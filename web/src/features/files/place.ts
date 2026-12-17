// Where the Files page was left (a folder, a place, a file): the rail or phone drawer reopens it there.
let at = '/files';

export const rememberFilesPlace = (p: string) => {
  at = p;
};

export const filesPlace = () => at;
