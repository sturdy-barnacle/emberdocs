import { buildSearchIndex, saveIndexToFile } from '../src/lib/search';
import { EMBERDOCS_CONTENT_DIR } from '../src/lib/config';
import { join } from 'path';

async function main() {
  console.log('🔍 Building search index...');

  const docsPath = join(process.cwd(), EMBERDOCS_CONTENT_DIR);
  const index = await buildSearchIndex(docsPath);

  const outputPath = join(process.cwd(), 'public/search-index.json');
  await saveIndexToFile(outputPath, index);

  console.log(`✓ Search index built: ${outputPath}`);
  console.log(`  Documents indexed: ${Object.keys(index.documents).length}`);
  console.log(`  Build time: ${new Date(index.metadata.buildTime).toISOString()}`);
}

main().catch((error) => {
  console.error('Failed to build search index:', error);
  process.exit(1);
});
