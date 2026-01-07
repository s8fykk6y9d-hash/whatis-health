module.exports = function(eleventyConfig) {
  
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  
  // Create collections for articles
  eleventyConfig.addCollection("articles", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/content/articles/*.md")
      .sort((a, b) => {
        // Sort by date descending (newest first)
        return (b.data.date || 0) - (a.data.date || 0);
      });
  });
  
  // Create collection for patient resources
  eleventyConfig.addCollection("patientResources", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/content/patient-resources/*.md")
      .sort((a, b) => {
        // Sort alphabetically by title for consistent numbering
        return (a.data.title || "").localeCompare(b.data.title || "");
      });
  });
  
  // Create collection for doctor resources
  eleventyConfig.addCollection("doctorResources", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/content/doctor-resources/*.md")
      .sort((a, b) => {
        // Sort alphabetically by title for consistent numbering
        return (a.data.title || "").localeCompare(b.data.title || "");
      });
  });
  
  // Filter to pad numbers (for P-001 style prefixes)
  eleventyConfig.addFilter("padIndex", function(index, width = 3) {
    return String(index).padStart(width, '0');
  });
  
  // Filter to format dates
  eleventyConfig.addFilter("formatDate", function(date) {
    if (!date) return "";
    const d = new Date(date);
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", 
                    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  });
  
  // Shortcode for specimen card index
  eleventyConfig.addShortcode("specimenIndex", function(prefix, index) {
    return `${prefix}-${String(index).padStart(3, '0')}`;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
