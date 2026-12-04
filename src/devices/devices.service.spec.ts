import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { DevicesService } from './devices.service.js';
import { Device } from './entities/device.entity/device.entity.js';

describe('DevicesService', () => {
  let service: DevicesService;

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
          DevicesService,
          {
            provide: getRepositoryToken(Device),
            useValue: mockRepository,
          },
        ],
      }).compile();

    service = module.get<DevicesService>(DevicesService);
  });

  // Nverifiw elli el service tcrea correctement
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});