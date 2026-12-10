/* eslint-disable no-console */
// Copies the newsletter issues that ship with the site into MongoDB, so they can be edited in the
// admin editor like any other issue. An issue that is already in the database is left alone.
// Usage:
//   1) Put MONGODB_URI in .env.local
//   2) npm run seed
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
  let created = 0;
  for (const issue of BUILT_IN_ISSUES) {
    if (await Post.exists({ slug: issue.slug })) {
      console.log(`  kept     ${issue.slug} (already in the database)`);
      continue;
    }
    await Post.create({ ...issue, publishedAt: new Date(issue.publishedAt), published: true });
    console.log(`  created  ${issue.slug}`);
    created++;
  }
  console.log(`Done. ${created} of ${BUILT_IN_ISSUES.length} newsletter issue(s) added.`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
