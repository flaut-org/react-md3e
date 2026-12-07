import { setTimeout as delay } from 'node:timers/promises';
import { connection } from 'next/server';
import { Breadcrumbs } from '@flaut-travel/react-md3e/breadcrumbs';
import { Button } from '@flaut-travel/react-md3e/button';

export async function StreamedBreadcrumbs() {
  await connection();
  await delay(40);

  return (
    <Breadcrumbs slotProps={{ root: { 'aria-label': 'Streamed hierarchy', 'data-testid': 'streamed-breadcrumbs' } }}>
      <Button variant="text" href="#breadcrumb-destination">
        Streamed ancestor
      </Button>
      <span aria-current="page">Streamed current page</span>
    </Breadcrumbs>
  );
}
