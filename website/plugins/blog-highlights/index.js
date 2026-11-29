module.exports = function blogHighlights() {
  return {
    name: 'dorios-blog-highlights',
    allContentLoaded({allContent, actions}) {
      const {blogPosts = []} = allContent['docusaurus-plugin-content-blog']?.default ?? {};
      actions.setGlobalData({
        posts: blogPosts.filter(({metadata}) => !metadata.unlisted).slice(0, 3).map(({metadata}) => ({
          title: metadata.title,
          description: metadata.description,
          href: metadata.permalink,
          date: metadata.date,
        })),
      });
    },
  };
};
