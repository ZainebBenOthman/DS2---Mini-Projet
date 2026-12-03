import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { PartsService } from './parts.service.js';
import { SparePart } from './entities/spare-part.entity/spare-part.entity.js';

describe('PartsService', () => {
  let service: PartsService;

  // Nsimuliw el repository bech ma nesta3mlouch MySQL
  const mockRepository = {
    find: vi.fn(),
    findOne: vi.fn(),
    findOneBy: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    // Nnettoyiw les mocks 9bal kol test
    vi.clearAllMocks();

    // Nconfiguriw el module mta3 test
    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          PartsService,
          {
            provide: getRepositoryToken(SparePart),
            useValue: mockRepository,
          },
        ],
      }).compile();

    service = module.get<PartsService>(PartsService);
  });

  // Nverifiw elli el service tcrea correctement
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});