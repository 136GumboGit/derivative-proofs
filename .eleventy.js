module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  // Standalone animation pages, copied as-is (kept outside src/ so they aren't templated)
  eleventyConfig.addPassthroughCopy({ "animations": "animations" });

  eleventyConfig.addCollection("proofs", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/proofs/*.md").sort((a, b) => {
      return (a.data.order || 0) - (b.data.order || 0);
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
