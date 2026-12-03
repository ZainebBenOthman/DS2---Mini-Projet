import { Test, TestingModule } from '@nestjs/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { DevicesController } from './devices.controller.js';
import { DevicesService } from './devices.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

describe('DevicesController', () => {
  let controller: DevicesController;

  // Nsimuliw el service bech ntestiw el controller wa7dou
  const mockDevicesService = {
    findAll: vi.fn(),
    create: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    // Nnettoyiw les mocks 9bal kol test
    vi.clearAllMocks();

    const module: TestingModule =
      await Test.createTestingModule({
        controllers: [DevicesController],
        providers: [
          {
            provide: DevicesService,
            useValue: mockDevicesService,
          },
        ],
      })
        // Nsimuliw les guards fel test unitaire
        .overrideGuard(JwtAuthGuard)
        .useValue({ canActivate: () => true })
        .overrideGuard(RolesGuard)
        .useValue({ canActivate: () => true })
        .compile();

    controller = module.get<DevicesController>(DevicesController);
  });

  // Nverifiw elli el controller tcrea correctement
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});