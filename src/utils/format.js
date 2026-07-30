/**
 * Formats an ISO Date string into a localized Indonesian date string.
 * @param {string} dateString - e.g. "2026-06-19T17:00:00.000Z"
 * @returns {string} - e.g. "20 Juni 2026"
 */
export const formatDate = (dateString) => {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    // Check if valid date
    if (isNaN(date.getTime())) return dateString;
    
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  } catch (e) {
    return dateString;
  }
};
