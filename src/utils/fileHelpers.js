import { MAX_FILE_SIZE_MB } from './constants';

/**
 * Checks if the file size is within limits.
 * @param {File} file 
 * @returns {boolean}
 */
export const isValidFileSize = (file) => {
  return file.size <= MAX_FILE_SIZE_MB * 1024 * 1024;
};

/**
 * Gets file extension from filename.
 * @param {string} filename 
 * @returns {string}
 */
export const getFileExtension = (filename) => {
  return filename.split('.').pop().toLowerCase();
};
