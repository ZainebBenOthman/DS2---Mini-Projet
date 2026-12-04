import { Test, TestingModule } from '@nestjs/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { PartsController } from './parts.controller.js';
import { PartsService } from './parts.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

describe('PartsController', () => {
  let controller: PartsController;

  // Nsimuliw el service bech ntestiw el controller wa7dou
  const mockPartsService = {
    findAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    // Nnettoyiw les mocks 9bal kol test
    vi.clearAllMocks();

    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [PartsController],
        providers: [
          {
            provide: PartsService,
            useValue: mockPartsService,
          },
        ],
      })
        // Nsimuliw les guards fel test unitaire
        .overrideGuard(JwtAuthGuard)
        .useValue({ canActivate: () => true })
        .overrideGuard(RolesGuard)
        .useValue({ canActivate: () => true })
        .compile();

    controller = module.get<PartsController>(PartsController);
  });

  // Nverifiw elli el controller tcrea correctement
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});