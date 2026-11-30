import type { Request, Response } from 'express';

import { BadRequest } from '../../errors/bad-request.error.ts';
import { catalogLocaleQuerySchema } from '../../lib/catalog-locale.schema.ts';
import { getMenusUseCase } from './get-menus.use-case.ts';

export async function getMenus(req: Request, res: Response) {
  const result = catalogLocaleQuerySchema.safeParse(req.query);
  if (!result.success) throw new BadRequest();

  const menus = await getMenusUseCase(result.data.locale);

  res.json(menus);
}
