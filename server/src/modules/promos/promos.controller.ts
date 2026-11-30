import type { Request, Response } from 'express';

import { BadRequest } from '../../errors/bad-request.error.ts';
import { catalogLocaleQuerySchema } from '../../lib/catalog-locale.schema.ts';
import { getPromosUseCase } from './get-promos.use-case.ts';

export async function getPromos(req: Request, res: Response) {
  const result = catalogLocaleQuerySchema.safeParse(req.query);
  if (!result.success) throw new BadRequest();

  const promos = await getPromosUseCase(result.data.locale);

  res.json(promos);
}
