/* eslint-disable no-console */
// Copies the newsletter issues that ship with the site into MongoDB, so they can be edited in the
// admin editor like any other issue. An issue that is already in the database is left alone,
// unless --update is given.
// Usage:
//   1) Put MONGODB_URI in .env.local
//   2) npm run seed                adds the issues that are not in the database yet
//      npm run seed -- --update    also brings an issue that is already there up to the copy that
//                                  ships with the site. Run it after a release that changes a shipped
//                                  issue. It replaces that issue's title, text and details, so anything
//                                  changed in the admin editor for that issue is lost.
import { config as loadEnv } from 'dotenv';
loadEnv({ path: '.env.local' });
loadEnv(); // also load .env if present, without overriding
import { connectMongo } from '../src/lib/mongodb';
import { Post } from '../src/lib/models/Post';
import { BUILT_IN_ISSUES } from '../src/redesign/newsletters/issues';

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set. Add it to .env.local first.');
    process.exit(1);
  }
  await connectMongo();
  const update = process.argv.includes('--update');
  let created = 0;
  let updated = 0;
  for (const issue of BUILT_IN_ISSUES) {
    if (await Post.exists({ slug: issue.slug })) {
      if (!update) {
        console.log(`  kept     ${issue.slug} (already in the database; run with --update to replace it with the shipped copy)`);
        continue;
      }
      // the publishing state and date stay as the admin left them
      await Post.updateOne(
        { slug: issue.slug },
        {
          $set: {
            title: issue.title, excerpt: issue.excerpt, content: issue.content, category: issue.category,
            author: issue.author, readTime: issue.readTime, tags: issue.tags, seo: issue.seo,
          },
        },
      );
      console.log(`  updated  ${issue.slug}`);
      updated++;
      continue;
    }
    await Post.create({ ...issue, publishedAt: new Date(issue.publishedAt), published: true });
    console.log(`  created  ${issue.slug}`);
    created++;
  }
  console.log(`Done. ${created} of ${BUILT_IN_ISSUES.length} newsletter issue(s) added, ${updated} updated.`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
