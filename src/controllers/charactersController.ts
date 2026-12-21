import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import type { CharacterParams } from '../data/characters';
import * as charactersService from '../services/charactersService';

export function list(req: Request, res: Response) {
  const characters = charactersService.list(req.query);
  res.status(StatusCodes.OK).json(characters);
}

export function getStats(_req: Request, res: Response) {
  const stats = charactersService.getStats();
  res.status(StatusCodes.OK).json(stats);
}

export function getOne(req: Request<CharacterParams>, res: Response) {
  const character = charactersService.getById(req.params.id);
  res.status(StatusCodes.OK).json(character);
}

export function create(req: Request, res: Response) {
  const character = charactersService.create(req.body);
  res.status(StatusCodes.CREATED).json(character);
}

export function replace(req: Request<CharacterParams>, res: Response) {
  const character = charactersService.replace(req.params.id, req.body);
  res.status(StatusCodes.OK).json(character);
}

export function patch(req: Request<CharacterParams>, res: Response) {
  const character = charactersService.patch(req.params.id, req.body);
  res.status(StatusCodes.OK).json(character);
}

export function remove(req: Request<CharacterParams>, res: Response) {
  charactersService.remove(req.params.id);
  res.sendStatus(StatusCodes.NO_CONTENT);
}

export function methodNotAllowed(_req: Request, res: Response) {
  res
    .status(StatusCodes.METHOD_NOT_ALLOWED)
    .json({ error: 'Method not allowed' });
}
