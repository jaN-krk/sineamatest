import { searchTmdb } from "../src/lib/tmdb";

const queries = process.argv.slice(2);

async function main() {
  if (!queries.length) {
    console.log("Usage: npm run import:tmdb -- \"Inception\" \"Wednesday\"");
    return;
  }

  for (const query of queries) {
    const result = await searchTmdb(query);
    const first = result.results[0];
    console.log(
      JSON.stringify(
        {
          query,
          id: first?.id,
          title: first?.title ?? first?.name,
          mediaType: first?.media_type,
          poster: first?.poster_path,
          backdrop: first?.backdrop_path,
          rating: first?.vote_average
        },
        null,
        2
      )
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
