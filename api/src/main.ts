/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { getDataSourceToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, Role } from './user.entity';
import { Organization } from './organizations.entity';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);

  const port = process.env.PORT || 3000;

  // 🔹 Initialize the DB connection
  const dataSource = app.get<DataSource>(getDataSourceToken());

  try {
    // ----------------------------------------
    // 🏁 Step 6: SEED INITIAL ORGANIZATION + ADMIN USER
    // ----------------------------------------

    const orgRepo = dataSource.getRepository(Organization);
    const userRepo = dataSource.getRepository(User);

    // 1️⃣  Create or fetch default organization
    let org = await orgRepo.findOne({ where: { name: 'TurboVets HQ' } });
    if (!org) {
      org = await orgRepo.save({ name: 'TurboVets HQ' });
      console.log('🏢 Default organization created:', org.name);
    }

    // 2️⃣  Create default admin user (if missing)
    const existingAdmin = await userRepo.findOne({
      where: { email: 'admin@turbo.com' },
      relations: ['organization'],
    });

    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      const adminUser = userRepo.create({
        email: 'admin@turbo.com',
        name: 'Admin',
        passwordHash,
        role: Role.ORG_ADMIN,
        organization: org, // 👈 link user to org
      });
      await userRepo.save(adminUser);
      console.log('✅ Admin user created: admin@turbo.com / admin123');
    } else {
      console.log('ℹ️ Admin user already exists:', existingAdmin.email);
    }

    // ----------------------------------------
    // 🚀 Start server
    // ----------------------------------------
    await app.listen(port);
    Logger.log(`🚀 Application running at: http://localhost:${port}/${globalPrefix}`);
  } catch (error) {
    console.error('❌ Error during startup:', error);
  }
}

bootstrap();