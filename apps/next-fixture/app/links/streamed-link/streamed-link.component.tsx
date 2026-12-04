import { connection } from 'next/server';
import { Link } from '@flaut-travel/react-md3e/link';

export async function StreamedLink() {
  await connection();

  return (
    <Link variant="titleMedium" slotProps={{ root: { 'href': '#link-destination', 'data-testid': 'link-streamed' } }}>
      Streamed server link
    </Link>
  );
}
